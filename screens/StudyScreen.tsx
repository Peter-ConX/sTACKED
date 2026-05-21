import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

const UPLOAD_TYPES = [
  { icon: 'document-text', label: 'PDFs', type: 'pdf' },
  { icon: 'easel', label: 'Lecture Slides', type: 'slides' },
  { icon: 'library', label: 'Textbooks', type: 'textbook' },
  { icon: 'create', label: 'Handwritten Notes', type: 'handwritten' },
  { icon: 'help-circle', label: 'Exam Questions', type: 'exam' },
] as const;

export default function StudyScreen() {
  const materials = useAppStore((s) => s.materials);
  const studySessions = useAppStore((s) => s.studySessionsCount);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Study Hub</Text>
        <View style={styles.xpPill}>
          <Text style={styles.xpText}>+{materials.reduce((a, m) => a + m.xpEarned, 0) || 340} XP</Text>
        </View>
      </View>

      <GlassCard glow style={styles.hero}>
        <Text style={styles.heroTitle}>AI-Powered Learning</Text>
        <Text style={styles.heroSub}>
          Upload materials → Choose difficulty → Get quizzes, flashcards & mock exams
        </Text>
        <GlowButton label="Upload Materials" onPress={() => router.push('/study/upload')} />
      </GlassCard>

      <Text style={styles.section}>Upload Types</Text>
      <View style={styles.grid}>
        {UPLOAD_TYPES.map((t) => (
          <GlassCard
            key={t.type}
            style={styles.gridItem}
            onPress={() => router.push({ pathname: '/study/upload', params: { type: t.type } })}
          >
            <Ionicons name={t.icon as keyof typeof Ionicons.glyphMap} size={28} color={colors.gold} />
            <Text style={styles.gridLabel}>{t.label}</Text>
          </GlassCard>
        ))}
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.section}>Your Materials</Text>
        {materials.length > 0 && (
          <GlowButton label="See All" onPress={() => router.push('/study/materials')} variant="ghost" small />
        )}
      </View>

      {materials.length === 0 ? (
        <EmptyState
          icon="cloud-upload-outline"
          title="No study materials yet"
          message="You haven't uploaded study materials yet. STACKD AI will generate quizzes, flashcards, and revision plans."
          primaryAction={{ label: 'Upload Notes', onPress: () => router.push('/study/upload') }}
          secondaryAction={{ label: 'Try Demo Material', onPress: () => useAppStore.getState().uploadFirstNote() }}
          tips={[
            'PDFs and slides work best for AI parsing',
            'Choose Easy → Extreme difficulty after upload',
            'Earn XP for every practice session',
          ]}
        />
      ) : (
        materials.slice(0, 3).map((m) => (
          <GlassCard
            key={m.id}
            style={styles.materialCard}
            onPress={() => router.push({ pathname: '/study/difficulty', params: { materialId: m.id, title: m.title } })}
          >
            <Ionicons name="document" size={24} color={colors.gold} />
            <View style={styles.materialInfo}>
              <Text style={styles.materialTitle}>{m.title}</Text>
              <Text style={styles.materialMeta}>{m.type} · {m.progress}% complete</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${m.progress}%` }]} />
              </View>
            </View>
            <GlowButton
              label="Practice"
              onPress={() =>
                router.push({ pathname: '/study/difficulty', params: { materialId: m.id, title: m.title } })
              }
              small
            />
          </GlassCard>
        ))
      )}

      <GlassCard style={styles.aiCard}>
        <Ionicons name="sparkles" size={24} color={colors.gold} />
        <Text style={styles.aiTitle}>How AI Study Works</Text>
        <Text style={styles.aiBody}>
          Our AI analyzes your uploads and creates personalized quizzes, flashcards, explanations, and revision plans. Harder difficulties earn more XP.
        </Text>
      </GlassCard>

      {studySessions > 0 && (
        <GlassCard onPress={() => router.push('/study/session')}>
          <Text style={styles.resumeTitle}>Continue last session</Text>
          <Text style={styles.resumeSub}>{studySessions} sessions completed</Text>
        </GlassCard>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, paddingTop: spacing.lg },
  title: { ...typography.hero, color: colors.text },
  xpPill: { backgroundColor: colors.goldMuted, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  xpText: { ...typography.caption, color: colors.gold, fontWeight: '700' },
  hero: { marginHorizontal: spacing.md, marginBottom: spacing.md },
  heroTitle: { ...typography.h2, color: colors.text },
  heroSub: { ...typography.body, color: colors.textMuted, marginVertical: spacing.md, lineHeight: 22 },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginBottom: spacing.sm },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.md, gap: spacing.sm },
  gridItem: { width: '47%', alignItems: 'center', paddingVertical: spacing.lg },
  gridLabel: { ...typography.caption, color: colors.textMuted, marginTop: 8 },
  materialCard: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: 12 },
  materialInfo: { flex: 1 },
  materialTitle: { ...typography.body, color: colors.text, fontWeight: '600' },
  materialMeta: { ...typography.micro, color: colors.textMuted },
  progressBar: { height: 4, backgroundColor: colors.navy500, borderRadius: 2, marginTop: 6, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.gold },
  aiCard: { margin: spacing.md },
  aiTitle: { ...typography.h3, color: colors.gold, marginTop: 8 },
  aiBody: { ...typography.body, color: colors.textMuted, marginTop: 8, lineHeight: 22 },
  resumeTitle: { ...typography.body, color: colors.text, fontWeight: '600' },
  resumeSub: { ...typography.caption, color: colors.textMuted, marginTop: 4 },
});
