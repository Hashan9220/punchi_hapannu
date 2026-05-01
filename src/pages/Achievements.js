import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Feather';

import { badges } from '../data/badges';
import { useProgress } from '../hooks/useProgress';
import { useSettings } from '../hooks/useSettings';
import { t } from '../data/translations';
import { BadgeCard } from '../components/BadgeCard';

export default function Achievements() {
  const navigation = useNavigation();
  const { earnedBadges } = useProgress();
  const { language } = useSettings();

  const earnedCount = earnedBadges.length;
  const totalCount = badges.length;

  const renderItem = ({ item, index }) => {
    const earned = earnedBadges?.includes(item.id);

    return (
      <View style={styles.cardWrapper}>
        <BadgeCard badge={item} earned={earned} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.backButton}
        >
          <Icon name="arrow-left" size={24} color="#374151" />
        </TouchableOpacity>

        <View style={styles.headerText}>
          <View style={styles.titleRow}>
            <Icon name="award" size={28} color="#facc15" />
            <Text style={styles.title}>
              {t('achievements.title', language)}
            </Text>
          </View>

          <Text style={styles.subtitle}>
            {earnedCount} / {totalCount} {t('achievements.earned', language)}
          </Text>
        </View>
      </View>

      {/* Grid */}
      <FlatList
        data={badges}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.grid}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24
  },
  backButton: {
    padding: 10,
    borderRadius: 50,
    backgroundColor: '#fff',
    elevation: 3,
    marginRight: 10
  },
  headerText: {
    flex: 1
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1f2937'
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 4
  },
  grid: {
    gap: 10
  },
  cardWrapper: {
    flex: 1,
    margin: 5
  }
});