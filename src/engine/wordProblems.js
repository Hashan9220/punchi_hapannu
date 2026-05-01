// ============================================
// Sri Lankan Contextual Word Problem Templates (JS)
// ============================================

const sriLankanNames = {
  en: ['Kasun','Nimali','Saman','Dilini','Ruwan','Sachini','Tharindu','Kavindi','Nuwan','Ishara'],
  si: ['කසුන්','නිමාලි','සමන්','දිලිනි','රුවන්','සචිනි','තරිඳු','කවිඳි','නුවන්','ඉෂාර'],
  ta: ['கசுன்','நிமாலி','சமன்','திலினி','ருவன்','சச்சினி','தரிந்து','கவிந்தி','நுவன்','இஷாரா']
};

const items = {
  en: ['mangoes','coconuts','bananas','pencils','books','marbles','flowers','sweets','rice cakes','stamps'],
  si: ['අඹ','පොල්','කෙසෙල්','පැන්සල්','පොත්','බිල්ලි','මල්','රස කැවිලි','කැවුම්','මුද්දර'],
  ta: ['மாம்பழங்கள்','தேங்காய்கள்','வாழைப்பழங்கள்','பென்சில்கள்','புத்தகங்கள்','கோலிகள்','பூக்கள்','இனிப்புகள்','அரிசி கேக்','முத்திரைகள்']
};

// ---------------- ADDITION ----------------
const additionTemplates = [
{
  template: '{name} has {a} {item}. {name2} gives {b} more. How many {item} does {name} have now?',
  templateSi: '{name} ළඟ {item} {a}ක් ඇත. {name2} තවත් {b}ක් දෙයි. දැන් {name} ළඟ {item} කීයක් ඇත?',
  templateTa: '{name} இடம் {a} {item} உள்ளன. {name2} மேலும் {b} கொடுக்கிறார். இப்போது {name} இடம் எத்தனை {item} உள்ளன?',
  operation: 'addition',
  params: [
    { name: 'name', type: 'name', options: sriLankanNames.en, optionsSi: sriLankanNames.si, optionsTa: sriLankanNames.ta },
    { name: 'name2', type: 'name', options: sriLankanNames.en, optionsSi: sriLankanNames.si, optionsTa: sriLankanNames.ta },
    { name: 'item', type: 'item', options: items.en, optionsSi: items.si, optionsTa: items.ta },
    { name: 'a', type: 'number', min: 1, max: 20 },
    { name: 'b', type: 'number', min: 1, max: 20 }
  ]
},
{
  template: 'There are {a} students in one class and {b} in another. How many students are there in total?',
  templateSi: 'එක් පන්තියක සිසුන් {a}ක් සහ තවත් පන්තියක {b}ක් ඇත. මුළු සිසුන් සංඛ්‍යාව කීයද?',
  templateTa: 'ஒரு வகுப்பில் {a} மாணவர்களும் மற்றொரு வகுப்பில் {b} மாணவர்களும் உள்ளனர். மொத்தம் எத்தனை மாணவர்கள்?',
  operation: 'addition',
  params: [
    { name: 'a', type: 'number', min: 5, max: 30 },
    { name: 'b', type: 'number', min: 5, max: 30 }
  ]
}
];

// ---------------- SUBTRACTION ----------------
const subtractionTemplates = [
{
  template: '{name} had {a} {item}. {name} gave {b} to a friend. How many {item} are left?',
  templateSi: '{name} ළඟ {item} {a}ක් තිබුණි. {name} මිතුරෙකුට {b}ක් දුන්නේය. {item} කීයක් ඉතිරිද?',
  templateTa: '{name} இடம் {a} {item} இருந்தன. {name} நண்பருக்கு {b} கொடுத்தார். எத்தனை {item} மீதமுள்ளன?',
  operation: 'subtraction',
  params: [
    { name: 'name', type: 'name', options: sriLankanNames.en, optionsSi: sriLankanNames.si, optionsTa: sriLankanNames.ta },
    { name: 'item', type: 'item', options: items.en, optionsSi: items.si, optionsTa: items.ta },
    { name: 'a', type: 'number', min: 10, max: 30 },
    { name: 'b', type: 'number', min: 1, max: 10 }
  ]
}
];

// ---------------- MULTIPLICATION ----------------
const multiplicationTemplates = [
{
  template: '{name} has {a} bags with {b} {item} in each bag. How many {item} are there in total?',
  templateSi: '{name} ළඟ බෑග් {a}ක් ඇති අතර සෑම බෑගයකම {item} {b}ක් ඇත. මුළු {item} ගණන කීයද?',
  templateTa: '{name} இடம் {a} பைகள் உள்ளன, ஒவ்வொரு பையிலும் {b} {item} உள்ளன. மொத்தம் எத்தனை {item}?',
  operation: 'multiplication',
  params: [
    { name: 'name', type: 'name', options: sriLankanNames.en, optionsSi: sriLankanNames.si, optionsTa: sriLankanNames.ta },
    { name: 'item', type: 'item', options: items.en, optionsSi: items.si, optionsTa: items.ta },
    { name: 'a', type: 'number', min: 2, max: 8 },
    { name: 'b', type: 'number', min: 2, max: 10 }
  ]
}
];

// ---------------- DIVISION ----------------
const divisionTemplates = [
{
  template: '{name} has {a} {item} to share equally among {b} friends. How many {item} does each friend get?',
  templateSi: '{name} ළඟ {item} {a}ක් ඇති අතර මිතුරන් {b}ක් අතර සමානව බෙදිය යුතුය. එක් මිතුරෙකුට {item} කීයක් ලැබේද?',
  templateTa: '{name} இடம் {a} {item} உள்ளன, {b} நண்பர்களிடையே சமமாக பகிர வேண்டும். ஒவ்வொரு நண்பருக்கும் எத்தனை {item} கிடைக்கும்?',
  operation: 'division',
  params: [
    { name: 'name', type: 'name', options: sriLankanNames.en, optionsSi: sriLankanNames.si, optionsTa: sriLankanNames.ta },
    { name: 'item', type: 'item', options: items.en, optionsSi: items.si, optionsTa: items.ta },
    { name: 'a', type: 'number', min: 6, max: 30 },
    { name: 'b', type: 'number', min: 2, max: 6 }
  ]
}
];

// ---------------- EXPORT FUNCTION ----------------
export function getWordProblemTemplates(operation) {
  switch (operation) {
    case 'addition':
      return additionTemplates;
    case 'subtraction':
      return subtractionTemplates;
    case 'multiplication':
      return multiplicationTemplates;
    case 'division':
      return divisionTemplates;
    default:
      return [
        ...additionTemplates,
        ...subtractionTemplates,
        ...multiplicationTemplates,
        ...divisionTemplates
      ];
  }
}