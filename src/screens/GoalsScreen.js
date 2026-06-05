import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ACHIEVEMENTS } from '../constants/game';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const ICONS = {
  merges: '🔗',
  maxCombo: '🔥',
  topScore: '📊',
  maxLevel: '🪜',
  dailyCount: '📅',
  games: '🎮',
};

export default function GoalsScreen({ save }) {
  const stats = save.stats ?? {};
  const totalPts = ACHIEVEMENTS
    .filter(a => (stats[a.field] ?? 0) >= a.req)
    .reduce((s, a) => s + a.pts, 0);

  return (
    <LinearGradient colors={['#0c0c18', '#0c0c14']} style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Goals</Text>
          <Text style={styles.sub}>
            {ACHIEVEMENTS.filter(a => (stats[a.field] ?? 0) >= a.req).length} / {ACHIEVEMENTS.length} completed · {totalPts.toLocaleString()} pts earned
          </Text>

          {ACHIEVEMENTS.map(a => {
            const cur = Math.min(stats[a.field] ?? 0, a.req);
            const done = cur >= a.req;
            const pct = cur / a.req;
            return (
              <View key={a.id} style={[styles.row, done && styles.rowDone]}>
                <Text style={[styles.icon, !done && { opacity: 0.4 }]}>
                  {done ? '✅' : (ICONS[a.field] ?? '⭐')}
                </Text>
                <View style={styles.info}>
                  <Text style={[styles.name, done && styles.nameDone]}>{a.name}</Text>
                  <Text style={styles.desc}>{a.desc}</Text>
                  {!done && (
                    <View style={styles.progWrap}>
                      <View style={[styles.prog, { width: `${pct * 100}%` }]} />
                    </View>
                  )}
                  <Text style={styles.progress}>
                    {cur.toLocaleString()} / {a.req.toLocaleString()}
                  </Text>
                </View>
                <Text style={[styles.pts, done && styles.ptsDone]}>+{a.pts}</Text>
              </View>
            );
          })}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  title: { fontSize: 22, fontWeight: '900', color: COLORS.text, marginBottom: 4 },
  sub: { fontSize: 12, color: COLORS.textSecondary, marginBottom: SPACING.lg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: RADIUS.lg,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  rowDone: {
    backgroundColor: 'rgba(29,158,117,0.1)',
    borderColor: 'rgba(29,158,117,0.4)',
  },
  icon: { fontSize: 22, minWidth: 28, textAlign: 'center' },
  info: { flex: 1 },
  name: { fontSize: 13, fontWeight: '600', color: COLORS.text, marginBottom: 2 },
  nameDone: { color: COLORS.tealLight },
  desc: { fontSize: 11, color: COLORS.textSecondary, marginBottom: 4 },
  progWrap: {
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 3,
  },
  prog: { height: 3, backgroundColor: COLORS.purple, borderRadius: 2 },
  progress: { fontSize: 10, color: COLORS.textTertiary },
  pts: { fontSize: 13, fontWeight: '700', color: COLORS.textTertiary },
  ptsDone: { color: COLORS.purpleLight },
});
