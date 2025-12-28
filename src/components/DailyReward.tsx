// DailyReward - Daily login reward popup
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { formatCurrency } from '../utils/formatNumber';

interface DailyRewardProps {
    day: number;
    reward: { coins: number; coffeeBeans: number };
    onClaim: () => void;
}

// Daily reward schedule
export const DAILY_REWARDS = [
    { day: 1, coins: 100, coffeeBeans: 1 },
    { day: 2, coins: 250, coffeeBeans: 1 },
    { day: 3, coins: 500, coffeeBeans: 2 },
    { day: 4, coins: 1000, coffeeBeans: 2 },
    { day: 5, coins: 2500, coffeeBeans: 3 },
    { day: 6, coins: 5000, coffeeBeans: 3 },
    { day: 7, coins: 10000, coffeeBeans: 5 }, // Jackpot day!
];

export const getDailyReward = (streak: number) => {
    const dayIndex = (streak - 1) % 7;
    return DAILY_REWARDS[dayIndex];
};

export const DailyRewardPopup: React.FC<DailyRewardProps> = ({ day, reward, onClaim }) => {
    const dayOfWeek = ((day - 1) % 7) + 1;

    return (
        <Modal transparent animationType="fade" visible={true}>
            <View style={styles.overlay}>
                <View style={styles.popup}>
                    <Text style={styles.emoji}>🎁</Text>
                    <Text style={styles.title}>Daily Reward!</Text>
                    <Text style={styles.day}>Day {dayOfWeek} of 7</Text>

                    <View style={styles.rewards}>
                        <View style={styles.rewardItem}>
                            <Text style={styles.rewardEmoji}>💰</Text>
                            <Text style={styles.rewardValue}>{formatCurrency(reward.coins)}</Text>
                        </View>
                        {reward.coffeeBeans > 0 && (
                            <View style={styles.rewardItem}>
                                <Text style={styles.rewardEmoji}>☕</Text>
                                <Text style={styles.rewardValue}>x{reward.coffeeBeans}</Text>
                            </View>
                        )}
                    </View>

                    <View style={styles.streak}>
                        {DAILY_REWARDS.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.streakDot,
                                    index < dayOfWeek && styles.streakDotActive,
                                    index === dayOfWeek - 1 && styles.streakDotCurrent,
                                ]}
                            >
                                <Text style={styles.streakNumber}>{index + 1}</Text>
                            </View>
                        ))}
                    </View>

                    <TouchableOpacity style={styles.button} onPress={onClaim}>
                        <Text style={styles.buttonText}>Claim! 🎉</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.85)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    popup: {
        backgroundColor: '#1a1a2e',
        borderRadius: 24,
        padding: 28,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ffd700',
        width: '85%',
        maxWidth: 340,
    },
    emoji: {
        fontSize: 64,
        marginBottom: 12,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#ffd700',
        marginBottom: 4,
    },
    day: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 20,
    },
    rewards: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 24,
        marginBottom: 24,
    },
    rewardItem: {
        alignItems: 'center',
    },
    rewardEmoji: {
        fontSize: 32,
    },
    rewardValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginTop: 4,
        fontFamily: 'monospace',
    },
    streak: {
        flexDirection: 'row',
        marginBottom: 24,
        gap: 8,
    },
    streakDot: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    streakDotActive: {
        backgroundColor: '#4361ee',
    },
    streakDotCurrent: {
        backgroundColor: '#ffd700',
        transform: [{ scale: 1.1 }],
    },
    streakNumber: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#ffd700',
        paddingHorizontal: 40,
        paddingVertical: 14,
        borderRadius: 30,
    },
    buttonText: {
        color: '#1a1a2e',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
