import React, { useMemo, useEffect } from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withDelay,
  Easing
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

function FloatingItem({ item }) {
  const translateY = useSharedValue(0);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      item.delay * 1000,
      withRepeat(
        withTiming(-30, {
          duration: item.duration * 1000,
          easing: Easing.inOut(Easing.ease)
        }),
        -1,
        true
      )
    );

    rotate.value = withDelay(
      item.delay * 1000,
      withRepeat(
        withTiming(10, {
          duration: item.duration * 1000,
          easing: Easing.inOut(Easing.ease)
        }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` }
    ]
  }));

  return (
    <Animated.View
      style={[
        styles.item,
        {
          left: (item.x / 100) * width,
          top: (item.y / 100) * height
        },
        animatedStyle
      ]}
    >
      <Text style={styles.text}>{item.symbol}</Text>
    </Animated.View>
  );
}

export function FloatingMath() {
  const symbols = ['➕', '➖', '✖️', '➗', '🟰', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'];

  const positions = useMemo(() => {
    return Array.from({ length: 15 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2
    }));
  }, []);

  return (
    <View style={styles.container} pointerEvents="none">
      {positions.map((item, index) => (
        <FloatingItem key={index} item={item} />
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.2
  },
  item: {
    position: 'absolute'
  },
  text: {
    fontSize: 30
  }
});