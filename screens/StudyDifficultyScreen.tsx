import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import type { StudyDifficulty } from '@/types';
import { colors, typography, spacing } from '@/constants/theme';

const DIFFICULTIES: { id: StudyDifficulty; label: string; xp: string; desc: string }[] = [
  { id: 'easy', label: 'Easy', xp: '+50 XP', desc: 'Quick review questions' },
  { id: 'medium', label: 'Medium', xp: '+100 XP', desc: 'Balanced challenge' },
  { id: 'hard', label: 'Hard', xp: '+180 XP', desc: 'Deep understanding required' },
  { id: 'extreme', label: 'Extreme', xp: '+300 XP', desc: 'Exam-level intensity' },
];

export default function DifficultyScreen() {
  const { materialId, title } = useLocalSearchParams<{ materialId: string; title: string }>();
  const [selected, setSelected] = useState<StudyDifficulty>('medium');

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.title}>Choose Difficulty</Text>
      <Text style={styles.sub}>For: {title ?? 'Study Material'}</Text>
      <Text style={styles.question}>What difficulty do you want?</Text>

      {DIFFICULTIES.map((d) => (
        <Pressable key={d.id} onPress={() => setSelected(d.id)}>
          <GlassCard style={selected === d.id ? { ...styles.card, ...styles.cardSelected } : styles.card} glow={selected === d.id}>
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>{d.label}</Text>
              <Text style={styles.cardXp}>{d.xp}</Text>
            </View>
            <Text style={styles.cardDesc}>{d.desc}</Text>
          </GlassCard>
        </Pressable>
      ))}

      <Text style={styles.genTitle}>You'll receive:</Text>
      {['AI Quizzes', 'Flashcards', 'Mock Exams', 'Explanations', 'Revision Plan'].map((item) => (
        <Text key={item} style={styles.genItem}>✦ {item}</Text>
      ))}

      <GlowButton
        label="Generate Study Pack →"
        onPress={() =>
          router.push({
            pathname: '/study/session',
            params: { materialId, difficulty: selected, title },
          })
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  sub: { ...typography.caption, color: colors.textMuted, paddingHorizontal: spacing.md },
  question: { ...typography.h3, color: colors.gold, margin: spacing.md },
  card: { marginHorizontal: spacing.md, marginBottom: spacing.sm },
  cardSelected: { borderColor: colors.gold },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  cardLabel: { ...typography.h2, color: colors.text },
  cardXp: { ...typography.caption, color: colors.gold, fontWeight: '700' },
  cardDesc: { ...typography.body, color: colors.textMuted, marginTop: 4 },
  genTitle: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginTop: spacing.md },
  genItem: { ...typography.body, color: colors.textMuted, marginHorizontal: spacing.md, marginTop: 4 },
});
