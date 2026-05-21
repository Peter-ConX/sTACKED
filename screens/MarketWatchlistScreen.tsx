import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAppStore } from '@/store';
import { usStocks } from '@/services/data/mockData';
import { colors, typography, spacing } from '@/constants/theme';

export default function WatchlistScreen() {
  const isPremium = useAppStore((s) => s.user.isPremium);
  const watchlist = isPremium ? usStocks.slice(0, 3) : [];

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.title}>Watchlist</Text>

      {!isPremium ? (
        <EmptyState
          icon="bookmark-outline"
          title="Watchlist is Premium"
          message="Track your favorite stocks with alerts and AI insights."
          primaryAction={{ label: 'Unlock Premium', onPress: () => router.push('/profile/premium') }}
          tips={['NVDA', 'AAPL', 'DANGCEM are trending among students']}
        />
      ) : watchlist.length === 0 ? (
        <EmptyState
          icon="add-circle-outline"
          title="Your watchlist is empty"
          message="Add stocks from the Market tab to track them here."
          primaryAction={{ label: 'Browse Market', onPress: () => router.push('/(tabs)/market') }}
        />
      ) : (
        watchlist.map((s) => (
          <GlassCard key={s.symbol} onPress={() => router.push(`/market/${s.symbol}`)} style={styles.row}>
            <Text style={styles.name}>{s.name}</Text>
            <Text style={[styles.change, { color: s.changePercent >= 0 ? colors.success : colors.danger }]}>
              {s.changePercent >= 0 ? '+' : ''}{s.changePercent}%
            </Text>
          </GlassCard>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  row: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', justifyContent: 'space-between' },
  name: { ...typography.body, color: colors.text, fontWeight: '600' },
  change: { fontWeight: '700' },
});
