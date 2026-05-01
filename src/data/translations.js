// ============================================
// Multi-language Support (JS version)
// ============================================

// 🔹 language constants (TS enum වෙනුවට)
export const LANGUAGES = {
  EN: 'en',
  SI: 'si',
  TA: 'ta'
};

const translations = {
  'app.tagline': {
    en: "Let's Learn Math!",
    si: 'ගණිතය ඉගෙන ගනිමු!',
    ta: 'கணிதம் கற்போம்!'
  },

  'home.welcome': {
    en: 'Welcome back',
    si: 'නැවත සාදරයෙන් පිළිගනිමු',
    ta: 'மீண்டும் வரவேற்கிறோம்'
  },
   'home.welcomeName': {
    en: 'Little slobber',
    si: 'පුංචි හපන්නු',
    ta: 'சிறு எச்சில்'
  },
  'home.enterName': {
    en: "What's your name?",
    si: 'ඔබේ නම කුමක්ද?',
    ta: 'உங்கள் பெயர் என்ன?'
  },
    'home.namePlaceholder': {
    en: 'Enter your name...',
    si: 'ඔබේ නම ඇතුළත් කරන්න...',
    ta: 'உங்கள் பெயரை உள்ளிடவும்...'
  },
    'home.totalStars': {
    en: 'Total Stars',
    si: 'මුළු තරු',
    ta: 'மொத்த நட்சத்திரங்கள்'
  },
  'home.play': {
    en: "Let's Play!",
    si: 'ක්‍රීඩා කරමු!',
    ta: 'விளையாடுவோம்!'
  },
  'home.dailyChallenge': {
    en: 'Daily Challenge',
    si: 'දෛනික අභියෝගය',
    ta: 'தினசரி சவால்'
  },
    'home.achievements': {
    en: 'Achievements',
    si: 'ජයග්‍රහණ',
    ta: 'சாதனைகள்'
  },
  'common.continue': {
    en: 'Continue',
    si: 'ඉදිරියට',
    ta: 'தொடரவும்'
  },
  'common.home': {
    en: 'Home',
    si: 'මුල් පිටුව',
    ta: 'முகப்பு'
  },
  'common.back': {
    en: 'Back',
    si: 'ආපසු',
    ta: 'பின்'
  },
  'common.cancel': {
    en: 'Cancel',
    si: 'අවලංගු',
    ta: 'ரத்து'
  },
  'common.save': {
    en: 'Save',
    si: 'සුරකින්න',
    ta: 'சேமி'
  },
  'common.edit': {
    en: 'Edit',
    si: 'සංස්කරණය',
    ta: 'திருத்து'
  },
  'grades.title': {
    en: 'Select Your Grade',
    si: 'ඔබේ ශ්‍රේණිය තෝරන්න',
    ta: 'உங்கள் வகுப்பைத் தேர்ந்தெடுக்கவும்'
  },
 'grades.grade1': {
    en: 'Grade 1',
    si: '1 ශ්‍රේණිය',
    ta: 'வகுப்பு 1'
  },
  'grades.grade2': {
    en: 'Grade 2',
    si: '2 ශ්‍රේණිය',
    ta: 'வகுப்பு 2'
  },
  'grades.grade3': {
    en: 'Grade 3',
    si: '3 ශ්‍රේණිය',
    ta: 'வகுப்பு 3'
  },
  'grades.grade4': {
    en: 'Grade 4',
    si: '4 ශ්‍රේණිය',
    ta: 'வகுப்பு 4'
  },
  'grades.grade5': {
    en: 'Grade 5',
    si: '5 ශ්‍රේණිය',
    ta: 'வகுப்பு 5'
  },
  'grades.desc1': {
    en: 'Addition & Subtraction basics',
    si: 'එකතු කිරීම සහ අඩු කිරීම මූලික',
    ta: 'கூட்டல் & கழித்தல் அடிப்படைகள்'
  },
  'grades.desc2': {
    en: 'Bigger numbers & multiplication intro',
    si: 'විශාල සංඛ්‍යා සහ ගුණ කිරීම හැඳින්වීම',
    ta: 'பெரிய எண்கள் & பெருக்கல் அறிமுகம்'
  },
  'grades.desc3': {
    en: 'All four operations mastery',
    si: 'ක්‍රියා හතරම ප්‍රවීණතාව',
    ta: 'நான்கு செயல்களும் தேர்ச்சி'
  },
  'grades.desc4': {
    en: 'Fractions & advanced problems',
    si: 'භාග සහ උසස් ගැටලු',
    ta: 'பின்னங்கள் & மேம்பட்ட கணக்குகள்'
  },
  'grades.desc5': {
    en: 'Scholarship-level challenges',
    si: 'ශිෂ්‍යත්ව මට්ටමේ අභියෝග',
    ta: 'புலமைப்பரிசில் நிலை சவால்கள்'
  },

  // Quiz
  'quiz.showHint': {
    en: 'Show Hint 💡',
    si: 'ඉඟිය පෙන්වන්න 💡',
    ta: 'குறிப்பைக் காட்டு 💡'
  },
  'results.title': {
    en: 'Level Complete!',
    si: 'මට්ටම සම්පූර්ණයි!',
    ta: 'நிலை நிறைவடைந்தது!'
  },
  'results.perfect': {
    en: 'Excellent! ⭐⭐⭐',
    si: 'විශිෂ්ටයි! ⭐⭐⭐',
    ta: 'அருமை! ⭐⭐⭐'
  },
  'results.great': {
    en: 'Great Job! ⭐⭐',
    si: 'හොඳයි! ⭐⭐',
    ta: 'நல்ல வேலை! ⭐⭐'
  },
  'results.good': {
    en: 'Good Work! ⭐',
    si: 'හොඳ වැඩක්! ⭐',
    ta: 'நன்று! ⭐'
  },
  'results.tryAgain': {
    en: 'Keep Trying!',
    si: 'උත්සාහ කරන්න!',
    ta: 'முயற்சி செய்யுங்கள்!'
  },
  'results.score': {
    en: 'Score',
    si: 'ලකුණු',
    ta: 'மதிப்பெண்'
  },
  'results.accuracy': {
    en: 'Accuracy',
    si: 'නිරවද්‍යතාවය',
    ta: 'துல்லியம்'
  },
  'results.time': {
    en: 'Time',
    si: 'කාලය',
    ta: 'நேரம்'
  },
  'results.hints': {
    en: 'Hints Used',
    si: 'භාවිත ඉඟි',
    ta: 'பயன்படுத்திய குறிப்புகள்'
  },
  'results.newBadge': {
    en: 'New Badge Earned!',
    si: 'නව ලාංඡනයක් ලැබුණි!',
    ta: 'புதிய பதக்கம் கிடைத்தது!'
  },
  'results.nextLevel': {
    en: 'Next Level',
    si: 'ඊළඟ මට්ටම',
    ta: 'அடுத்த நிலை'
  },
  'results.replay': {
    en: 'Replay',
    si: 'නැවත ක්‍රීඩා කරන්න',
    ta: 'மீண்டும் விளையாடு'
  },

  // Daily Challenge
  'daily.title': {
    en: 'Daily Challenge',
    si: 'දෛනික අභියෝගය',
    ta: 'தினசரி சவால்'
  },
  'daily.complete': {
    en: 'Challenge Complete!',
    si: 'අභියෝගය සම්පූර්ණයි!',
    ta: 'சவால் நிறைவடைந்தது!'
  },

  // Achievements
  'achievements.title': {
    en: 'Achievements',
    si: 'ජයග්‍රහණ',
    ta: 'சாதனைகள்'
  },
  'achievements.earned': {
    en: 'earned',
    si: 'ලබා ගත්',
    ta: 'பெற்றது'
  },

  // Dashboard
  'dashboard.title': {
    en: 'Parent Dashboard',
    si: 'දෙමාපිය පුවරුව',
    ta: 'பெற்றோர் டாஷ்போர்டு'
  },
  'dashboard.enterPin': {
    en: 'Enter PIN to access',
    si: 'ප්‍රවේශ වීමට PIN ඇතුළත් කරන්න',
    ta: 'அணுக PIN ஐ உள்ளிடவும்'
  },
  'dashboard.wrongPin': {
    en: 'Incorrect PIN. Try again.',
    si: 'වැරදි PIN. නැවත උත්සාහ කරන්න.',
    ta: 'தவறான PIN. மீண்டும் முயற்சிக்கவும்.'
  },
  'dashboard.defaultPin': {
    en: 'Default PIN',
    si: 'පෙරනිමි PIN',
    ta: 'இயல்புநிலை PIN'
  },
  'dashboard.totalQuestions': {
    en: 'Questions Answered',
    si: 'පිළිතුරු දුන් ප්‍රශ්න',
    ta: 'பதிலளித்த கேள்விகள்'
  },
  'dashboard.streak': {
    en: 'Day Streak',
    si: 'දින අඛණ්ඩතාව',
    ta: 'நாள் தொடர்'
  },
  'dashboard.weeklyActivity': {
    en: 'Weekly Activity',
    si: 'සතිපතා ක්‍රියාකාරකම්',
    ta: 'வாராந்திர செயல்பாடு'
  },
  'dashboard.gradeProgress': {
    en: 'Grade Progress',
    si: 'ශ්‍රේණි ප්‍රගතිය',
    ta: 'வகுப்பு முன்னேற்றம்'
  },
  'dashboard.weakAreas': {
    en: 'Areas to Improve',
    si: 'වැඩිදියුණු කළ යුතු ක්ෂේත්‍ර',
    ta: 'மேம்படுத்த வேண்டிய பகுதிகள்'
  },
  'dashboard.attempts': {
    en: 'attempts',
    si: 'උත්සාහයන්',
    ta: 'முயற்சிகள்'
  },
  'dashboard.resetTitle': {
    en: 'Reset All Progress',
    si: 'සියලු ප්‍රගතිය යළි පිහිටුවන්න',
    ta: 'அனைத்து முன்னேற்றத்தையும் மீட்டமைக்கவும்'
  },
  'dashboard.resetWarning': {
    en: 'This will permanently delete all progress, stars, and achievements. This cannot be undone.',
    si: 'මෙය සියලු ප්‍රගතිය, තරු සහ ජයග්‍රහණ ස්ථිරවම මකා දමයි. මෙය අහෝසි කළ නොහැක.',
    ta: 'இது அனைத்து முன்னேற்றம், நட்சத்திரங்கள் மற்றும் சாதனைகளை நிரந்தரமாக நீக்கும். இதை மாற்ற முடியாது.'
  },
  'dashboard.resetConfirm': {
    en: 'Are you sure you want to reset all progress?',
    si: 'සියලු ප්‍රගතිය යළි පිහිටුවීමට අවශ්‍ය බව විශ්වාසද?',
    ta: 'அனைத்து முன்னேற்றத்தையும் மீட்டமைக்க விரும்புகிறீர்களா?'
  },
  'dashboard.resetButton': {
    en: 'Reset',
    si: 'යළි පිහිටුවන්න',
    ta: 'மீட்டமை'
  },

  // Settings
  'settings.title': {
    en: 'Settings',
    si: 'සැකසුම්',
    ta: 'அமைப்புகள்'
  },
  'settings.playerName': {
    en: 'Player Name',
    si: 'ක්‍රීඩකයාගේ නම',
    ta: 'வீரர் பெயர்'
  },
  'settings.language': {
    en: 'Language',
    si: 'භාෂාව',
    ta: 'மொழி'
  },
  'settings.sound': {
    en: 'Sound Effects',
    si: 'ශබ්ද ප්‍රයෝග',
    ta: 'ஒலி விளைவுகள்'
  },
  'settings.soundDesc': {
    en: 'Play sounds for correct and wrong answers',
    si: 'නිවැරදි සහ වැරදි පිළිතුරු සඳහා ශබ්ද වාදනය කරන්න',
    ta: 'சரியான மற்றும் தவறான பதில்களுக்கு ஒலிகளை இயக்கவும்'
  },
  'settings.about': {
    en: 'About MathWhiz',
    si: 'MathWhiz ගැන',
    ta: 'MathWhiz பற்றி'
  },
  'settings.aboutText': {
    en: 'MathWhiz is a fun math learning app designed for Sri Lankan primary school students. Practice addition, subtraction, multiplication, division, and fractions through engaging levels and challenges!',
    si: 'MathWhiz යනු ශ්‍රී ලංකාවේ ප්‍රාථමික පාසල් සිසුන් සඳහා නිර්මාණය කරන ලද විනෝදජනක ගණිත ඉගෙනුම් යෙදුමකි. ආකර්ෂණීය මට්ටම් සහ අභියෝග හරහා එකතු කිරීම, අඩු කිරීම, ගුණ කිරීම, බෙදීම සහ භාග පුහුණු වන්න!',
    ta: 'MathWhiz என்பது இலங்கை ஆரம்பப் பள்ளி மாணவர்களுக்காக வடிவமைக்கப்பட்ட வேடிக்கையான கணிதக் கற்றல் பயன்பாடாகும். ஈர்க்கும் நிலைகள் மற்றும் சவால்கள் மூலம் கூட்டல், கழித்தல், பெருக்கல், வகுத்தல் மற்றும் பின்னங்களைப் பயிற்சி செய்யுங்கள்!'
  },

  // Operations
  'op.addition': { en: 'Addition', si: 'එකතු කිරීම', ta: 'கூட்டல்' },
  'op.subtraction': { en: 'Subtraction', si: 'අඩු කිරීම', ta: 'கழித்தல்' },
  'op.multiplication': {
    en: 'Multiplication',
    si: 'ගුණ කිරීම',
    ta: 'பெருக்கல்'
  },
  'op.division': { en: 'Division', si: 'බෙදීම', ta: 'வகுத்தல்' },
  'op.fractions': { en: 'Fractions', si: 'භාග', ta: 'பின்னங்கள்' },
  'op.mixed': { en: 'Mixed', si: 'මිශ්‍ර', ta: 'கலப்பு' }
};

// 🔥 translate function
export function t(key, lang) {
  const entry = translations[key];

  if (entry) {
    return entry[lang] || entry.en || key;
  }

  return key;
}

// 🔥 Question text selector
export function getQuestionText(question, lang) {
  if (lang === 'si' && question.textSi) return question.textSi;
  if (lang === 'ta' && question.textTa) return question.textTa;

  return question.text;
}

// 🔥 Hint text selector
export function getHintText(question, lang) {
  if (lang === 'si' && question.hintSi) return question.hintSi;
  if (lang === 'ta' && question.hintTa) return question.hintTa;

  return question.hint || '';
}

// 🔥 Language labels
export const languageNames = {
  en: 'English',
  si: 'සිංහල',
  ta: 'தமிழ்'
};