// Number formatting utilities
import { NUMBER_SUFFIXES } from '../constants/gameConfig';

/**
 * Format large numbers to readable format
 * 1500 -> "1.5K"
 * 1500000 -> "1.5M"
 * 1500000000 -> "1.5B"
 */
export const formatNumber = (num: number): string => {
    if (num < 1000) {
        return num % 1 === 0 ? num.toString() : num.toFixed(1);
    }

    for (const { value, suffix } of NUMBER_SUFFIXES) {
        if (num >= value) {
            const formatted = (num / value).toFixed(2);
            // Remove trailing zeros
            const cleaned = parseFloat(formatted).toString();
            return `${cleaned}${suffix}`;
        }
    }

    return num.toFixed(0);
};

/**
 * Format as currency with $ symbol
 */
export const formatCurrency = (num: number): string => {
    return `$${formatNumber(num)}`;
};

/**
 * Format income per second
 */
export const formatIncome = (num: number): string => {
    return `${formatNumber(num)}/s`;
};
