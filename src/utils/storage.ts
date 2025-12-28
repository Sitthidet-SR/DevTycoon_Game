// Storage utilities for save/load game
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameState } from '../constants/types';
import { GAME_CONFIG } from '../constants/gameConfig';

const STORAGE_KEY = '@devtycoon_save';

/**
 * Save game state to AsyncStorage
 */
export const saveGame = async (state: GameState): Promise<void> => {
    try {
        const saveData = {
            ...state,
            lastSaveTimestamp: Date.now(),
        };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
        console.log('✅ Game saved!');
    } catch (error) {
        console.error('❌ Failed to save game:', error);
    }
};

/**
 * Load game state from AsyncStorage
 */
export const loadGame = async (): Promise<GameState | null> => {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        if (data) {
            const parsed = JSON.parse(data) as GameState;
            console.log('✅ Game loaded!');
            return parsed;
        }
        return null;
    } catch (error) {
        console.error('❌ Failed to load game:', error);
        return null;
    }
};

/**
 * Calculate offline earnings
 * Only counts if away for more than 30 seconds
 */
export const calculateOfflineEarnings = (
    lastSaveTimestamp: number,
    incomePerSecond: number
): { earnings: number; secondsAway: number } => {
    const now = Date.now();
    const timeDiff = now - lastSaveTimestamp;
    const secondsAway = Math.floor(timeDiff / 1000);

    // Minimum 30 seconds away to count as "offline"
    const MIN_OFFLINE_SECONDS = 30;
    if (secondsAway < MIN_OFFLINE_SECONDS) {
        return { earnings: 0, secondsAway: 0 };
    }

    // Cap at max offline hours
    const maxSeconds = GAME_CONFIG.MAX_OFFLINE_HOURS * 60 * 60;
    const cappedSeconds = Math.min(secondsAway, maxSeconds);

    const earnings = cappedSeconds * incomePerSecond;

    return { earnings, secondsAway: cappedSeconds };
};

/**
 * Clear all saved data (for testing)
 */
export const clearSave = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
        console.log('🗑️ Save cleared!');
    } catch (error) {
        console.error('❌ Failed to clear save:', error);
    }
};
