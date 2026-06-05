import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/theme';
import { MERGES_PER_LEVEL } from '../constants/game';

function StatBox({ label, value, accent }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current !== value) {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.18, duration: 100, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1.0,  duration: 100, useNativeDriver: true }),
      ]).start();
      prevValue.current = value;
    }
  }, [value]);

  return (
    <View style={styles.box}>
      <Text style={styles.boxLabel}>{label}</Text>
      <Animated.Text
        style={[styles.boxValue, accent && { color: accent }, { transform: [{ scale: scaleAnim }] }]}
      >
        {value}
      </Animated.Text>
    </View>
  );
}

export default function HUD({ score, best, level, combo, totalMerges }) {
  const progress = Math.min((totalMerges % (level * MERGES_PER_LEVEL)) / (level * MERGES_PER_LEVEL), 1);
  const barWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(barWidth, { toValue: progress, duration: 400, useNativeDriver: false }).start();
  }, [progress]);

  return (
    <View>
      <View style={styles.row}>
        <StatBox label="SCORE" value={score.toLocaleString()} />
        <StatBox label="BEST"  value={best.toLocaleString()}  accent={COLORS.amberLight} />
        <StatBox label="COMBO" value={`x${Math.max(1, combo)}`} accent={COLORS.purpleLight} />
        <StatBox label="LEVEL" value={String(level)} accent={COLORS.tealLight} />
      </View>
      <View style={styles.barWrap}>
        <Animated.View
          style={[styles.bar, {
            width: barWidth.interpolate({ inputRange: [0,1], outputRange: ['0%','100%'] })
          }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  box: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: RADIUS.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    paddingVertical: 8,
    alignItems: 'center',
  },
  boxLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.textTertiary,
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  boxValue: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  barWrap: {
    marginHorizontal: SPACING.lg,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  bar: {
    height: 3,
    backgroundColor: COLORS.purple,
    borderRadius: 2,
  },
});
