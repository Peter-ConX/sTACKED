import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

const PRAYERS = [
  { id: 'morning', title: 'Morning Prayer', time: '6:00 AM', done: true },
  { id: 'evening', title: 'Evening Prayer', time: '8:00 PM', done: false },
];

export default function PrayersScreen() {
  const prayer = useAppStore((s) => s.prayer);
  const updateQuestProgress = useAppStore((s) => s.updateQuestProgress);
  const completeQuest = useAppStore((s) => s.completeQuest);
  const addXp = useAppStore((s) => s.addXp);
  const [completed, setCompleted] = useState(prayer.completed);

  const markPrayer = () => {
    const next = Math.min(completed + 1, prayer.target);
    setCompleted(next);
    if (next >= prayer.target) {
      updateQuestProgress('q2', 2);
      completeQuest('q2');
      addXp(80);
    } else {
      updateQuestProgress('q2', next);
    }
  };

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.title}>Prayer Tracker</Text>
      <Text style={styles.sub}>Grow in faith · {prayer.streak} day streak</Text>

      <GlassCard style={styles.ringCard}>
        <ProgressRing
          progress={completed / prayer.target}
          label="Today"
          sublabel={`${completed}/${prayer.target} completed`}
          size={100}
        />
      </GlassCard>

      {PRAYERS.map((p) => (
        <GlassCard key={p.id} style={styles.prayerRow}>
          <Ionicons name={p.done || (p.id === 'morning') ? 'checkmark-circle' : 'ellipse-outline'} size={28} color={colors.gold} />
          <View style={styles.prayerInfo}>
            <Text style={styles.prayerTitle}>{p.title}</Text>
            <Text style={styles.prayerTime}>{p.time}</Text>
          </View>
          {!p.done && p.id === 'evening' && completed < prayer.target && (
            <GlowButton label="Complete" onPress={markPrayer} small />
          )}
        </GlassCard>
      ))}

      <GlassCard style={styles.motivation}>
        <Text style={styles.quote}>"Guard your heart. Pray without ceasing. Let faith anchor your purpose."</Text>
      </GlassCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  sub: { ...typography.caption, color: colors.textMuted, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  ringCard: { marginHorizontal: spacing.md, alignItems: 'center', marginBottom: spacing.md },
  prayerRow: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: 12 },
  prayerInfo: { flex: 1 },
  prayerTitle: { ...typography.body, color: colors.text, fontWeight: '600' },
  prayerTime: { ...typography.micro, color: colors.textMuted },
  motivation: { margin: spacing.md },
  quote: { ...typography.body, color: colors.textMuted, fontStyle: 'italic', lineHeight: 24, textAlign: 'center' },
});
