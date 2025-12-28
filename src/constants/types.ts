// Type definitions for DevTycoon

export interface Unit {
    id: string;
    name: string;
    emoji: string;
    description: string;
    basePrice: number;
    baseIncome: number;
    tier: number;
}

export interface ClickUpgrade {
    id: string;
    name: string;
    emoji: string;
    description: string;
    price: number;
    clickBonus: number;
}

export interface OwnedUnit {
    id: string;
    count: number;
}

export interface OwnedUpgrade {
    id: string;
    purchased: boolean;
}

export type AchievementRequirementType =
    | 'clicks'
    | 'totalEarned'
    | 'totalUnits'
    | 'totalUpgrades'
    | 'prestige';

export interface Achievement {
    id: string;
    name: string;
    description: string;
    emoji: string;
    requirement: {
        type: AchievementRequirementType;
        value: number;
    };
    reward: {
        coins?: number;
        coffeeBeans?: number;
    };
}

export interface GameState {
    coins: number;
    coffeeBeans: number;
    clickPower: number;
    totalClicks: number;
    totalEarned: number;
    lastSaveTimestamp: number;
    ownedUnits: Record<string, number>;
    ownedUpgrades: Record<string, boolean>;
    // Prestige
    prestigeCount: number;
    devPoints: number;
    lifetimeEarnings: number;
    // Achievements
    unlockedAchievements: Record<string, boolean>;
}

export interface FloatingText {
    id: string;
    text: string;
    x: number;
    y: number;
}

