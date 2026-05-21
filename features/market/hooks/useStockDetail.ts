import { useCallback } from 'react';
import { useScreenResource } from '@/hooks/useScreenResource';
import { marketService } from '@/services/market.service';

export function useStockDetail(symbol: string | undefined) {
  const fetcher = useCallback(
    () => marketService.fetchStock(symbol ?? ''),
    [symbol]
  );
  const result = useScreenResource(fetcher, [symbol], {
    skip: !symbol,
    isEmpty: (data) => data === null,
  });
  return result;
}
