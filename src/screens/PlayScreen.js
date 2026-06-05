import React from 'react';
import {
  View, Text, ScrollView, Pressable, StyleSheet, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import HUD from '../components/HUD';
import QueueRow from '../components/QueueRow';
import PowerUps from '../components/PowerUps';
import Board from '../components/Board';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

export default function PlayScreen({ game, save }) {
  const {
    grid, queue, score, level, combo, totalMerges,
    selected, hint, message, gameOver, mergeFlash,
    startNew, startDaily,
    onCellPress, onQueuePress, onPowerPress, onHintPress,
  } = game;

  return (
    <LinearGradient colors={['#0c0c18', '#0c0c14']} style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#0c0c14" />
        <ScrollView
          contentContainerStyle={styles.scroll}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Level badge */}
          <View style={styles.levelRow}>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>LVL {level}</Text>
            </View>
            {game.isDaily && (
              <View style={styles.dailyBadge}>
                <Text style={styles.dailyText}>📅 DAILY</Text>
              </View>
            )}
          </View>

          <HUD
            score={score}
            best={save.best}
            level={level}
            combo={combo}
            totalMerges={totalMerges}
          />

          <PowerUps
            powers={save.powers}
            selected={selected}
            onPowerPress={onPowerPress}
            onHintPress={onHintPress}
          />

          <QueueRow
            queue={queue}
            selected={selected}
            onQueuePress={onQueuePress}
          />

          <Board
            grid={grid}
            onCellPress={onCellPress}
            selected={selected}
            hint={hint}
            mergeFlash={mergeFlash}
          />

          {/* Message bar */}
          <View style={styles.msgBar}>
            <Text style={styles.msgText} numberOfLines={1}>
              {message}
            </Text>
          </View>

          {/* Buttons */}
          <View style={styles.btnRow}>
            <Pressable style={styles.btnPrimary} onPress={() => startNew()}>
              <Text style={styles.btnPrimaryText}>New Game</Text>
            </Pressable>
            {!save.dailyDone && (
              <Pressable style={styles.btnSecondary} onPress={startDaily}>
                <Text style={styles.btnSecondaryText}>📅 Daily</Text>
              </Pressable>
            )}
          </View>

          {gameOver && (
            <View style={styles.gameOverBanner}>
              <Text style={styles.gameOverTitle}>Game Over</Text>
              <Text style={styles.gameOverScore}>
                {score.toLocaleString()} pts
              </Text>
              {score > save.best - score && (
                <Text style={styles.gameOverSub}>🏆 New best!</Text>
              )}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  scroll: { paddingBottom: SPACING.xl },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  levelBadge: {
    backgroundColor: COLORS.purple,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  levelText: { fontSize: 10, fontWeight: '700', color: COLORS.purpleLight, letterSpacing: 1 },
  dailyBadge: {
    backgroundColor: 'rgba(186,117,23,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    borderWidth: 0.5,
    borderColor: COLORS.amberLight,
  },
  dailyText: { fontSize: 10, fontWeight: '600', color: COLORS.amberLight },
  msgBar: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    minHeight: 20,
    alignItems: 'center',
  },
  msgText: { fontSize: 12, color: COLORS.textSecondary, textAlign: 'center' },
  btnRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },
  btnPrimary: {
    flex: 1,
    backgroundColor: COLORS.purple,
    borderRadius: RADIUS.full,
    paddingVertical: 12,
    alignItems: 'center',
  },
  btnPrimaryText: { fontSize: 14, fontWeight: '700', color: COLORS.purpleLight },
  btnSecondary: {
    flex: 1,
    backgroundColor: 'rgba(186,117,23,0.2)',
    borderRadius: RADIUS.full,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: COLORS.amberLight,
  },
  btnSecondaryText: { fontSize: 14, fontWeight: '600', color: COLORS.amberLight },
  gameOverBanner: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    backgroundColor: 'rgba(83,74,183,0.15)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.purple,
    padding: SPACING.lg,
    alignItems: 'center',
  },
  gameOverTitle: { fontSize: 16, fontWeight: '700', color: COLORS.purpleLight, marginBottom: 4 },
  gameOverScore: { fontSize: 32, fontWeight: '900', color: COLORS.text },
  gameOverSub: { fontSize: 13, color: COLORS.amberLight, marginTop: 4 },
});
