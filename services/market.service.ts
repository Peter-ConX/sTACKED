import type { MarketData, MarketRegion, NewsItem, StockItem } from '@/types';
import { apiRequest } from '@/services/api';
import { delay } from '@/utils/delay';
import { usStocks, ngStocks, marketNews, financeLearning } from '@/services/data/mockData';

export const marketService = {
  async fetchMarket(region: MarketRegion): Promise<MarketData> {
    const { data } = await apiRequest(async () => {
      await delay(500);
      return {
        stocks: region === 'us' ? usStocks : ngStocks,
        news: marketNews,
        learning: financeLearning,
      };
    });
    return data;
  },

  async fetchStock(symbol: string): Promise<StockItem | null> {
    const { data } = await apiRequest(async () => {
      await delay(300);
      const all = [...usStocks, ...ngStocks];
      return all.find((s) => s.symbol === symbol) ?? null;
    });
    return data;
  },

  async fetchNews(id: string): Promise<NewsItem | null> {
    const { data } = await apiRequest(async () => {
      await delay(200);
      return marketNews.find((n) => n.id === id) ?? null;
    });
    return data;
  },
};
