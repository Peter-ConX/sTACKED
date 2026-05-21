import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenShell } from '@/components/layouts/ScreenShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumLock } from '@/components/ui/PremiumLock';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import { useMarketData } from '@/features/market';
import { useAppRouter } from '@/hooks/useAppRouter';
import { colors, typography, spacing } from '@/constants/theme';

export default function MarketScreen() {
  const nav = useAppRouter();
  const region = useAppStore((s) => s.marketRegion);
  const setMarketRegion = useAppStore((s) => s.setMarketRegion);
  const isPremium = useAppStore((s) => s.user.isPremium);
  const { data, status, error, retry, refetch } = useMarketData();

  const stocks = data?.stocks ?? [];
  const marketNews = data?.news ?? [];
  const financeLearning = data?.learning ?? [];
  const gainers = stocks.filter((s) => s.changePercent > 0).slice(0, 3);
  const losers = stocks.filter((s) => s.changePercent < 0).slice(0, 3);

  return (
    <ScreenShell
      status={status}
      onRetry={retry}
      errorMessage={error ?? undefined}
      loadingMessage="Loading market data..."
      onRefresh={refetch}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Market</Text>
        <Pressable onPress={nav.toWatchlist}>
          <Ionicons name="bookmark-outline" size={24} color={colors.gold} />
        </Pressable>
      </View>

      <View style={styles.toggleRow}>
        <Pressable
          style={[styles.toggle, region === 'ng' && styles.toggleActive]}
          onPress={() => setMarketRegion('ng')}
        >
          <Text style={[styles.toggleText, region === 'ng' && styles.toggleTextActive]}>Nigerian</Text>
        </Pressable>
        <Pressable
          style={[styles.toggle, region === 'us' && styles.toggleActive]}
          onPress={() => setMarketRegion('us')}
        >
          <Text style={[styles.toggleText, region === 'us' && styles.toggleTextActive]}>US Stocks</Text>
        </Pressable>
      </View>

      <Text style={styles.section}>Financial News</Text>
      {marketNews.map((n) => (
        <GlassCard key={n.id} style={styles.newsCard} onPress={() => nav.toMarketNews(n.id)}>
          <Text style={styles.newsCat}>{n.category}</Text>
          <Text style={styles.newsTitle}>{n.title}</Text>
          <Text style={styles.newsMeta}>{n.source} · {n.time}</Text>
        </GlassCard>
      ))}

      <View style={styles.row2}>
        <View style={styles.half}>
          <Text style={styles.section}>Top Gainers</Text>
          {gainers.map((s) => (
            <Pressable key={s.symbol} onPress={() => nav.toMarketSymbol(s.symbol)}>
              <GlassCard style={styles.stockRow}>
                {isPremium ? (
                  <Text style={styles.stockName}>{s.name}</Text>
                ) : (
                  <Text style={styles.stockHidden}>●●●●●●</Text>
                )}
                <Text style={styles.symbol}>{isPremium ? s.symbol : '—'}</Text>
                <Text style={[styles.change, { color: colors.success }]}>
                  +{s.changePercent.toFixed(1)}%
                </Text>
              </GlassCard>
            </Pressable>
          ))}
        </View>
        <View style={styles.half}>
          <Text style={styles.section}>Top Losers</Text>
          {losers.map((s) => (
            <Pressable key={s.symbol} onPress={() => nav.toMarketSymbol(s.symbol)}>
              <GlassCard style={styles.stockRow}>
                {isPremium ? (
                  <Text style={styles.stockName}>{s.name}</Text>
                ) : (
                  <Text style={styles.stockHidden}>●●●●●●</Text>
                )}
                <Text style={styles.symbol}>{isPremium ? s.symbol : '—'}</Text>
                <Text style={[styles.change, { color: colors.danger }]}>
                  {s.changePercent.toFixed(1)}%
                </Text>
              </GlassCard>
            </Pressable>
          ))}
        </View>
      </View>

      {!isPremium && (
        <PremiumLock
          title="Premium Market Intelligence"
          description="Unlock company names, AI insights, predictions, and watchlists"
          onUnlock={nav.toPremium}
        >
          <GlassCard style={{ margin: spacing.md, minHeight: 140 }}>
            <Text style={styles.premiumPreview}>AI: NVDA momentum driven by data center demand...</Text>
          </GlassCard>
        </PremiumLock>
      )}

      <Text style={styles.section}>Finance Learning</Text>
      {financeLearning.map((c) => (
        <GlassCard key={c.id} style={styles.learnCard}>
          <Ionicons name="school" size={24} color={colors.gold} />
          <View style={styles.learnText}>
            <Text style={styles.learnTitle}>{c.title}</Text>
            <Text style={styles.learnMeta}>{c.level} · {c.duration}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textDim} />
        </GlassCard>
      ))}

      <GlowButton label="View Watchlist" onPress={nav.toWatchlist} variant="outline" style={styles.watchBtn} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, paddingTop: spacing.lg },
  title: { ...typography.hero, color: colors.text },
  toggleRow: { flexDirection: 'row', marginHorizontal: spacing.md, gap: 8, marginBottom: spacing.md },
  toggle: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: colors.navy600, alignItems: 'center' },
  toggleActive: { backgroundColor: colors.goldMuted, borderWidth: 1, borderColor: colors.gold },
  toggleText: { ...typography.body, color: colors.textMuted },
  toggleTextActive: { color: colors.gold, fontWeight: '600' },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginBottom: spacing.sm },
  newsCard: { marginHorizontal: spacing.md, marginBottom: spacing.sm },
  newsCat: { ...typography.micro, color: colors.gold },
  newsTitle: { ...typography.body, color: colors.text, fontWeight: '600', marginTop: 4 },
  newsMeta: { ...typography.micro, color: colors.textMuted, marginTop: 4 },
  row2: { flexDirection: 'row', paddingHorizontal: spacing.md, gap: spacing.sm },
  half: { flex: 1 },
  stockRow: { marginBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stockName: { ...typography.caption, color: colors.text, flex: 1 },
  stockHidden: { ...typography.caption, color: colors.textDim, flex: 1, letterSpacing: 2 },
  symbol: { ...typography.micro, color: colors.textMuted },
  change: { fontWeight: '700' },
  premiumPreview: { ...typography.body, color: colors.textMuted, padding: spacing.md },
  learnCard: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: 12 },
  learnText: { flex: 1 },
  learnTitle: { ...typography.body, color: colors.text, fontWeight: '600' },
  learnMeta: { ...typography.micro, color: colors.textMuted },
  watchBtn: { margin: spacing.md },
});
