// useGame - Core game logic hook (Fixed stale closure)
import { useState, useEffect, useCallback, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import * as Haptics from 'expo-haptics';
import { GameState } from '../constants/types';
import { GAME_CONFIG } from '../constants/gameConfig';
import { UNITS, CLICK_UPGRADES, ACHIEVEMENTS } from '../constants';
import { calculatePrice, calculateMaxBuyable } from '../utils/priceCalculator';
import { saveGame, loadGame, calculateOfflineEarnings } from '../utils/storage';
import { calculatePrestigeMultiplier, calculateDevPoints } from '../components/PrestigePopup';

const getInitialState = (): GameState => ({
    coins: 0,
    coffeeBeans: 5,
    clickPower: 1,
    totalClicks: 0,
    totalEarned: 0,
    lastSaveTimestamp: Date.now(),
    ownedUnits: {},
    ownedUpgrades: {},
    prestigeCount: 0,
    devPoints: 0,
    lifetimeEarnings: 0,
    unlockedAchievements: {},
});

// Pure function - no dependencies
const checkAchievementsFunc = (state: GameState): string[] => {
    const newlyUnlocked: string[] = [];

    ACHIEVEMENTS.forEach(achievement => {
        if (state.unlockedAchievements[achievement.id]) return;

        let value = 0;
        switch (achievement.requirement.type) {
            case 'clicks':
                value = state.totalClicks;
                break;
            case 'totalEarned':
                value = state.lifetimeEarnings;
                break;
            case 'totalUnits':
                value = Object.values(state.ownedUnits).reduce((sum, count) => sum + count, 0);
                break;
            case 'totalUpgrades':
                value = Object.values(state.ownedUpgrades).filter(Boolean).length;
                break;
            case 'prestige':
                value = state.prestigeCount;
                break;
        }

        if (value >= achievement.requirement.value) {
            newlyUnlocked.push(achievement.id);
        }
    });

    return newlyUnlocked;
};

// Apply achievement rewards - pure function
const applyAchievementRewards = (state: GameState, achievementIds: string[]): GameState => {
    let newCoins = state.coins;
    let newCoffeeBeans = state.coffeeBeans;
    const newUnlocked = { ...state.unlockedAchievements };

    achievementIds.forEach(id => {
        newUnlocked[id] = true;
        const achievement = ACHIEVEMENTS.find(a => a.id === id);
        if (achievement?.reward.coins) {
            newCoins += achievement.reward.coins;
        }
        if (achievement?.reward.coffeeBeans) {
            newCoffeeBeans += achievement.reward.coffeeBeans;
        }
    });

    return {
        ...state,
        coins: newCoins,
        coffeeBeans: newCoffeeBeans,
        unlockedAchievements: newUnlocked,
    };
};

export interface UseGameReturn {
    gameState: GameState;
    incomePerSecond: number;
    isLoading: boolean;
    prestigeMultiplier: number;
    boostMultiplier: number;
    activeBoost: { multiplier: number; endTime: number } | null;
    handleClick: () => void;
    buyUnit: (unitId: string, quantity?: number) => boolean;
    buyUpgrade: (upgradeId: string) => boolean;
    buyMaxUnits: (unitId: string) => number;
    doPrestige: () => boolean;
    buyBoost: (multiplier: number, durationMinutes: number, cost: number) => boolean;
    getUnitCount: (unitId: string) => number;
    getUnitPrice: (unitId: string) => number;
    canAffordUnit: (unitId: string) => boolean;
    hasUpgrade: (upgradeId: string) => boolean;
    canAffordUpgrade: (upgradeId: string) => boolean;
    getTotalUnits: () => number;
    getMaxBuyableCount: (unitId: string) => number;
    getDevPointsOnPrestige: () => number;
    offlineEarnings: number | null;
    dismissOfflinePopup: () => void;
    addCoins: (amount: number) => void;
    addCoffeeBeans: (amount: number) => void;
    hasAchievement: (achievementId: string) => boolean;
    newAchievements: string[];
    dismissNewAchievements: () => void;
}

export const useGame = (): UseGameReturn => {
    const [gameState, setGameState] = useState<GameState>(getInitialState());
    const [isLoading, setIsLoading] = useState(true);
    const [offlineEarnings, setOfflineEarnings] = useState<number | null>(null);
    const [newAchievements, setNewAchievements] = useState<string[]>([]);
    const [activeBoost, setActiveBoost] = useState<{ multiplier: number; endTime: number } | null>(null);

    // Use ref for stable reference
    const newAchievementsRef = useRef(setNewAchievements);
    newAchievementsRef.current = setNewAchievements;

    const prestigeMultiplier = calculatePrestigeMultiplier(gameState.devPoints);
    const boostMultiplier = activeBoost ? activeBoost.multiplier : 1;

    const incomePerSecond = UNITS.reduce((total, unit) => {
        const count = gameState.ownedUnits[unit.id] || 0;
        return total + (count * unit.baseIncome);
    }, 0) * prestigeMultiplier;

    // Load game on mount
    useEffect(() => {
        const loadSavedGame = async () => {
            const startTime = Date.now();

            const savedState = await loadGame();
            if (savedState) {
                const stateWithDefaults: GameState = {
                    ...getInitialState(),
                    ...savedState,
                };

                const mult = calculatePrestigeMultiplier(stateWithDefaults.devPoints);
                const ips = UNITS.reduce((total, unit) => {
                    const count = stateWithDefaults.ownedUnits[unit.id] || 0;
                    return total + (count * unit.baseIncome);
                }, 0) * mult;

                if (ips > 0) {
                    const { earnings } = calculateOfflineEarnings(
                        stateWithDefaults.lastSaveTimestamp,
                        ips
                    );

                    if (earnings > 0) {
                        stateWithDefaults.coins += earnings;
                        stateWithDefaults.totalEarned += earnings;
                        stateWithDefaults.lifetimeEarnings += earnings;
                        setOfflineEarnings(earnings);
                    }
                }

                setGameState(stateWithDefaults);
            }

            // Minimum 2 second loading time
            const elapsed = Date.now() - startTime;
            const minDelay = 2000;
            if (elapsed < minDelay) {
                await new Promise(resolve => setTimeout(resolve, minDelay - elapsed));
            }

            setIsLoading(false);
        };

        loadSavedGame();
    }, []);

    // Auto-save
    useEffect(() => {
        const saveInterval = setInterval(() => {
            setGameState(current => {
                saveGame({ ...current, lastSaveTimestamp: Date.now() });
                return current;
            });
        }, GAME_CONFIG.AUTO_SAVE_INTERVAL);

        return () => clearInterval(saveInterval);
    }, []);

    // Save on background
    useEffect(() => {
        const handleAppStateChange = (nextAppState: AppStateStatus) => {
            if (nextAppState === 'background' || nextAppState === 'inactive') {
                setGameState(current => {
                    saveGame({ ...current, lastSaveTimestamp: Date.now() });
                    return current;
                });
            }
        };

        const subscription = AppState.addEventListener('change', handleAppStateChange);
        return () => subscription?.remove();
    }, []);

    // Passive income tick
    useEffect(() => {
        if (incomePerSecond <= 0) return;

        const tickInterval = setInterval(() => {
            setGameState(prev => {
                let newState = {
                    ...prev,
                    coins: prev.coins + incomePerSecond,
                    totalEarned: prev.totalEarned + incomePerSecond,
                    lifetimeEarnings: prev.lifetimeEarnings + incomePerSecond,
                };

                const unlocked = checkAchievementsFunc(newState);
                if (unlocked.length > 0) {
                    newState = applyAchievementRewards(newState, unlocked);
                    newAchievementsRef.current(prev => [...prev, ...unlocked]);
                }

                return newState;
            });
        }, GAME_CONFIG.GAME_TICK_INTERVAL);

        return () => clearInterval(tickInterval);
    }, [incomePerSecond]);

    // Boost expiration
    useEffect(() => {
        if (!activeBoost) return;

        const interval = setInterval(() => {
            if (Date.now() >= activeBoost.endTime) {
                setActiveBoost(null);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [activeBoost]);

    // Handle click - NO DEPENDENCIES to avoid stale closure
    const handleClick = useCallback(() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

        setGameState(prev => {
            const mult = calculatePrestigeMultiplier(prev.devPoints);
            const clickValue = prev.clickPower * mult;

            let newState = {
                ...prev,
                coins: prev.coins + clickValue,
                totalClicks: prev.totalClicks + 1,
                totalEarned: prev.totalEarned + clickValue,
                lifetimeEarnings: prev.lifetimeEarnings + clickValue,
            };

            const unlocked = checkAchievementsFunc(newState);
            if (unlocked.length > 0) {
                newState = applyAchievementRewards(newState, unlocked);
                newAchievementsRef.current(prevAch => [...prevAch, ...unlocked]);
            }

            return newState;
        });
    }, []); // Empty deps - all logic inside setGameState

    const getUnitCount = useCallback((unitId: string): number => {
        return gameState.ownedUnits[unitId] || 0;
    }, [gameState.ownedUnits]);

    const getUnitPrice = useCallback((unitId: string): number => {
        const unit = UNITS.find(u => u.id === unitId);
        if (!unit) return Infinity;
        const count = gameState.ownedUnits[unitId] || 0;
        return calculatePrice(unit.basePrice, count);
    }, [gameState.ownedUnits]);

    const canAffordUnit = useCallback((unitId: string): boolean => {
        const unit = UNITS.find(u => u.id === unitId);
        if (!unit) return false;
        const count = gameState.ownedUnits[unitId] || 0;
        const price = calculatePrice(unit.basePrice, count);
        return gameState.coins >= price;
    }, [gameState.coins, gameState.ownedUnits]);

    const getMaxBuyableCount = useCallback((unitId: string): number => {
        const unit = UNITS.find(u => u.id === unitId);
        if (!unit) return 0;
        const count = gameState.ownedUnits[unitId] || 0;
        return calculateMaxBuyable(unit.basePrice, count, gameState.coins);
    }, [gameState.ownedUnits, gameState.coins]);

    const buyUnit = useCallback((unitId: string, quantity: number = 1): boolean => {
        const unit = UNITS.find(u => u.id === unitId);
        if (!unit) return false;

        let success = false;

        setGameState(prev => {
            const currentCount = prev.ownedUnits[unitId] || 0;
            let totalCost = 0;
            for (let i = 0; i < quantity; i++) {
                totalCost += calculatePrice(unit.basePrice, currentCount + i);
            }

            if (prev.coins < totalCost) return prev;

            success = true;
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            let newState = {
                ...prev,
                coins: prev.coins - totalCost,
                ownedUnits: {
                    ...prev.ownedUnits,
                    [unitId]: currentCount + quantity,
                },
            };

            const unlocked = checkAchievementsFunc(newState);
            if (unlocked.length > 0) {
                newState = applyAchievementRewards(newState, unlocked);
                newAchievementsRef.current(prevAch => [...prevAch, ...unlocked]);
            }

            return newState;
        });

        return success;
    }, []);

    const buyMaxUnits = useCallback((unitId: string): number => {
        const unit = UNITS.find(u => u.id === unitId);
        if (!unit) return 0;

        let boughtCount = 0;

        setGameState(prev => {
            const currentCount = prev.ownedUnits[unitId] || 0;
            const maxBuyable = calculateMaxBuyable(unit.basePrice, currentCount, prev.coins);

            if (maxBuyable <= 0) return prev;

            let totalCost = 0;
            for (let i = 0; i < maxBuyable; i++) {
                totalCost += calculatePrice(unit.basePrice, currentCount + i);
            }

            boughtCount = maxBuyable;
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            let newState = {
                ...prev,
                coins: prev.coins - totalCost,
                ownedUnits: {
                    ...prev.ownedUnits,
                    [unitId]: currentCount + maxBuyable,
                },
            };

            const unlocked = checkAchievementsFunc(newState);
            if (unlocked.length > 0) {
                newState = applyAchievementRewards(newState, unlocked);
                newAchievementsRef.current(prevAch => [...prevAch, ...unlocked]);
            }

            return newState;
        });

        return boughtCount;
    }, []);

    const hasUpgrade = useCallback((upgradeId: string): boolean => {
        return gameState.ownedUpgrades[upgradeId] || false;
    }, [gameState.ownedUpgrades]);

    const canAffordUpgrade = useCallback((upgradeId: string): boolean => {
        if (gameState.ownedUpgrades[upgradeId]) return false;
        const upgrade = CLICK_UPGRADES.find(u => u.id === upgradeId);
        if (!upgrade) return false;
        return gameState.coins >= upgrade.price;
    }, [gameState.coins, gameState.ownedUpgrades]);

    const buyUpgrade = useCallback((upgradeId: string): boolean => {
        const upgrade = CLICK_UPGRADES.find(u => u.id === upgradeId);
        if (!upgrade) return false;

        let success = false;

        setGameState(prev => {
            if (prev.ownedUpgrades[upgradeId]) return prev;
            if (prev.coins < upgrade.price) return prev;

            success = true;
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            let newState = {
                ...prev,
                coins: prev.coins - upgrade.price,
                clickPower: prev.clickPower + upgrade.clickBonus,
                ownedUpgrades: {
                    ...prev.ownedUpgrades,
                    [upgradeId]: true,
                },
            };

            const unlocked = checkAchievementsFunc(newState);
            if (unlocked.length > 0) {
                newState = applyAchievementRewards(newState, unlocked);
                newAchievementsRef.current(prevAch => [...prevAch, ...unlocked]);
            }

            return newState;
        });

        return success;
    }, []);

    const getTotalUnits = useCallback((): number => {
        return Object.values(gameState.ownedUnits).reduce((sum, count) => sum + count, 0);
    }, [gameState.ownedUnits]);

    const getDevPointsOnPrestige = useCallback((): number => {
        return calculateDevPoints(gameState.lifetimeEarnings);
    }, [gameState.lifetimeEarnings]);

    const doPrestige = useCallback((): boolean => {
        let success = false;

        setGameState(prev => {
            const newDevPoints = calculateDevPoints(prev.lifetimeEarnings);
            if (newDevPoints <= prev.devPoints) return prev;

            success = true;
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            let newState: GameState = {
                ...getInitialState(),
                devPoints: newDevPoints,
                prestigeCount: prev.prestigeCount + 1,
                lifetimeEarnings: prev.lifetimeEarnings,
                unlockedAchievements: prev.unlockedAchievements,
                coffeeBeans: prev.coffeeBeans,
            };

            const unlocked = checkAchievementsFunc(newState);
            if (unlocked.length > 0) {
                newState = applyAchievementRewards(newState, unlocked);
                newAchievementsRef.current(prevAch => [...prevAch, ...unlocked]);
            }

            return newState;
        });

        return success;
    }, []);

    const buyBoost = useCallback((multiplier: number, durationMinutes: number, cost: number): boolean => {
        if (activeBoost) return false;

        let success = false;

        setGameState(prev => {
            if (prev.coffeeBeans < cost) return prev;

            success = true;
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            setActiveBoost({
                multiplier,
                endTime: Date.now() + (durationMinutes * 60 * 1000),
            });

            return {
                ...prev,
                coffeeBeans: prev.coffeeBeans - cost,
            };
        });

        return success;
    }, [activeBoost]);

    const dismissOfflinePopup = useCallback(() => {
        setOfflineEarnings(null);
    }, []);

    const addCoins = useCallback((amount: number) => {
        setGameState(prev => ({
            ...prev,
            coins: prev.coins + amount,
            totalEarned: prev.totalEarned + amount,
            lifetimeEarnings: prev.lifetimeEarnings + amount,
        }));
    }, []);

    const addCoffeeBeans = useCallback((amount: number) => {
        setGameState(prev => ({
            ...prev,
            coffeeBeans: prev.coffeeBeans + amount,
        }));
    }, []);

    const hasAchievement = useCallback((achievementId: string): boolean => {
        return gameState.unlockedAchievements[achievementId] || false;
    }, [gameState.unlockedAchievements]);

    const dismissNewAchievements = useCallback(() => {
        setNewAchievements([]);
    }, []);

    return {
        gameState,
        incomePerSecond,
        isLoading,
        prestigeMultiplier,
        boostMultiplier,
        activeBoost,
        handleClick,
        buyUnit,
        buyUpgrade,
        buyMaxUnits,
        doPrestige,
        buyBoost,
        getUnitCount,
        getUnitPrice,
        canAffordUnit,
        hasUpgrade,
        canAffordUpgrade,
        getTotalUnits,
        getMaxBuyableCount,
        getDevPointsOnPrestige,
        offlineEarnings,
        dismissOfflinePopup,
        addCoins,
        addCoffeeBeans,
        hasAchievement,
        newAchievements,
        dismissNewAchievements,
    };
};
