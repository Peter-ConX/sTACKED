import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

export default function FinanceInsights() {
  const finance = useAppStore((s) => s.finance);

  return (
    <Screen>
      <PressableBack />
      <Text style={styles.title}>Finance Insights</Text>
      <GlassCard glow style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Net Balance</Text>
        <Text style={styles.balance}>${finance.balance.toFixed(2)}</Text>
        <View style={styles.row}>
          <View><Text style={styles.miniLabel}>Spent</Text><Text style={styles.spent}>-${finance.spent.toFixed(2)}</Text></View>
          <View><Text style={styles.miniLabel}>Income</Text><Text style={styles.income}>+${finance.income.toFixed(0)}</Text></View>
        </View>
      </GlassCard>
      <Text style={styles.section}>This Month Trend</Text>
      <GlassCard style={styles.chart}>
        <View style={styles.bars}>
          {finance.trend.map((v, i) => (
            <View key={i} style={[styles.bar, { height: (v / 600) * 100 }]} />
          ))}
        </View>
        <Text style={styles.chartHint}>Spending trend over 7 weeks</Text>
      </GlassCard>
      <Text style={styles.section}>Smart Tips</Text>
      <GlassCard><Text style={styles.tip}>You're 12% under budget this month. Consider investing the surplus.</Text></GlassCard>
      <GlassCard><Text style={styles.tip}>Largest category: Food & Dining ($142)</Text></GlassCard>
      <GlowButton label="View Transactions" onPress={() => router.push('/finance/transactions')} />
      <GlowButton label="Add Expense" onPress={() => router.push('/finance/transactions')} variant="outline" />
    </Screen>
  );
}

function PressableBack() {
  return (
    <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ alignSelf: 'flex-start', margin: spacing.md }} />
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  balanceCard: { margin: spacing.md },
  balanceLabel: { ...typography.caption, color: colors.gold },
  balance: { ...typography.hero, color: colors.text, fontSize: 36 },
  row: { flexDirection: 'row', gap: 32, marginTop: spacing.md },
  miniLabel: { ...typography.micro, color: colors.textMuted },
  spent: { color: colors.danger, fontWeight: '700', fontSize: 18 },
  income: { color: colors.success, fontWeight: '700', fontSize: 18 },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginBottom: spacing.sm },
  chart: { marginHorizontal: spacing.md, marginBottom: spacing.md, height: 140 },
  bars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 100, gap: 6 },
  bar: { flex: 1, backgroundColor: colors.gold, borderRadius: 4, minHeight: 8 },
  chartHint: { ...typography.micro, color: colors.textMuted, marginTop: 8 },
  tip: { ...typography.body, color: colors.textMuted, lineHeight: 22 },
});
