import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DAILY_TARGET, DAILY_REWARDS } from '../constants/game';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function DailyScreen({ save, onStartDaily }) {
  const streakCount = (save.streak ?? []).filter(Boolean).length;

  return (
    <LinearGradient colors={['#0c0c18', '#0c0c14']} style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Daily Challenge</Text>

          <View style={styles.targetCard}>
            <Text style={styles.targetLabel}>TODAY'S TARGET</Text>
            <Text style={styles.targetScore}>{DAILY_TARGET.toLocaleString()}</Text>
            <Text style={styles.targetSub}>pts to win</Text>
            <View style={styles.rewardRow}>
              <Text style={styles.rewardText}>
                🎁 Reward: +{DAILY_REWARDS.bomb} bombs · +{DAILY_REWARDS.wild} wilds · +{DAILY_REWARDS.freeze} freeze
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.streakRow}>
            {DAYS.map((d, i) => (
              <View key={i} style={[styles.day, save.streak?.[i] && styles.dayOn]}>
                <Text style={[styles.dayText, save.streak?.[i] && styles.dayTextOn]}>{d}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.streakCount}>
            {streakCount > 0 ? `🔥 ${streakCount}-day streak!` : 'Start your streak today!'}
          </Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>How it works</Text>
            <Text style={styles.infoText}>
              Every day a new board is generated — same board for all players. Hit the target score
              to claim your bonus power-ups and extend your streak. Come back every day to keep it going.
            </Text>
          </View>

          {save.dailyDone ? (
            <View style={styles.doneCard}>
              <Text style={styles.doneIcon}>✅</Text>
              <Text style={styles.doneTitle}>Completed today!</Text>
              <Text style={styles.doneSub}>Come back tomorrow for a new challenge.</Text>
            </View>
          ) : (
            <Pressable style={styles.startBtn} onPress={onStartDaily}>
              <Text style={styles.startBtnText}>Start Today's Challenge</Text>
            </Pressable>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  title: { fontSize: 22, fontWeight: '900', color: COLORS.text, marginBottom: SPACING.md },
  targetCard: {
    backgroundColor: 'rgba(83,74,183,0.15)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.purple,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  targetLabel: { fontSize: 10, fontWeight: '600', color: COLORS.purpleLight, letterSpacing: 1, marginBottom: 4 },
  targetScore: { fontSize: 48, fontWeight: '900', color: COLORS.text, lineHeight: 54 },
  targetSub: { fontSize: 13, color: COLORS.textSecondary, marginBottom: SPACING.sm },
  rewardRow: {
    backgroundColor: 'rgba(186,117,23,0.15)',
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
  },
  rewardText: { fontSize: 11, color: COLORS.amberLight, textAlign: 'center' },
  sectionTitle: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary, marginBottom: SPACING.sm, letterSpacing: 0.5 },
  streakRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.sm },
  day: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayOn: { backgroundColor: COLORS.purple },
  dayText: { fontSize: 11, fontWeight: '600', color: COLORS.textTertiary },
  dayTextOn: { color: COLORS.purpleLight },
  streakCount: { fontSize: 13, color: COLORS.textSecondary, marginBottom: SPACING.lg, textAlign: 'center' },
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: RADIUS.lg,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  infoTitle: { fontSize: 13, fontWeight: '600', color: COLORS.text, marginBottom: 6 },
  infoText: { fontSize: 12, color: COLORS.textSecondary, lineHeight: 18 },
  doneCard: {
    backgroundColor: 'rgba(29,158,117,0.12)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.teal,
    padding: SPACING.lg,
    alignItems: 'center',
  },
  doneIcon: { fontSize: 32, marginBottom: 8 },
  doneTitle: { fontSize: 16, fontWeight: '700', color: COLORS.tealLight, marginBottom: 4 },
  doneSub: { fontSize: 12, color: COLORS.textSecondary },
  startBtn: {
    backgroundColor: COLORS.purple,
    borderRadius: RADIUS.full,
    paddingVertical: 14,
    alignItems: 'center',
  },
  startBtnText: { fontSize: 15, fontWeight: '700', color: COLORS.purpleLight },
});
