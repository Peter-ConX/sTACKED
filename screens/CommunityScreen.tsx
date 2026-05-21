import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { colors, typography, spacing } from '@/constants/theme';

const POSTS = [
  { id: '1', user: 'Amara O.', text: 'Just hit Level 15! The study streak system is addictive 🔥', likes: 42 },
  { id: '2', user: 'James K.', text: 'Anyone doing the Economics mock exam today?', likes: 18 },
  { id: '3', user: 'Chioma E.', text: 'Prayer streak at 30 days. Grateful for STACKD.', likes: 67 },
];

const GROUPS = [
  { name: 'UNILAG Study Circle', members: 234 },
  { name: 'Finance & Faith', members: 189 },
  { name: 'CS Exam Prep 2025', members: 412 },
];

export default function CommunityScreen() {
  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ margin: spacing.md }} />
      <Text style={styles.title}>Community</Text>
      <Text style={styles.sub}>Grow together · Share wins · Stay accountable</Text>

      <Text style={styles.section}>Study Groups</Text>
      {GROUPS.map((g) => (
        <GlassCard key={g.name} style={styles.groupRow}>
          <Ionicons name="people" size={24} color={colors.gold} />
          <View style={styles.groupInfo}>
            <Text style={styles.groupName}>{g.name}</Text>
            <Text style={styles.groupMeta}>{g.members} members</Text>
          </View>
          <GlowButton label="Join" onPress={() => {}} small />
        </GlassCard>
      ))}

      <Text style={styles.section}>Feed</Text>
      {POSTS.map((p) => (
        <GlassCard key={p.id} style={styles.post}>
          <Text style={styles.postUser}>{p.user}</Text>
          <Text style={styles.postText}>{p.text}</Text>
          <View style={styles.postFooter}>
            <Ionicons name="heart" size={18} color={colors.danger} />
            <Text style={styles.likes}>{p.likes}</Text>
          </View>
        </GlassCard>
      ))}

      <GlowButton label="Share Your Win" onPress={() => {}} variant="outline" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md },
  sub: { ...typography.caption, color: colors.textMuted, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginBottom: spacing.sm },
  groupRow: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: 12 },
  groupInfo: { flex: 1 },
  groupName: { ...typography.body, color: colors.text, fontWeight: '600' },
  groupMeta: { ...typography.micro, color: colors.textMuted },
  post: { marginHorizontal: spacing.md, marginBottom: spacing.sm },
  postUser: { ...typography.caption, color: colors.gold, fontWeight: '600' },
  postText: { ...typography.body, color: colors.text, marginTop: 6, lineHeight: 22 },
  postFooter: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  likes: { ...typography.caption, color: colors.textMuted },
});
