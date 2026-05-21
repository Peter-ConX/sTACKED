import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { DynamicSky } from '@/components/sky/DynamicSky';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { ScreenShell } from '@/components/layouts/ScreenShell';
import { useAppStore } from '@/store';
import { useHomeRefresh } from '@/features/home';
import { useAppRouter } from '@/hooks/useAppRouter';
import { ROUTES } from '@/constants/routes';
import { getGreeting, getMotivationalQuote } from '@/utils/timeOfDay';
import { colors, typography, spacing, radius } from '@/constants/theme';

const ECOSYSTEM = [
  { icon: 'wallet', label: 'Finance', route: ROUTES.FINANCE_INSIGHTS },
  { icon: 'trending-up', label: 'Stocks', route: ROUTES.MARKET },
  { icon: 'book', label: 'Study', route: ROUTES.STUDY },
  { icon: 'heart', label: 'Prayers', route: ROUTES.PRAYERS },
  { icon: 'flag', label: 'Quests', route: ROUTES.QUESTS },
  { icon: 'people', label: 'Community', route: ROUTES.COMMUNITY },
] as const;

export default function HomeScreen() {
  const nav = useAppRouter();
  const user = useAppStore((s) => s.user);
  const finance = useAppStore((s) => s.finance);
  const daily = useAppStore((s) => s.daily);
  const materials = useAppStore((s) => s.materials);
  const isRefreshing = useAppStore((s) => s.isRefreshing);
  const { status, refresh } = useHomeRefresh();

  const xpPercent = user.xp / user.xpToNext;
  const isNewUser = materials.length === 0 && !finance.hasTransactions;

  return (
    <ScreenShell
      status={status}
      onRetry={refresh}
      loadingMessage="Loading your ecosystem..."
      onRefresh={refresh}
      refreshing={isRefreshing}
      scroll={false}
    >
    <View style={styles.root}>
      <DynamicSky>
        <View style={styles.headerRow}>
          <View style={styles.logoRow}>
            <Ionicons name="diamond" size={28} color={colors.gold} />
            <Text style={styles.logoText}>STACKD</Text>
          </View>
          <View style={styles.headerIcons}>
            <Pressable onPress={nav.toQuests}>
              <Ionicons name="notifications-outline" size={24} color={colors.text} />
            </Pressable>
            <Pressable onPress={nav.toProfile} style={styles.avatar}>
              <Ionicons name="person" size={18} color={colors.gold} />
            </Pressable>
          </View>
        </View>
        <Text style={styles.greeting}>
          {getGreeting()}, {user.name}
        </Text>
        <Text style={styles.tagline}>Grow in wisdom. Guard your finances. Excel in purpose.</Text>
      </DynamicSky>

      <Screen onRefresh={refresh} refreshing={isRefreshing} edges={[]}>
        <View style={styles.statsRow}>
          <GlassCard style={styles.statCard} padding={12}>
            <Text style={styles.statLabel}>Level {user.level}</Text>
            <View style={styles.xpBar}>
              <View style={[styles.xpFill, { width: `${xpPercent * 100}%` }]} />
            </View>
            <Text style={styles.statSub}>{Math.round(xpPercent * 100)}% to next</Text>
          </GlassCard>
          <GlassCard style={styles.statCard} padding={12}>
            <Text style={styles.statLabel}>Coins</Text>
            <Text style={styles.statValue}>{user.coins.toLocaleString()}</Text>
          </GlassCard>
          <GlassCard style={styles.statCard} padding={12}>
            <Text style={styles.statLabel}>Rank</Text>
            <Text style={styles.statValue}>Top {user.rankPercentile}%</Text>
          </GlassCard>
          <GlassCard style={styles.statCard} padding={12}>
            <Text style={styles.statLabel}>Streak</Text>
            <View style={styles.streakRow}>
              <Ionicons name="flame" size={16} color={colors.sunset} />
              <Text style={styles.statValue}>{user.streak}d</Text>
            </View>
          </GlassCard>
        </View>

        <GlassCard glow style={styles.focusCard} onPress={nav.toFocusStart}>
          <LinearGradient
            colors={['rgba(212,175,55,0.15)', 'transparent']}
            style={styles.focusGradient}
          >
            <Text style={styles.focusQuote}>"{getMotivationalQuote()}"</Text>
            <Text style={styles.focusLabel}>Today's Focus</Text>
            <GlowButton label="Start Your Day →" onPress={nav.toFocusStart} small />
          </LinearGradient>
        </GlassCard>

        <Text style={styles.sectionTitle}>Your Ecosystem</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.ecoScroll}>
          {ECOSYSTEM.map((item) => (
            <Pressable key={item.label} style={styles.ecoItem} onPress={() => nav.push(item.route)}>
              <View style={styles.ecoCircle}>
                <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={24} color={colors.gold} />
              </View>
              <Text style={styles.ecoLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {isNewUser && (
          <View style={styles.onboardSection}>
            <Text style={styles.sectionTitle}>Get Started</Text>
            <GlassCard onPress={nav.toStudyUpload} style={styles.onboardCard}>
              <Ionicons name="cloud-upload" size={24} color={colors.gold} />
              <View style={styles.onboardText}>
                <Text style={styles.onboardTitle}>Upload your first textbook</Text>
                <Text style={styles.onboardSub}>Earn 50 XP instantly</Text>
              </View>
            </GlassCard>
            <GlassCard onPress={nav.toFinanceTransactions} style={styles.onboardCard}>
              <Ionicons name="wallet" size={24} color={colors.gold} />
              <View style={styles.onboardText}>
                <Text style={styles.onboardTitle}>Track your first expense</Text>
                <Text style={styles.onboardSub}>Build Finance XP</Text>
              </View>
            </GlassCard>
          </View>
        )}

        <View style={styles.row2}>
          <GlassCard style={styles.halfCard} onPress={nav.toFinanceInsights}>
            <Text style={styles.cardTitle}>Finance</Text>
            <View style={styles.financeRow}>
              <Text style={styles.spent}>-${finance.spent.toFixed(2)}</Text>
              <Text style={styles.income}>+${finance.income.toFixed(0)}</Text>
            </View>
            <Text style={styles.cardSub}>This month</Text>
            <GlowButton label="View Insights" onPress={nav.toFinanceInsights} variant="outline" small />
          </GlassCard>
          <GlassCard style={styles.halfCard} onPress={nav.toMarket}>
            <Text style={styles.cardTitle}>Market Movers</Text>
            <Text style={[styles.mover, { color: colors.success }]}>NVDA +2.8%</Text>
            <Text style={[styles.mover, { color: colors.success }]}>TSLA +3.4%</Text>
            <Text style={[styles.mover, { color: colors.danger }]}>NFLX -2.9%</Text>
          </GlassCard>
        </View>

        <GlassCard style={styles.studyCard} onPress={nav.toStudy}>
          <View style={styles.studyHeader}>
            <Text style={styles.cardTitle}>Study & Practice</Text>
            <View style={styles.xpBadge}>
              <Text style={styles.xpBadgeText}>XP 340</Text>
            </View>
          </View>
          <View style={styles.flowRow}>
            {['Upload', 'Practice', 'Track'].map((step, i) => (
              <React.Fragment key={step}>
                <View style={styles.flowStep}>
                  <Ionicons
                    name={(['cloud-upload', 'list', 'bar-chart'] as const)[i]}
                    size={20}
                    color={colors.gold}
                  />
                  <Text style={styles.flowLabel}>{step}</Text>
                </View>
                {i < 2 && <Ionicons name="arrow-forward" size={14} color={colors.textDim} />}
              </React.Fragment>
            ))}
          </View>
          <GlowButton label="Start Practicing →" onPress={nav.toStudy} />
        </GlassCard>

        <Text style={styles.sectionTitle}>Daily Tracker</Text>
        <View style={styles.trackerRow}>
          <GlassCard style={styles.trackerCard} onPress={nav.toPrayers}>
            <ProgressRing
              progress={daily.prayers.current / daily.prayers.target}
              label="Prayers"
              sublabel={`${daily.prayers.current}/${daily.prayers.target}`}
            />
          </GlassCard>
          <GlassCard style={styles.trackerCard} onPress={nav.toStudy}>
            <ProgressRing
              progress={daily.studyHours.current / daily.studyHours.target}
              label="Study"
              sublabel={`${daily.studyHours.current}/${daily.studyHours.target}h`}
            />
          </GlassCard>
          <GlassCard style={styles.trackerCard} onPress={nav.toQuests}>
            <ProgressRing
              progress={daily.readingPages.current / daily.readingPages.target}
              label="Reading"
              sublabel={`${daily.readingPages.current}/${daily.readingPages.target}p`}
            />
          </GlassCard>
        </View>

        <Text style={styles.sectionTitle}>AI Suggestions</Text>
        <GlassCard onPress={nav.toStudyUpload}>
          <Ionicons name="bulb" size={22} color={colors.gold} />
          <Text style={styles.aiTitle}>Revise Economics Chapter 3</Text>
          <Text style={styles.aiSub}>Based on your uploads — 15 min quiz recommended</Text>
        </GlassCard>
      </Screen>
    </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.navy800 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoText: { ...typography.h3, color: colors.gold, fontWeight: '800', letterSpacing: 2 },
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.gold,
  },
  greeting: { ...typography.hero, color: colors.text, marginTop: spacing.md },
  tagline: { ...typography.caption, color: colors.textMuted, marginTop: 4 },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: spacing.md, marginTop: spacing.md },
  statCard: { width: '48%', minWidth: '47%' },
  statLabel: { ...typography.micro, color: colors.textMuted },
  statValue: { ...typography.h3, color: colors.text },
  statSub: { ...typography.micro, color: colors.textDim, marginTop: 4 },
  xpBar: { height: 4, backgroundColor: colors.navy500, borderRadius: 2, marginTop: 6, overflow: 'hidden' },
  xpFill: { height: '100%', backgroundColor: colors.gold, borderRadius: 2 },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  focusCard: { marginHorizontal: spacing.md, marginTop: spacing.md },
  focusGradient: { padding: spacing.lg, borderRadius: radius.lg },
  focusQuote: { ...typography.h2, color: colors.text, fontStyle: 'italic', lineHeight: 28 },
  focusLabel: { ...typography.caption, color: colors.gold, marginVertical: spacing.sm },
  sectionTitle: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginTop: spacing.lg, marginBottom: spacing.sm },
  ecoScroll: { paddingLeft: spacing.md },
  ecoItem: { alignItems: 'center', marginRight: spacing.lg },
  ecoCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.goldMuted,
  },
  ecoLabel: { ...typography.micro, color: colors.textMuted, marginTop: 6 },
  onboardSection: { paddingHorizontal: spacing.md },
  onboardCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: spacing.sm },
  onboardText: { flex: 1 },
  onboardTitle: { ...typography.body, color: colors.text, fontWeight: '600' },
  onboardSub: { ...typography.caption, color: colors.textMuted },
  row2: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.md },
  halfCard: { flex: 1 },
  cardTitle: { ...typography.h3, color: colors.text, marginBottom: 8 },
  financeRow: { flexDirection: 'row', gap: 12, marginBottom: 4 },
  spent: { color: colors.danger, fontWeight: '600' },
  income: { color: colors.success, fontWeight: '600' },
  cardSub: { ...typography.micro, color: colors.textMuted, marginBottom: 8 },
  mover: { ...typography.caption, marginBottom: 4 },
  studyCard: { marginHorizontal: spacing.md, marginTop: spacing.md },
  studyHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
  xpBadge: { backgroundColor: colors.goldMuted, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  xpBadgeText: { ...typography.micro, color: colors.gold, fontWeight: '700' },
  flowRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  flowStep: { alignItems: 'center', gap: 4 },
  flowLabel: { ...typography.micro, color: colors.textMuted },
  trackerRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.md },
  trackerCard: { flex: 1, alignItems: 'center' },
  aiTitle: { ...typography.body, color: colors.text, fontWeight: '600', marginTop: 8 },
  aiSub: { ...typography.caption, color: colors.textMuted, marginTop: 4 },
});
