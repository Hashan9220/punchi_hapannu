// ============================================
// Grade & Level Configuration (JS version)
// ============================================

export const generateLevelsForGrade = (grade) => {
  const levels = [];

  for (let i = 1; i <= 50; i++) {
    const config = getLevelConfig(grade, i);
    levels.push(config);
  }

  return levels;
};

const makeLevelConfig = (partial) => {
  return {
    ...partial,
    id: partial.level,
    timed: partial.hasTimed || false
  };
};

const getLevelConfig = (grade, level) => {
  const phase = Math.ceil(level / 10);

  switch (grade) {
    case 1:
      return getGrade1Level(level, phase);
    case 2:
      return getGrade2Level(level, phase);
    case 3:
      return getGrade3Level(level, phase);
    case 4:
      return getGrade4Level(level, phase);
    case 5:
      return getGrade5Level(level, phase);
    default:
      return getGrade1Level(level, phase);
  }
};

export const gradeInfo = {
  1: {
    name: 'Grade 1',
    nameSi: '1 ශ්‍රේණිය',
    nameTa: 'வகுப்பு 1',
    description: 'grades.desc1',
    descriptionSi: 'grades.desc1',
    descriptionTa: 'grades.desc1',
    icon: '🐣',
    color: '#FF6B6B'
  },
  2: {
    name: 'Grade 2',
    nameSi: '2 ශ්‍රේණිය',
    nameTa: 'வகுப்பு 2',
     description: 'grades.desc2',
    icon: '🌟',
    color: '#4ECDC4'
  },
  3: {
    name: 'Grade 3',
    nameSi: '3 ශ්‍රේණිය',
    nameTa: 'வகுப்பு 3',
    description: 'grades.desc3',
    icon: '🔥',
    color: '#45B7D1'
  },
  4: {
    name: 'Grade 4',
    nameSi: '4 ශ්‍රේණිය',
    nameTa: 'வகுப்பு 4',
     description: 'grades.desc4',
    icon: '🚀',
    color: '#96CEB4'
  },
  5: {
    name: 'Grade 5',
    nameSi: '5 ශ්‍රේණිය',
    nameTa: 'வகுப்பு 5',
    description: 'grades.desc5',
    icon: '🏆',
    color: '#FFEAA7'
  }
};

const getGrade1Level = (level, phase) => {
  const base = {
    level,
    grade: 1,
    questionCount: 8,
    passingScore: 60,
    hasTimed: false
  };

  if (phase === 1) {
    return makeLevelConfig({
      ...base,
      title: `Counting Fun ${level}`,
      description: 'Simple addition with small numbers',
      operations: ['addition'],
      questionTypes: ['number'],
      minDifficulty: 1,
      maxDifficulty: 2,
      numberRange: { min: 1, max: 5 + level },
      icon: '🐣'
    });
  }

  if (phase === 2) {
    return makeLevelConfig({
      ...base,
      title: `Take Away ${level}`,
      description: 'Introduction to subtraction',
      operations: ['subtraction'],
      questionTypes: ['number'],
      minDifficulty: 1,
      maxDifficulty: 3,
      numberRange: { min: 1, max: 10 + level },
      icon: '🐥'
    });
  }

  return makeLevelConfig({
    ...base,
    title: `Mix ${level}`,
    description: 'Mixed questions',
    operations: ['addition', 'subtraction'],
    questionTypes: ['number'],
    minDifficulty: 2,
    maxDifficulty: 4,
    numberRange: { min: 1, max: 20 + level },
    icon: '🦊'
  });
};

const getGrade2Level = (level, phase) => {
  return makeLevelConfig({
    level,
    grade: 2,
    questionCount: 10,
    passingScore: 60,
    title: `Grade 2 - ${level}`,
    description: 'Math practice',
    operations: ['addition', 'subtraction'],
    questionTypes: ['number'],
    numberRange: { min: 1, max: 50 },
    icon: '🌟'
  });
};

const getGrade3Level = (level) => {
  return makeLevelConfig({
    level,
    grade: 3,
    questionCount: 10,
    passingScore: 65,
    title: `Grade 3 - ${level}`,
    description: 'Math practice',
    operations: ['addition', 'subtraction', 'multiplication'],
    questionTypes: ['number'],
    numberRange: { min: 1, max: 80 },
    icon: '🔥'
  });
};

const getGrade4Level = (level) => {
  return makeLevelConfig({
    level,
    grade: 4,
    questionCount: 12,
    passingScore: 65,
    title: `Grade 4 - ${level}`,
    description: 'Math practice',
    operations: ['addition', 'subtraction', 'multiplication', 'division'],
    questionTypes: ['number'],
    numberRange: { min: 1, max: 100 },
    icon: '🚀'
  });
};

const getGrade5Level = (level) => {
  return makeLevelConfig({
    level,
    grade: 5,
    questionCount: 12,
    passingScore: 70,
    title: `Grade 5 - ${level}`,
    description: 'Math practice',
    operations: ['addition', 'subtraction', 'multiplication', 'division'],
    questionTypes: ['number'],
    numberRange: { min: 1, max: 150 },
    icon: '🏆'
  });
};

const allLevels = {};

export const getLevelsForGrade = (grade) => {
  if (!allLevels[grade]) {
    allLevels[grade] = generateLevelsForGrade(grade);
  }
  return allLevels[grade];
};

export const getLevel = (grade, level) => {
  const levels = getLevelsForGrade(grade);
  return levels.find((l) => l.id === level) || levels[0];
};