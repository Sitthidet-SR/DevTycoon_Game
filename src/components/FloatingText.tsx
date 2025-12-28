// FloatingText - Animated +$ text that floats up
import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet, View } from 'react-native';

interface FloatingTextProps {
    text: string;
    x: number;
    y: number;
    onComplete: () => void;
}

export const FloatingText: React.FC<FloatingTextProps> = ({ text, x, y, onComplete }) => {
    const opacity = useRef(new Animated.Value(1)).current;
    const translateY = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(0.5)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: -80,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(scale, {
                toValue: 1,
                friction: 4,
                useNativeDriver: true,
            }),
        ]).start(onComplete);
    }, []);

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    left: x - 50,
                    top: y - 20,
                    opacity,
                    transform: [{ translateY }, { scale }],
                },
            ]}
            pointerEvents="none"
        >
            <Text style={styles.text}>{text}</Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        width: 100,
        alignItems: 'center',
        zIndex: 1000,
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#39ff14',
        fontFamily: 'monospace',
        textShadowColor: 'rgba(57, 255, 20, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
});
