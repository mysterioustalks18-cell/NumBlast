import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LEADERBOARD_RIVALS } from '../constants/game';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const MEDALS = ['🥇', '🥈', '🥉'];

export default function LeaderboardScreen({ save }) {
  const board = [
    ...LEADERBOARD_RIVALS,
    { name: 'You', score: save.best ?? 0, isYou: true },
  ].sort((a, b) => b.score - a.score);

  const yourRank = board.findIndex(r => r.isYou) + 1;

  return (
    <LinearGradient colors={['#0c0c18', '#0c0c14']} style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Leaderboard</Text>
            <View style={styles.rankBadge}>
              <Text style={styles.rankBadgeText}>Your rank #{yourRank}</Text>
            </View>
          </View>
          <Text style={styles.sub}>Weekly · Resets every Sunday</Text>

          {board.map((entry, i) => (
            <View
              key={entry.name + i}
              style={[styles.row, entry.isYou && styles.rowYou]}
            >
              <Text style={styles.rank}>
                {i < 3 ? MEDALS[i] : `${i + 1}`}
              </Text>
              <Text style={[styles.name, entry.isYou && styles.nameYou]}>
                {entry.isYou ? `${entry.name} (you)` : entry.name}
              </Text>
              <Text style={[styles.score, entry.isYou && styles.scoreYou]}>
                {entry.score.toLocaleString()}
              </Text>
            </View>
          ))}

          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              🏆 Top 3 players earn bonus power-ups next week. Play daily challenges to climb the ranks faster.
            </Text>
          </View>
          <Text style={styles.note}>
            Real-time global leaderboards coming in v2 via Firebase.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { fontSize: 22, fontWeight: '900', color: COLORS.text },
  rankBadge: {
    backgroundColor: COLORS.purpleDim,
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 0.5,
    borderColor: COLORS.purple,
  },
  rankBadgeText: { fontSize: 11, fontWeight: '600', color: COLORS.purpleLight },
  sub: { fontSize: 12, color: COLORS.textSecondary, marginBottom: SPACING.lg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: RADIUS.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  rowYou: {
    backgroundColor: 'rgba(83,74,183,0.2)',
    borderColor: COLORS.purple,
  },
  rank: { fontSize: 16, minWidth: 28, textAlign: 'center' },
  name: { flex: 1, fontSize: 13, fontWeight: '500', color: COLORS.text },
  nameYou: { color: COLORS.purpleLight, fontWeight: '700' },
  score: { fontSize: 13, color: COLORS.textSecondary },
  scoreYou: { color: COLORS.purpleLight, fontWeight: '700' },
  infoCard: {
    backgroundColor: 'rgba(186,117,23,0.12)',
    borderRadius: RADIUS.lg,
    borderWidth: 0.5,
    borderColor: COLORS.amberLight,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  infoText: { fontSize: 12, color: COLORS.amberLight, lineHeight: 18 },
  note: { fontSize: 11, color: COLORS.textTertiary, textAlign: 'center' },
});
