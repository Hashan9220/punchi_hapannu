import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export function StreakBadge({ streak, size = 'md' }) {
  if (streak === 0) return null;

  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, {
      stiffness: 200
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const sizeStyles = {
    sm: {
      paddingVertical: 4,
      paddingHorizontal: 10
    },
    md: {
      paddingVertical: 8,
      paddingHorizontal: 14
    },
    lg: {
      paddingVertical: 12,
      paddingHorizontal: 18
    }
  };

  const textSizes = {
    sm: 12,
    md: 16,
    lg: 20
  };

  const iconSizes = {
    sm: 16,
    md: 22,
    lg: 28
  };

  return (
    <Animated.View
      style={[
        styles.container,
        sizeStyles[size],
        animatedStyle
      ]}
    >
      <Icon
        name="fire"
        size={iconSizes[size]}
        color="#FDE68A"
        style={{ marginRight: 6 }}
      />

      <Text style={[styles.text, { fontSize: textSizes[size] }]}>
        {streak} day{streak !== 1 ? 's' : ''}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#F97316', // orange base
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5
  },
  text: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});