import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

export default function AchievementsScreen() {
  const achievements = useAppStore((s) => s.achievements);
  const unlocked = achievements.filter((a) => a.unlocked).length;

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.title}>Achievements</Text>
      <Text style={styles.sub}>{unlocked}/{achievements.length} unlocked</Text>

      {achievements.map((a) => (
        <GlassCard key={a.id} style={styles.card}>
          <Ionicons
            name={a.unlocked ? 'ribbon' : 'lock-closed'}
            size={32}
            color={a.unlocked ? colors.gold : colors.textDim}
          />
          <Text style={[styles.name, !a.unlocked && styles.locked]}>{a.title}</Text>
          <Text style={styles.desc}>{a.description}</Text>
          {a.unlockedAt && <Text style={styles.date}>Unlocked {a.unlockedAt}</Text>}
        </GlassCard>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  sub: { ...typography.caption, color: colors.gold, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  card: { marginHorizontal: spacing.md, marginBottom: spacing.sm, alignItems: 'center', padding: spacing.lg },
  name: { ...typography.h3, color: colors.text, marginTop: 8 },
  locked: { color: colors.textDim },
  desc: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: 4 },
  date: { ...typography.micro, color: colors.gold, marginTop: 8 },
});
