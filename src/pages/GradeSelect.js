import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

import { gradeInfo } from '../data/gradeConfig';
import { useProgress } from '../hooks/useProgress';
import { useSettings } from '../hooks/useSettings';
import { t } from '../data/translations';
import { ProgressBar } from '../components/ProgressBar';

export default function GradeSelect() {
  const navigation = useNavigation();
  const { getGradeProgress } = useProgress();
  const { language } = useSettings();

  const grades = [1, 2, 3, 4, 5];

  const renderItem = ({ item, index }) => {
    const info = gradeInfo[item];
    const progress = getGradeProgress(item);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('LevelSelect', { grade: item })}
        activeOpacity={0.8}
      >
        <View style={styles.row}>
          <View
            style={[
              styles.iconBox,
              { backgroundColor: info.color }
            ]}
          >
            <Text style={styles.iconText}>{info.icon}</Text>
          </View>

          <View style={styles.textContainer}>
            <Text style={styles.title}>
              {t(`grades.grade${item}`, language)}
            </Text>
            <Text style={styles.description}>
              {t(info.description, language)}
            </Text>
          </View>
        </View>

        <ProgressBar
          progress={progress}
          color="#4F46E5"
          showLabel
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.backBtn}
        >
          <Icon name="arrow-left" size={22} color="#374151" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {t('grades.title', language)}
        </Text>
      </View>

      {/* List */}
      <FlatList
        data={grades}
        renderItem={renderItem}
        keyExtractor={(item) => item.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  padding: 16,
  maxWidth: 600,
  alignSelf: 'center'
},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20
  },
  backBtn: {
    padding: 10,
    borderRadius: 50,
    backgroundColor: '#fff',
    elevation: 3,
    marginRight: 10
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#1f2937'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 15,
    elevation: 4
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10
  },
  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  iconText: {
    fontSize: 30
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937'
  },
  description: {
    fontSize: 14,
    color: '#6b7280'
  }
});