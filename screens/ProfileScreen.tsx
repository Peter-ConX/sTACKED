import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

export default function ProfileScreen() {
  const user = useAppStore((s) => s.user);
  const achievements = useAppStore((s) => s.achievements);
  const materials = useAppStore((s) => s.materials);
  const finance = useAppStore((s) => s.finance);
  const prayer = useAppStore((s) => s.prayer);
  const unlocked = achievements.filter((a) => a.unlocked).length;
  const xpPercent = user.xp / user.xpToNext;

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.avatarLarge}>
          <Ionicons name="person" size={40} color={colors.gold} />
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.uni}>{user.university ?? 'STACKD Student'}</Text>
        {!user.isPremium && (
          <GlowButton label="Upgrade to Premium" onPress={() => router.push('/profile/premium')} small />
        )}
      </View>

      <GlassCard glow style={styles.levelCard}>
        <Text style={styles.levelLabel}>Level {user.level}</Text>
        <View style={styles.xpBar}>
          <View style={[styles.xpFill, { width: `${xpPercent * 100}%` }]} />
        </View>
        <Text style={styles.xpText}>{user.xp} / {user.xpToNext} XP</Text>
        <View style={styles.badges}>
          <View style={styles.badge}><Ionicons name="flame" size={16} color={colors.sunset} /><Text style={styles.badgeText}>{user.streak}d</Text></View>
          <View style={styles.badge}><Ionicons name="logo-bitcoin" size={16} color={colors.gold} /><Text style={styles.badgeText}>{user.coins}</Text></View>
          <View style={styles.badge}><Ionicons name="trophy" size={16} color={colors.gold} /><Text style={styles.badgeText}>Top {user.rankPercentile}%</Text></View>
        </View>
      </GlassCard>

      <Text style={styles.section}>Stats</Text>
      <View style={styles.statsGrid}>
        <GlassCard style={styles.statBox} onPress={() => router.push('/(tabs)/study')}>
          <Text style={styles.statNum}>{materials.length}</Text>
          <Text style={styles.statLabel}>Materials</Text>
        </GlassCard>
        <GlassCard style={styles.statBox} onPress={() => router.push('/finance/insights')}>
          <Text style={styles.statNum}>${finance.balance.toFixed(0)}</Text>
          <Text style={styles.statLabel}>Balance</Text>
        </GlassCard>
        <GlassCard style={styles.statBox} onPress={() => router.push('/prayers')}>
          <Text style={styles.statNum}>{prayer.streak}d</Text>
          <Text style={styles.statLabel}>Prayer</Text>
        </GlassCard>
        <GlassCard style={styles.statBox} onPress={() => router.push('/profile/achievements')}>
          <Text style={styles.statNum}>{unlocked}/{achievements.length}</Text>
          <Text style={styles.statLabel}>Badges</Text>
        </GlassCard>
      </View>

      <Text style={styles.section}>Achievements</Text>
      {achievements.slice(0, 4).map((a) => (
        <GlassCard key={a.id} style={styles.achCard} onPress={() => router.push('/profile/achievements')}>
          <Ionicons
            name={(a.unlocked ? 'ribbon' : 'lock-closed') as keyof typeof Ionicons.glyphMap}
            size={24}
            color={a.unlocked ? colors.gold : colors.textDim}
          />
          <View style={styles.achInfo}>
            <Text style={[styles.achTitle, !a.unlocked && styles.achLocked]}>{a.title}</Text>
            <Text style={styles.achDesc}>{a.description}</Text>
          </View>
        </GlassCard>
      ))}

      <Text style={styles.section}>Menu</Text>
      {[
        { icon: 'ribbon', label: 'All Achievements', route: '/profile/achievements' },
        { icon: 'time', label: 'Streak History', route: '/(tabs)/quests' },
        { icon: 'cloud-upload', label: 'Upload History', route: '/study/materials' },
        { icon: 'settings', label: 'Settings', route: '/profile/settings' },
      ].map((item) => (
        <Pressable key={item.label} onPress={() => router.push(item.route as never)}>
          <GlassCard style={styles.menuRow}>
            <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={22} color={colors.gold} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textDim} />
          </GlassCard>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl },
  avatarLarge: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.goldMuted,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { ...typography.hero, color: colors.text, marginTop: spacing.md },
  uni: { ...typography.body, color: colors.textMuted, marginBottom: spacing.md },
  levelCard: { marginHorizontal: spacing.md },
  levelLabel: { ...typography.h2, color: colors.gold },
  xpBar: { height: 8, backgroundColor: colors.navy500, borderRadius: 4, marginVertical: spacing.sm, overflow: 'hidden' },
  xpFill: { height: '100%', backgroundColor: colors.gold },
  xpText: { ...typography.caption, color: colors.textMuted },
  badges: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  badgeText: { ...typography.caption, color: colors.text },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginTop: spacing.lg, marginBottom: spacing.sm },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.md, gap: spacing.sm },
  statBox: { width: '47%', alignItems: 'center', paddingVertical: spacing.md },
  statNum: { ...typography.h2, color: colors.gold },
  statLabel: { ...typography.micro, color: colors.textMuted, marginTop: 4 },
  achCard: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', gap: 12, alignItems: 'center' },
  achInfo: { flex: 1 },
  achTitle: { ...typography.body, color: colors.text, fontWeight: '600' },
  achLocked: { color: colors.textDim },
  achDesc: { ...typography.micro, color: colors.textMuted },
  menuRow: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuLabel: { ...typography.body, color: colors.text, flex: 1 },
});
