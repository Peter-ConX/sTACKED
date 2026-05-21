import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenShell } from '@/components/layouts/ScreenShell';
import { useAppRouter } from '@/hooks/useAppRouter';
import { colors, typography, spacing } from '@/constants/theme';

export default function NotFoundScreen() {
  const nav = useAppRouter();

  return (
    <ScreenShell
      status="empty"
      empty={{
        icon: 'compass-outline',
        title: 'Page not found',
        message: 'This route does not exist in STACKD. Head back to your dashboard.',
        primaryAction: { label: 'Go Home', onPress: nav.toHome },
        secondaryAction: { label: 'View Quests', onPress: nav.toQuests },
      }}
    >
      <View style={styles.wrap}>
        <Text style={styles.code}>404</Text>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', padding: spacing.xl },
  code: { ...typography.hero, color: colors.textDim, fontSize: 48 },
});
