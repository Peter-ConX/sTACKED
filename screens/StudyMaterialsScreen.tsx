import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

export default function MaterialsScreen() {
  const materials = useAppStore((s) => s.materials);

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.title}>Upload History</Text>

      {materials.length === 0 ? (
        <EmptyState
          icon="folder-open-outline"
          title="No materials yet"
          message="Your uploaded textbooks, slides, and notes will appear here."
          primaryAction={{ label: 'Upload Now', onPress: () => router.push('/study/upload') }}
        />
      ) : (
        materials.map((m) => (
          <GlassCard
            key={m.id}
            style={styles.row}
            onPress={() =>
              router.push({ pathname: '/study/difficulty', params: { materialId: m.id, title: m.title } })
            }
          >
            <Text style={styles.name}>{m.title}</Text>
            <Text style={styles.meta}>{m.type} · {new Date(m.uploadedAt).toLocaleDateString()}</Text>
          </GlassCard>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  row: { marginHorizontal: spacing.md, marginBottom: spacing.sm },
  name: { ...typography.body, color: colors.text, fontWeight: '600' },
  meta: { ...typography.micro, color: colors.textMuted, marginTop: 4 },
});
