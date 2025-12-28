// PrestigePopup - Prestige confirmation modal
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { formatNumber } from '../utils/formatNumber';

interface PrestigePopupProps {
    devPointsToGain: number;
    currentMultiplier: number;
    newMultiplier: number;
    onPrestige: () => void;
    onCancel: () => void;
}

export const PrestigePopup: React.FC<PrestigePopupProps> = ({
    devPointsToGain,
    currentMultiplier,
    newMultiplier,
    onPrestige,
    onCancel,
}) => {
    return (
        <Modal transparent animationType="fade" visible={true}>
            <View style={styles.overlay}>
                <View style={styles.popup}>
                    <Text style={styles.emoji}>🔄</Text>
                    <Text style={styles.title}>Prestige?</Text>

                    <Text style={styles.warning}>
                        ⚠️ เงินและ units ทั้งหมดจะถูก reset
                    </Text>

                    <View style={styles.gains}>
                        <View style={styles.gainItem}>
                            <Text style={styles.gainLabel}>Dev Points ที่ได้รับ:</Text>
                            <Text style={styles.gainValue}>+{formatNumber(devPointsToGain)} 💎</Text>
                        </View>
                        <View style={styles.gainItem}>
                            <Text style={styles.gainLabel}>Multiplier:</Text>
                            <Text style={styles.gainValue}>
                                {currentMultiplier.toFixed(1)}x → {newMultiplier.toFixed(1)}x
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.info}>
                        Dev Points เพิ่ม income multiplier ถาวร!
                    </Text>

                    <View style={styles.buttons}>
                        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
                            <Text style={styles.cancelText}>ยกเลิก</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.prestigeButton} onPress={onPrestige}>
                            <Text style={styles.prestigeText}>Prestige! 🚀</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

// Calculate dev points from lifetime earnings
export const calculateDevPoints = (lifetimeEarnings: number): number => {
    if (lifetimeEarnings < 1000000) return 0; // Need at least 1M
    return Math.floor(Math.sqrt(lifetimeEarnings / 1000000));
};

// Calculate multiplier from dev points
export const calculatePrestigeMultiplier = (devPoints: number): number => {
    return 1 + (devPoints * 0.1);
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.9)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    popup: {
        backgroundColor: '#1a1a2e',
        borderRadius: 24,
        padding: 28,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#9b59b6',
        width: '85%',
        maxWidth: 340,
    },
    emoji: {
        fontSize: 60,
        marginBottom: 12,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#9b59b6',
        marginBottom: 16,
    },
    warning: {
        fontSize: 14,
        color: '#ff6b6b',
        marginBottom: 20,
        textAlign: 'center',
    },
    gains: {
        width: '100%',
        marginBottom: 16,
    },
    gainItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    gainLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
    },
    gainValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#39ff14',
        fontFamily: 'monospace',
    },
    info: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.5)',
        textAlign: 'center',
        marginBottom: 24,
    },
    buttons: {
        flexDirection: 'row',
        gap: 12,
    },
    cancelButton: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    cancelText: {
        color: '#fff',
        fontSize: 14,
    },
    prestigeButton: {
        backgroundColor: '#9b59b6',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 20,
    },
    prestigeText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
});
