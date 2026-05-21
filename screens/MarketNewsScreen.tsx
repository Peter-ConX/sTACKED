import React, { useCallback } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ScreenShell } from '@/components/layouts/ScreenShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useScreenResource } from '@/hooks/useScreenResource';
import { marketService } from '@/services/market.service';
import { useAppRouter } from '@/hooks/useAppRouter';
import { colors, typography, spacing } from '@/constants/theme';

export default function MarketNewsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const nav = useAppRouter();
  const fetcher = useCallback(() => marketService.fetchNews(id ?? ''), [id]);
  const { data: article, status, error, retry } = useScreenResource(fetcher, [id], {
    skip: !id,
    isEmpty: (d) => d === null,
  });

  if (status === 'empty' || (status === 'success' && !article)) {
    return (
      <ScreenShell
        status="empty"
        empty={{
          icon: 'newspaper-outline',
          title: 'Article not found',
          message: 'This news item may have been removed.',
          primaryAction: { label: 'Back to Market', onPress: nav.toMarket },
        }}
      >
        <></>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell status={status} onRetry={retry} errorMessage={error ?? undefined} loadingMessage="Loading article...">
      <GlowButton label="← Back" onPress={nav.back} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.cat}>{article?.category}</Text>
      <Text style={styles.title}>{article?.title}</Text>
      <Text style={styles.meta}>{article?.source} · {article?.time}</Text>
      <GlassCard style={styles.body}>
        <Text style={styles.summary}>{article?.summary}</Text>
        <Text style={styles.full}>
          Markets responded positively to recent earnings reports, with technology and banking sectors leading gains.
        </Text>
      </GlassCard>
      <GlowButton label="Related Stocks" onPress={nav.toMarket} variant="outline" />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  cat: { ...typography.micro, color: colors.gold, paddingHorizontal: spacing.md },
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md, marginTop: 4 },
  meta: { ...typography.caption, color: colors.textMuted, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  body: { margin: spacing.md },
  summary: { ...typography.h3, color: colors.text, lineHeight: 26 },
  full: { ...typography.body, color: colors.textMuted, marginTop: spacing.md, lineHeight: 24 },
});
