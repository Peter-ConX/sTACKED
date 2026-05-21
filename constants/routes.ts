/**
 * Single source of truth for all route paths.
 * Used by navigation, linking, and router.push() calls.
 */
export const ROUTES = {
  ROOT: '/',
  ONBOARDING: '/onboarding',
  TABS: '/(tabs)',
  HOME: '/(tabs)',
  MARKET: '/(tabs)/market',
  STUDY: '/(tabs)/study',
  QUESTS: '/(tabs)/quests',
  LEADERBOARD: '/(tabs)/leaderboard',
  PROFILE: '/(tabs)/profile',

  FINANCE_INSIGHTS: '/finance/insights',
  FINANCE_TRANSACTIONS: '/finance/transactions',

  MARKET_SYMBOL: '/market/[symbol]',
  MARKET_WATCHLIST: '/market/watchlist',
  MARKET_NEWS: '/market/news/[id]',

  STUDY_UPLOAD: '/study/upload',
  STUDY_DIFFICULTY: '/study/difficulty',
  STUDY_SESSION: '/study/session',
  STUDY_MATERIALS: '/study/materials',
  STUDY_QUIZ: '/study/quiz',

  PRAYERS: '/prayers',
  COMMUNITY: '/community',
  QUEST_DETAIL: '/quests/[id]',
  FOCUS_START: '/focus/start',

  PROFILE_ACHIEVEMENTS: '/profile/achievements',
  PROFILE_SETTINGS: '/profile/settings',
  PROFILE_PREMIUM: '/profile/premium',
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

/** Build parameterized routes safely */
export const buildRoute = {
  marketSymbol: (symbol: string) => `/market/${symbol}` as const,
  marketNews: (id: string) => `/market/news/${id}` as const,
  questDetail: (id: string) => `/quests/${id}` as const,
  studyDifficulty: (materialId: string, title: string) =>
    ({ pathname: ROUTES.STUDY_DIFFICULTY, params: { materialId, title } }) as const,
  studySession: (materialId: string, difficulty: string, title: string) =>
    ({ pathname: ROUTES.STUDY_SESSION, params: { materialId, difficulty, title } }) as const,
  studyUpload: (type?: string) =>
    type ? ({ pathname: ROUTES.STUDY_UPLOAD, params: { type } }) : ROUTES.STUDY_UPLOAD,
};
