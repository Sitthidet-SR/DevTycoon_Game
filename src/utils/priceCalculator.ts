// Price calculation utilities
import { GAME_CONFIG } from '../constants/gameConfig';

/**
 * Calculate the price of the nth item (0-indexed)
 * price = basePrice * (PRICE_MULTIPLIER ^ count)
 */
export const calculatePrice = (basePrice: number, currentCount: number): number => {
    return Math.floor(basePrice * Math.pow(GAME_CONFIG.PRICE_MULTIPLIER, currentCount));
};

/**
 * Calculate total price to buy multiple items
 */
export const calculateBulkPrice = (
    basePrice: number,
    currentCount: number,
    quantity: number
): number => {
    let total = 0;
    for (let i = 0; i < quantity; i++) {
        total += calculatePrice(basePrice, currentCount + i);
    }
    return total;
};

/**
 * Calculate how many items can be bought with given coins
 */
export const calculateMaxBuyable = (
    basePrice: number,
    currentCount: number,
    coins: number
): number => {
    let maxBuyable = 0;
    let totalCost = 0;

    while (true) {
        const nextPrice = calculatePrice(basePrice, currentCount + maxBuyable);
        if (totalCost + nextPrice > coins) break;
        totalCost += nextPrice;
        maxBuyable++;
    }

    return maxBuyable;
};
