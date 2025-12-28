// LoadingScreen - Game loading splash screen
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';

interface LoadingScreenProps {
    progress?: number; // 0-100
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress = 0 }) => {
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Pulse animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.1,
                    duration: 800,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 800,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Rotate animation for loading indicator
        Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 2000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();
    }, []);

    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View style={styles.container}>
            {/* Background gradient effect */}
            <View style={styles.gradientTop} />
            <View style={styles.gradientBottom} />

            {/* Logo */}
            <Animated.View style={[styles.logoContainer, { transform: [{ scale: pulseAnim }] }]}>
                <Text style={styles.logoEmoji}>💻</Text>
            </Animated.View>

            {/* Title */}
            <Text style={styles.title}>DevTycoon</Text>
            <Text style={styles.subtitle}>Build Your Dev Empire</Text>

            {/* Loading indicator */}
            <View style={styles.loadingContainer}>
                <Animated.View style={[styles.spinner, { transform: [{ rotate: spin }] }]}>
                    <Text style={styles.spinnerText}>⚙️</Text>
                </Animated.View>
                <Text style={styles.loadingText}>Loading...</Text>
            </View>

            {/* Progress bar */}
            <View style={styles.progressContainer}>
                <View style={styles.progressBg}>
                    <View style={[styles.progressFill, { width: `${progress}%` }]} />
                </View>
            </View>

            {/* Tips */}
            <Text style={styles.tip}>💡 Tip: Buy units for passive income!</Text>

            {/* Version */}
            <Text style={styles.version}>v1.0.0</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a2e',
        justifyContent: 'center',
        alignItems: 'center',
    },
    gradientTop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '30%',
        backgroundColor: 'rgba(67, 97, 238, 0.1)',
    },
    gradientBottom: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '30%',
        backgroundColor: 'rgba(155, 89, 182, 0.1)',
    },
    logoContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#4361ee',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#4361ee',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 15,
        marginBottom: 24,
    },
    logoEmoji: {
        fontSize: 60,
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#fff',
        fontFamily: 'monospace',
        letterSpacing: 2,
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.5)',
        marginTop: 8,
        letterSpacing: 1,
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 48,
        gap: 12,
    },
    spinner: {
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    spinnerText: {
        fontSize: 24,
    },
    loadingText: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.7)',
    },
    progressContainer: {
        width: '60%',
        marginTop: 24,
    },
    progressBg: {
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#39ff14',
        borderRadius: 2,
    },
    tip: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.4)',
        marginTop: 48,
    },
    version: {
        position: 'absolute',
        bottom: 20,
        fontSize: 12,
        color: 'rgba(255,255,255,0.3)',
    },
});
