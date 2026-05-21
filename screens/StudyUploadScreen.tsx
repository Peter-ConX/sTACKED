import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { LoadingState } from '@/components/ui/LoadingState';
import { useAppStore } from '@/store';
import type { MaterialType } from '@/types';
import { colors, typography, spacing } from '@/constants/theme';

export default function UploadScreen() {
  const { type } = useLocalSearchParams<{ type?: string }>();
  const addMaterial = useAppStore((s) => s.addMaterial);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
      if (!result.canceled && result.assets[0]) {
        setFileName(result.assets[0].name);
      }
    } catch {
      Alert.alert('Upload', 'Could not access files. Using demo material instead.');
      setFileName('Economics_Chapter3.pdf');
    }
  };

  const confirmUpload = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    const materialType = (type as MaterialType) || 'pdf';
    const id = `mat-${Date.now()}`;
    addMaterial({
      id,
      title: fileName?.replace(/\.[^.]+$/, '') ?? 'New Study Material',
      type: materialType,
      uploadedAt: new Date().toISOString(),
      progress: 0,
      xpEarned: 0,
    });
    setLoading(false);
    router.replace({
      pathname: '/study/difficulty',
      params: { materialId: id, title: fileName?.replace(/\.[^.]+$/, '') ?? 'New Study Material' },
    });
  };

  if (loading) return <Screen scroll={false}><LoadingState message="AI is analyzing your material..." /></Screen>;

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.title}>Upload Materials</Text>
      <Text style={styles.sub}>PDFs, slides, textbooks, notes & exam questions</Text>

      <GlassCard style={styles.dropZone} onPress={pickDocument}>
        <Ionicons name="cloud-upload" size={48} color={colors.gold} />
        <Text style={styles.dropTitle}>{fileName ?? 'Tap to select file'}</Text>
        <Text style={styles.dropSub}>or drag from your device</Text>
      </GlassCard>

      <Text style={styles.examples}>Example uploads</Text>
      {['Microeconomics.pdf', 'CS101_Lecture5.pptx', 'Exam_Prep_2024.pdf'].map((ex) => (
        <GlassCard key={ex} style={styles.exampleRow} onPress={() => setFileName(ex)}>
          <Ionicons name="document" size={20} color={colors.gold} />
          <Text style={styles.exampleText}>{ex}</Text>
        </GlassCard>
      ))}

      <GlassCard style={styles.aiExplain}>
        <Ionicons name="sparkles" size={22} color={colors.gold} />
        <Text style={styles.aiTitle}>AI Study Engine</Text>
        <Text style={styles.aiBody}>After upload, choose difficulty and we'll generate quizzes, flashcards, mock exams & revision plans.</Text>
      </GlassCard>

      <GlowButton label={fileName ? 'Continue →' : 'Select File First'} onPress={confirmUpload} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  sub: { ...typography.body, color: colors.textMuted, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  dropZone: { margin: spacing.md, alignItems: 'center', paddingVertical: 40 },
  dropTitle: { ...typography.h3, color: colors.text, marginTop: spacing.md },
  dropSub: { ...typography.caption, color: colors.textMuted },
  examples: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginBottom: spacing.sm },
  exampleRow: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', gap: 10, alignItems: 'center' },
  exampleText: { ...typography.body, color: colors.text },
  aiExplain: { margin: spacing.md },
  aiTitle: { ...typography.h3, color: colors.gold, marginTop: 8 },
  aiBody: { ...typography.body, color: colors.textMuted, marginTop: 8, lineHeight: 22 },
});
