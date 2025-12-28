// Achievements - รายการ achievements ทั้งหมด
import { Achievement } from './types';

export const ACHIEVEMENTS: Achievement[] = [
    // Click milestones
    {
        id: 'first_click',
        name: 'Hello World',
        description: 'คลิกครั้งแรก',
        emoji: '👋',
        requirement: { type: 'clicks', value: 1 },
        reward: { coins: 10 },
    },
    {
        id: 'click_100',
        name: 'Finger Workout',
        description: 'คลิก 100 ครั้ง',
        emoji: '💪',
        requirement: { type: 'clicks', value: 100 },
        reward: { coins: 100 },
    },
    {
        id: 'click_1000',
        name: 'Carpal Tunnel',
        description: 'คลิก 1,000 ครั้ง',
        emoji: '🤚',
        requirement: { type: 'clicks', value: 1000 },
        reward: { coins: 1000, coffeeBeans: 1 },
    },
    {
        id: 'click_10000',
        name: 'Mechanical Fingers',
        description: 'คลิก 10,000 ครั้ง',
        emoji: '🦾',
        requirement: { type: 'clicks', value: 10000 },
        reward: { coins: 10000, coffeeBeans: 5 },
    },

    // Earning milestones
    {
        id: 'earn_1000',
        name: 'First Paycheck',
        description: 'หาเงินได้ $1,000',
        emoji: '💵',
        requirement: { type: 'totalEarned', value: 1000 },
        reward: { coins: 100 },
    },
    {
        id: 'earn_1m',
        name: 'Millionaire',
        description: 'หาเงินได้ $1M',
        emoji: '💰',
        requirement: { type: 'totalEarned', value: 1000000 },
        reward: { coins: 10000, coffeeBeans: 2 },
    },
    {
        id: 'earn_1b',
        name: 'Billionaire',
        description: 'หาเงินได้ $1B',
        emoji: '🤑',
        requirement: { type: 'totalEarned', value: 1000000000 },
        reward: { coins: 1000000, coffeeBeans: 5 },
    },
    {
        id: 'earn_1t',
        name: 'Trillionaire',
        description: 'หาเงินได้ $1T',
        emoji: '👑',
        requirement: { type: 'totalEarned', value: 1000000000000 },
        reward: { coins: 100000000, coffeeBeans: 10 },
    },

    // Unit milestones
    {
        id: 'first_hire',
        name: 'First Hire',
        description: 'จ้างพนักงานคนแรก',
        emoji: '🤝',
        requirement: { type: 'totalUnits', value: 1 },
        reward: { coins: 50 },
    },
    {
        id: 'team_10',
        name: 'Growing Team',
        description: 'มี 10 units',
        emoji: '👥',
        requirement: { type: 'totalUnits', value: 10 },
        reward: { coins: 500, coffeeBeans: 1 },
    },
    {
        id: 'team_50',
        name: 'Big Company',
        description: 'มี 50 units',
        emoji: '🏢',
        requirement: { type: 'totalUnits', value: 50 },
        reward: { coins: 5000, coffeeBeans: 3 },
    },
    {
        id: 'team_100',
        name: 'Tech Giant',
        description: 'มี 100 units',
        emoji: '🌍',
        requirement: { type: 'totalUnits', value: 100 },
        reward: { coins: 50000, coffeeBeans: 5 },
    },

    // Special achievements
    {
        id: 'first_upgrade',
        name: 'Power Up',
        description: 'ซื้อ upgrade แรก',
        emoji: '⬆️',
        requirement: { type: 'totalUpgrades', value: 1 },
        reward: { coins: 200, coffeeBeans: 1 },
    },
    {
        id: 'all_upgrades',
        name: 'Fully Upgraded',
        description: 'ซื้อ upgrade ครบทุกอัน',
        emoji: '🎯',
        requirement: { type: 'totalUpgrades', value: 8 },
        reward: { coins: 10000000, coffeeBeans: 10 },
    },
    {
        id: 'first_prestige',
        name: 'New Beginning',
        description: 'Prestige ครั้งแรก',
        emoji: '🔄',
        requirement: { type: 'prestige', value: 1 },
        reward: { coffeeBeans: 20 },
    },
];
