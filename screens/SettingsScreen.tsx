import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';
import type { LeaderboardPrivacy } from '@/types';

export default function SettingsScreen() {
  const user = useAppStore((s) => s.user);
  const setPrivacy = useAppStore((s) => s.setLeaderboardPrivacy);
  const resetOnboarding = useAppStore((s) => s.resetOnboarding);
  const [notifications, setNotifications] = useState(true);

  const privacyOptions: { id: LeaderboardPrivacy; label: string }[] = [
    { id: 'public', label: 'Public' },
    { id: 'friends', label: 'Friends Only' },
    { id: 'private', label: 'Private' },
  ];

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.section}>Leaderboard Privacy</Text>
      {privacyOptions.map((opt) => (
        <GlassCard
          key={opt.id}
          style={styles.row}
          onPress={() => setPrivacy(opt.id)}
        >
          <Text style={styles.rowLabel}>{opt.label}</Text>
          {user.leaderboardPrivacy === opt.id && <Text style={styles.check}>✓</Text>}
        </GlassCard>
      ))}

      <Text style={styles.section}>Notifications</Text>
      <GlassCard style={styles.switchRow}>
        <Text style={styles.rowLabel}>Daily reminders</Text>
        <Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: colors.gold }} />
      </GlassCard>

      <Text style={styles.section}>Account</Text>
      <GlassCard style={styles.row}>
        <Text style={styles.rowLabel}>Email</Text>
        <Text style={styles.rowValue}>{user.email}</Text>
      </GlassCard>

      <GlowButton
        label="Replay Onboarding"
        onPress={() => {
          resetOnboarding();
          router.replace('/onboarding');
        }}
        variant="outline"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginTop: spacing.lg, marginBottom: spacing.sm },
  row: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  switchRow: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowLabel: { ...typography.body, color: colors.text },
  rowValue: { ...typography.caption, color: colors.textMuted },
  check: { color: colors.gold, fontSize: 18, fontWeight: '700' },
});
