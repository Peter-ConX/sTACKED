import type { ROUTES } from '@/constants/routes';

export type TabRoute =
  | typeof ROUTES.HOME
  | typeof ROUTES.MARKET
  | typeof ROUTES.STUDY
  | typeof ROUTES.QUESTS
  | typeof ROUTES.LEADERBOARD
  | typeof ROUTES.PROFILE;

export type StackParamList = {
  index: undefined;
  onboarding: undefined;
  '(tabs)': undefined;
  'finance/insights': undefined;
  'finance/transactions': undefined;
  'market/[symbol]': { symbol: string };
  'market/watchlist': undefined;
  'market/news/[id]': { id: string };
  'study/upload': { type?: string };
  'study/difficulty': { materialId: string; title: string };
  'study/session': { materialId: string; difficulty: string; title: string };
  'study/materials': undefined;
  'study/quiz': undefined;
  'prayers/index': undefined;
  'community/index': undefined;
  'quests/[id]': { id: string };
  'profile/achievements': undefined;
  'profile/settings': undefined;
  'profile/premium': undefined;
  'focus/start': undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends StackParamList {}
  }
}
