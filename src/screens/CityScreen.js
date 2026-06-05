import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BUILDINGS } from '../constants/game';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

export default function CityScreen({ save, onPlay }) {
  const cityPts = save.cityPts ?? 0;
  const unlocked = BUILDINGS.filter(b => cityPts >= b.req).length;
  const nextBuilding = BUILDINGS.find(b => cityPts < b.req);
  const progress = nextBuilding
    ? Math.min((cityPts - (BUILDINGS[BUILDINGS.indexOf(nextBuilding) - 1]?.req ?? 0)) /
        (nextBuilding.req - (BUILDINGS[BUILDINGS.indexOf(nextBuilding) - 1]?.req ?? 0)), 1)
    : 1;

  return (
    <LinearGradient colors={['#0c0c18', '#0c0c14']} style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Your City</Text>
          <Text style={styles.sub}>{cityPts.toLocaleString()} city points · {unlocked}/{BUILDINGS.length} buildings</Text>

          {nextBuilding && (
            <View style={styles.progressCard}>
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Next: {nextBuilding.icon} {nextBuilding.name}</Text>
                <Text style={styles.progressPts}>{nextBuilding.req.toLocaleString()} pts</Text>
              </View>
              <View style={styles.barBg}>
                <View style={[styles.bar, { width: `${progress * 100}%` }]} />
              </View>
            </View>
          )}

          <View style={styles.grid}>
            {BUILDINGS.map((b, i) => {
              const isUnlocked = cityPts >= b.req;
              return (
                <View
                  key={b.name}
                  style={[styles.building, isUnlocked && styles.buildingUnlocked, !isUnlocked && styles.buildingLocked]}
                >
                  <Text style={[styles.bIcon, !isUnlocked && { opacity: 0.25 }]}>{b.icon}</Text>
                  <Text style={[styles.bName, !isUnlocked && { color: COLORS.textTertiary }]}>{b.name}</Text>
                  <Text style={styles.bReq}>
                    {isUnlocked ? '✓ Unlocked' : `${b.req.toLocaleString()} pts`}
                  </Text>
                </View>
              );
            })}
          </View>

          <Pressable style={styles.playBtn} onPress={onPlay}>
            <Text style={styles.playBtnText}>Keep Playing →</Text>
          </Pressable>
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
  progressCard: {
    backgroundColor: 'rgba(83,74,183,0.12)',
    borderRadius: RADIUS.lg,
    borderWidth: 0.5,
    borderColor: COLORS.purple,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 12, fontWeight: '600', color: COLORS.purpleLight },
  progressPts: { fontSize: 11, color: COLORS.textSecondary },
  barBg: { height: 5, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' },
  bar: { height: 5, backgroundColor: COLORS.purple, borderRadius: 3 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.lg },
  building: {
    width: '31%',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: RADIUS.lg,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    padding: SPACING.sm,
    alignItems: 'center',
  },
  buildingUnlocked: {
    backgroundColor: 'rgba(83,74,183,0.15)',
    borderColor: 'rgba(83,74,183,0.5)',
  },
  buildingLocked: { opacity: 0.6 },
  bIcon: { fontSize: 26, marginBottom: 4 },
  bName: { fontSize: 11, fontWeight: '600', color: COLORS.text, marginBottom: 2, textAlign: 'center' },
  bReq: { fontSize: 9, color: COLORS.textTertiary, textAlign: 'center' },
  playBtn: {
    backgroundColor: COLORS.purple,
    borderRadius: RADIUS.full,
    paddingVertical: 13,
    alignItems: 'center',
  },
  playBtnText: { fontSize: 14, fontWeight: '700', color: COLORS.purpleLight },
});
