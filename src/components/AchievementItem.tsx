// AchievementItem - Single achievement display
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AchievementItemProps {
    emoji: string;
    name: string;
    description: string;
    unlocked: boolean;
    progress?: string;
}

export const AchievementItem: React.FC<AchievementItemProps> = ({
    emoji,
    name,
    description,
    unlocked,
    progress,
}) => {
    return (
        <View style={[styles.container, unlocked && styles.unlocked]}>
            <View style={[styles.emojiContainer, !unlocked && styles.locked]}>
                <Text style={styles.emoji}>{unlocked ? emoji : '🔒'}</Text>
            </View>
            <View style={styles.info}>
                <Text style={[styles.name, !unlocked && styles.lockedText]}>{name}</Text>
                <Text style={[styles.description, !unlocked && styles.lockedText]}>
                    {description}
                </Text>
                {progress && !unlocked && (
                    <Text style={styles.progress}>{progress}</Text>
                )}
            </View>
            {unlocked && <Text style={styles.checkmark}>✅</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(100,100,100,0.1)',
        marginHorizontal: 16,
        marginVertical: 4,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(100,100,100,0.2)',
    },
    unlocked: {
        backgroundColor: 'rgba(57, 255, 20, 0.1)',
        borderColor: 'rgba(57, 255, 20, 0.3)',
    },
    emojiContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    locked: {
        opacity: 0.5,
    },
    emoji: {
        fontSize: 24,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#fff',
    },
    lockedText: {
        color: 'rgba(255,255,255,0.4)',
    },
    description: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
        marginTop: 2,
    },
    progress: {
        fontSize: 11,
        color: '#4361ee',
        marginTop: 4,
    },
    checkmark: {
        fontSize: 18,
        marginLeft: 8,
    },
});
