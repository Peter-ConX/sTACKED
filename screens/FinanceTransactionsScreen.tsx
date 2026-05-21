import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAppStore } from '@/store';
import { colors, typography, spacing } from '@/constants/theme';

const SAMPLE_TX = [
  { id: '1', label: 'Campus Cafe', amount: -12.5, date: 'Today' },
  { id: '2', label: 'Freelance Payment', amount: 250, date: 'Yesterday' },
  { id: '3', label: 'Textbooks', amount: -45, date: 'Mon' },
];

export default function TransactionsScreen() {
  const hasTransactions = useAppStore((s) => s.finance.hasTransactions);
  const addTransaction = useAppStore((s) => s.addTransaction);
  const completeQuest = useAppStore((s) => s.completeQuest);
  const updateQuestProgress = useAppStore((s) => s.updateQuestProgress);
  const [amount, setAmount] = useState('');
  const [label, setLabel] = useState('');
  const [success, setSuccess] = useState(false);

  const handleAdd = () => {
    addTransaction();
    updateQuestProgress('q4', 1);
    completeQuest('q4');
    setSuccess(true);
    setAmount('');
    setLabel('');
  };

  return (
    <Screen>
      <GlowButton label="← Back" onPress={() => router.back()} variant="ghost" style={{ alignSelf: 'flex-start', margin: spacing.md }} />
      <Text style={styles.title}>Transactions</Text>

      <GlassCard style={styles.form}>
        <Text style={styles.formTitle}>Log Expense</Text>
        <TextInput
          style={styles.input}
          placeholder="Description"
          placeholderTextColor={colors.textDim}
          value={label}
          onChangeText={setLabel}
        />
        <TextInput
          style={styles.input}
          placeholder="Amount"
          placeholderTextColor={colors.textDim}
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />
        <GlowButton label={success ? 'Logged ✓' : 'Save Transaction'} onPress={handleAdd} />
      </GlassCard>

      {!hasTransactions ? (
        <EmptyState
          icon="wallet-outline"
          title="No transactions yet"
          message="Start tracking expenses to unlock Finance XP and insights."
          primaryAction={{ label: 'Log First Expense', onPress: handleAdd }}
        />
      ) : (
        <>
          <Text style={styles.section}>Recent</Text>
          {SAMPLE_TX.map((tx) => (
            <GlassCard key={tx.id} style={styles.txRow}>
              <View>
                <Text style={styles.txLabel}>{tx.label}</Text>
                <Text style={styles.txDate}>{tx.date}</Text>
              </View>
              <Text style={[styles.txAmount, tx.amount < 0 ? styles.negative : styles.positive]}>
                {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
              </Text>
            </GlassCard>
          ))}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.hero, color: colors.text, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  form: { marginHorizontal: spacing.md, marginBottom: spacing.md },
  formTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
  input: {
    backgroundColor: colors.navy600,
    borderRadius: 12,
    padding: 14,
    color: colors.text,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  section: { ...typography.h3, color: colors.text, marginHorizontal: spacing.md, marginBottom: spacing.sm },
  txRow: { marginHorizontal: spacing.md, marginBottom: spacing.sm, flexDirection: 'row', justifyContent: 'space-between' },
  txLabel: { ...typography.body, color: colors.text, fontWeight: '600' },
  txDate: { ...typography.micro, color: colors.textMuted },
  txAmount: { ...typography.h3 },
  negative: { color: colors.danger },
  positive: { color: colors.success },
});
