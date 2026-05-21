import { router } from 'expo-router';
import { ROUTES, buildRoute } from '@/constants/routes';

/**
 * Type-safe navigation helper — prevents dead routes and undefined paths.
 */
export function useAppRouter() {
  return {
    back: () => router.back(),
    replace: (href: string) => router.replace(href as never),
    push: (href: string) => router.push(href as never),

    toHome: () => router.push(ROUTES.HOME as never),
    toOnboarding: () => router.replace(ROUTES.ONBOARDING as never),
    toTabs: () => router.replace(ROUTES.TABS as never),

    toMarket: () => router.push(ROUTES.MARKET as never),
    toStudy: () => router.push(ROUTES.STUDY as never),
    toQuests: () => router.push(ROUTES.QUESTS as never),
    toLeaderboard: () => router.push(ROUTES.LEADERBOARD as never),
    toProfile: () => router.push(ROUTES.PROFILE as never),

    toFinanceInsights: () => router.push(ROUTES.FINANCE_INSIGHTS as never),
    toFinanceTransactions: () => router.push(ROUTES.FINANCE_TRANSACTIONS as never),

    toMarketSymbol: (symbol: string) => router.push(buildRoute.marketSymbol(symbol) as never),
    toMarketNews: (id: string) => router.push(buildRoute.marketNews(id) as never),
    toWatchlist: () => router.push(ROUTES.MARKET_WATCHLIST as never),

    toStudyUpload: (type?: string) => router.push(buildRoute.studyUpload(type) as never),
    toStudyDifficulty: (materialId: string, title: string) =>
      router.push(buildRoute.studyDifficulty(materialId, title) as never),
    toStudySession: (materialId: string, difficulty: string, title: string) =>
      router.push(buildRoute.studySession(materialId, difficulty, title) as never),
    toStudyMaterials: () => router.push(ROUTES.STUDY_MATERIALS as never),
    toStudyQuiz: () => router.push(ROUTES.STUDY_QUIZ as never),

    toPrayers: () => router.push(ROUTES.PRAYERS as never),
    toCommunity: () => router.push(ROUTES.COMMUNITY as never),
    toQuestDetail: (id: string) => router.push(buildRoute.questDetail(id) as never),
    toFocusStart: () => router.push(ROUTES.FOCUS_START as never),

    toAchievements: () => router.push(ROUTES.PROFILE_ACHIEVEMENTS as never),
    toSettings: () => router.push(ROUTES.PROFILE_SETTINGS as never),
    toPremium: () => router.push(ROUTES.PROFILE_PREMIUM as never),
  };
}
