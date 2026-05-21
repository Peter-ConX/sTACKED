import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  book: 'book',
  heart: 'heart',
  library: 'library',
  wallet: 'wallet',
  'help-circle': 'help-circle',
};

export default function QuestsScreen() {
  const quests = useAppStore((s) => s.quests);
  const user = useAppStore((s) => s.user);
  const completed = quests.filter((q) => q.completed).length;
  const totalXp = quests.reduce((a, q) => a + (q.completed ? q.xpReward : 0), 0);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Daily Quests</Text>
        <View style={styles.streakBadge}>
          <Ionicons name="flame" size={18} color={colors.sunset} />
          <Text style={styles.streakText}>{user.streak} day streak</Text>
        </View>
      </View>

      <GlassCard glow style={styles.summary}>
        <Text style={styles.summaryTitle}>{completed}/{quests.length} missions complete</Text>
        <View style={styles.summaryBar}>
          <View style={[styles.summaryFill, { width: `${(completed / quests.length) * 100}%` }]} />
        </View>
        <Text style={styles.summaryXp}>{totalXp} XP earned today</Text>
      </GlassCard>

      {quests.map((quest, index) => (
        <Animated.View key={quest.id} entering={FadeInRight.delay(index * 80)}>
          <GlassCard
            style={quest.completed ? { ...styles.questCard, ...styles.questDone } : styles.questCard}
            onPress={() => router.push(`/quests/${quest.id}`)}
          >
            <View style={styles.questIcon}>
              <Ionicons name={iconMap[quest.icon] ?? 'star'} size={24} color={colors.gold} />
            </View>
            <View style={styles.questBody}>
              <Text style={styles.questTitle}>{quest.title}</Text>
              <Text style={styles.questDesc}>{quest.description}</Text>
              <View style={styles.progressBar}>
                <View
                  style={[styles.progressFill, { width: `${(quest.progress / quest.target) * 100}%` }]}
                />
              </View>
              <Text style={styles.progressText}>
                {quest.progress}/{quest.target} · +{quest.xpReward} XP · +{quest.coinReward} coins
              </Text>
            </View>
            {quest.completed ? (
              <Ionicons name="checkmark-circle" size={28} color={colors.success} />
            ) : (
              <GlowButton
                label="Go"
                onPress={() => {
                  if (quest.category === 'study') router.push('/(tabs)/study');
                  else if (quest.category === 'pray') router.push('/prayers');
                  else if (quest.category === 'finance') router.push('/finance/transactions');
                  else if (quest.category === 'quiz') router.push('/study/upload');
                  else router.push(`/quests/${quest.id}`);
                }}
                small
              />
            )}
          </GlassCard>
        </Animated.View>
      ))}

      <GlassCard style={styles.motivation}>
        <Text style={styles.motivationText}>
          "Every quest completed compounds your discipline. You're building a life operating system."
        </Text>
      </GlassCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.md, paddingTop: spacing.lg },
  title: { ...typography.hero, color: colors.text },
  streakBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  streakText: { ...typography.body, color: colors.sunset, fontWeight: '600' },
  summary: { marginHorizontal: spacing.md, marginBottom: spacing.md },
  summaryTitle: { ...typography.h3, color: colors.text },
  summaryBar: { height: 8, backgroundColor: colors.navy500, borderRadius: 4, marginVertical: spacing.sm, overflow: 'hidden' },
  summaryFill: { height: '100%', backgroundColor: colors.gold, borderRadius: 4 },
  summaryXp: { ...typography.caption, color: colors.gold },
  questCard: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: 12 },
  questDone: { opacity: 0.75 },
  questIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  questBody: { flex: 1 },
  questTitle: { ...typography.body, color: colors.text, fontWeight: '600' },
  questDesc: { ...typography.micro, color: colors.textMuted, marginTop: 2 },
  progressBar: { height: 4, backgroundColor: colors.navy500, borderRadius: 2, marginTop: 8, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.gold },
  progressText: { ...typography.micro, color: colors.textDim, marginTop: 4 },
  motivation: { margin: spacing.md },
  motivationText: { ...typography.body, color: colors.textMuted, fontStyle: 'italic', lineHeight: 24, textAlign: 'center' },
});
