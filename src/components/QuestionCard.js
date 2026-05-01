import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';

import { getQuestionText } from '../data/translations';
import { useSettings } from '../hooks/useSettings';

export function QuestionCard({ question }) {
  const { language } = useSettings();
  const questionText = getQuestionText(question, language);

  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, {
      stiffness: 200
    });

    opacity.value = withSpring(1);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value
  }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <View style={styles.center}>
        <Text style={styles.text}>
          {questionText}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    margin: 10,
    borderWidth: 4,
    borderColor: '#BFDBFE',
    elevation: 8
  },
  center: {
    alignItems: 'center'
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    lineHeight: 32
  }
});