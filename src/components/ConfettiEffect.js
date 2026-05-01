import React, { useEffect, useState } from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay
} from 'react-native-reanimated';

const { height, width } = Dimensions.get('window');

function ConfettiPiece({ piece }) {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      piece.delay * 1000,
      withTiming(height + 50, { duration: 2000 })
    );

    opacity.value = withDelay(
      piece.delay * 1000,
      withTiming(0, { duration: 2000 })
    );

    rotate.value = withDelay(
      piece.delay * 1000,
      withTiming(360, { duration: 2000 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: translateY.value },
        { rotate: `${rotate.value}deg` }
      ],
      opacity: opacity.value
    };
  });

  return (
    <Animated.View
      style={[
        styles.piece,
        {
          backgroundColor: piece.color,
          left: (piece.x / 100) * width
        },
        animatedStyle
      ]}
    />
  );
}

export function ConfettiEffect({ show }) {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    if (show) {
      const pieces = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: ['#fbbf24', '#f59e0b', '#10b981', '#3b82f6', '#ec4899'][
          Math.floor(Math.random() * 5)
        ],
        delay: Math.random() * 0.3
      }));

      setConfetti(pieces);
    } else {
      setConfetti([]);
    }
  }, [show]);

  if (!show) return null;

  return (
    <View style={styles.container} pointerEvents="none">
      {confetti.map((piece) => (
        <ConfettiPiece key={piece.id} piece={piece} />
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 999,
    overflow: 'hidden'
  },
  piece: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    top: -20
  }
});