// ============================================
// Progress Management Hook (React Native)
// ============================================

import { useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkNewBadges } from '../data/badges';

const STORAGE_KEY = 'mathwhiz_progress';

// ==============================
// Default Progress
// ==============================
const getDefaultProgress = () => ({
  currentGrade: 1,
  levels: {},
  totalStars: 0,
  totalScore: 0,
  streak: 0,
  lastPlayedDate: '',
  longestStreak: 0,
  badges: [],
  dailyChallengeCompleted: null,
  dailyChallengeStreak: 0,
  weakAreas: [],
  questionsAnswered: 0,
  correctAnswers: 0,
  gradeProgress: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 },
  performanceHistory: []
});

// ==============================
// Load / Save
// ==============================
const loadProgress = async () => {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return getDefaultProgress(); // 🔥 important
    }

    return {
      ...getDefaultProgress(),
      ...JSON.parse(saved)
    };
  } catch (e) {
    console.error('Failed to load progress:', e);
    return getDefaultProgress(); // 🔥 fallback
  }
};

const saveProgress = async (progress) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
};

// ==============================
// Hook
// ==============================
export function useProgress() {
  const [progress, setProgress] = useState(getDefaultProgress());
  const [newBadgeIds, setNewBadgeIds] = useState([]);


  // 🔥 Load once
  useEffect(() => {
    (async () => {
      const data = await loadProgress();
      setProgress(data);
    })();
  }, []);

  // 🔥 Save on change
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // ==============================
  // Streak Fix
  // ==============================
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split('T')[0];

    setProgress((prev) => {
      if (prev.lastPlayedDate === today) return prev;
      if (prev.lastPlayedDate === yesterday) return prev;

      if (
        prev.lastPlayedDate &&
        prev.lastPlayedDate !== today &&
        prev.lastPlayedDate !== yesterday
      ) {
        return { ...prev, streak: 0 };
      }
      return prev;
    });
  }, []);

  // ==============================
  // Getters
  // ==============================
  const getTotalStars = useCallback(() => progress.totalStars, [progress]);
  const getCurrentStreak = useCallback(() => progress.streak, [progress]);

  const getGradeProgress = useCallback(
    (grade) => {
      const highest = progress.gradeProgress[grade] || 1;
      return Math.max(0, ((highest - 1) / 50) * 100);
    },
    [progress]
  );

  const getWeakAreas = useCallback(() => {
    const recent = progress.performanceHistory.slice(-50);
    const stats = {};

recent.forEach((entry) => {
  if (!entry.operations) return; // 🔥 fix

  entry.operations.forEach((op) => {
    if (!stats[op]) stats[op] = { correct: 0, total: 0 };
    stats[op].total += 1;
    if (entry.accuracy >= 70) stats[op].correct += 1;
  });
});

    return Object.entries(stats)
      .map(([op, data]) => ({
        operation: op,
        accuracy: (data.correct / data.total) * 100,
        attempts: data.total
      }))
      .filter((w) => w.accuracy < 70 && w.attempts >= 3);
  }, [progress]);

  // ==============================
  // Complete Level
  // ==============================
  const completeLevel = useCallback(
    (grade, level, stars, accuracy, timeSpent) => {
      setProgress((prev) => {
        const key = `${grade}-${level}`;
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000)
          .toISOString()
          .split('T')[0];

        const existing = prev.levels[key];

        const levelProgress = {
          completed: true,
          stars: Math.max(stars, existing?.stars || 0),
          bestScore: Math.max(accuracy, existing?.bestScore || 0),
          bestTime: existing?.bestTime
            ? Math.min(timeSpent, existing.bestTime)
            : timeSpent,
          attempts: (existing?.attempts || 0) + 1,
          lastAttempted: today
        };

        // streak
        let newStreak = prev.streak;
        if (prev.lastPlayedDate !== today) {
          if (prev.lastPlayedDate === yesterday || prev.lastPlayedDate === '') {
            newStreak += 1;
          } else {
            newStreak = 1;
          }
        }

        const starDiff = levelProgress.stars - (existing?.stars || 0);

        const gradeProgress = { ...prev.gradeProgress };
        if (level >= (gradeProgress[grade] || 1)) {
          gradeProgress[grade] = Math.min(level + 1, 50);
        }

      const updated = {
  ...prev, // MUST KEEP THIS FIRST

  levels: { ...prev.levels, [key]: levelProgress },

  totalStars: prev.totalStars + Math.max(0, starDiff),
  totalScore: prev.totalScore + stars,

  streak: newStreak,
  longestStreak: Math.max(prev.longestStreak, newStreak),
  lastPlayedDate: today,

  // 🔥 ADD THESE BACK
  questionsAnswered: (prev.questionsAnswered || 0) + 10,
  correctAnswers: (prev.correctAnswers || 0) + Math.round(accuracy / 10),

  gradeProgress,

  performanceHistory: [
    ...prev.performanceHistory.slice(-99),
    {
      date: today,
      grade,
      level,
      accuracy,
      operations: [],
      timeSpent
    }
  ],

  // 🔥 VERY IMPORTANT
  badges: Array.isArray(prev.badges) ? prev.badges : []
};

        const earned = checkNewBadges(updated);
        if (earned.length > 0) {
          updated.badges = [
            ...updated.badges,
            ...earned.map((b) => b.id)
          ];
          setNewBadgeIds(earned.map((b) => b.id));
        }

        return updated;
      });
    },
    []
  );

  // ==============================
  // Level Helpers
  // ==============================
  const isLevelUnlocked = useCallback(
    (grade, level) => {
      if (level === 1) return true;
      return level <= (progress.gradeProgress[grade] || 1);
    },
    [progress]
  );

  const getLevelProgress = useCallback(
    (grade, level) => {
      return (
        progress.levels[`${grade}-${level}`] || {
          completed: false,
          stars: 0,
          bestScore: 0,
          bestTime: 0,
          attempts: 0,
          lastAttempted: ''
        }
      );
    },
    [progress]
  );

  // ==============================
  // Reset
  // ==============================
  const resetProgress = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setProgress(getDefaultProgress());
  }, []);

  return {
    progress,
    getTotalStars,
    getCurrentStreak,
    getGradeProgress,
    getWeakAreas,
    completeLevel,
    isLevelUnlocked,
    getLevelProgress,
    newBadges: newBadgeIds,
    resetProgress
  };
}