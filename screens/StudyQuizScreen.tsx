import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

const QUESTIONS = [
  {
    q: 'What is the primary function of demand in microeconomics?',
    options: ['Production scheduling', 'Consumer willingness at various prices', 'Tax policy', 'Currency exchange'],
    correct: 1,
  },
  {
    q: 'Elastic demand means quantity changes ___ than price.',
    options: ['Less', 'More', 'Equally', 'Never'],
    correct: 1,
  },
  {
    q: 'Opportunity cost represents:',
    options: ['Sunk expenses', 'The next best alternative foregone', 'Inflation rate', 'GDP growth'],
    correct: 1,
  },
];

export default function QuizScreen() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const addXp = useAppStore((s) => s.addXp);
  const completeQuest = useAppStore((s) => s.completeQuest);
  const updateQuestProgress = useAppStore((s) => s.updateQuestProgress);

  const question = QUESTIONS[index];

  const submit = () => {
    if (selected === null) return;
    const correct = selected === question.correct;
    if (correct) setScore((s) => s + 1);
    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      setDone(true);
      addXp(150);
      updateQuestProgress('q5', 1);
      completeQuest('q5');
    }
  };

  if (done) {
    return (
      <Screen>
        <GlassCard glow style={styles.result}>
          <Text style={styles.resultTitle}>Quiz Complete!</Text>
          <Text style={styles.resultScore}>{score}/{QUESTIONS.length} correct</Text>
          <Text style={styles.resultXp}>+150 XP earned</Text>
          <Text style={styles.encourage}>Outstanding discipline. Keep stacking knowledge.</Text>
        </GlassCard>
        <GlowButton label="Back to Study" onPress={() => router.push('/(tabs)/study')} />
        <GlowButton label="Try Again" onPress={() => { setIndex(0); setScore(0); setDone(false); }} variant="outline" />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text style={styles.progress}>Question {index + 1}/{QUESTIONS.length}</Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${((index + 1) / QUESTIONS.length) * 100}%` }]} />
      </View>
      <GlassCard style={styles.questionCard}>
        <Text style={styles.question}>{question.q}</Text>
      </GlassCard>
      {question.options.map((opt, i) => (
        <GlassCard
          key={i}
          style={selected === i ? { ...styles.option, ...styles.optionSelected } : styles.option}
          onPress={() => setSelected(i)}
        >
          <Text style={styles.optionText}>{opt}</Text>
        </GlassCard>
      ))}
      <GlowButton label="Submit Answer" onPress={submit} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  progress: { ...typography.caption, color: colors.gold, padding: spacing.md },
  progressBar: { height: 4, backgroundColor: colors.navy500, marginHorizontal: spacing.md, borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.gold },
  questionCard: { margin: spacing.md },
  question: { ...typography.h2, color: colors.text, lineHeight: 28 },
  option: { marginHorizontal: spacing.md, marginBottom: spacing.sm },
  optionSelected: { borderColor: colors.gold, borderWidth: 1 },
  optionText: { ...typography.body, color: colors.text },
  result: { margin: spacing.md, alignItems: 'center', padding: spacing.xl },
  resultTitle: { ...typography.hero, color: colors.gold },
  resultScore: { ...typography.h1, color: colors.text, marginTop: spacing.md },
  resultXp: { ...typography.h3, color: colors.success, marginTop: spacing.sm },
  encourage: { ...typography.body, color: colors.textMuted, marginTop: spacing.md, textAlign: 'center' },
});
