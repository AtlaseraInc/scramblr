/**
 * AnswerSlot.js
 *
 * This component represents a single answer slot in the game.It can either be empty
 * or filled with a letter tile. When filled, it can also indicate whether the letter
 * is correct or not by changing its border color and adding a glow effect.
 *
 * Reads from: - COLORS, TILE_SIZE, TILE_COLORS from ../utils/Constants for styling and color management.
 * Dispatches: - onPress callback when the slot is pressed, typically used to remove the letter from the slot.
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';
import { COLORS, TILE_SIZE, TILE_COLORS } from '../utils/Constants';

/**
 * This function represents an answer slot in the game. It can either be empty or filled with a letter tile.
 * When filled, it can also indicate whether the letter is correct or not by changing its border color and adding a glow effect.
 *
 * @param param0, the props object containing the following properties:
 * @param param0.index, the index of the slot in the answer array, used for displaying a placeholder number when the slot is empty.
 * @param param0.letter, the letter to display in the slot, if any.
 * @param param0.colorIndex, the index used to determine the color of the letter tile when filled.
 * @param param0.isCorrect, a boolean indicating whether the letter in the slot is correct or not, used to trigger the glow effect.
 * @param param0.onPress, a callback function to be called when the slot is pressed, typically used to remove the letter from the slot.
 * @returns {React.JSX.Element}
 * @constructor
 */
export default function AnswerSlot({
  index,
  letter,
  colorIndex,
  isCorrect,
  onPress,
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const tileColor = letter
    ? TILE_COLORS[colorIndex % TILE_COLORS.length]
    : null;

  // Trigger scale animation when letter changes
  useEffect(() => {
    if (letter) {
      Animated.sequence([
        Animated.spring(scaleAnim, {
          toValue: 1.12,
          friction: 4,
          useNativeDriver: false,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          useNativeDriver: false,
        }),
      ]).start();
    }
  }, [letter]);

  // Trigger glow effect when isCorrect changes
  useEffect(() => {
    Animated.timing(glowAnim, {
      toValue: isCorrect ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [isCorrect]);

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.border, COLORS.neonGreen],
  });

  const shadowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.8],
  });

  // Handle press event for the slot
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={letter ? 0.7 : 1}
      disabled={!letter}
    >
      <Animated.View
        style={[
          styles.slot,
          letter && styles.slotFilled,
          {
            borderColor,
            transform: [{ scale: scaleAnim }],
            shadowColor: COLORS.neonGreen,
            shadowOpacity,
            shadowRadius: 8,
          },
        ]}
      >
        {letter ? (
          <View style={[styles.filledTile, { backgroundColor: tileColor }]}>
            <Text style={styles.filledLetter}>{letter}</Text>
            <View style={styles.gloss} pointerEvents="none" />
            {isCorrect && <View style={styles.correctDot} />}
          </View>
        ) : (
          <Text style={styles.placeholder}>{index + 1}</Text>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

/*
 * Styles for the AnswerSlot component
 */
const styles = StyleSheet.create({
  slot: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.slotEmpty,
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  slotFilled: {
    borderStyle: 'solid',
  },
  filledTile: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4,
    borderBottomColor: 'rgba(0,0,0,0.3)',
  },
  filledLetter: {
    fontSize: 24,
    fontWeight: '900',
    fontFamily: 'monospace',
    color: '#0A0A0F',
  },
  gloss: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  correctDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.neonGreen,
  },
  placeholder: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: COLORS.border,
  },
});
