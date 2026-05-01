import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay
} from 'react-native-reanimated';

import Icon from 'react-native-vector-icons/MaterialIcons';

function Star({ filled, index, size, animate }) {
  const scale = useSharedValue(animate ? 0 : 1);
  const rotate = useSharedValue(animate ? -180 : 0);

  useEffect(() => {
    if (animate) {
      scale.value = withDelay(
        index * 100,
        withSpring(1)
      );

      rotate.value = withDelay(
        index * 100,
        withSpring(0)
      );
    }
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` }
    ]
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Icon
        name="star"
        size={size}
        color={filled ? '#FACC15' : '#D1D5DB'}
      />
    </Animated.View>
  );
}

export function StarRating({
  stars,
  maxStars = 3,
  size = 'md',
  animate = false
}) {
  const sizeMap = {
    sm: 24,
    md: 36,
    lg: 48
  };

  return (
    <View style={styles.container}>
      {Array.from({ length: maxStars }).map((_, i) => {
        const filled = i < stars;

        return (
          <Star
            key={i}
            filled={filled}
            index={i}
            size={sizeMap[size]}
            animate={animate}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8
  }
});