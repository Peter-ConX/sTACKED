import type { Ionicons } from '@expo/vector-icons';
import { ROUTES } from '@/constants/routes';

export interface TabConfigItem {
  name: string;
  route: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export const TAB_CONFIG: TabConfigItem[] = [
  { name: 'index', route: ROUTES.HOME, title: 'Home', icon: 'home' },
  { name: 'market', route: ROUTES.MARKET, title: 'Market', icon: 'trending-up' },
  { name: 'study', route: ROUTES.STUDY, title: 'Study', icon: 'book' },
  { name: 'quests', route: ROUTES.QUESTS, title: 'Quests', icon: 'flag' },
  { name: 'leaderboard', route: ROUTES.LEADERBOARD, title: 'Ranks', icon: 'trophy' },
  { name: 'profile', route: ROUTES.PROFILE, title: 'Profile', icon: 'person' },
];

export const STACK_SCREENS = [
  'finance/insights',
  'finance/transactions',
  'market/[symbol]',
  'market/watchlist',
  'market/news/[id]',
  'study/upload',
  'study/difficulty',
  'study/session',
  'study/materials',
  'study/quiz',
  'prayers/index',
  'community/index',
  'quests/[id]',
  'profile/achievements',
  'profile/settings',
  'profile/premium',
  'focus/start',
] as const;
