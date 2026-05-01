import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

import { getLevel } from '../data/gradeConfig';
import { generateQuestions } from '../engine/questionGenerator';
import { useSettings } from '../hooks/useSettings';
import { t, getHintText } from '../data/translations';

import { QuestionCard } from '../components/QuestionCard';
import { OptionButton } from '../components/OptionButton';
import { TimerBar } from '../components/TimerBar';
import { ProgressBar } from '../components/ProgressBar';

export default function Quiz() {
  const navigation = useNavigation();
  const route = useRoute();

  // ✅ SAFE PARAMS
  const { grade = 1, levelId: levelNum = 1 } = route.params || {};

  const { language } = useSettings();
  const level = getLevel(grade, levelNum);

  // ✅ SAFE QUESTIONS INIT
  const [questions] = useState(() => {
    const q = generateQuestions(level, Date.now());
    return Array.isArray(q) ? q : [];
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerState, setAnswerState] = useState('default');
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  const [startTime] = useState(Date.now());
  const [questionTimes, setQuestionTimes] = useState([]);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());

  // ✅ SAFETY: empty questions
  if (!questions || questions.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No Questions Available</Text>
      </View>
    );
  }

  const currentQuestion = questions[currentIndex];

  // ✅ EXTRA SAFETY
  if (!currentQuestion || !currentQuestion.options) {
    return (
      <View style={styles.center}>
        <Text>Loading Question...</Text>
      </View>
    );
  }

  const progress = ((currentIndex + 1) / questions.length) * 100;

  // ======================
  // NAVIGATION
  // ======================
  const goNext = (newScore, newTimes) => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setAnswerState('default');
      setShowHint(false);
      setQuestionStartTime(Date.now());
    } else {
      const totalTime = Date.now() - startTime;
      const avgTime =
        newTimes.reduce((a, b) => a + b, 0) / questions.length;

      navigation.navigate('Results', {
        grade,
        levelId: levelNum,
        score: newScore,
        total: questions.length,
        timeSpent: totalTime,
        avgTimePerQuestion: avgTime,
        hintsUsed
      });
    }
  };

  // ======================
  // ANSWER
  // ======================
  const handleAnswer = (answer) => {
    if (answerState !== 'default') return;

    setSelectedAnswer(answer);

    const isCorrect = answer === currentQuestion.correctAnswer;
    const newScore = isCorrect ? score + 1 : score;

    setAnswerState(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) setScore(newScore);

    const timeSpent = Date.now() - questionStartTime;
    const newTimes = [...questionTimes, timeSpent];
    setQuestionTimes(newTimes);

    setTimeout(() => {
      goNext(newScore, newTimes);
    }, 1200);
  };

  // ======================
  // TIMEOUT
  // ======================
  const handleTimeout = () => {
    if (answerState !== 'default') return;

    setAnswerState('wrong');

    const timeSpent = Date.now() - questionStartTime;
    const newTimes = [...questionTimes, timeSpent];
    setQuestionTimes(newTimes);

    setTimeout(() => {
      goNext(score, newTimes);
    }, 1200);
  };

  // ======================
  // UI
  // ======================
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('LevelSelect', { grade })
          }
        >
          <Icon name="arrow-left" size={22} />
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <Text style={styles.counter}>
            {currentIndex + 1}/{questions.length}
          </Text>
          <Text style={styles.score}>⭐ {score}</Text>
        </View>
      </View>

      {/* PROGRESS */}
      <ProgressBar progress={progress} />

      {/* TIMER */}
      {level?.timed && (
        <TimerBar
          duration={level?.timeLimit || 30}
          onComplete={handleTimeout}
          isPaused={answerState !== 'default'}
        />
      )}

      {/* QUESTION */}
      <QuestionCard question={currentQuestion} />

      {/* HINT */}
      {showHint && (
        <View style={styles.hintBox}>
          <Text>
            {getHintText(currentQuestion, language)}
          </Text>
        </View>
      )}

      {/* OPTIONS */}
      <FlatList
        data={currentQuestion.options}
        numColumns={2}
        scrollEnabled={false}
        keyExtractor={(item, i) => i.toString()}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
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
      />

      {/* HINT BUTTON */}
      {!showHint && answerState === 'default' && (
        <TouchableOpacity
          style={styles.hintBtn}
          onPress={() => {
            setShowHint(true);
            setHintsUsed(hintsUsed + 1);
          }}
        >
          <Icon name="sun" size={18} />
          <Text>{t('quiz.showHint', language)}</Text>
        </TouchableOpacity>
      )}

      {/* CORRECT */}
      <Modal
        transparent
        visible={answerState === 'correct'}
        animationType="fade"
      >
        <View style={styles.overlay}>
          <Text style={styles.correct}>✓</Text>
        </View>
      </Modal>

      {/* WRONG */}
      <Modal
        transparent
        visible={answerState === 'wrong'}
        animationType="fade"
      >
        <View style={styles.overlay}>
          <Text style={styles.wrong}>✕</Text>
        </View>
      </Modal>
    </View>
  );
}

// ======================
// STYLES
// ======================
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },

  headerRight: {
    flexDirection: 'row',
    gap: 10
  },

  counter: { fontWeight: 'bold' },
  score: { fontWeight: 'bold', color: '#f59e0b' },

  hintBox: {
    backgroundColor: '#fef9c3',
    padding: 10,
    borderRadius: 10,
    marginVertical: 10
  },

  hintBtn: {
    flexDirection: 'row',
    backgroundColor: '#facc15',
    padding: 12,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    marginTop: 10
  },

  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  correct: {
    fontSize: 60,
    color: 'green',
    fontWeight: 'bold'
  },

  wrong: {
    fontSize: 60,
    color: 'red',
    fontWeight: 'bold'
  }
});