// StatsDisplay - Shows coins and income
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatCurrency, formatIncome } from '../utils/formatNumber';

interface StatsDisplayProps {
    coins: number;
    incomePerSecond: number;
    coffeeBeans: number;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({
    coins,
    incomePerSecond,
    coffeeBeans,
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.mainStat}>
                <Text style={styles.coinsLabel}>💰 Total Coins</Text>
                <Text style={styles.coinsValue}>{formatCurrency(coins)}</Text>
                {incomePerSecond > 0 && (
                    <Text style={styles.income}>{formatIncome(incomePerSecond)}</Text>
                )}
            </View>
            <View style={styles.secondaryStat}>
                <Text style={styles.coffeeValue}>☕ {coffeeBeans}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        alignItems: 'center',
    },
    mainStat: {
        alignItems: 'center',
    },
    coinsLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 4,
    },
    coinsValue: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#39ff14',
        fontFamily: 'monospace',
        textShadowColor: '#39ff14',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    income: {
        fontSize: 16,
        color: '#4361ee',
        marginTop: 4,
        fontFamily: 'monospace',
    },
    secondaryStat: {
        marginTop: 12,
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: 'rgba(139, 69, 19, 0.3)',
        borderRadius: 20,
    },
    coffeeValue: {
        fontSize: 16,
        color: '#d4a574',
    },
});
