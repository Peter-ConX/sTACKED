import React from 'react';
import { View, StyleSheet, Pressable, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, radius, shadows } from '@/constants/theme';

interface GlassCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  glow?: boolean;
  padding?: number;
}

export function GlassCard({ children, onPress, style, glow, padding = 16 }: GlassCardProps) {
  const content = (
    <View style={[styles.inner, { padding }, glow && styles.glow, style]}>
      <BlurView intensity={25} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={styles.border} />
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [pressed && styles.pressed]}>
        {content}
      </Pressable>
    );
  }
  return content;
}

const styles = StyleSheet.create({
  inner: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.glass,
    ...shadows.card,
  },
  border: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  glow: {
    borderColor: colors.goldMuted,
    ...shadows.glow,
  },
  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
});
