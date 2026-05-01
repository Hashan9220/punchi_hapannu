import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  Modal
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

import { useProgress } from '../hooks/useProgress';
import { useSettings } from '../hooks/useSettings';
import { t } from '../data/translations';
import { gradeInfo } from '../data/gradeConfig';
import {ProgressBar} from '../components/ProgressBar';

// 📊 Chart (RN alternative for recharts)
import { BarChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default function ParentDashboard() {
  const navigation = useNavigation();

  const {
    getTotalStars,
    getGradeProgress,
    getCurrentStreak,
    getWeakAreas,
    performanceHistory,
    resetProgress
  } = useProgress();

  const { language } = useSettings();

  const [pin, setPin] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const PARENT_PIN = '1234';

  const handlePinSubmit = () => {
    if (pin === PARENT_PIN) {
      setAuthenticated(true);
    } else {
      Alert.alert(t('dashboard.wrongPin', language));
      setPin('');
    }
  };

  const handleReset = () => {
    resetProgress();
    setShowResetConfirm(false);
    navigation.navigate('Home');
  };

  // 🔐 PIN Screen
  if (!authenticated) {
    return (
      <View style={styles.center}>
        <View style={styles.card}>
          <Text style={styles.emoji}>👨‍👩‍👧‍👦</Text>

          <Text style={styles.title}>
            {t('dashboard.title', language)}
          </Text>

          <Text style={styles.subtitle}>
            {t('dashboard.enterPin', language)}
          </Text>

          <TextInput
            value={pin}
            onChangeText={setPin}
            secureTextEntry
            maxLength={4}
            style={styles.pinInput}
            keyboardType="number-pad"
          />

          <TouchableOpacity
            style={[
              styles.primaryBtn,
              pin.length !== 4 && styles.disabled
            ]}
            disabled={pin.length !== 4}
            onPress={handlePinSubmit}
          >
            <Text style={styles.btnText}>
              {t('common.continue', language)}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <Text>{t('common.back', language)}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // 📊 DATA
  const totalStars = getTotalStars();
  const streak = getCurrentStreak();
  const weakAreas = getWeakAreas();

  const totalQuestions = performanceHistory.length;
  const correctAnswers = performanceHistory.filter(p => p.correct).length;

  const overallAccuracy =
    totalQuestions > 0
      ? (correctAnswers / totalQuestions) * 100
      : 0;

  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));

    const dayStr = date.toISOString().split('T')[0];

    const dayQuestions = performanceHistory.filter(p =>
      p.timestamp.startsWith(dayStr)
    );

    return {
      day: date.toLocaleDateString('en', { weekday: 'short' }),
      questions: dayQuestions.length
    };
  });

  // Chart format
  const chartData = {
    labels: last7Days.map(d => d.day),
    datasets: [
      {
        data: last7Days.map(d => d.questions)
      }
    ]
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.backBtn}
        >
          <Icon name="arrow-left" size={22} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {t('dashboard.title', language)}
        </Text>

        <TouchableOpacity
          onPress={() => setShowResetConfirm(true)}
        >
          <Icon name="trash" size={22} color="red" />
        </TouchableOpacity>
      </View>

      {/* 🔢 Stats */}
      <View style={styles.statsRow}>
        <StatBox emoji="⭐" value={totalStars} label={t('home.totalStars', language)} />
        <StatBox emoji="📝" value={totalQuestions} label={t('dashboard.totalQuestions', language)} />
        <StatBox emoji="🎯" value={`${Math.round(overallAccuracy)}%`} label={t('results.accuracy', language)} />
        <StatBox emoji="🔥" value={streak} label={t('dashboard.streak', language)} />
      </View>

      {/* 📊 Chart */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          {t('dashboard.weeklyActivity', language)}
        </Text>

        <BarChart
          data={chartData}
          width={screenWidth - 40}
          height={200}
          fromZero
          chartConfig={{
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            decimalPlaces: 0
          }}
        />
      </View>

      {/* 📈 Grade Progress */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          {t('dashboard.gradeProgress', language)}
        </Text>

        {[1, 2, 3, 4, 5].map(grade => {
          const info = gradeInfo[grade];
          const progress = getGradeProgress(grade);

          return (
            <View key={grade} style={{ marginBottom: 10 }}>
              <Text>
                {info.icon} {t(`grades.grade${grade}`, language)} ({Math.round(progress)}%)
              </Text>

              <ProgressBar progress={progress} />
            </View>
          );
        })}
      </View>

      {/* ⚠️ Weak Areas */}
      {weakAreas.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            {t('dashboard.weakAreas', language)}
          </Text>

          {weakAreas.map(area => (
            <View key={area.operation} style={{ marginBottom: 10 }}>
              <Text>
                {area.operation} ({Math.round(area.accuracy)}%)
              </Text>

              <ProgressBar progress={area.accuracy} />
              <Text style={styles.small}>
                {area.attempts} {t('dashboard.attempts', language)}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* 🔥 Reset Modal */}
      <Modal visible={showResetConfirm} transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.title}>
              {t('dashboard.resetTitle', language)}
            </Text>

            <Text style={styles.subtitle}>
              {t('dashboard.resetWarning', language)}
            </Text>

            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={() => setShowResetConfirm(false)}
              >
                <Text>{t('common.cancel', language)}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dangerBtn}
                onPress={handleReset}
              >
                <Text style={{ color: '#fff' }}>
                  {t('dashboard.resetButton', language)}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

// 🔹 Small reusable stat box
function StatBox({ emoji, value, label }) {
  return (
    <View style={styles.statBox}>
      <Text style={{ fontSize: 22 }}>{emoji}</Text>
      <Text style={{ fontWeight: 'bold' }}>{value}</Text>
      <Text style={{ fontSize: 10 }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 15
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold'
  },

  backBtn: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 50
  },

  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },

  subtitle: { textAlign: 'center', marginBottom: 10 },

  emoji: { fontSize: 40, textAlign: 'center' },

  pinInput: {
    borderWidth: 2,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 22,
    marginVertical: 10
  },

  primaryBtn: {
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 10,
    marginTop: 10
  },

  secondaryBtn: {
    flex: 1,
    padding: 10,
    backgroundColor: '#ddd',
    margin: 5,
    alignItems: 'center',
    borderRadius: 10
  },

  dangerBtn: {
    flex: 1,
    padding: 10,
    backgroundColor: 'red',
    margin: 5,
    alignItems: 'center',
    borderRadius: 10
  },

  disabled: { opacity: 0.5 },

  btnText: { color: '#fff', textAlign: 'center' },

  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  statBox: {
    width: '48%',
    backgroundColor: '#f3f4f6',
    padding: 10,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: 'center'
  },

  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 10
  },

  small: {
    fontSize: 10,
    color: '#666'
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    padding: 20
  },

  modalBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16
  }
});