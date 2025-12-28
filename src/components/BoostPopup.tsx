// BoostPopup - Buy boost with coffee beans
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';

interface BoostOption {
    id: string;
    name: string;
    emoji: string;
    duration: number; // minutes
    multiplier: number;
    cost: number; // coffee beans
}

export const BOOST_OPTIONS: BoostOption[] = [
    {
        id: 'boost_2x_30',
        name: 'Quick Boost',
        emoji: '⚡',
        duration: 30,
        multiplier: 2,
        cost: 5,
    },
    {
        id: 'boost_2x_60',
        name: 'Power Hour',
        emoji: '🔥',
        duration: 60,
        multiplier: 2,
        cost: 8,
    },
    {
        id: 'boost_3x_30',
        name: 'Super Boost',
        emoji: '💥',
        duration: 30,
        multiplier: 3,
        cost: 15,
    },
    {
        id: 'boost_5x_15',
        name: 'Ultra Boost',
        emoji: '🚀',
        duration: 15,
        multiplier: 5,
        cost: 20,
    },
];

interface BoostPopupProps {
    coffeeBeans: number;
    activeBoost: { multiplier: number; endTime: number } | null;
    onBuyBoost: (option: BoostOption) => void;
    onClose: () => void;
}

export const BoostPopup: React.FC<BoostPopupProps> = ({
    coffeeBeans,
    activeBoost,
    onBuyBoost,
    onClose,
}) => {
    const getTimeRemaining = () => {
        if (!activeBoost) return null;
        const remaining = Math.max(0, activeBoost.endTime - Date.now());
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    return (
        <Modal transparent animationType="fade" visible={true}>
            <View style={styles.overlay}>
                <View style={styles.popup}>
                    <Text style={styles.title}>⚡ Boost Shop</Text>
                    <Text style={styles.balance}>☕ {coffeeBeans} Coffee Beans</Text>

                    {activeBoost && (
                        <View style={styles.activeBoost}>
                            <Text style={styles.activeText}>
                                🔥 Active: x{activeBoost.multiplier} ({getTimeRemaining()})
                            </Text>
                        </View>
                    )}

                    <View style={styles.options}>
                        {BOOST_OPTIONS.map(option => {
                            const canAfford = coffeeBeans >= option.cost;
                            const isActive = activeBoost !== null;

                            return (
                                <TouchableOpacity
                                    key={option.id}
                                    style={[
                                        styles.option,
                                        (!canAfford || isActive) && styles.optionDisabled,
                                    ]}
                                    onPress={() => canAfford && !isActive && onBuyBoost(option)}
                                    disabled={!canAfford || isActive}
                                >
                                    <Text style={styles.optionEmoji}>{option.emoji}</Text>
                                    <View style={styles.optionInfo}>
                                        <Text style={styles.optionName}>{option.name}</Text>
                                        <Text style={styles.optionDesc}>
                                            x{option.multiplier} for {option.duration}min
                                        </Text>
                                    </View>
                                    <Text style={[
                                        styles.optionCost,
                                        !canAfford && styles.costDisabled,
                                    ]}>
                                        ☕ {option.cost}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Text style={styles.closeText}>Close</Text>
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
        borderRadius: 20,
        padding: 24,
        width: '90%',
        maxWidth: 360,
        borderWidth: 2,
        borderColor: '#ffa500',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ffa500',
        textAlign: 'center',
        marginBottom: 8,
    },
    balance: {
        fontSize: 16,
        color: '#d4a574',
        textAlign: 'center',
        marginBottom: 16,
    },
    activeBoost: {
        backgroundColor: 'rgba(57, 255, 20, 0.2)',
        padding: 12,
        borderRadius: 10,
        marginBottom: 16,
    },
    activeText: {
        color: '#39ff14',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    options: {
        gap: 10,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 165, 0, 0.15)',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 165, 0, 0.3)',
    },
    optionDisabled: {
        opacity: 0.5,
    },
    optionEmoji: {
        fontSize: 28,
        marginRight: 12,
    },
    optionInfo: {
        flex: 1,
    },
    optionName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#fff',
    },
    optionDesc: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
        marginTop: 2,
    },
    optionCost: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#d4a574',
    },
    costDisabled: {
        color: 'rgba(255,255,255,0.3)',
    },
    closeButton: {
        marginTop: 20,
        padding: 12,
        alignItems: 'center',
    },
    closeText: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 14,
    },
});
