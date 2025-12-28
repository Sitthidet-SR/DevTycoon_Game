// GameScreen - Main game UI with all features
import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    StatusBar,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import { useGame } from '../hooks/useGame';
import { UNITS, CLICK_UPGRADES, ACHIEVEMENTS } from '../constants';
import { checkDailyReward, claimDailyReward } from '../utils/dailyReward';
import { getDailyReward } from '../components/DailyReward';
import { formatCurrency, formatNumber } from '../utils/formatNumber';
import { calculatePrestigeMultiplier } from '../components/PrestigePopup';
import { BOOST_OPTIONS } from '../components/BoostPopup';
import {
    ClickButton,
    StatsDisplay,
    ShopItem,
    UpgradeItem,
    OfflinePopup,
    FloatingText,
    DailyRewardPopup,
    AchievementItem,
    PrestigePopup,
    BoostPopup,
    StatsScreen,
    LoadingScreen,
} from '../components';

type Tab = 'shop' | 'upgrades' | 'achievements' | 'prestige';

interface FloatingTextItem {
    id: string;
    text: string;
    x: number;
    y: number;
}

export const GameScreen: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('shop');
    const [floatingTexts, setFloatingTexts] = useState<FloatingTextItem[]>([]);
    const [showDailyReward, setShowDailyReward] = useState(false);
    const [dailyStreak, setDailyStreak] = useState(1);
    const [showPrestigePopup, setShowPrestigePopup] = useState(false);
    const [showBoostPopup, setShowBoostPopup] = useState(false);
    const [showStats, setShowStats] = useState(false);

    const {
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
        getMaxBuyableCount,
        getDevPointsOnPrestige,
        offlineEarnings,
        dismissOfflinePopup,
        addCoins,
        addCoffeeBeans,
        hasAchievement,
    } = useGame();

    // Total multiplier for display
    const totalMultiplier = prestigeMultiplier * boostMultiplier;
    const actualIncomePerSecond = incomePerSecond * boostMultiplier;

    // Check daily reward on mount
    useEffect(() => {
        const checkDaily = async () => {
            const { canClaim, streak } = await checkDailyReward();
            if (canClaim) {
                setDailyStreak(streak);
                setShowDailyReward(true);
            }
        };

        if (!isLoading) {
            const timer = setTimeout(checkDaily, 1000);
            return () => clearTimeout(timer);
        }
    }, [isLoading]);

    // Handle click with floating text
    const handleClickWithFloatingText = useCallback(() => {
        handleClick();

        // Add floating text showing click amount
        const clickValue = gameState.clickPower * totalMultiplier;
        const id = Date.now().toString() + Math.random().toString();

        setFloatingTexts(prev => [
            ...prev,
            {
                id,
                text: `+${formatCurrency(clickValue)}`,
                x: 200, // Center X (will be overridden by component positioning)
                y: 300, // Above button area
            },
        ]);

        // Auto remove after animation
        setTimeout(() => {
            setFloatingTexts(prev => prev.filter(item => item.id !== id));
        }, 1000);
    }, [handleClick, gameState.clickPower, totalMultiplier]);

    const handleClaimDailyReward = useCallback(async () => {
        const reward = getDailyReward(dailyStreak);
        if (addCoins && addCoffeeBeans) {
            addCoins(reward.coins);
            addCoffeeBeans(reward.coffeeBeans);
        }
        await claimDailyReward(dailyStreak);
        setShowDailyReward(false);
    }, [dailyStreak, addCoins, addCoffeeBeans]);

    const handlePrestige = useCallback(() => {
        doPrestige();
        setShowPrestigePopup(false);
    }, [doPrestige]);

    const handleBuyBoost = useCallback((option: typeof BOOST_OPTIONS[0]) => {
        buyBoost(option.multiplier, option.duration, option.cost);
        setShowBoostPopup(false);
    }, [buyBoost]);

    const getAchievementProgress = (achievementId: string): string | undefined => {
        const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
        if (!achievement || hasAchievement(achievementId)) return undefined;

        let current = 0;
        switch (achievement.requirement.type) {
            case 'clicks':
                current = gameState.totalClicks;
                break;
            case 'totalEarned':
                current = gameState.lifetimeEarnings;
                break;
            case 'totalUnits':
                current = Object.values(gameState.ownedUnits).reduce((sum, count) => sum + count, 0);
                break;
            case 'totalUpgrades':
                current = Object.values(gameState.ownedUpgrades).filter(Boolean).length;
                break;
            case 'prestige':
                current = gameState.prestigeCount;
                break;
        }

        return `${formatNumber(current)} / ${formatNumber(achievement.requirement.value)}`;
    };

    if (isLoading) {
        return <LoadingScreen />;
    }

    // Show stats screen
    if (showStats) {
        return (
            <StatsScreen
                gameState={gameState}
                incomePerSecond={actualIncomePerSecond}
                prestigeMultiplier={prestigeMultiplier}
                boostMultiplier={boostMultiplier}
                onClose={() => setShowStats(false)}
            />
        );
    }

    const devPointsOnPrestige = getDevPointsOnPrestige();
    const canPrestige = devPointsOnPrestige > gameState.devPoints;
    const unlockedCount = Object.keys(gameState.unlockedAchievements).length;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

            {/* Floating Texts */}
            {floatingTexts.map(item => (
                <FloatingText
                    key={item.id}
                    text={item.text}
                    x={item.x}
                    y={item.y}
                    onComplete={() => { }}
                />
            ))}

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => setShowStats(true)}>
                    <Text style={styles.title}>🖥️ DevTycoon</Text>
                </TouchableOpacity>
                <View style={styles.headerButtons}>
                    {totalMultiplier > 1 && (
                        <Text style={styles.multiplier}>x{totalMultiplier.toFixed(1)}</Text>
                    )}
                    <TouchableOpacity
                        style={[styles.boostButton, activeBoost && styles.boostActive]}
                        onPress={() => setShowBoostPopup(true)}
                    >
                        <Text style={styles.boostText}>⚡</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Stats */}
            <StatsDisplay
                coins={gameState.coins}
                incomePerSecond={actualIncomePerSecond}
                coffeeBeans={gameState.coffeeBeans}
            />

            {/* Click Button */}
            <ClickButton
                clickPower={Math.floor(gameState.clickPower * totalMultiplier)}
                onPress={handleClickWithFloatingText}
            />

            {/* Tabs */}
            <View style={styles.tabs}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'shop' && styles.activeTab]}
                    onPress={() => setActiveTab('shop')}
                >
                    <Text style={[styles.tabText, activeTab === 'shop' && styles.activeTabText]}>
                        🛒
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'upgrades' && styles.activeTab]}
                    onPress={() => setActiveTab('upgrades')}
                >
                    <Text style={[styles.tabText, activeTab === 'upgrades' && styles.activeTabText]}>
                        ⬆️
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'achievements' && styles.activeTab]}
                    onPress={() => setActiveTab('achievements')}
                >
                    <Text style={[styles.tabText, activeTab === 'achievements' && styles.activeTabText]}>
                        🏆 {unlockedCount}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'prestige' && styles.activeTab, canPrestige && styles.prestigeReady]}
                    onPress={() => setActiveTab('prestige')}
                >
                    <Text style={[styles.tabText, activeTab === 'prestige' && styles.activeTabText]}>
                        🔄
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Shop Tab */}
                {activeTab === 'shop' && (
                    <>
                        {UNITS.map((unit) => (
                            <ShopItem
                                key={unit.id}
                                emoji={unit.emoji}
                                name={unit.name}
                                description={unit.description}
                                price={getUnitPrice(unit.id)}
                                income={unit.baseIncome * totalMultiplier}
                                count={getUnitCount(unit.id)}
                                canAfford={canAffordUnit(unit.id)}
                                maxBuyable={getMaxBuyableCount(unit.id)}
                                onBuy={() => buyUnit(unit.id)}
                                onBuyMax={() => buyMaxUnits(unit.id)}
                            />
                        ))}
                    </>
                )}

                {/* Upgrades Tab */}
                {activeTab === 'upgrades' && (
                    <>
                        {CLICK_UPGRADES.map((upgrade) => (
                            <UpgradeItem
                                key={upgrade.id}
                                emoji={upgrade.emoji}
                                name={upgrade.name}
                                description={upgrade.description}
                                price={upgrade.price}
                                clickBonus={upgrade.clickBonus}
                                purchased={hasUpgrade(upgrade.id)}
                                canAfford={canAffordUpgrade(upgrade.id)}
                                onBuy={() => buyUpgrade(upgrade.id)}
                            />
                        ))}
                    </>
                )}

                {/* Achievements Tab */}
                {activeTab === 'achievements' && (
                    <>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>🏆 Achievements</Text>
                            <Text style={styles.sectionSubtitle}>
                                {unlockedCount} / {ACHIEVEMENTS.length} unlocked
                            </Text>
                        </View>
                        {ACHIEVEMENTS.map((achievement) => (
                            <AchievementItem
                                key={achievement.id}
                                emoji={achievement.emoji}
                                name={achievement.name}
                                description={achievement.description}
                                unlocked={hasAchievement(achievement.id)}
                                progress={getAchievementProgress(achievement.id)}
                            />
                        ))}
                    </>
                )}

                {/* Prestige Tab */}
                {activeTab === 'prestige' && (
                    <View style={styles.prestigeContainer}>
                        <Text style={styles.prestigeEmoji}>🔄</Text>
                        <Text style={styles.prestigeTitle}>Prestige</Text>
                        <Text style={styles.prestigeDesc}>
                            Reset ทุกอย่างเพื่อแลก Dev Points ที่เพิ่ม multiplier ถาวร!
                        </Text>

                        <View style={styles.prestigeStats}>
                            <View style={styles.prestigeStat}>
                                <Text style={styles.prestigeStatLabel}>Lifetime Earnings</Text>
                                <Text style={styles.prestigeStatValue}>
                                    {formatCurrency(gameState.lifetimeEarnings)}
                                </Text>
                            </View>
                            <View style={styles.prestigeStat}>
                                <Text style={styles.prestigeStatLabel}>Dev Points</Text>
                                <Text style={styles.prestigeStatValue}>
                                    {formatNumber(gameState.devPoints)} 💎
                                </Text>
                            </View>
                            <View style={styles.prestigeStat}>
                                <Text style={styles.prestigeStatLabel}>Multiplier</Text>
                                <Text style={styles.prestigeStatValue}>
                                    x{prestigeMultiplier.toFixed(1)}
                                </Text>
                            </View>
                        </View>

                        {canPrestige ? (
                            <>
                                <Text style={styles.prestigeGain}>
                                    +{formatNumber(devPointsOnPrestige - gameState.devPoints)} Dev Points
                                </Text>
                                <TouchableOpacity
                                    style={styles.prestigeButton}
                                    onPress={() => setShowPrestigePopup(true)}
                                >
                                    <Text style={styles.prestigeButtonText}>Prestige! 🚀</Text>
                                </TouchableOpacity>
                            </>
                        ) : (
                            <Text style={styles.prestigeNotReady}>
                                ต้องมี lifetime ≥ $1M
                            </Text>
                        )}
                    </View>
                )}

                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Popups */}
            {offlineEarnings !== null && offlineEarnings > 0 && (
                <OfflinePopup
                    earnings={offlineEarnings}
                    onDismiss={dismissOfflinePopup}
                />
            )}

            {showDailyReward && !offlineEarnings && (
                <DailyRewardPopup
                    day={dailyStreak}
                    reward={getDailyReward(dailyStreak)}
                    onClaim={handleClaimDailyReward}
                />
            )}

            {showPrestigePopup && (
                <PrestigePopup
                    devPointsToGain={devPointsOnPrestige - gameState.devPoints}
                    currentMultiplier={prestigeMultiplier}
                    newMultiplier={calculatePrestigeMultiplier(devPointsOnPrestige)}
                    onPrestige={handlePrestige}
                    onCancel={() => setShowPrestigePopup(false)}
                />
            )}

            {showBoostPopup && (
                <BoostPopup
                    coffeeBeans={gameState.coffeeBeans}
                    activeBoost={activeBoost}
                    onBuyBoost={handleBuyBoost}
                    onClose={() => setShowBoostPopup(false)}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a2e',
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: '#1a1a2e',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: '#fff',
        marginTop: 16,
        fontSize: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        fontFamily: 'monospace',
    },
    headerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    multiplier: {
        fontSize: 14,
        color: '#39ff14',
        fontWeight: 'bold',
        fontFamily: 'monospace',
    },
    boostButton: {
        backgroundColor: 'rgba(255, 165, 0, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 165, 0, 0.4)',
    },
    boostActive: {
        backgroundColor: 'rgba(57, 255, 20, 0.2)',
        borderColor: '#39ff14',
    },
    boostText: {
        fontSize: 16,
    },
    tabs: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginTop: 16,
        marginBottom: 8,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    activeTab: {
        backgroundColor: '#4361ee',
    },
    prestigeReady: {
        borderWidth: 1,
        borderColor: '#9b59b6',
    },
    tabText: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.5)',
    },
    activeTabText: {
        color: '#fff',
    },
    scrollView: {
        flex: 1,
    },
    sectionHeader: {
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    sectionSubtitle: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.5)',
        marginTop: 2,
    },
    prestigeContainer: {
        padding: 20,
        alignItems: 'center',
    },
    prestigeEmoji: {
        fontSize: 64,
        marginBottom: 16,
    },
    prestigeTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#9b59b6',
        marginBottom: 8,
    },
    prestigeDesc: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        textAlign: 'center',
        marginBottom: 24,
    },
    prestigeStats: {
        width: '100%',
        backgroundColor: 'rgba(155, 89, 182, 0.1)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
    },
    prestigeStat: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    prestigeStatLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
    },
    prestigeStatValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#fff',
        fontFamily: 'monospace',
    },
    prestigeGain: {
        fontSize: 16,
        color: '#39ff14',
        textAlign: 'center',
        marginBottom: 16,
    },
    prestigeButton: {
        backgroundColor: '#9b59b6',
        paddingHorizontal: 40,
        paddingVertical: 16,
        borderRadius: 30,
    },
    prestigeButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    prestigeNotReady: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.4)',
        textAlign: 'center',
    },
    bottomSpacer: {
        height: 40,
    },
});
