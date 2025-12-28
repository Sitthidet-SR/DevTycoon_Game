// Daily Reward Storage utilities
import AsyncStorage from '@react-native-async-storage/async-storage';

const DAILY_REWARD_KEY = '@devtycoon_daily';

interface DailyRewardData {
    lastClaimDate: string; // YYYY-MM-DD format
    streak: number;
}

/**
 * Get today's date string in YYYY-MM-DD format
 */
export const getTodayString = (): string => {
    const now = new Date();
    return now.toISOString().split('T')[0];
};

/**
 * Check if daily reward is available
 */
export const checkDailyReward = async (): Promise<{ canClaim: boolean; streak: number }> => {
    try {
        const data = await AsyncStorage.getItem(DAILY_REWARD_KEY);
        const today = getTodayString();

        if (!data) {
            // First time player
            return { canClaim: true, streak: 1 };
        }

        const parsed: DailyRewardData = JSON.parse(data);

        if (parsed.lastClaimDate === today) {
            // Already claimed today
            return { canClaim: false, streak: parsed.streak };
        }

        // Check if it's a new day
        const lastDate = new Date(parsed.lastClaimDate);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            // Consecutive day - increase streak
            return { canClaim: true, streak: parsed.streak + 1 };
        } else {
            // Streak broken - reset to 1
            return { canClaim: true, streak: 1 };
        }
    } catch (error) {
        console.error('Failed to check daily reward:', error);
        return { canClaim: true, streak: 1 };
    }
};

/**
 * Mark daily reward as claimed
 */
export const claimDailyReward = async (streak: number): Promise<void> => {
    try {
        const data: DailyRewardData = {
            lastClaimDate: getTodayString(),
            streak,
        };
        await AsyncStorage.setItem(DAILY_REWARD_KEY, JSON.stringify(data));
    } catch (error) {
        console.error('Failed to save daily reward:', error);
    }
};
