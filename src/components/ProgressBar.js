import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming
} from 'react-native-reanimated';

export function ProgressBar({
  progress,
  color = '#4F46E5',
  height = 12,
  showLabel = false
}) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  const widthValue = useSharedValue(0);

  useEffect(() => {
    widthValue.value = withTiming(clampedProgress, {
      duration: 500
    });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${widthValue.value}%`
  }));

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.track,
          { height }
        ]}
      >
        <Animated.View
          style={[
            styles.fill,
            { backgroundColor: color, height },
            animatedStyle
          ]}
        />
      </View>

      {showLabel && (
        <Text style={styles.label}>
          {Math.round(clampedProgress)}%
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%'
  },
  track: {
    width: '100%',
    backgroundColor: '#E5E7EB',
    borderRadius: 999,
    overflow: 'hidden'
  },
  fill: {
    borderRadius: 999
  },
  label: {
    marginTop: 4,
    fontSize: 12,
    color: '#4B5563',
    textAlign: 'center'
  }
});