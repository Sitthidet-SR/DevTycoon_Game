// Game Configuration - DevTycoon
// สูตรคำนวณและค่าคงที่ของเกม

export const GAME_CONFIG = {
    // Price multiplier per purchase (exponential growth)
    PRICE_MULTIPLIER: 1.15,

    // Auto-save interval (ms)
    AUTO_SAVE_INTERVAL: 10000,

    // Game tick interval (ms)
    GAME_TICK_INTERVAL: 1000,

    // Offline earnings cap (hours)
    MAX_OFFLINE_HOURS: 24,

    // Coffee bean reward interval (hours)
    COFFEE_BEAN_INTERVAL: 4,

    // Initial player stats
    INITIAL_STATE: {
        coins: 0,
        coffeeBeans: 0,
        clickPower: 1,
        totalClicks: 0,
        totalEarned: 0,
        lastSaveTimestamp: Date.now(),
    },
};

// Number formatting thresholds
export const NUMBER_SUFFIXES = [
    { value: 1e15, suffix: 'Q' },  // Quadrillion
    { value: 1e12, suffix: 'T' },  // Trillion
    { value: 1e9, suffix: 'B' },   // Billion
    { value: 1e6, suffix: 'M' },   // Million
    { value: 1e3, suffix: 'K' },   // Thousand
];
