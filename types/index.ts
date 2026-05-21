export * from './api';
export * from './navigation';
export * from './screen';

export type LeaderboardPrivacy = 'public' | 'friends' | 'private';
export type StudyDifficulty = 'easy' | 'medium' | 'hard' | 'extreme';
export type MarketRegion = 'us' | 'ng';
export type MaterialType = 'pdf' | 'slides' | 'textbook' | 'handwritten' | 'exam';
export type LeaderboardCategory = 'academic' | 'finance' | 'prayer' | 'study' | 'university';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  level: number;
  xp: number;
  xpToNext: number;
  coins: number;
  streak: number;
  rankPercentile: number;
  isPremium: boolean;
  leaderboardPrivacy: LeaderboardPrivacy;
  avatarUrl?: string;
  university?: string;
}

export interface FinanceSummary {
  spent: number;
  income: number;
  balance: number;
  trend: number[];
  hasTransactions: boolean;
}

export interface StockItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  region: MarketRegion;
  logo?: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  type: MaterialType;
  uploadedAt: string;
  progress: number;
  xpEarned: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  coinReward: number;
  progress: number;
  target: number;
  completed: boolean;
  category: 'study' | 'pray' | 'read' | 'finance' | 'quiz';
}

export interface PrayerTracker {
  completed: number;
  target: number;
  streak: number;
}

export interface DailyTracker {
  prayers: { current: number; target: number };
  studyHours: { current: number; target: number };
  readingPages: { current: number; target: number };
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar?: string;
  score: number;
  rank: number;
  university?: string;
  badge?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  time: string;
  category: string;
}

export interface FinanceLearningCard {
  id: string;
  title: string;
  duration: string;
  level: string;
}

export interface DashboardData {
  user: UserProfile;
  finance: FinanceSummary;
  daily: DailyTracker;
  quests: Quest[];
  prayer: PrayerTracker;
  leaderboard: LeaderboardEntry[];
  achievements: Achievement[];
}

export interface MarketData {
  stocks: StockItem[];
  news: NewsItem[];
  learning: FinanceLearningCard[];
}
