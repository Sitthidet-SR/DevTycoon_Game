// ShopItem - Individual purchasable item with Buy Max
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { formatCurrency, formatIncome } from '../utils/formatNumber';

interface ShopItemProps {
    emoji: string;
    name: string;
    description: string;
    price: number;
    income: number;
    count: number;
    canAfford: boolean;
    maxBuyable: number;
    onBuy: () => void;
    onBuyMax: () => void;
}

export const ShopItem: React.FC<ShopItemProps> = ({
    emoji,
    name,
    description,
    price,
    income,
    count,
    canAfford,
    maxBuyable,
    onBuy,
    onBuyMax,
}) => {
    return (
        <View style={[styles.container, !canAfford && styles.disabled]}>
            <TouchableOpacity
                style={styles.mainArea}
                onPress={onBuy}
                disabled={!canAfford}
                activeOpacity={0.7}
            >
                <View style={styles.left}>
                    <Text style={styles.emoji}>{emoji}</Text>
                    <View style={styles.countBadge}>
                        <Text style={styles.countText}>{count}</Text>
                    </View>
                </View>

                <View style={styles.middle}>
                    <Text style={styles.name}>{name}</Text>
                    <Text style={styles.description}>{description}</Text>
                    <Text style={styles.income}>+{formatIncome(income)}</Text>
                </View>

                <View style={styles.priceArea}>
                    <Text style={[styles.price, !canAfford && styles.priceDisabled]}>
                        {formatCurrency(price)}
                    </Text>
                </View>
            </TouchableOpacity>

            {maxBuyable > 1 && (
                <TouchableOpacity
                    style={styles.maxButton}
                    onPress={onBuyMax}
                    activeOpacity={0.7}
                >
                    <Text style={styles.maxText}>MAX</Text>
                    <Text style={styles.maxCount}>x{maxBuyable}</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(67, 97, 238, 0.15)',
        marginHorizontal: 16,
        marginVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(67, 97, 238, 0.3)',
        overflow: 'hidden',
    },
    disabled: {
        opacity: 0.5,
        backgroundColor: 'rgba(100, 100, 100, 0.1)',
        borderColor: 'rgba(100, 100, 100, 0.2)',
    },
    mainArea: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    left: {
        position: 'relative',
        marginRight: 12,
    },
    emoji: {
        fontSize: 36,
    },
    countBadge: {
        position: 'absolute',
        bottom: -4,
        right: -4,
        backgroundColor: '#4361ee',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },
    countText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    middle: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
    },
    description: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.5)',
        marginTop: 2,
    },
    income: {
        fontSize: 13,
        color: '#39ff14',
        marginTop: 4,
        fontFamily: 'monospace',
    },
    priceArea: {
        marginLeft: 8,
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
    maxButton: {
        backgroundColor: '#39ff14',
        paddingHorizontal: 10,
        paddingVertical: 8,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'stretch',
    },
    maxText: {
        color: '#1a1a2e',
        fontSize: 10,
        fontWeight: 'bold',
    },
    maxCount: {
        color: '#1a1a2e',
        fontSize: 12,
        fontWeight: 'bold',
    },
});
