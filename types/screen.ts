import type { ReactNode } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type ScreenStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'error'
  | 'offline'
  | 'empty';

export interface EmptyStateConfig {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
  primaryAction?: { label: string; onPress: () => void };
  secondaryAction?: { label: string; onPress: () => void };
  tips?: string[];
}

export interface ScreenShellConfig {
  status: ScreenStatus;
  loadingMessage?: string;
  errorMessage?: string;
  offlineMessage?: string;
  empty?: EmptyStateConfig;
  onRetry?: () => void;
  children: ReactNode;
}
