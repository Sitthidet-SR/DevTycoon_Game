// UpgradeItem - Click upgrade item
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { formatCurrency } from '../utils/formatNumber';

interface UpgradeItemProps {
    emoji: string;
    name: string;
    description: string;
    price: number;
    clickBonus: number;
    purchased: boolean;
    canAfford: boolean;
    onBuy: () => void;
}

export const UpgradeItem: React.FC<UpgradeItemProps> = ({
    emoji,
    name,
    description,
    price,
    clickBonus,
    purchased,
    canAfford,
    onBuy,
}) => {
    if (purchased) {
        return (
            <View style={[styles.container, styles.purchased]}>
                <Text style={styles.emoji}>{emoji}</Text>
                <View style={styles.info}>
                    <Text style={styles.name}>{name}</Text>
                    <Text style={styles.bonus}>+${clickBonus}/click</Text>
                </View>
                <Text style={styles.checkmark}>✅</Text>
            </View>
        );
    }

    return (
        <TouchableOpacity
            style={[styles.container, !canAfford && styles.disabled]}
            onPress={onBuy}
            disabled={!canAfford}
            activeOpacity={0.7}
        >
            <Text style={styles.emoji}>{emoji}</Text>
            <View style={styles.info}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.description}>{description}</Text>
                <Text style={styles.bonus}>+${clickBonus}/click</Text>
            </View>
            <Text style={[styles.price, !canAfford && styles.priceDisabled]}>
                {formatCurrency(price)}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 165, 0, 0.15)',
        marginHorizontal: 16,
        marginVertical: 6,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 165, 0, 0.3)',
    },
    disabled: {
        opacity: 0.5,
        backgroundColor: 'rgba(100, 100, 100, 0.1)',
        borderColor: 'rgba(100, 100, 100, 0.2)',
    },
    purchased: {
        backgroundColor: 'rgba(57, 255, 20, 0.1)',
        borderColor: 'rgba(57, 255, 20, 0.3)',
    },
    emoji: {
        fontSize: 32,
        marginRight: 12,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#fff',
    },
    description: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.5)',
        marginTop: 2,
    },
    bonus: {
        fontSize: 12,
        color: '#ffa500',
        marginTop: 4,
        fontFamily: 'monospace',
    },
    price: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#ffd700',
        fontFamily: 'monospace',
    },
    priceDisabled: {
        color: 'rgba(255,255,255,0.3)',
    },
    checkmark: {
        fontSize: 20,
    },
});
