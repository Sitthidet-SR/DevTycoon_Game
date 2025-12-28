// StatsScreen - Player statistics display
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { formatCurrency, formatNumber } from '../utils/formatNumber';
import { GameState } from '../constants/types';
import { UNITS, CLICK_UPGRADES, ACHIEVEMENTS } from '../constants';

interface StatsScreenProps {
    gameState: GameState;
    incomePerSecond: number;
    prestigeMultiplier: number;
    boostMultiplier: number;
    onClose: () => void;
}

export const StatsScreen: React.FC<StatsScreenProps> = ({
    gameState,
    incomePerSecond,
    prestigeMultiplier,
    boostMultiplier,
    onClose,
}) => {
    const totalUnits = Object.values(gameState.ownedUnits).reduce((sum, count) => sum + count, 0);
    const totalUpgrades = Object.values(gameState.ownedUpgrades).filter(Boolean).length;
    const totalAchievements = Object.keys(gameState.unlockedAchievements).length;
    const totalMultiplier = prestigeMultiplier * boostMultiplier;

    const stats = [
        { label: '💰 Current Coins', value: formatCurrency(gameState.coins) },
        { label: '☕ Coffee Beans', value: formatNumber(gameState.coffeeBeans) },
        { label: '📈 Income/sec', value: formatCurrency(incomePerSecond) },
        { label: '🖱️ Click Power', value: formatCurrency(gameState.clickPower * totalMultiplier) },
        { label: '', value: '' }, // Divider
        { label: '👆 Total Clicks', value: formatNumber(gameState.totalClicks) },
        { label: '💵 Total Earned', value: formatCurrency(gameState.totalEarned) },
        { label: '🌟 Lifetime Earnings', value: formatCurrency(gameState.lifetimeEarnings) },
        { label: '', value: '' }, // Divider
        { label: '👥 Total Units', value: formatNumber(totalUnits) },
        { label: '⬆️ Upgrades Owned', value: `${totalUpgrades} / ${CLICK_UPGRADES.length}` },
        { label: '🏆 Achievements', value: `${totalAchievements} / ${ACHIEVEMENTS.length}` },
        { label: '', value: '' }, // Divider
        { label: '🔄 Prestige Count', value: formatNumber(gameState.prestigeCount) },
        { label: '💎 Dev Points', value: formatNumber(gameState.devPoints) },
        { label: '✨ Prestige Multiplier', value: `x${prestigeMultiplier.toFixed(1)}` },
        { label: '⚡ Boost Multiplier', value: boostMultiplier > 1 ? `x${boostMultiplier}` : 'None' },
        { label: '🚀 Total Multiplier', value: `x${totalMultiplier.toFixed(1)}` },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>📊 Statistics</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                    <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {stats.map((stat, index) => {
                    if (stat.label === '') {
                        return <View key={index} style={styles.divider} />;
                    }
                    return (
                        <View key={index} style={styles.statRow}>
                            <Text style={styles.statLabel}>{stat.label}</Text>
                            <Text style={styles.statValue}>{stat.value}</Text>
                        </View>
                    );
                })}

                <View style={styles.bottomSpacer} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a2e',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    closeButton: {
        padding: 8,
    },
    closeText: {
        fontSize: 20,
        color: 'rgba(255,255,255,0.6)',
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    statLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
    },
    statValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#fff',
        fontFamily: 'monospace',
    },
    divider: {
        height: 20,
    },
    bottomSpacer: {
        height: 40,
    },
});
