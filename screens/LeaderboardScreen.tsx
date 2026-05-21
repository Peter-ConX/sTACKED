import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

const TYPES = [
  { id: 'academic' as const, label: 'Academic XP', icon: 'school' },
  { id: 'finance' as const, label: 'Finance XP', icon: 'wallet' },
  { id: 'prayer' as const, label: 'Prayer Streaks', icon: 'heart' },
  { id: 'study' as const, label: 'Study Streaks', icon: 'book' },
  { id: 'university' as const, label: 'University', icon: 'business' },
];

export default function LeaderboardScreen() {
  const user = useAppStore((s) => s.user);
  const type = useAppStore((s) => s.leaderboardType);
  const setType = useAppStore((s) => s.setLeaderboardType);
  const entries = useAppStore((s) => s.academicLeaderboard);
  const isPrivate = user.leaderboardPrivacy === 'private';

  const personalRank = entries.find((e) => e.badge === 'you') ?? {
    rank: 4,
    score: 9850,
    name: user.name,
  };

  return (
    <Screen>
      <Text style={styles.title}>Leaderboard</Text>
      {isPrivate && (
        <GlassCard style={styles.privateBanner}>
          <Ionicons name="lock-closed" size={20} color={colors.gold} />
          <Text style={styles.privateText}>Private mode — showing your personal progress</Text>
        </GlassCard>
      )}

      <View style={styles.typeScroll}>
        {TYPES.map((t) => (
          <Pressable
            key={t.id}
            style={[styles.typeChip, type === t.id && styles.typeChipActive]}
            onPress={() => setType(t.id)}
          >
            <Ionicons name={t.icon as keyof typeof Ionicons.glyphMap} size={16} color={type === t.id ? colors.gold : colors.textMuted} />
            <Text style={[styles.typeLabel, type === t.id && styles.typeLabelActive]}>{t.label}</Text>
          </Pressable>
        ))}
      </View>

      <GlassCard glow style={styles.youCard}>
        <Text style={styles.youLabel}>Your Ranking</Text>
        <View style={styles.youRow}>
          <Text style={styles.youRank}>#{personalRank.rank}</Text>
          <View>
            <Text style={styles.youName}>{user.name}</Text>
            <Text style={styles.youScore}>{personalRank.score.toLocaleString()} XP</Text>
          </View>
          <Text style={styles.youPercentile}>Top {user.rankPercentile}%</Text>
        </View>
        <View style={styles.youBar}>
          <View style={[styles.youBarFill, { width: `${100 - user.rankPercentile}%` }]} />
        </View>
        <Text style={styles.youHint}>Keep completing quests to climb ranks</Text>
      </GlassCard>

      {!isPrivate && (
        <>
          <Text style={styles.section}>
            {user.leaderboardPrivacy === 'friends' ? 'Friends Leaderboard' : 'Global Rankings'}
          </Text>
          {entries.map((entry, i) => (
            <GlassCard
              key={entry.id}
              style={entry.badge === 'you' ? { ...styles.entryCard, ...styles.entryYou } : styles.entryCard}
            >
              <Text style={[styles.rankNum, i < 3 && styles.rankTop]}>#{entry.rank}</Text>
              <View style={styles.entryAvatar}>
                {entry.badge === 'crown' ? (
                  <Ionicons name="trophy" size={20} color={colors.gold} />
                ) : (
                  <Ionicons name="person" size={20} color={colors.textMuted} />
                )}
              </View>
              <View style={styles.entryInfo}>
                <Text style={styles.entryName}>
                  {entry.name} {entry.badge === 'you' ? '(You)' : ''}
                </Text>
                {entry.university && <Text style={styles.entryUni}>{entry.university}</Text>}
              </View>
              <Text style={styles.entryScore}>{entry.score.toLocaleString()}</Text>
            </GlassCard>
          ))}
        </>
      )}

      {isPrivate && (
        <GlassCard style={styles.privateStats}>
          <Text style={styles.section}>Personal Progress</Text>
          {[
            { label: 'Study streak', value: `${user.streak} days`, icon: 'book' },
            { label: 'Total XP', value: user.xp.toLocaleString(), icon: 'flash' },
            { label: 'Level', value: String(user.level), icon: 'ribbon' },
            { label: 'Coins', value: user.coins.toLocaleString(), icon: 'logo-bitcoin' },
          ].map((stat) => (
            <View key={stat.label} style={styles.statRow}>
              <Ionicons name={stat.icon as keyof typeof Ionicons.glyphMap} size={20} color={colors.gold} />
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
            </View>
          ))}
        </GlassCard>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, padding: spacing.md, paddingTop: spacing.lg },
  privateBanner: { marginHorizontal: spacing.md, marginBottom: spacing.md, flexDirection: 'row', alignItems: 'center', gap: 10 },
  privateText: { ...typography.caption, color: colors.textMuted, flex: 1 },
  typeScroll: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.md, gap: 8, marginBottom: spacing.md },
  typeChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.navy600 },
  typeChipActive: { backgroundColor: colors.goldMuted, borderWidth: 1, borderColor: colors.gold },
  typeLabel: { ...typography.micro, color: colors.textMuted },
  typeLabelActive: { color: colors.gold },
  youCard: { marginHorizontal: spacing.md, marginBottom: spacing.md },
  youLabel: { ...typography.caption, color: colors.gold },
  youRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8 },
  youRank: { ...typography.hero, color: colors.gold },
  youName: { ...typography.h3, color: colors.text },
  youScore: { ...typography.caption, color: colors.textMuted },
  youPercentile: { ...typography.body, color: colors.success, marginLeft: 'auto' },
  youBar: { height: 6, backgroundColor: colors.navy500, borderRadius: 3, marginTop: spacing.md, overflow: 'hidden' },
  youBarFill: { height: '100%', backgroundColor: colors.gold },
  youHint: { ...typography.micro, color: colors.textDim, marginTop: 8 },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginBottom: spacing.sm },
  entryCard: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: 12 },
  entryYou: { borderColor: colors.gold, borderWidth: 1 },
  rankNum: { ...typography.h3, color: colors.textMuted, width: 36 },
  rankTop: { color: colors.gold },
  entryAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.navy500, alignItems: 'center', justifyContent: 'center' },
  entryInfo: { flex: 1 },
  entryName: { ...typography.body, color: colors.text, fontWeight: '600' },
  entryUni: { ...typography.micro, color: colors.textMuted },
  entryScore: { ...typography.body, color: colors.gold, fontWeight: '700' },
  privateStats: { margin: spacing.md },
  statRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.glassBorder },
  statLabel: { ...typography.body, color: colors.textMuted, flex: 1 },
  statValue: { ...typography.body, color: colors.text, fontWeight: '600' },
});
