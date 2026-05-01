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

function LanguageButton({ lang, isActive, onPress }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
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
          styles.button,
          isActive ? styles.active : styles.inactive,
          animatedStyle
        ]}
      >
        <Text style={styles.flag}>{lang.flag}</Text>
        <Text
          style={[
            styles.label,
            isActive ? styles.activeText : styles.inactiveText
          ]}
        >
          {lang.label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

export function LanguageSelector() {
  const { language, setLanguage } = useSettings();

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'si', label: 'සිංහල', flag: '🇱🇰' },
    { code: 'ta', label: 'தமிழ்', flag: '🇱🇰' }
  ];

  return (
    <View style={styles.container}>
      {languages.map((lang) => (
        <LanguageButton
          key={lang.code}
          lang={lang}
          isActive={language === lang.code}
          onPress={() => setLanguage(lang.code)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    margin: 5,
    elevation: 3
  },
  active: {
    backgroundColor: '#4F46E5'
  },
  inactive: {
    backgroundColor: '#FFFFFF'
  },
  flag: {
    fontSize: 22,
    marginRight: 6
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  activeText: {
    color: '#FFFFFF'
  },
  inactiveText: {
    color: '#374151'
  }
});