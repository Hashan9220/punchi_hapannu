import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

import { generateDailyChallengeQuestions } from '../engine/questionGenerator';
import { useProgress } from '../hooks/useProgress';
import { useSettings } from '../hooks/useSettings';
import { t } from '../data/translations';

import { QuestionCard } from '../components/QuestionCard';
import { OptionButton } from '../components/OptionButton';
import { ProgressBar } from '../components/ProgressBar';
import { StreakBadge } from '../components/StreakBadge';
import { ConfettiEffect } from '../components/ConfettiEffect';

export default function DailyChallenge() {
  const navigation = useNavigation();
  const { getCurrentStreak, completeDailyChallenge } = useProgress();
  const { language } = useSettings();

  const [questions] = useState(generateDailyChallengeQuestions());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerState, setAnswerState] = useState('default');
  const [score, setScore] = useState(0);
  const [startTime] = useState(Date.now());
  const [completed, setCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const streak = getCurrentStreak();

  const handleAnswer = (answer) => {
    if (answerState !== 'default') return;

    setSelectedAnswer(answer);
    const isCorrect = answer === currentQuestion.correctAnswer;

    setAnswerState(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer(null);
        setAnswerState('default');
      } else {
        const totalTime = Date.now() - startTime;

        completeDailyChallenge(
          score + (isCorrect ? 1 : 0),
          questions.length,
          totalTime
        );

        setCompleted(true);
        setShowConfetti(true);

        setTimeout(() => setShowConfetti(false), 3000);
      }
    }, 1500);
  };

  // ✅ Completed Screen
  if (completed) {
    const accuracy = (score / questions.length) * 100;

    return (
      <View style={styles.centerContainer}>
        <ConfettiEffect show={showConfetti} />

        <View style={styles.resultCard}>
          <Text style={styles.emoji}>🎯</Text>

          <Text style={styles.title}>
            {t('daily.complete', language)}
          </Text>

          <StreakBadge streak={streak} size="lg" />

          <View style={styles.resultRow}>
            <View style={styles.resultBox}>
              <Text style={styles.label}>
                {t('results.score', language)}
              </Text>
              <Text style={styles.value}>
                {score}/{questions.length}
              </Text>
            </View>

            <View style={styles.resultBox}>
              <Text style={styles.label}>
                {t('results.accuracy', language)}
              </Text>
              <Text style={styles.valueGreen}>
                {Math.round(accuracy)}%
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.homeBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.homeBtnText}>
              {t('common.home', language)}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ✅ Main Screen
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.backBtn}
        >
          <Icon name="arrow-left" size={22} />
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <View style={styles.dailyTag}>
            <Icon name="calendar" size={18} color="#fff" />
            <Text style={styles.dailyText}>
              {t('daily.title', language)}
            </Text>
          </View>

          <StreakBadge streak={streak} />
        </View>
      </View>

      {/* Progress */}
      <ProgressBar progress={progress} />

      <Text style={styles.progressText}>
        {currentIndex + 1} / {questions.length}
      </Text>

      {/* Question */}
      <QuestionCard question={currentQuestion} />

      {/* Options */}
      <FlatList
        data={currentQuestion.options}
        numColumns={2}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <OptionButton
            option={item}
            onPress={() => handleAnswer(item)}
            state={
              answerState === 'default'
                ? 'default'
                : item === currentQuestion.correctAnswer
                ? 'correct'
                : item === selectedAnswer
                ? 'wrong'
                : 'disabled'
            }
            disabled={answerState !== 'default'}
          />
        )}
        contentContainerStyle={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  resultCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    elevation: 5
  },
  emoji: {
    fontSize: 50
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 10
  },
  resultRow: {
    flexDirection: 'row',
    marginVertical: 15
  },
  resultBox: {
    flex: 1,
    backgroundColor: '#eef',
    margin: 5,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center'
  },
  label: {
    fontSize: 12,
    color: '#555'
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold'
  },
  valueGreen: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'green'
  },
  homeBtn: {
    backgroundColor: '#ff5722',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    marginTop: 10
  },
  homeBtnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  backBtn: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 50,
    elevation: 3
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  dailyTag: {
    flexDirection: 'row',
    backgroundColor: '#ff5722',
    padding: 8,
    borderRadius: 20,
    alignItems: 'center',
    gap: 5
  },
  dailyText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  progressText: {
    textAlign: 'center',
    marginVertical: 10,
    fontWeight: 'bold'
  }
});