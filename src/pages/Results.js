import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

import { StarRating } from '../components/StarRating';
import { ConfettiEffect } from '../components/ConfettiEffect';
import { BadgeCard } from '../components/BadgeCard';

import { useProgress } from '../hooks/useProgress';
import { useSettings } from '../hooks/useSettings';
import { t } from '../data/translations';
import { badges } from '../data/badges';

export default function Results() {
  const navigation = useNavigation();
  const route = useRoute();

  const {
    completeLevel,
    isLevelUnlocked,
    earnedBadges
  } = useProgress();

  const { language } = useSettings();

  const {
    grade,
    levelId,
    score,
    total,
    timeSpent,
    avgTimePerQuestion,
    hintsUsed
  } = route.params || {};

  const [newBadges, setNewBadges] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const accuracy = total > 0 ? (score / total) * 100 : 0;

  const stars =
    accuracy >= 90 ? 3 :
    accuracy >= 70 ? 2 :
    accuracy >= 50 ? 1 : 0;

  useEffect(() => {
    if (grade && levelId && score !== undefined) {
      completeLevel(
        grade,
        levelId,
        stars,
        accuracy,
        timeSpent || 0,
        avgTimePerQuestion,
        hintsUsed
      );

      // detect new badges
      const newlyEarned = badges.filter(
        (b) => !earnedBadges?.includes(b.id)
      );

      setNewBadges(newlyEarned);

      if (stars > 0) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }
  }, []);

  if (!grade || !levelId) {
    navigation.navigate('Home');
    return null;
  }

  const nextLevelUnlocked = isLevelUnlocked(grade, levelId + 1);

  const getMessage = () => {
    if (stars === 3) return t('results.perfect', language);
    if (stars === 2) return t('results.great', language);
    if (stars === 1) return t('results.good', language);
    return t('results.tryAgain', language);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ConfettiEffect show={showConfetti} />

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.title}>
          {t('results.title', language)}
        </Text>

        <StarRating stars={stars} size="lg" />

        <Text style={styles.message}>
          {getMessage()}
        </Text>

        <View style={styles.grid}>
          <View style={styles.box}>
            <Text>{t('results.score', language)}</Text>
            <Text style={styles.bigText}>
              {score}/{total}
            </Text>
          </View>

          <View style={styles.box}>
            <Text>{t('results.accuracy', language)}</Text>
            <Text style={styles.bigText}>
              {Math.round(accuracy)}%
            </Text>
          </View>

          <View style={styles.box}>
            <Text>{t('results.time', language)}</Text>
            <Text style={styles.bigText}>
              {Math.round((timeSpent || 0) / 1000)}s
            </Text>
          </View>

          <View style={styles.box}>
            <Text>{t('results.hints', language)}</Text>
            <Text style={styles.bigText}>
              {hintsUsed || 0}
            </Text>
          </View>
        </View>
      </View>

      {/* New Badges */}
      {newBadges.length > 0 && (
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeTitle}>
            🎉 {t('results.newBadge', language)}
          </Text>

          {newBadges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} earned />
          ))}
        </View>
      )}

      {/* Buttons */}
      <View style={styles.actions}>
        {nextLevelUnlocked && (
          <TouchableOpacity
            style={[styles.button, styles.primary]}
            onPress={() =>
              navigation.navigate('Quiz', {
                grade,
                levelId: levelId + 1
              })
            }
          >
            <Text style={styles.buttonText}>
              {t('results.nextLevel', language)}
            </Text>
            <Icon name="arrow-right" size={18} color="#fff" />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.button, styles.outline]}
          onPress={() =>
            navigation.navigate('Quiz', { grade, levelId })
          }
        >
          <Icon name="rotate-ccw" size={18} />
          <Text>{t('results.replay', language)}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondary]}
          onPress={() => navigation.navigate('Home')}
        >
          <Icon name="home" size={18} />
          <Text>{t('common.home', language)}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center'
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10
  },

  message: {
    fontSize: 18,
    marginVertical: 10
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  box: {
    width: '48%',
    backgroundColor: '#f1f5f9',
    padding: 10,
    borderRadius: 10,
    marginVertical: 5
  },

  bigText: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  badgeContainer: {
    width: '100%',
    padding: 15,
    backgroundColor: '#fff7ed',
    borderRadius: 15,
    marginBottom: 20
  },

  badgeTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 10
  },

  actions: {
    width: '100%',
    gap: 10
  },

  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    gap: 8
  },

  primary: {
    backgroundColor: '#22c55e'
  },

  secondary: {
    backgroundColor: '#e5e7eb'
  },

  outline: {
    borderWidth: 1,
    borderColor: '#ccc'
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});