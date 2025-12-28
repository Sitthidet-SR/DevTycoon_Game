// Sound Manager - Audio effects for the game
import { Audio } from 'expo-av';

type SoundType = 'click' | 'buy' | 'levelup' | 'error';

interface SoundMap {
    [key: string]: Audio.Sound | null;
}

class SoundManager {
    private sounds: SoundMap = {};
    private isLoaded = false;
    private isMuted = false;

    // Placeholder sound URLs (you can replace with actual sound files)
    private soundAssets: Record<SoundType, any> = {
        click: null, // Will use haptics as fallback
        buy: null,
        levelup: null,
        error: null,
    };

    async loadSounds() {
        if (this.isLoaded) return;

        try {
            // Configure audio mode
            await Audio.setAudioModeAsync({
                playsInSilentModeIOS: true,
                staysActiveInBackground: false,
                shouldDuckAndroid: true,
            });

            this.isLoaded = true;
            console.log('🔊 Sound system ready');
        } catch (error) {
            console.log('Sound loading skipped:', error);
        }
    }

    async playSound(type: SoundType): Promise<void> {
        if (this.isMuted) return;

        try {
            // For now, we'll just log - sounds can be added later
            // When you add sound files, uncomment and modify:
            // const { sound } = await Audio.Sound.createAsync(this.soundAssets[type]);
            // await sound.playAsync();
            // sound.setOnPlaybackStatusUpdate((status) => {
            //   if (status.isLoaded && status.didJustFinish) {
            //     sound.unloadAsync();
            //   }
            // });
            console.log(`🔊 Playing: ${type}`);
        } catch (error) {
            // Silently fail - sounds are optional
        }
    }

    toggleMute(): boolean {
        this.isMuted = !this.isMuted;
        return this.isMuted;
    }

    get muted(): boolean {
        return this.isMuted;
    }
}

export const soundManager = new SoundManager();
