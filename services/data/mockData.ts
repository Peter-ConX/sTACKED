import type { UserProfile, FinanceSummary, Quest, PrayerTracker, DailyTracker, LeaderboardEntry, Achievement } from '@/types';

export const mockData = {
  user: {
    id: '1',
    name: 'David',
    email: 'david@stackd.app',
    level: 12,
    xp: 780,
    xpToNext: 1000,
    coins: 2450,
    streak: 18,
    rankPercentile: 8,
    isPremium: false,
    leaderboardPrivacy: 'public' as const,
    university: 'University of Lagos',
  } satisfies UserProfile,

  finance: {
    spent: 320.5,
    income: 1250,
    balance: 929.5,
    trend: [420, 380, 510, 460, 320, 290, 320.5],
    hasTransactions: true,
  } satisfies FinanceSummary,

  quests: [
    { id: 'q1', title: 'Study 30 minutes', description: 'Complete a focused study session', icon: 'book', xpReward: 120, coinReward: 50, progress: 20, target: 30, completed: false, category: 'study' as const },
    { id: 'q2', title: 'Morning prayers', description: 'Complete your daily prayer routine', icon: 'heart', xpReward: 80, coinReward: 30, progress: 1, target: 2, completed: false, category: 'pray' as const },
    { id: 'q3', title: 'Read 15 pages', description: 'Progress through your current book', icon: 'library', xpReward: 90, coinReward: 40, progress: 12, target: 15, completed: false, category: 'read' as const },
    { id: 'q4', title: 'Log an expense', description: 'Track spending to grow Finance XP', icon: 'wallet', xpReward: 60, coinReward: 25, progress: 0, target: 1, completed: false, category: 'finance' as const },
    { id: 'q5', title: 'Complete a quiz', description: 'Finish an AI-generated practice quiz', icon: 'help-circle', xpReward: 150, coinReward: 75, progress: 0, target: 1, completed: false, category: 'quiz' as const },
  ] satisfies Quest[],

  prayer: { completed: 1, target: 2, streak: 14 } satisfies PrayerTracker,
  daily: {
    prayers: { current: 1, target: 2 },
    studyHours: { current: 3.5, target: 5 },
    readingPages: { current: 20, target: 30 },
  } satisfies DailyTracker,

  leaderboard: [
    { id: '1', name: 'Amara O.', score: 12450, rank: 1, university: 'UNILAG', badge: 'crown' },
    { id: '2', name: 'James K.', score: 11820, rank: 2, university: 'OAU' },
    { id: '3', name: 'Chioma E.', score: 10900, rank: 3, university: 'UNN' },
    { id: '4', name: 'David', score: 9850, rank: 4, university: 'UNILAG', badge: 'you' },
    { id: '5', name: 'Tunde A.', score: 9200, rank: 5, university: 'UI' },
    { id: '6', name: 'Fatima B.', score: 8750, rank: 6 },
    { id: '7', name: 'Emeka N.', score: 8100, rank: 7 },
    { id: '8', name: 'Sarah M.', score: 7650, rank: 8 },
  ] satisfies LeaderboardEntry[],

  achievements: [
    { id: 'a1', title: 'First Steps', description: 'Complete onboarding', icon: 'footsteps', unlocked: true, unlockedAt: '2025-01-10' },
    { id: 'a2', title: 'Streak Master', description: '7-day streak', icon: 'flame', unlocked: true, unlockedAt: '2025-02-01' },
    { id: 'a3', title: 'Scholar', description: 'Upload 5 study materials', icon: 'school', unlocked: false },
    { id: 'a4', title: 'Wise Steward', description: 'Track 30 expenses', icon: 'trending-up', unlocked: false },
    { id: 'a5', title: 'Faithful', description: '30-day prayer streak', icon: 'heart', unlocked: false },
    { id: 'a6', title: 'Market Maven', description: 'Add 10 stocks to watchlist', icon: 'analytics', unlocked: false },
  ] satisfies Achievement[],
};

export const usStocks = [
  { symbol: 'NVDA', name: 'NVIDIA', price: 892.5, change: 24.3, changePercent: 2.8, region: 'us' as const },
  { symbol: 'TSLA', name: 'Tesla', price: 248.2, change: 8.1, changePercent: 3.4, region: 'us' as const },
  { symbol: 'AAPL', name: 'Apple', price: 198.4, change: 2.1, changePercent: 1.1, region: 'us' as const },
  { symbol: 'NFLX', name: 'Netflix', price: 612.0, change: -18.4, changePercent: -2.9, region: 'us' as const },
  { symbol: 'META', name: 'Meta', price: 521.3, change: -12.2, changePercent: -2.3, region: 'us' as const },
  { symbol: 'AMZN', name: 'Amazon', price: 178.9, change: -4.5, changePercent: -2.5, region: 'us' as const },
];

export const ngStocks = [
  { symbol: 'DANGCEM', name: 'Dangote Cement', price: 285.0, change: 8.5, changePercent: 3.1, region: 'ng' as const },
  { symbol: 'GTCO', name: 'GTCo', price: 42.5, change: 1.2, changePercent: 2.9, region: 'ng' as const },
  { symbol: 'MTNN', name: 'MTN Nigeria', price: 215.0, change: 4.0, changePercent: 1.9, region: 'ng' as const },
  { symbol: 'ZENITHBANK', name: 'Zenith Bank', price: 38.2, change: -0.8, changePercent: -2.1, region: 'ng' as const },
  { symbol: 'BUACEMENT', name: 'BUA Cement', price: 98.5, change: -2.3, changePercent: -2.3, region: 'ng' as const },
];

export const marketNews = [
  { id: 'n1', title: 'Tech rally continues as AI stocks surge', summary: 'Major indices hit new highs amid strong earnings.', source: 'MarketWatch', time: '2h ago', category: 'US Markets' },
  { id: 'n2', title: 'NGX All-Share Index gains 0.8%', summary: 'Banking sector leads Nigerian market recovery.', source: 'Nairametrics', time: '4h ago', category: 'Nigerian Markets' },
  { id: 'n3', title: 'Fed signals cautious rate approach', summary: 'Investors weigh inflation data against growth.', source: 'Bloomberg', time: '6h ago', category: 'Global' },
  { id: 'n4', title: 'Oil prices stabilize ahead of OPEC meeting', summary: 'Energy stocks show mixed performance.', source: 'Reuters', time: '8h ago', category: 'Commodities' },
];

export const financeLearning = [
  { id: 'fl1', title: 'Understanding P/E Ratios', duration: '5 min', level: 'Beginner' },
  { id: 'fl2', title: 'Building Your First Portfolio', duration: '8 min', level: 'Intermediate' },
  { id: 'fl3', title: 'NGX vs NYSE: Key Differences', duration: '6 min', level: 'Beginner' },
];
