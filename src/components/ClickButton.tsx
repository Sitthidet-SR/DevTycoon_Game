// ClickButton - Main click button with press animation
import React, { useRef } from 'react';
import {
    Text,
    StyleSheet,
    Animated,
    View,
    Pressable,
} from 'react-native';

interface ClickButtonProps {
    clickPower: number;
    onPress: () => void;
}

export const ClickButton: React.FC<ClickButtonProps> = ({ clickPower, onPress }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.85,
            useNativeDriver: true,
            speed: 50,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            tension: 100,
            useNativeDriver: true,
        }).start();
    };

    return (
        <View style={styles.container}>
            <Pressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
            >
                <Animated.View style={[styles.button, { transform: [{ scale: scaleAnim }] }]}>
                    <Text style={styles.emoji}>💻</Text>
                    <Text style={styles.text}>CODE!</Text>
                    <Text style={styles.power}>+${clickPower}/click</Text>
                </Animated.View>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
    },
    button: {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: '#4361ee',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#4361ee',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 12,
        borderWidth: 4,
        borderColor: '#5a7bff',
    },
    emoji: {
        fontSize: 48,
    },
    text: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 8,
        fontFamily: 'monospace',
    },
    power: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        marginTop: 4,
    },
});
