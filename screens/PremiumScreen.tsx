import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { colors, typography, spacing } from '@/constants/theme';

const FEATURES = [
  'Full stock names & company data',
  'AI market insights & predictions',
  'Watchlists & price alerts',
  'Advanced study AI modes',
  'Ad-free experience',
  'Priority community badge',
];

export default function PremiumScreen() {
  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <LinearGradient colors={['#1a1530', '#0A0E1A']} style={styles.hero}>
        <Ionicons name="diamond" size={56} color={colors.gold} />
        <Text style={styles.title}>STACKD Premium</Text>
        <Text style={styles.sub}>Unlock the full life operating system</Text>
      </LinearGradient>

      {FEATURES.map((f) => (
        <GlassCard key={f} style={styles.feature}>
          <Ionicons name="checkmark-circle" size={22} color={colors.gold} />
          <Text style={styles.featureText}>{f}</Text>
        </GlassCard>
      ))}

      <GlassCard glow style={styles.pricing}>
        <Text style={styles.price}>$4.99/month</Text>
        <Text style={styles.priceSub}>Student discount · Cancel anytime</Text>
      </GlassCard>

      <GlowButton label="Start Premium Trial" onPress={() => router.back()} />
      <GlowButton label="Maybe Later" onPress={() => router.back()} variant="ghost" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { margin: spacing.md, borderRadius: 20, padding: spacing.xl, alignItems: 'center' },
  title: { ...typography.hero, color: colors.gold, marginTop: spacing.md },
  sub: { ...typography.body, color: colors.textMuted, marginTop: 4 },
  feature: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', gap: 12, alignItems: 'center' },
  featureText: { ...typography.body, color: colors.text },
  pricing: { margin: spacing.md, alignItems: 'center' },
  price: { ...typography.hero, color: colors.text },
  priceSub: { ...typography.caption, color: colors.textMuted, marginTop: 4 },
});
