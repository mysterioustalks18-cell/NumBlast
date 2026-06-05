import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import Tile from './Tile';
import { ROWS, COLS } from '../constants/game';
import { SPACING } from '../constants/theme';

export default function Board({ grid, onCellPress, selected, hint, mergeFlash }) {
  const { width } = useWindowDimensions();
  const boardSize = width - SPACING.lg * 2;
  const gap = 4;
  const tileSize = (boardSize - gap * (COLS - 1)) / COLS;

  const isFlashing = (r, c) =>
    mergeFlash.some(f => f.row === r && f.col === c);

  return (
    <View style={[styles.board, { width: boardSize, gap }]}>
      {grid.map((row, r) =>
        row.map((val, c) => (
          <Tile
            key={`${r}_${c}`}
            val={val || null}
            size={tileSize}
            onPress={() => onCellPress(r, c)}
            isSelected={
              selected?.type === 'cell' &&
              selected.row === r &&
              selected.col === c
            }
            isHint={hint?.row === r && hint?.col === c}
            isFlashing={isFlashing(r, c)}
          />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'center',
  },
});
