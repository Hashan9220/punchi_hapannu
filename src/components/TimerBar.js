import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence
} from 'react-native-reanimated';

export function TimerBar({
  duration,
  onComplete,
  isPaused = false
}) {
  const [timeLeft, setTimeLeft] = useState(duration);

  const progressValue = useSharedValue(100);
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          clearInterval(interval);
          onComplete();
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPaused]);

  const progress = (timeLeft / duration) * 100;
  const isUrgent = progress < 30;

  useEffect(() => {
    progressValue.value = withTiming(progress, { duration: 100 });
  }, [progress]);

  useEffect(() => {
    if (isUrgent) {
      opacity.value = withRepeat(
        withSequence(
          withTiming(0.5, { duration: 300 }),
          withTiming(1, { duration: 300 })
        ),
        -1,
        true
      );
    } else {
      opacity.value = 1;
    }
  }, [isUrgent]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progressValue.value}%`,
    opacity: opacity.value
  }));

  const getColor = () => {
    if (progress < 30) return '#EF4444'; // red
    if (progress < 60) return '#F59E0B'; // yellow
    return '#22C55E'; // green
  };

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            animatedStyle,
            { backgroundColor: getColor() }
          ]}
        />
      </View>

      <Text
        style={[
          styles.text,
          isUrgent && { color: '#DC2626' }
        ]}
      >
        {Math.ceil(timeLeft)}s
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%'
  },
  track: {
    width: '100%',
    height: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 999,
    overflow: 'hidden'
  },
  fill: {
    height: '100%',
    borderRadius: 999
  },
  text: {
    textAlign: 'center',
    marginTop: 4,
    fontWeight: 'bold',
    color: '#4B5563'
  }
});