import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const POWERS = [
  { key: 'bomb',   label: 'Bomb',   icon: '💥', color: COLORS.redLight   },
  { key: 'wild',   label: 'Wild',   icon: '✨', color: COLORS.amberLight },
  { key: 'freeze', label: 'Freeze', icon: '❄️', color: COLORS.blueLight  },
];

export default function PowerUps({ powers, selected, onPowerPress, onHintPress }) {
  return (
    <View style={styles.row}>
      {POWERS.map(p => {
        const count = powers[p.key] ?? 0;
        const isActive = selected?.type === 'power' && selected.power === p.key;
        const disabled = count === 0;
        return (
          <Pressable
            key={p.key}
            onPress={() => !disabled && onPowerPress(p.key)}
            style={[
              styles.btn,
              isActive && styles.btnActive,
              disabled && styles.btnDisabled,
            ]}
          >
            <Text style={styles.icon}>{p.icon}</Text>
            <Text style={[styles.label, { color: disabled ? COLORS.textTertiary : p.color }]}>
              {p.label}
            </Text>
            <Text style={[styles.count, disabled && { color: COLORS.textTertiary }]}>
              x{count}
            </Text>
          </Pressable>
        );
      })}
      <Pressable onPress={onHintPress} style={styles.btn}>
        <Text style={styles.icon}>💡</Text>
        <Text style={[styles.label, { color: COLORS.textSecondary }]}>Hint</Text>
        <Text style={styles.count}>free</Text>
      </Pressable>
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
  btn: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: RADIUS.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    paddingVertical: 7,
    alignItems: 'center',
  },
  btnActive: {
    backgroundColor: 'rgba(83,74,183,0.3)',
    borderColor: COLORS.purple,
  },
  btnDisabled: {
    opacity: 0.35,
  },
  icon: { fontSize: 16, marginBottom: 1 },
  label: { fontSize: 9, fontWeight: '600', letterSpacing: 0.3 },
  count: { fontSize: 10, fontWeight: '600', color: COLORS.textSecondary, marginTop: 1 },
});
