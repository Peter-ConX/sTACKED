import { useCallback } from 'react';
import { useScreenResource } from '@/hooks/useScreenResource';
import { marketService } from '@/services/market.service';
import { useAppStore } from '@/store';

export function useMarketData() {
  const region = useAppStore((s) => s.marketRegion);
  const fetcher = useCallback(() => marketService.fetchMarket(region), [region]);
  return useScreenResource(fetcher, [region]);
}
