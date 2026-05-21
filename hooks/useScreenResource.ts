import { useCallback, useEffect, useRef, useState } from 'react';
import type { ScreenStatus } from '@/types/screen';
import { isApiError, toApiError } from '@/services/api';
import { useNetworkStatus } from './useNetworkStatus';

interface UseScreenResourceOptions {
  /** Skip initial fetch */
  skip?: boolean;
  /** Treat empty array/object as empty state */
  isEmpty?: (data: unknown) => boolean;
}

interface UseScreenResourceResult<T> {
  data: T | null;
  status: ScreenStatus;
  error: string | null;
  retry: () => void;
  refetch: () => Promise<void>;
}

/**
 * Unified screen data hook — maps API results to loading/error/offline/empty/success.
 */
export function useScreenResource<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = [],
  options: UseScreenResourceOptions = {}
): UseScreenResourceResult<T> {
  const { skip = false, isEmpty } = options;
  const { isOnline, checkConnectivity } = useNetworkStatus();
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<ScreenStatus>(skip ? 'idle' : 'loading');
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(true);

  const refetch = useCallback(async () => {
    if (!isOnline) {
      const online = await checkConnectivity();
      if (!online) {
        setStatus('offline');
        setError('You appear to be offline.');
        return;
      }
    }

    setStatus('loading');
    setError(null);

    try {
      const result = await fetcher();
      if (!mounted.current) return;

      if (isEmpty?.(result)) {
        setData(result);
        setStatus('empty');
      } else {
        setData(result);
        setStatus('success');
      }
    } catch (err) {
      if (!mounted.current) return;
      const apiErr = toApiError(err);
      setError(apiErr.message);
      if (isApiError(err) && err.code === 'NETWORK_OFFLINE') {
        setStatus('offline');
      } else {
        setStatus('error');
      }
    }
  }, [fetcher, isOnline, checkConnectivity, isEmpty]);

  useEffect(() => {
    mounted.current = true;
    if (!skip) refetch();
    return () => {
      mounted.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, skip]);

  const retry = useCallback(() => {
    refetch();
  }, [refetch]);

  return { data, status, error, retry, refetch };
}
