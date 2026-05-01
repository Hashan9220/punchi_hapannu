// ============================================
// MathWhiz - Sri Lankan Primary Math Learning App
// JS Type Definitions (converted from TS)
// ============================================

// Languages
export const LANGUAGES = ['en', 'si', 'ta'];

// Grades
export const GRADES = [1, 2, 3, 4, 5];

// Operations
export const OPERATIONS = [
  'addition',
  'subtraction',
  'multiplication',
  'division',
  'fractions',
  'mixed'
];

// Question Types
export const QUESTION_TYPES = [
  'number',
  'word',
  'timed',
  'comparison',
  'missing_number',
  'sequence'
];


// ============================================
// Example Structures (Documentation Only)
// ============================================

// Question Example
export const QuestionExample = {
  id: 'q1',
  type: 'number',
  text: '2 + 2 = ?',
  textSi: '2 + 2 = ?',
  textTa: '2 + 2 = ?',
  options: [2, 3, 4, 5],
  correctAnswer: 4,
  hint: 'Add numbers',
  operation: 'addition',
  difficulty: 1,
  timeLimit: 30
};

// Level Config Example
export const LevelConfigExample = {
  id: 1,
  level: 1,
  grade: 1,
  title: 'Addition Basics',
  titleSi: '',
  titleTa: '',
  description: '',
  descriptionSi: '',
  descriptionTa: '',
  operations: ['addition'],
  questionTypes: ['number'],
  questionCount: 10,
  minDifficulty: 1,
  maxDifficulty: 2,
  numberRange: { min: 1, max: 10 },
  passingScore: 50,
  hasTimed: false,
  timed: false,
  timeLimit: 30,
  icon: '➕'
};

// User Progress Example
export const UserProgressExample = {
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
  gradeProgress: {},
  performanceHistory: []
};

// Level Progress Example
export const LevelProgressExample = {
  completed: false,
  stars: 0,
  bestScore: 0,
  bestTime: 0,
  attempts: 0,
  lastAttempted: ''
};

// Performance Entry Example
export const PerformanceEntryExample = {
  date: '',
  timestamp: '',
  grade: 1,
  level: 1,
  score: 0,
  accuracy: 0,
  correct: false,
  operations: [],
  timeSpent: 0
};

// Badge Example
export const BadgeExample = {
  id: 'b1',
  name: 'Starter',
  description: 'Complete first level',
  icon: '🏅',
  condition: (progress) => progress.totalStars > 0
};

// Daily Challenge Example
export const DailyChallengeExample = {
  date: '',
  grade: 1,
  questions: [],
  timeLimit: 60
};

// Quiz State Example
export const QuizStateExample = {
  questions: [],
  currentIndex: 0,
  answers: [],
  startTime: Date.now(),
  questionStartTime: Date.now(),
  score: 0,
  isComplete: false,
  hintsUsed: 0
};

// Word Problem Template Example
export const WordProblemTemplateExample = {
  template: '{name} has {a} apples...',
  operation: 'addition',
  params: [
    { name: 'a', type: 'number', min: 1, max: 10 }
  ]
};

// Weak Area Example
export const WeakAreaExample = {
  operation: 'addition',
  accuracy: 50,
  attempts: 10
};