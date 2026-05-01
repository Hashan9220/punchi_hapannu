import React, { useEffect } from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming
} from 'react-native-reanimated';

export function OptionButton({
  option,
  onPress,
  state = 'default',
  disabled = false
}) {
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);

  // animations (correct / wrong)
  useEffect(() => {
    if (state === 'correct') {
      scale.value = withSequence(
        withSpring(1.1),
        withSpring(1)
      );
    }

    if (state === 'wrong') {
      translateX.value = withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
    }
  }, [state]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateX: translateX.value }
    ]
  }));

  const handlePressIn = () => {
    if (state === 'default') {
      scale.value = withSpring(0.95);
    }
  };

  const handlePressOut = () => {
    if (state === 'default') {
      scale.value = withSpring(1);
    }
  };

  return (
    <TouchableOpacity
    style={{ width: '42%',margin:10 }}
      onPress={onPress}
      disabled={disabled || state === 'disabled'}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <Animated.View
        style={[
          styles.button1,
          styles[state],
          animatedStyle
        ]}
      >
        <Text style={[styles.text, textStyles[state]]}>
          {option}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button1: {
    width: '100%',
    minHeight: 72,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6,
    borderWidth: 4,
    
  },

  default: {
    backgroundColor: '#FFFFFF',
    borderColor: '#93C5FD'
  },

  correct: {
    backgroundColor: '#22C55E',
    borderColor: '#16A34A'
  },

  wrong: {
    backgroundColor: '#EF4444',
    borderColor: '#DC2626'
  },

  disabled: {
    backgroundColor: '#E5E7EB',
    borderColor: '#D1D5DB'
  },

  text: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});

const textStyles = {
  default: { color: '#1F2937' },
  correct: { color: '#FFFFFF' },
  wrong: { color: '#FFFFFF' },
  disabled: { color: '#9CA3AF' }
};