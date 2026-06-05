import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Tile from './Tile';
import { COLORS, SPACING } from '../constants/theme';

export default function QueueRow({ queue, selected, onQueuePress }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>NEXT</Text>
      <View style={styles.tiles}>
        {queue.map((val, i) => (
          <View key={i} style={styles.slot}>
            <Tile
              val={val}
              size={46}
              onPress={() => onQueuePress(i)}
              isSelected={selected?.type === 'queue' && selected.idx === i}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.textTertiary,
    letterSpacing: 1,
    minWidth: 38,
  },
  tiles: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  slot: {},
});
