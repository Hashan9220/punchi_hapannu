// ============================================
// Achievement Badges (React Native - FINAL SAFE)
// ============================================

export const badges = [
  {
    id: 'first_step',
    name: 'First Step',
    nameSi: 'පළමු පියවර',
    nameTa: 'முதல் அடி',
    description: 'Complete your first level',
    descriptionSi: 'ඔබේ පළමු මට්ටම සම්පූර්ණ කරන්න',
    descriptionTa: 'உங்கள் முதல் நிலையை முடிக்கவும்',
    icon: '🎯',
    condition: (p) => (p?.questionsAnswered || 0) > 0
  },
  {
    id: 'star_collector_10',
    name: 'Star Collector',
    nameSi: 'තරු එකතු කරන්නා',
    nameTa: 'நட்சத்திர சேகரிப்பாளர்',
    description: 'Collect 10 stars',
    descriptionSi: 'තරු 10ක් එකතු කරන්න',
    descriptionTa: '10 நட்சத்திரங்களை சேகரிக்கவும்',
    icon: '⭐',
    condition: (p) => (p?.totalStars || 0) >= 10
  },
  {
    id: 'star_master_50',
    name: 'Star Master',
    nameSi: 'තරු ප්‍රවීණ',
    nameTa: 'நட்சத்திர நிபுணர்',
    description: 'Collect 50 stars',
    descriptionSi: 'තරු 50ක් එකතු කරන්න',
    descriptionTa: '50 நட்சத்திரங்களை சேகரிக்கவும்',
    icon: '🌟',
    condition: (p) => (p?.totalStars || 0) >= 50
  },
  {
    id: 'streak_3',
    name: '3 Day Streak',
    nameSi: 'දින 3 අඛණ්ඩතාව',
    nameTa: '3 நாள் தொடர்',
    description: 'Play 3 days in a row',
    descriptionSi: 'දින 3ක් අඛණ්ඩව ක්‍රීඩා කරන්න',
    descriptionTa: 'தொடர்ந்து 3 நாட்கள் விளையாடுங்கள்',
    icon: '🔥',
    condition: (p) => (p?.longestStreak || 0) >= 3
  },
  {
    id: 'streak_7',
    name: 'Week Warrior',
    nameSi: 'සතිපතා සටන්කරු',
    nameTa: 'வார வீரர்',
    description: 'Play 7 days in a row',
    descriptionSi: 'දින 7ක් අඛණ්ඩව ක්‍රීඩා කරන්න',
    descriptionTa: 'தொடர்ந்து 7 நாட்கள் விளையாடுங்கள்',
    icon: '💪',
    condition: (p) => (p?.longestStreak || 0) >= 7
  },
  {
    id: 'perfect_level',
    name: 'Perfect Score',
    nameSi: 'පරිපූර්ණ ලකුණු',
    nameTa: 'சரியான மதிப்பெண்',
    description: 'Get 3 stars on any level',
    descriptionSi: 'ඕනෑම මට්ටමකින් තරු 3ක් ලබන්න',
    descriptionTa: 'எந்த நிலையிலும் 3 நட்சத்திரங்கள் பெறுங்கள்',
    icon: '💎',
    condition: (p) =>
      Object.values(p?.levels || {}).some((l) => l?.stars === 3)
  },
  {
    id: 'question_100',
    name: 'Century',
    nameSi: 'සියය',
    nameTa: 'நூற்றாண்டு',
    description: 'Answer 100 questions',
    descriptionSi: 'ප්‍රශ්න 100කට පිළිතුරු දෙන්න',
    descriptionTa: '100 கேள்விகளுக்கு பதிலளிக்கவும்',
    icon: '💯',
    condition: (p) => (p?.questionsAnswered || 0) >= 100
  },
  {
    id: 'question_500',
    name: 'Math Machine',
    nameSi: 'ගණිත යන්ත්‍රය',
    nameTa: 'கணித இயந்திரம்',
    description: 'Answer 500 questions',
    descriptionSi: 'ප්‍රශ්න 500කට පිළිතුරු දෙන්න',
    descriptionTa: '500 கேள்விகளுக்கு பதிலளிக்கவும்',
    icon: '🤖',
    condition: (p) => (p?.questionsAnswered || 0) >= 500
  },
  {
    id: 'accuracy_90',
    name: 'Sharp Mind',
    nameSi: 'තියුණු මනස',
    nameTa: 'கூர்மையான மனம்',
    description: 'Maintain 90% accuracy over 50+ questions',
    descriptionSi: 'ප්‍රශ්න 50+ක් සඳහා 90% නිරවද්‍යතාවය පවත්වන්න',
    descriptionTa: '50+ கேள்விகளில் 90% துல்லியத்தை பராமரிக்கவும்',
    icon: '🧠',
    condition: (p) => {
      const total = p?.questionsAnswered || 0;
      const correct = p?.correctAnswers || 0;

      return total >= 50 && total > 0 && correct / total >= 0.9;
    }
  },
  {
    id: 'grade_complete',
    name: 'Grade Champion',
    nameSi: 'ශ්‍රේණි ශූරයා',
    nameTa: 'வகுப்பு சாம்பியன்',
    description: 'Complete all 50 levels in any grade',
    descriptionSi: 'ඕනෑම ශ්‍රේණියක මට්ටම් 50ම සම්පූර්ණ කරන්න',
    descriptionTa: 'எந்த வகுப்பிலும் அனைத்து 50 நிலைகளையும் முடிக்கவும்',
    icon: '👑',
    condition: (p) =>
      Object.values(p?.gradeProgress || {}).some((v) => (v || 0) >= 50)
  },
  {
    id: 'daily_5',
    name: 'Daily Devotee',
    nameSi: 'දෛනික භක්තිකයා',
    nameTa: 'தினசரி பக்தர்',
    description: 'Complete 5 daily challenges',
    descriptionSi: 'දෛනික අභියෝග 5ක් සම්පූර්ණ කරන්න',
    descriptionTa: '5 தினசரி சவால்களை முடிக்கவும்',
    icon: '📅',
    condition: (p) => (p?.dailyChallengeStreak || 0) >= 5
  },
  {
    id: 'all_grades',
    name: 'Explorer',
    nameSi: 'ගවේෂකයා',
    nameTa: 'ஆய்வாளர்',
    description: 'Try levels in all 5 grades',
    descriptionSi: 'ශ්‍රේණි 5මම මට්ටම් උත්සාහ කරන්න',
    descriptionTa: 'அனைத்து 5 வகுப்புகளிலும் நிலைகளை முயற்சிக்கவும்',
    icon: '🗺️',
    condition: (p) => {
      const grades = new Set();

      Object.keys(p?.levels || {}).forEach((key) => {
        const grade = parseInt(key.split('-')[0], 10);

        if (p.levels?.[key]?.completed) {
          grades.add(grade);
        }
      });

      return grades.size >= 5;
    }
  }
];


// ============================================
// Check New Badges (SAFE)
// ============================================

export function checkNewBadges(progress) {
  if (!progress) return [];

  // 🔥 FORCE CONVERT TO ARRAY (THIS IS THE REAL FIX)
  let earnedBadges = [];

  if (Array.isArray(progress.badges)) {
    earnedBadges = progress.badges;
  } else if (typeof progress.badges === "string") {
    earnedBadges = [progress.badges];
  } else if (progress.badges && typeof progress.badges === "object") {
    earnedBadges = Object.values(progress.badges);
  }

  return badges.filter((badge) => {
    const alreadyEarned = earnedBadges.indexOf(badge.id) !== -1;
    return !alreadyEarned && badge.condition(progress);
  });
}