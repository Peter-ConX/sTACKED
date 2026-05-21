import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenShell } from '@/components/layouts/ScreenShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import { useAppRouter } from '@/hooks/useAppRouter';
import { colors, typography, spacing } from '@/constants/theme';

export default function QuestDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const nav = useAppRouter();
  const quest = useAppStore((s) => s.quests.find((q) => q.id === id));
  const completeQuest = useAppStore((s) => s.completeQuest);

  if (!quest) {
    return (
      <ScreenShell
        status="empty"
        empty={{
          icon: 'flag-outline',
          title: 'Quest not found',
          message: 'This mission may have expired or been removed.',
          primaryAction: { label: 'View All Quests', onPress: nav.toQuests },
        }}
      >
        <></>
      </ScreenShell>
    );
  }

  const progress = quest.progress / quest.target;

  return (
    <ScreenShell status="success">
      <GlowButton label="← Back" onPress={nav.back} variant="ghost" style={{ margin: spacing.md }} />
      <GlassCard glow style={styles.hero}>
        <Ionicons name="flag" size={40} color={colors.gold} />
        <Text style={styles.title}>{quest.title}</Text>
        <Text style={styles.desc}>{quest.description}</Text>
        <View style={styles.bar}>
          <View style={[styles.fill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.progress}>{quest.progress}/{quest.target}</Text>
        <Text style={styles.rewards}>+{quest.xpReward} XP · +{quest.coinReward} coins</Text>
      </GlassCard>
      {!quest.completed && (
        <GlowButton
          label="Mark Complete"
          onPress={() => {
            completeQuest(quest.id);
            nav.back();
          }}
        />
      )}
      {quest.completed && (
        <GlassCard style={styles.done}>
          <Ionicons name="checkmark-circle" size={32} color={colors.success} />
          <Text style={styles.doneText}>Mission Complete!</Text>
        </GlassCard>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, marginTop: spacing.md, textAlign: 'center' },
  desc: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: 8 },
  hero: { margin: spacing.md, alignItems: 'center', padding: spacing.xl },
  bar: { width: '100%', height: 8, backgroundColor: colors.navy500, borderRadius: 4, marginTop: spacing.lg, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.gold },
  progress: { ...typography.caption, color: colors.textMuted, marginTop: 8 },
  rewards: { ...typography.h3, color: colors.gold, marginTop: spacing.sm },
  done: { margin: spacing.md, alignItems: 'center', padding: spacing.lg },
  doneText: { ...typography.h2, color: colors.success, marginTop: 8 },
});
