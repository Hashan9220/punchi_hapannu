import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';

import { useSettings } from '../hooks/useSettings';

export function BadgeCard({ badge, earned, onPress }) {
  const { language } = useSettings();

  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }]
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const getName = () => {
    if (language === 'si') return badge.nameSi || badge.name;
    if (language === 'ta') return badge.nameTa || badge.name;
    return badge.name;
  };

  const getDescription = () => {
    if (language === 'si') return badge.descriptionSi || badge.description;
    if (language === 'ta') return badge.descriptionTa || badge.description;
    return badge.description;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <Animated.View
        style={[
          styles.card,
          earned ? styles.earned : styles.locked,
          animatedStyle
        ]}
      >
        <View style={styles.center}>
          <Text style={[styles.icon, !earned && styles.lockedIcon]}>
            {earned ? badge.icon : '❓'}
          </Text>

          <Text style={[styles.title, !earned && styles.lockedText]}>
            {earned ? getName() : '???'}
          </Text>

          {earned && (
            <Text style={styles.description}>
              {getDescription()}
            </Text>
          )}
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 20,
    margin: 10,
    elevation: 5
  },
  earned: {
    backgroundColor: '#FFE8B0'
  },
  locked: {
    backgroundColor: '#E5E7EB'
  },
  center: {
    alignItems: 'center'
  },
  icon: {
    fontSize: 50,
    marginBottom: 10
  },
  lockedIcon: {
    opacity: 0.3
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5
  },
  lockedText: {
    color: '#9CA3AF'
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    textAlign: 'center'
  }
});