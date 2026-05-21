import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '@/constants/theme';
import { GlowButton } from './GlowButton';

export function ErrorRetry({ onRetry, message }: { onRetry: () => void; message?: string }) {
  return (
    <View style={styles.container}>
      <Ionicons name="cloud-offline-outline" size={48} color={colors.textMuted} />
      <Text style={styles.title}>Connection interrupted</Text>
      <Text style={styles.message}>
        {message ?? "We couldn't reach STACKD servers. Your progress is saved locally."}
      </Text>
      <GlowButton label="Try Again" onPress={onRetry} style={styles.btn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 32 },
  title: { ...typography.h3, color: colors.text, marginTop: 16 },
  message: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: 8, lineHeight: 22 },
  btn: { marginTop: 24, width: '100%' },
});
