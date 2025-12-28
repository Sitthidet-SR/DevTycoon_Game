// OfflinePopup - Welcome back popup
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { formatCurrency } from '../utils/formatNumber';

interface OfflinePopupProps {
    earnings: number;
    onDismiss: () => void;
}

export const OfflinePopup: React.FC<OfflinePopupProps> = ({ earnings, onDismiss }) => {
    return (
        <Modal transparent animationType="fade" visible={true}>
            <View style={styles.overlay}>
                <View style={styles.popup}>
                    <Text style={styles.emoji}>🎉</Text>
                    <Text style={styles.title}>ยินดีต้อนรับกลับ!</Text>
                    <Text style={styles.subtitle}>ขณะที่คุณไม่อยู่ พนักงานทำเงินให้</Text>
                    <Text style={styles.earnings}>{formatCurrency(earnings)}</Text>
                    <TouchableOpacity style={styles.button} onPress={onDismiss}>
                        <Text style={styles.buttonText}>รับเงิน! 💰</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    popup: {
        backgroundColor: '#1a1a2e',
        borderRadius: 20,
        padding: 30,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#4361ee',
        width: '80%',
        maxWidth: 320,
    },
    emoji: {
        fontSize: 60,
        marginBottom: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 16,
        textAlign: 'center',
    },
    earnings: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#39ff14',
        marginBottom: 24,
        fontFamily: 'monospace',
    },
    button: {
        backgroundColor: '#4361ee',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 25,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
