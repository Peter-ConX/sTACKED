import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { LoadingState } from '@/components/ui/LoadingState';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

const MODES = [
  { id: 'quiz', label: 'AI Quiz', icon: 'help-circle', count: 15 },
  { id: 'flash', label: 'Flashcards', icon: 'albums', count: 24 },
  { id: 'mock', label: 'Mock Exam', icon: 'document-text', count: 1 },
  { id: 'explain', label: 'Explanations', icon: 'bulb', count: 8 },
  { id: 'plan', label: 'Revision Plan', icon: 'calendar', count: 1 },
];

export default function StudySessionScreen() {
  const { title, difficulty } = useLocalSearchParams<{ title: string; difficulty: string }>();
  const addXp = useAppStore((s) => s.addXp);
  const incrementStudySessions = useAppStore((s) => s.incrementStudySessions);
  const [generating, setGenerating] = useState(true);
  const [activeMode, setActiveMode] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setGenerating(false);
      incrementStudySessions();
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  if (generating) {
    return (
      <Screen scroll={false}>
        <LoadingState message={`Generating ${difficulty} study pack...`} />
      </Screen>
    );
  }

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Animated.View entering={FadeIn}>
        <Text style={styles.title}>{title ?? 'Study Session'}</Text>
        <Text style={styles.badge}>{difficulty?.toUpperCase()} · Ready</Text>

        <GlassCard glow style={styles.ready}>
          <Text style={styles.readyTitle}>Your AI Study Pack is ready!</Text>
          <Text style={styles.readySub}>+120 XP available · Keep your streak alive</Text>
        </GlassCard>

        {MODES.map((mode) => (
          <GlassCard
            key={mode.id}
            style={styles.modeCard}
            onPress={() => {
              setActiveMode(mode.id);
              if (mode.id === 'quiz') router.push('/study/quiz');
            }}
          >
            <Text style={styles.modeLabel}>{mode.label}</Text>
            <Text style={styles.modeCount}>{mode.count} items</Text>
          </GlassCard>
        ))}

        <GlowButton
          label="Start Quiz →"
          onPress={() => {
            addXp(120);
            router.push('/study/quiz');
          }}
        />
        <GlowButton label="Back to Study Hub" onPress={() => router.push('/(tabs)/study')} variant="outline" />
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  badge: { ...typography.micro, color: colors.gold, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  ready: { margin: spacing.md },
  readyTitle: { ...typography.h2, color: colors.text },
  readySub: { ...typography.caption, color: colors.gold, marginTop: 4 },
  modeCard: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', justifyContent: 'space-between' },
  modeLabel: { ...typography.body, color: colors.text, fontWeight: '600' },
  modeCount: { ...typography.caption, color: colors.textMuted },
});
