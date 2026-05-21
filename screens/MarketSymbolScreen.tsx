import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ScreenShell } from '@/components/layouts/ScreenShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { PremiumLock } from '@/components/ui/PremiumLock';
import { useAppStore } from '@/store';
import { useStockDetail } from '@/features/market';
import { useAppRouter } from '@/hooks/useAppRouter';
import { colors, typography, spacing } from '@/constants/theme';

export default function MarketSymbolScreen() {
  const { symbol } = useLocalSearchParams<{ symbol: string }>();
  const nav = useAppRouter();
  const isPremium = useAppStore((s) => s.user.isPremium);
  const { data: stock, status, error, retry } = useStockDetail(symbol);

  if (status === 'empty' || (status === 'success' && !stock)) {
    return (
      <ScreenShell
        status="empty"
        empty={{
          icon: 'analytics-outline',
          title: 'Stock not found',
          message: 'This symbol may not exist or is unavailable.',
          primaryAction: { label: 'Back to Market', onPress: nav.toMarket },
        }}
      >
        <></>
      </ScreenShell>
    );
  }

  const positive = (stock?.changePercent ?? 0) >= 0;

  return (
    <ScreenShell status={status} onRetry={retry} errorMessage={error ?? undefined} loadingMessage="Loading stock...">
      <GlowButton label="← Back" onPress={nav.back} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.symbol}>{isPremium ? stock?.symbol : '●●●●'}</Text>
      <Text style={styles.name}>{isPremium ? stock?.name : 'Premium Required'}</Text>
      <Text style={styles.price}>{isPremium ? `$${stock?.price}` : '—'}</Text>
      <Text style={[styles.change, { color: positive ? colors.success : colors.danger }]}>
        {positive ? '+' : ''}{stock?.changePercent}% ({positive ? '+' : ''}{stock?.change})
      </Text>
      <GlassCard style={styles.card}>
        <Text style={styles.cardTitle}>Movement</Text>
        <Text style={styles.body}>
          {isPremium
            ? `${stock?.name} is ${positive ? 'gaining' : 'declining'} amid sector ${positive ? 'strength' : 'pressure'}.`
            : 'Upgrade to Premium to see why this stock moved and AI predictions.'}
        </Text>
      </GlassCard>
      {!isPremium && (
        <PremiumLock title="AI Market Analysis" description="Get smart predictions and alerts" onUnlock={nav.toPremium}>
          <GlassCard style={{ margin: spacing.md, minHeight: 100 }}>
            <Text style={styles.body}>Institutional buying detected...</Text>
          </GlassCard>
        </PremiumLock>
      )}
      <GlowButton label="Add to Watchlist" onPress={nav.toWatchlist} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  symbol: { ...typography.caption, color: colors.gold, paddingHorizontal: spacing.md },
  name: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  price: { fontSize: 40, fontWeight: '700', color: colors.text, paddingHorizontal: spacing.md },
  change: { ...typography.h3, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  card: { margin: spacing.md },
  cardTitle: { ...typography.h3, color: colors.text },
  body: { ...typography.body, color: colors.textMuted, marginTop: 8, lineHeight: 22 },
});
