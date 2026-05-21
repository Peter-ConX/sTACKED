import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing } from '@/constants/theme';
import { GlowButton } from './GlowButton';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
  primaryAction?: { label: string; onPress: () => void };
  secondaryAction?: { label: string; onPress: () => void };
  tips?: string[];
}

export function EmptyState({
  icon,
  title,
  message,
  primaryAction,
  secondaryAction,
  tips,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconRing}>
        <Ionicons name={icon} size={40} color={colors.gold} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {tips?.map((tip, i) => (
        <View key={i} style={styles.tipRow}>
          <Ionicons name="sparkles" size={14} color={colors.gold} />
          <Text style={styles.tip}>{tip}</Text>
        </View>
      ))}
      {primaryAction && (
        <GlowButton label={primaryAction.label} onPress={primaryAction.onPress} style={styles.btn} />
      )}
      {secondaryAction && (
        <GlowButton
          label={secondaryAction.label}
          onPress={secondaryAction.onPress}
          variant="outline"
          style={styles.btnSecondary}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: spacing.xl, paddingHorizontal: spacing.lg },
  iconRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.goldMuted,
    borderWidth: 1,
    borderColor: colors.goldGlow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: { ...typography.h2, color: colors.text, textAlign: 'center', marginBottom: spacing.sm },
  message: { ...typography.body, color: colors.textMuted, textAlign: 'center', lineHeight: 22 },
  tipRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: spacing.sm },
  tip: { ...typography.caption, color: colors.textMuted },
  btn: { marginTop: spacing.lg, width: '100%' },
  btnSecondary: { marginTop: spacing.sm, width: '100%' },
});
