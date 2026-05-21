import { useAppStore } from './app.store';

export const useUser = () => useAppStore((s) => s.user);
export const useFinance = () => useAppStore((s) => s.finance);
export const useMaterials = () => useAppStore((s) => s.materials);
export const useQuests = () => useAppStore((s) => s.quests);
export const useIsNewUser = () =>
  useAppStore((s) => s.materials.length === 0 && !s.finance.hasTransactions);
export const useOnboardingComplete = () => useAppStore((s) => s.onboardingComplete);
export const useIsHydrated = () => useAppStore((s) => s.isHydrated);
