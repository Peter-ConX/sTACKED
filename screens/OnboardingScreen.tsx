import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { ROUTES } from '@/constants/routes';
import { useAppRouter } from '@/hooks/useAppRouter';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, typography, spacing } from '@/constants/theme';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAppStore } from '@/store';
import type { LeaderboardPrivacy } from '@/types';

const { width } = Dimensions.get('window');
const STEPS = 4;

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [privacy, setPrivacy] = useState<LeaderboardPrivacy>('public');
  const nav = useAppRouter();
  const setOnboardingComplete = useAppStore((s) => s.setOnboardingComplete);
  const setLeaderboardPrivacy = useAppStore((s) => s.setLeaderboardPrivacy);

  const finish = () => {
    setLeaderboardPrivacy(privacy);
    setOnboardingComplete(true);
    nav.replace(ROUTES.TABS);
  };

  const next = () => (step < STEPS - 1 ? setStep(step + 1) : finish());

  return (
    <LinearGradient colors={[colors.navy900, colors.navy700]} style={styles.container}>
      <View style={styles.progressRow}>
        {Array.from({ length: STEPS }).map((_, i) => (
          <View key={i} style={[styles.dot, i <= step && styles.dotActive]} />
        ))}
      </View>

      {step === 0 && (
        <Animated.View entering={FadeInDown} style={styles.step}>
          <Ionicons name="layers" size={64} color={colors.gold} />
          <Text style={styles.title}>Welcome to STACKD</Text>
          <Text style={styles.subtitle}>
            Your premium life operating system. Finance, study, faith, and growth — unified.
          </Text>
        </Animated.View>
      )}

      {step === 1 && (
        <Animated.View entering={FadeInDown} style={styles.step}>
          <Text style={styles.title}>Your Ecosystem</Text>
          {['Finance tracking', 'Stock insights', 'AI-powered study', 'Prayer & quests', 'Leaderboards'].map(
            (item, i) => (
              <View key={i} style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={22} color={colors.gold} />
                <Text style={styles.featureText}>{item}</Text>
              </View>
            )
          )}
        </Animated.View>
      )}

      {step === 2 && (
        <Animated.View entering={FadeInDown} style={styles.step}>
          <Text style={styles.title}>Leaderboard Privacy</Text>
          <Text style={styles.subtitle}>Would you like to join public leaderboards?</Text>
          {(
            [
              { id: 'public' as const, label: 'Public', desc: 'Compete globally' },
              { id: 'friends' as const, label: 'Friends only', desc: 'Study with your circle' },
              { id: 'private' as const, label: 'Private', desc: 'Track personal progress only' },
            ] as const
          ).map((opt) => (
            <GlowButton
              key={opt.id}
              label={`${opt.label} — ${opt.desc}`}
              onPress={() => setPrivacy(opt.id)}
              variant={privacy === opt.id ? 'primary' : 'outline'}
              style={styles.privacyBtn}
            />
          ))}
        </Animated.View>
      )}

      {step === 3 && (
        <Animated.View entering={FadeInDown} style={styles.step}>
          <Ionicons name="rocket" size={56} color={colors.gold} />
          <Text style={styles.title}>You're STACKD</Text>
          <Text style={styles.subtitle}>
            Upload your first textbook, track an expense, or start a study streak. Every action earns XP.
          </Text>
        </Animated.View>
      )}

      <View style={styles.footer}>
        <GlowButton label={step === STEPS - 1 ? 'Enter STACKD' : 'Continue'} onPress={next} />
        {step > 0 && (
          <GlowButton label="Back" onPress={() => setStep(step - 1)} variant="ghost" />
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, paddingTop: 60 },
  progressRow: { flexDirection: 'row', gap: 8, marginBottom: spacing.xl },
  dot: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.navy500 },
  dotActive: { backgroundColor: colors.gold },
  step: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.md },
  title: { ...typography.hero, color: colors.text, textAlign: 'center', marginTop: spacing.lg },
  subtitle: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.md, lineHeight: 24 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 12, width: width - 80, marginTop: spacing.md },
  featureText: { ...typography.body, color: colors.text },
  privacyBtn: { width: '100%', marginTop: spacing.sm },
  footer: { gap: spacing.sm, paddingBottom: spacing.xl },
});
