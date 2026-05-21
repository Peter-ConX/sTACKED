import type { DashboardData } from '@/types';
import { apiRequest } from '@/services/api';
import { delay } from '@/utils/delay';
import { mockData } from '@/services/data/mockData';

export const dashboardService = {
  async fetch(): Promise<DashboardData> {
    const { data } = await apiRequest(async () => {
      await delay(600);
      return {
        user: mockData.user,
        finance: mockData.finance,
        daily: mockData.daily,
        quests: mockData.quests,
        prayer: mockData.prayer,
        leaderboard: mockData.leaderboard,
        achievements: mockData.achievements,
      };
    });
    return data;
  },
};
