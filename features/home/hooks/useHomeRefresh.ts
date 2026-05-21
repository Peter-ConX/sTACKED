import { useCallback, useState } from 'react';
import type { ScreenStatus } from '@/types/screen';
import { toApiError } from '@/services/api';
import { useAppStore } from '@/store';

export function useHomeRefresh() {
  const refreshDashboard = useAppStore((s) => s.refreshDashboard);
  const isRefreshing = useAppStore((s) => s.isRefreshing);
  const [status, setStatus] = useState<ScreenStatus>('success');
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      await refreshDashboard();
      setStatus('success');
    } catch (err) {
      const apiErr = toApiError(err);
      setError(apiErr.message);
      setStatus(apiErr.code === 'NETWORK_OFFLINE' ? 'offline' : 'error');
    }
  }, [refreshDashboard]);

  return { status: isRefreshing ? 'loading' : status, error, refresh, isRefreshing };
}
