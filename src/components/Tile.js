import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, Animated, Pressable } from 'react-native';
import { TILE_PALETTE, SPECIAL_TILES } from '../constants/theme';

function getPalette(val) {
  if (val === 'B') return SPECIAL_TILES.B;
  if (val === 'W') return SPECIAL_TILES.W;
  if (val === 'F') return SPECIAL_TILES.F;
  if (typeof val === 'number') return TILE_PALETTE[(val - 1) % TILE_PALETTE.length];
  return null;
}

function getLabel(val) {
  if (val === 'B') return '💥';
  if (val === 'W') return '✨';
  if (val === 'F') return '❄️';
  if (typeof val === 'number') return String(Math.pow(2, val));
  return '';
}

export default function Tile({ val, size, onPress, isSelected, isHint, isFlashing }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const flashAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isFlashing) {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.35, duration: 80, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 0.88, duration: 80, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1.0,  duration: 80, useNativeDriver: true }),
      ]).start();
    }
  }, [isFlashing]);

  useEffect(() => {
    if (isSelected) {
      Animated.timing(scaleAnim, { toValue: 1.1, duration: 120, useNativeDriver: true }).start();
    } else {
      Animated.timing(scaleAnim, { toValue: 1.0, duration: 100, useNativeDriver: true }).start();
    }
  }, [isSelected]);

  const palette = val ? getPalette(val) : null;
  const label = val ? getLabel(val) : '';
  const fontSize = size > 50 ? 15 : size > 40 ? 13 : 11;
  const emojiSize = size > 50 ? 18 : size > 40 ? 16 : 13;

  return (
    <Pressable onPress={onPress} style={{ width: size, height: size, padding: 2 }}>
      <Animated.View
        style={[
          styles.tile,
          {
            backgroundColor: palette?.bg ?? 'rgba(255,255,255,0.04)',
            borderColor: isHint
              ? '#1D9E75'
              : isSelected
              ? 'rgba(255,255,255,0.6)'
              : palette?.border ?? 'rgba(255,255,255,0.07)',
            borderWidth: (isHint || isSelected) ? 2 : 1,
            borderStyle: isHint ? 'dashed' : 'solid',
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {!!val && (
          <Text
            style={{
              color: palette?.fg ?? 'rgba(255,255,255,0.3)',
              fontSize: ['B','W','F'].includes(val) ? emojiSize : fontSize,
              fontWeight: '700',
              textAlign: 'center',
            }}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {label}
          </Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
