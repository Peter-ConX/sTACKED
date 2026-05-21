import React, { useEffect } from 'react';
import { ErrorBoundary } from '@/components/boundaries/ErrorBoundary';
import { networkService } from '@/services/api';
import { useAppStore } from '@/store';

interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const setHydrated = useAppStore((s) => s.setHydrated);

  useEffect(() => {
    networkService.checkConnectivity();
    const unsub = networkService.subscribe(() => {});
    return unsub;
  }, []);

  useEffect(() => {
    const unsub = useAppStore.persist.onFinishHydration(() => setHydrated(true));
    if (useAppStore.persist.hasHydrated()) setHydrated(true);
    return unsub;
  }, [setHydrated]);

  return <ErrorBoundary fallbackTitle="STACKD encountered an error">{children}</ErrorBoundary>;
}
