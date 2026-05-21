import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { colors, radius, typography } from '@/constants/theme';

interface GlowButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  style?: ViewStyle;
  icon?: React.ReactNode;
  small?: boolean;
}

export function GlowButton({ label, onPress, variant = 'primary', style, icon, small }: GlowButtonProps) {
  const handlePress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    onPress();
  };

  if (variant === 'outline') {
    return (
      <Pressable onPress={handlePress} style={[styles.outline, small && styles.small, style]}>
        {icon}
        <Text style={[styles.outlineText, small && styles.smallText]}>{label}</Text>
      </Pressable>
    );
  }

  if (variant === 'ghost') {
    return (
      <Pressable onPress={handlePress} style={[styles.ghost, style]}>
        <Text style={styles.ghostText}>{label}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={handlePress} style={[styles.wrap, style]}>
      <LinearGradient
        colors={['#F5D76E', '#D4AF37', '#B8962E']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, small && styles.small]}
      >
        {icon}
        <Text style={[styles.primaryText, small && styles.smallText]}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: radius.md, overflow: 'hidden' },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: radius.md,
  },
  primaryText: { ...typography.h3, color: colors.navy900, fontWeight: '700' },
  outline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  outlineText: { ...typography.body, color: colors.gold, fontWeight: '600' },
  ghost: { paddingVertical: 10, paddingHorizontal: 12 },
  ghostText: { ...typography.body, color: colors.gold },
  small: { paddingVertical: 10, paddingHorizontal: 16 },
  smallText: { fontSize: 14 },
});
