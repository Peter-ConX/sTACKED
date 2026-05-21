import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { getMotivationalQuote } from '@/utils/timeOfDay';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

const TASKS = [
  { id: 'study', label: '30 min focused study', route: '/(tabs)/study', icon: 'book' },
  { id: 'pray', label: 'Complete morning prayer', route: '/prayers', icon: 'heart' },
  { id: 'finance', label: 'Review spending', route: '/finance/insights', icon: 'wallet' },
  { id: 'read', label: 'Read 10 pages', route: '/(tabs)/quests', icon: 'library' },
];

export default function FocusStartScreen() {
  const [completed, setCompleted] = useState<string[]>([]);
  const addXp = useAppStore((s) => s.addXp);

  const toggle = (id: string) => {
    setCompleted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const finish = () => {
    addXp(completed.length * 25);
    router.push('/(tabs)');
  };

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Animated.View entering={FadeIn}>
        <Text style={styles.title}>Today's Focus</Text>
        <GlassCard glow style={styles.quoteCard}>
          <Text style={styles.quote}>"{getMotivationalQuote()}"</Text>
        </GlassCard>

        <Text style={styles.section}>Recommended Tasks</Text>
        {TASKS.map((t) => (
          <GlassCard key={t.id} style={styles.taskRow} onPress={() => router.push(t.route as never)}>
            <Text style={completed.includes(t.id) ? styles.taskDone : styles.taskLabel}>
              {completed.includes(t.id) ? '✓ ' : ''}{t.label}
            </Text>
            <GlowButton label={completed.includes(t.id) ? 'Done' : 'Start'} onPress={() => toggle(t.id)} small />
          </GlassCard>
        ))}

        <Text style={styles.xpHint}>+{completed.length * 25} XP when you complete your focus</Text>
        <GlowButton label="Complete Focus Session" onPress={finish} />
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  quoteCard: { margin: spacing.md },
  quote: { ...typography.h2, color: colors.text, fontStyle: 'italic', lineHeight: 28 },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginBottom: spacing.sm },
  taskRow: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  taskLabel: { ...typography.body, color: colors.text, flex: 1 },
  taskDone: { ...typography.body, color: colors.success, flex: 1 },
  xpHint: { ...typography.caption, color: colors.gold, textAlign: 'center', marginVertical: spacing.md },
});
