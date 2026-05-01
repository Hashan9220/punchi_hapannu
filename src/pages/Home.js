import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import { FloatingMath } from '../components/FloatingMath';
import { LanguageSelector } from '../components/LanguageSelector';
import { StreakBadge } from '../components/StreakBadge';

import { useProgress } from '../hooks/useProgress';
import { useSettings } from '../hooks/useSettings';
import { t } from '../data/translations';

export default function Home() {
  const navigation = useNavigation();
  const { getTotalStars, getCurrentStreak } = useProgress();
  const { language, playerName, setPlayerName } = useSettings();

  const [showNameInput, setShowNameInput] = useState(!playerName);
  const [nameValue, setNameValue] = useState(playerName || '');

  const totalStars = getTotalStars();
  const streak = getCurrentStreak();

  const handleNameSubmit = () => {
    if (nameValue.trim()) {
      setPlayerName(nameValue.trim());
      setShowNameInput(false);
    }
  };

  return (
    <View style={styles.container}>
      <FloatingMath />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Title */}
        <Text style={styles.title1}>🧮</Text>
        <Text style={styles.title}> {t('home.welcomeName', language)}</Text>
        <Text style={styles.tagline}>
          {t('app.tagline', language)}
        </Text>

        {/* Name Input */}
        {showNameInput ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {t('home.enterName', language)}
            </Text>

            <TextInput
              value={nameValue}
              onChangeText={(name)=>{setNameValue(name)}}
              placeholder={t('home.namePlaceholder', language)}
              placeholderTextColor='#868686'
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={handleNameSubmit}
            />

            <TouchableOpacity
              style={{ width: '100%' }}
              disabled={!nameValue.trim()}
              onPress={handleNameSubmit}
            >
              <LinearGradient
                colors={['#ff6ec4', '#3b82f6']} // pink → blue
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                  styles.primaryBtn,
                  !nameValue.trim() && styles.disabledBtn
                ]}
              >
                <Text style={styles.btnText}>
                  {t('common.continue', language)}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Profile Card */}
            <View style={styles.card1}>
              <View style={styles.rowBetween}>
                <View>
                  <Text style={styles.smallText}>
                    {t('home.welcome', language)}
                  </Text>
                  <Text style={styles.playerName}>
                    {playerName}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => navigation.navigate('Settings')}
                >
                  <Icon name="settings" size={22} color="#555" />
                </TouchableOpacity>
              </View>

              <View style={styles.rowBetween}>
                <View style={styles.starRow}>
                  <Text style={styles.star}>⭐</Text>
                  <View>
                    <Text style={styles.smallText}>
                      {t('home.totalStars', language)}
                    </Text>
                    <Text style={styles.starValue}>
                      {totalStars}
                    </Text>
                  </View>
                </View>

                <StreakBadge streak={streak} />
              </View>
            </View>

            {/* Buttons */}
            <TouchableOpacity
              style={[styles.bigBtn, { backgroundColor: '#22c55e' }]}
              onPress={() => navigation.navigate('Grades')}
            >
              <Icon name="play" size={24} color="#fff" />
              <Text style={styles.bigBtnText}>
                {t('home.play', language)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bigBtn, { backgroundColor: '#f97316' }]}
              onPress={() => navigation.navigate('DailyChallenge')}
            >
              <Icon name="calendar" size={22} color="#fff" />
              <Text style={styles.bigBtnText}>
                {t('home.dailyChallenge', language)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bigBtn, { backgroundColor: '#a855f7' }]}
              onPress={() => navigation.navigate('Achievements')}
            >
              <Icon name="award" size={22} color="#fff" />
              <Text style={styles.bigBtnText}>
                {t('home.achievements', language)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.smallBtn, { backgroundColor: '#374151' }]}
              onPress={() => navigation.navigate('Dashboard')}
            >
              <Text style={styles.smallBtnText}>
                👨‍👩‍👧‍👦 {t('dashboard.title', language)}
              </Text>
            </TouchableOpacity>

            {/* Language */}
            <LanguageSelector />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
  content: {
    padding: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    marginBottom: 5,
    marginTop: '5%'
  },
  title1: {
    fontSize: 42,
    fontWeight: '900',
    marginBottom: 5,
    marginTop: '50%'
  },
  tagline: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20
  },
  card1: {
    width: '100%',
    marginTop: '10%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 5
  },
  card: {
    width: '100%',
    marginTop: '10%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 5
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },
  input: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#3b82f6',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    color:'#000'
  },
  primaryBtn: {
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 50
  },
  disabledBtn: {
    opacity: 0.5
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  smallText: {
    fontSize: 12,
    color: '#777'
  },
  playerName: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5
  },
  star: {
    fontSize: 28
  },
  starValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f59e0b'
  },
  bigBtn: {
    flexDirection: 'row',
    width: '100%',
    padding: 16,
    borderRadius: 16,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10
  },
  bigBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },
  smallBtn: {
    width: '100%',
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center'
  },
  smallBtnText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});