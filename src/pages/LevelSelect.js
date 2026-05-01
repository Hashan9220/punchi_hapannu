import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

import { getLevelsForGrade, gradeInfo } from '../data/gradeConfig';
import { useProgress } from '../hooks/useProgress';
import { useSettings } from '../hooks/useSettings';
import { t } from '../data/translations';

export default function LevelSelect() {
  const navigation = useNavigation();
  const route = useRoute();

  const grade = route.params?.grade || 1;

  const { isLevelUnlocked, getLevelProgress } = useProgress();
  const { language } = useSettings();

  let levels = getLevelsForGrade(grade);
  const info = gradeInfo[grade];

  const renderItem = ({ item, index }) => {
    const unlocked = isLevelUnlocked(grade, item.id);
    const progress = getLevelProgress(grade, item.id);
    const isCurrent = unlocked && progress.stars === 0;

    return (
      <TouchableOpacity
        style={[
          styles.levelBox,
          unlocked ? styles.unlocked : styles.locked,
          isCurrent && styles.currentLevel
        ]}
        disabled={!unlocked}
        onPress={() =>
          unlocked &&
          navigation.navigate('Quiz', {
            grade: grade,
            levelId: item.id
          })
        }
      >
        {unlocked ? (
          <>
            <Text style={styles.levelIcon}>{item.icon}</Text>
            <Text style={styles.levelText}>{item.id}</Text>

            {/* Stars */}
            {progress.stars > 0 && (
              <View style={styles.starsRow}>
                {[0, 1, 2].map((i) => (
                  <View
                    key={i}
                    style={[
                      styles.starDot,
                      i < progress.stars
                        ? styles.starFilled
                        : styles.starEmpty
                    ]}
                  />
                ))}
              </View>
            )}
          </>
        ) : (
          <>
            <Icon name="lock" size={18} color="#999" />
            <Text style={styles.lockText}>{item.id}</Text>
          </>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('GradeSelect')}
          style={styles.backBtn}
        >
         
          <Icon name="user" size={22} color="#000" />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <View
            style={[
              styles.gradeIconBox,
              { backgroundColor: info.color }
            ]}
          >
            <Text style={styles.gradeIcon}>{info.icon}</Text>
          </View>

          <View>
            <Text style={styles.title}>
              {t(`grades.grade${grade}`, language)}
            </Text>
            <Text style={styles.description}>
              {t(info.description, language)}
            </Text>
          </View>
        </View>
      </View>

      {/* Levels Grid */}
      <FlatList
        data={levels}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={5}
        contentContainerStyle={{ paddingTop: 10 }}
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
    marginBottom: 20
  },

  backBtn: {
    alignSelf: 'flex-start',

    padding: 10,
    borderRadius: 50,
    backgroundColor: '#fff',
    elevation: 3,
    marginBottom: 10
  },

  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  gradeIconBox: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },

  gradeIcon: {
    fontSize: 26
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold'
  },

  description: {
    fontSize: 13,
    color: '#666'
  },

  levelBox: {
    flex: 1,
    aspectRatio: 1,
    margin: 4,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },

  unlocked: {
    backgroundColor: '#fff',
    elevation: 3
  },

  locked: {
    backgroundColor: '#e5e7eb'
  },

  currentLevel: {
    borderWidth: 2,
    borderColor: '#22c55e'
  },

  levelIcon: {
    fontSize: 20
  },

  levelText: {
    fontSize: 12,
    fontWeight: 'bold'
  },

  lockText: {
    fontSize: 12,
    color: '#999'
  },

  starsRow: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 4
  },

  starDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 1
  },

  starFilled: {
    backgroundColor: '#facc15'
  },

  starEmpty: {
    backgroundColor: '#d1d5db'
  }
});

