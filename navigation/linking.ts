import { ROUTES } from '@/constants/routes';

/**
 * Deep linking configuration for Expo Router / React Navigation.
 */
export const linkingConfig = {
  prefixes: ['stackd://', 'https://stackd.app'],
  config: {
    screens: {
      index: ROUTES.ROOT,
      onboarding: ROUTES.ONBOARDING,
      '(tabs)': {
        screens: {
          index: '',
          market: 'market',
          study: 'study',
          quests: 'quests',
          leaderboard: 'leaderboard',
          profile: 'profile',
        },
      },
      'finance/insights': 'finance',
      'finance/transactions': 'finance/transactions',
      'market/[symbol]': 'market/:symbol',
      'market/watchlist': 'market/watchlist',
      'market/news/[id]': 'news/:id',
      'study/upload': 'study/upload',
      'study/difficulty': 'study/difficulty',
      'study/session': 'study/session',
      'study/materials': 'study/materials',
      'study/quiz': 'study/quiz',
      'prayers/index': 'prayers',
      'community/index': 'community',
      'quests/[id]': 'quests/:id',
      'profile/achievements': 'profile/achievements',
      'profile/settings': 'profile/settings',
      'profile/premium': 'profile/premium',
      'focus/start': 'focus',
    },
  },
};
