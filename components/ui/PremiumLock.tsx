import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '@/constants/theme';
import { GlowButton } from './GlowButton';

interface PremiumLockProps {
  title: string;
  description: string;
  onUnlock?: () => void;
  children?: React.ReactNode;
}

export function PremiumLock({ title, description, onUnlock, children }: PremiumLockProps) {
  return (
    <View style={styles.wrap}>
      {children}
      <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={styles.overlay}>
        <Ionicons name="diamond" size={28} color={colors.gold} />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
        <GlowButton label="Unlock Premium" onPress={onUnlock ?? (() => {})} small />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: 16, overflow: 'hidden', minHeight: 120 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(5, 8, 16, 0.5)',
  },
  title: { ...typography.h3, color: colors.gold, marginTop: 8 },
  desc: { ...typography.caption, color: colors.textMuted, textAlign: 'center', marginVertical: 12 },
});
