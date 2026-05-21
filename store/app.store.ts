import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  UserProfile,
  FinanceSummary,
  StudyMaterial,
  Quest,
  PrayerTracker,
  DailyTracker,
  LeaderboardEntry,
  Achievement,
  MarketRegion,
  LeaderboardPrivacy,
  StudyDifficulty,
  LeaderboardCategory,
} from '@/types';
import { mockData } from '@/services/data/mockData';
import { dashboardService } from '@/services/dashboard.service';

export interface AppState {
  onboardingComplete: boolean;
  isHydrated: boolean;
  isRefreshing: boolean;
  user: UserProfile;
  finance: FinanceSummary;
  materials: StudyMaterial[];
  quests: Quest[];
  prayer: PrayerTracker;
  daily: DailyTracker;
  marketRegion: MarketRegion;
  leaderboardType: LeaderboardCategory;
  academicLeaderboard: LeaderboardEntry[];
  achievements: Achievement[];
  studySessionsCount: number;
  lastDifficulty?: StudyDifficulty;

  setHydrated: (v: boolean) => void;
  setOnboardingComplete: (v: boolean) => void;
  setLeaderboardPrivacy: (p: LeaderboardPrivacy) => void;
  setMarketRegion: (r: MarketRegion) => void;
  setLeaderboardType: (t: LeaderboardCategory) => void;
  addMaterial: (m: StudyMaterial) => void;
  completeQuest: (id: string) => void;
  updateQuestProgress: (id: string, progress: number) => void;
  addXp: (amount: number) => void;
  addTransaction: () => void;
  uploadFirstNote: () => void;
  incrementStudySessions: () => void;
  refreshDashboard: () => Promise<void>;
  resetOnboarding: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      onboardingComplete: false,
      isHydrated: false,
      isRefreshing: false,
      user: mockData.user,
      finance: mockData.finance,
      materials: [],
      quests: mockData.quests,
      prayer: mockData.prayer,
      daily: mockData.daily,
      marketRegion: 'us',
      leaderboardType: 'academic',
      academicLeaderboard: mockData.leaderboard,
      achievements: mockData.achievements,
      studySessionsCount: 0,

      setHydrated: (v) => set({ isHydrated: v }),
      setOnboardingComplete: (v) => set({ onboardingComplete: v }),
      setLeaderboardPrivacy: (p) => set((s) => ({ user: { ...s.user, leaderboardPrivacy: p } })),
      setMarketRegion: (r) => set({ marketRegion: r }),
      setLeaderboardType: (t) => set({ leaderboardType: t }),

      addMaterial: (m) =>
        set((s) => ({
          materials: [m, ...s.materials],
          user: { ...s.user, xp: s.user.xp + 50 },
        })),

      completeQuest: (id) =>
        set((s) => {
          const quest = s.quests.find((q) => q.id === id);
          if (!quest || quest.completed) return s;
          return {
            quests: s.quests.map((q) =>
              q.id === id ? { ...q, completed: true, progress: q.target } : q
            ),
            user: {
              ...s.user,
              xp: s.user.xp + quest.xpReward,
              coins: s.user.coins + quest.coinReward,
            },
          };
        }),

      updateQuestProgress: (id, progress) =>
        set((s) => ({
          quests: s.quests.map((q) =>
            q.id === id
              ? { ...q, progress: Math.min(progress, q.target), completed: progress >= q.target }
              : q
          ),
        })),

      addXp: (amount) =>
        set((s) => {
          let xp = s.user.xp + amount;
          let level = s.user.level;
          let xpToNext = s.user.xpToNext;
          while (xp >= xpToNext) {
            xp -= xpToNext;
            level += 1;
            xpToNext = Math.floor(xpToNext * 1.2);
          }
          return { user: { ...s.user, xp, level, xpToNext } };
        }),

      addTransaction: () =>
        set((s) => ({
          finance: { ...s.finance, hasTransactions: true, spent: s.finance.spent + 25 },
        })),

      uploadFirstNote: () =>
        set((s) => ({
          materials:
            s.materials.length > 0
              ? s.materials
              : [{
                  id: 'demo-1',
                  title: 'Introduction to Economics',
                  type: 'textbook',
                  uploadedAt: new Date().toISOString(),
                  progress: 0,
                  xpEarned: 0,
                }],
        })),

      incrementStudySessions: () =>
        set((s) => ({ studySessionsCount: s.studySessionsCount + 1 })),

      refreshDashboard: async () => {
        set({ isRefreshing: true });
        try {
          const data = await dashboardService.fetch();
          set({
            isRefreshing: false,
            quests: data.quests.map((q) => {
              const existing = get().quests.find((e) => e.id === q.id);
              return existing ?? q;
            }),
            daily: data.daily,
            prayer: data.prayer,
          });
        } catch {
          set({ isRefreshing: false });
          throw new Error('Failed to refresh dashboard');
        }
      },

      resetOnboarding: () =>
        set({
          onboardingComplete: false,
          materials: [],
          user: { ...mockData.user, leaderboardPrivacy: 'public' },
        }),
    }),
    {
      name: 'stackd-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        onboardingComplete: s.onboardingComplete,
        user: s.user,
        materials: s.materials,
        quests: s.quests,
        finance: s.finance,
        achievements: s.achievements,
        studySessionsCount: s.studySessionsCount,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
