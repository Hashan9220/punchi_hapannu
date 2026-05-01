// ============================================
// Dynamic Question Generation Engine (JS)
// ============================================

import { getWordProblemTemplates } from './wordProblems';

// Seeded random number generator
class SeededRandom {
  constructor(seed) {
    this.seed = seed;
  }

  next() {
    this.seed = (this.seed * 16807) % 2147483647;
    return (this.seed - 1) / 2147483646;
  }

  nextInt(min, max) {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  pick(array) {
    return array[Math.floor(this.next() * array.length)];
  }
}

function generateSessionSeed() {
  return Math.floor(Math.random() * 2147483647);
}

// ---------------- NUMBER QUESTION ----------------
function generateNumberQuestion(rng, operation, range, difficulty) {
  let a, b, answer;
  let text, textSi, textTa;
  let hint, hintSi, hintTa;
  let explanation;

  switch (operation) {
    case 'addition':
      a = rng.nextInt(range.min, range.max);
      b = rng.nextInt(range.min, range.max);
      answer = a + b;
      text = `${a} + ${b} = ?`;
      textSi = text;
      textTa = text;
      hint = `Start with ${a} and count up ${b} more`;
      hintSi = `${a} සිට ${b} ක් ඉහළට ගණන් කරන්න`;
      hintTa = `${a} இலிருந்து ${b} மேலும் எண்ணுங்கள்`;
      explanation = `${a} + ${b} = ${answer}`;
      break;

    case 'subtraction':
      a = rng.nextInt(range.min, range.max);
      b = rng.nextInt(range.min, Math.min(a, range.max));
      answer = a - b;
      text = `${a} - ${b} = ?`;
      textSi = text;
      textTa = text;
      hint = `Start with ${a} and count down ${b}`;
      hintSi = `${a} සිට ${b} ක් පහළට ගණන් කරන්න`;
      hintTa = `${a} இலிருந்து ${b} கீழே எண்ணுங்கள்`;
      explanation = `${a} - ${b} = ${answer}`;
      break;

    case 'multiplication':
      const maxMult = Math.min(range.max, difficulty <= 3 ? 5 : difficulty <= 6 ? 10 : 12);
      a = rng.nextInt(1, maxMult);
      b = rng.nextInt(1, maxMult);
      answer = a * b;
      text = `${a} × ${b} = ?`;
      textSi = text;
      textTa = text;
      hint = `Think of ${a} groups of ${b}`;
      hintSi = `${b} හි කණ්ඩායම් ${a} ක් ගැන සිතන්න`;
      hintTa = `${b} இன் ${a} குழுக்களை நினைத்துப் பாருங்கள்`;
      explanation = `${a} × ${b} = ${answer}`;
      break;

    case 'division':
      b = rng.nextInt(1, Math.min(range.max, difficulty <= 3 ? 5 : 10));
      answer = rng.nextInt(1, Math.min(range.max, difficulty <= 3 ? 5 : 10));
      a = b * answer;
      text = `${a} ÷ ${b} = ?`;
      textSi = text;
      textTa = text;
      hint = `How many groups of ${b} make ${a}?`;
      hintSi = `${b} හි කණ්ඩායම් කීයක් ${a} සාදයිද?`;
      hintTa = `${b} இன் எத்தனை குழுக்கள் ${a} ஆகும்?`;
      explanation = `${a} ÷ ${b} = ${answer}`;
      break;

    case 'fractions':
      const denominator = rng.pick([2, 3, 4, 5, 6, 8, 10]);
      const n1 = rng.nextInt(1, denominator - 1);
      const n2 = rng.nextInt(1, denominator - n1);
      answer = n1 + n2;
      text = `${n1}/${denominator} + ${n2}/${denominator} = ?/${denominator}`;
      textSi = text;
      textTa = text;
      hint = `Add the top numbers, keep the bottom number the same`;
      hintSi = `ඉහළ සංඛ්‍යා එකතු කරන්න`;
      hintTa = `மேல் எண்களைக் கூட்டுங்கள்`;
      explanation = `${n1}/${denominator} + ${n2}/${denominator} = ${answer}/${denominator}`;
      break;

    default:
      return generateNumberQuestion(
        rng,
        rng.pick(['addition', 'subtraction', 'multiplication', 'division']),
        range,
        difficulty
      );
  }

  return {
    id: `q-${Date.now()}-${rng.nextInt(0, 99999)}`,
    type: 'number',
    text,
    textSi,
    textTa,
    options: generateOptions(rng, answer, range),
    correctAnswer: answer,
    hint,
    hintSi,
    hintTa,
    explanation,
    operation,
    difficulty
  };
}

// ---------------- OPTIONS ----------------
function generateOptions(rng, correct, range) {
  const options = new Set([correct]);

  while (options.size < 4) {
    let wrong;
    const strategy = rng.nextInt(0, 2);

    if (strategy === 0) {
      wrong = correct + rng.nextInt(-3, 3);
    } else if (strategy === 1) {
      wrong = correct + rng.pick([-10, -5, -2, -1, 1, 2, 5, 10]);
    } else {
      wrong = rng.nextInt(Math.max(0, range.min), range.max + 10);
    }

    if (wrong >= 0 && wrong !== correct) {
      options.add(wrong);
    }
  }

  return rng.shuffle(Array.from(options).slice(0, 4));
}

// ---------------- MAIN GENERATOR ----------------
export function generateQuestions(levelConfig, seed) {
  const rng = new SeededRandom(seed || generateSessionSeed());
  const questions = [];

  for (let i = 0; i < levelConfig.questionCount; i++) {
    const operation = rng.pick(levelConfig.operations);
    const difficulty =
      levelConfig.minDifficulty +
      Math.floor(
        (levelConfig.maxDifficulty - levelConfig.minDifficulty) *
          (i / levelConfig.questionCount)
      );

    let q = generateNumberQuestion(rng, operation, levelConfig.numberRange, difficulty);

    if (levelConfig.hasTimed && i >= levelConfig.questionCount - 3) {
      q.type = 'timed';
      q.timeLimit = levelConfig.timeLimit || 15;
    }

    questions.push(q);
  }

  return questions;
}

// ---------------- DAILY CHALLENGE ----------------
export function generateDailyChallengeQuestions(grade = 1) {
  const today = new Date().toISOString().split('T')[0];
  const seed = hashString(today + '-' + grade);
  const rng = new SeededRandom(seed);

  const operations =
    grade <= 2
      ? ['addition', 'subtraction']
      : ['addition', 'subtraction', 'multiplication', 'division'];

  const range = { min: 1, max: grade * 20 };
  const questions = [];

  for (let i = 0; i < 10; i++) {
    const op = rng.pick(operations);
    questions.push(generateNumberQuestion(rng, op, range, grade * 2));
  }

  return questions;
}

// ---------------- HASH ----------------
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}