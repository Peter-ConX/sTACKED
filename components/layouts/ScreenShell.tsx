import React from 'react';
import type { ScreenShellConfig } from '@/types/screen';
import { Screen } from '@/components/ui/Screen';
import { LoadingState } from '@/components/ui/LoadingState';
import { ErrorRetry } from '@/components/ui/ErrorRetry';
import { EmptyState } from '@/components/ui/EmptyState';

/**
 * Unified screen wrapper — loading, error, offline, empty, success.
 * Every screen should render content through this shell.
 */
export function ScreenShell({
  status,
  loadingMessage = 'Loading...',
  errorMessage,
  offlineMessage = 'You appear to be offline. Check your connection and retry.',
  empty,
  onRetry,
  children,
  scroll = true,
  onRefresh,
  refreshing,
}: ScreenShellConfig & {
  scroll?: boolean;
  onRefresh?: () => void;
  refreshing?: boolean;
}) {
  if (status === 'loading' || status === 'idle') {
    return (
      <Screen scroll={false}>
        <LoadingState message={loadingMessage} />
      </Screen>
    );
  }

  if (status === 'offline') {
    return (
      <Screen scroll={false}>
        <ErrorRetry onRetry={onRetry ?? (() => {})} message={offlineMessage} />
      </Screen>
    );
  }

  if (status === 'error') {
    return (
      <Screen scroll={false}>
        <ErrorRetry
          onRetry={onRetry ?? (() => {})}
          message={errorMessage ?? 'We could not load this screen. Please try again.'}
        />
      </Screen>
    );
  }

  if (status === 'empty' && empty) {
    return (
      <Screen scroll={scroll}>
        <EmptyState
          icon={empty.icon}
          title={empty.title}
          message={empty.message}
          primaryAction={empty.primaryAction}
          secondaryAction={empty.secondaryAction}
          tips={empty.tips}
        />
      </Screen>
    );
  }

  return (
    <Screen scroll={scroll} onRefresh={onRefresh} refreshing={refreshing}>
      {children}
    </Screen>
  );
}
