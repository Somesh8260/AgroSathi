import { LanguageCode } from './types/agriculture';

export interface DetectedLanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  script: string;
  isRomanized: boolean;
}

export const LANGUAGE_METADATA: Record<LanguageCode, { name: string; nativeName: string; script: string }> = {
  en: { name: 'English', nativeName: 'English', script: 'Latin' },
  hi: { name: 'Hindi', nativeName: 'हिंदी', script: 'Devanagari' },
  or: { name: 'Odia', nativeName: 'ଓଡ଼ିଆ', script: 'Odia' },
  mr: { name: 'Marathi', nativeName: 'मराठी', script: 'Devanagari' },
  te: { name: 'Telugu', nativeName: 'తెలుగు', script: 'Telugu' },
  bn: { name: 'Bengali', nativeName: 'বাংলা', script: 'Bengali' },
  ta: { name: 'Tamil', nativeName: 'தமிழ்', script: 'Tamil' },
  pa: { name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', script: 'Gurmukhi' },
};

// Character range matchers for Indian scripts
const SCRIPT_RANGES: { regex: RegExp; code: LanguageCode; script: string }[] = [
  { regex: /[\u0B00-\u0B7F]/, code: 'or', script: 'Odia' },
  { regex: /[\u0980-\u09FF]/, code: 'bn', script: 'Bengali' },
  { regex: /[\u0C00-\u0C7F]/, code: 'te', script: 'Telugu' },
  { regex: /[\u0B80-\u0BFF]/, code: 'ta', script: 'Tamil' },
  { regex: /[\u0A00-\u0A7F]/, code: 'pa', script: 'Gurmukhi' },
  { regex: /[\u0900-\u097F]/, code: 'hi', script: 'Devanagari' }, // Can be Hindi or Marathi
];

// Transliterated keyword dictionaries
const ODIA_ROMAN_KEYWORDS = [
  'kemiti', 'baneibi', 'tiri', 'lagichi', 'dhana', 'poka', 'mati', 'sar',
  'pani', 'barsha', 'kete', 'kana', 'karibi', 'aagyan', 'chasa', 'jeevamruta',
  'rogo', 'khatiyana', 'patta', 'odia', 'odisha'
];

const HINDI_ROMAN_KEYWORDS = [
  'kaise', 'kare', 'karna', 'karein', 'kya', 'hoga', 'hogi', 'kisan',
  'mitti', 'khet', 'fasal', 'dawa', 'dawahi', 'batao', 'sarkari', 'yojana',
  'baarish', 'barish', 'paani', 'khad', 'keede', 'pode', 'namaste', 'bhaiya'
];

const MARATHI_ROMAN_KEYWORDS = [
  'kasa', 'karave', 'paus', 'sheti', 'pik', 'khat', 'kay', 'karayche',
  'mahit', 'dya', 'aahe', 'maharashtra'
];

const TELUGU_ROMAN_KEYWORDS = [
  'ela', 'cheyali', 'varsham', 'panta', 'neellu', 'mariyu', 'vithanalu',
  'kavala', 'cheyandi', 'andhra', 'telangana'
];

const BENGALI_ROMAN_KEYWORDS = [
  'kivabe', 'korbo', 'bristi', 'chas', 'dhan', 'mati', 'sashya', 'amader',
  'bangla', 'krishi'
];

const TAMIL_ROMAN_KEYWORDS = [
  'eppadi', 'seivathu', 'mazhai', 'payir', 'thanni', 'marunthu', 'vivisayam',
  'vanakkam', 'tamil'
];

const PUNJABI_ROMAN_KEYWORDS = [
  'kivein', 'kariye', 'barsaat', 'fasal', 'paani', 'kheti', 'mitti', 'daso',
  'sat', 'sri', 'akal', 'punjab'
];

export function detectLanguageAndScript(
  text: string,
  preferredFallback: LanguageCode = 'en'
): DetectedLanguageInfo {
  if (!text || text.trim().length === 0) {
    const meta = LANGUAGE_METADATA[preferredFallback] || LANGUAGE_METADATA.en;
    return {
      code: preferredFallback,
      name: meta.name,
      nativeName: meta.nativeName,
      script: meta.script,
      isRomanized: false,
    };
  }

  // 1. Check native Unicode scripts
  for (const item of SCRIPT_RANGES) {
    if (item.regex.test(text)) {
      // Special differentiation: Devanagari could be Marathi if Marathi markers exist or preferred is mr
      let code = item.code;
      if (item.code === 'hi' && preferredFallback === 'mr') {
        code = 'mr';
      }
      const meta = LANGUAGE_METADATA[code];
      return {
        code,
        name: meta.name,
        nativeName: meta.nativeName,
        script: item.script,
        isRomanized: false,
      };
    }
  }

  // 2. Check Romanized / Transliterated Indian language keywords
  const lower = text.toLowerCase();
  const words = lower.split(/[\s,?.!/\\;:'"()]+/).filter(Boolean);

  let odiaScore = 0;
  let hindiScore = 0;
  let marathiScore = 0;
  let teluguScore = 0;
  let bengaliScore = 0;
  let tamilScore = 0;
  let punjabiScore = 0;

  for (const w of words) {
    if (ODIA_ROMAN_KEYWORDS.includes(w)) odiaScore++;
    if (HINDI_ROMAN_KEYWORDS.includes(w)) hindiScore++;
    if (MARATHI_ROMAN_KEYWORDS.includes(w)) marathiScore++;
    if (TELUGU_ROMAN_KEYWORDS.includes(w)) teluguScore++;
    if (BENGALI_ROMAN_KEYWORDS.includes(w)) bengaliScore++;
    if (TAMIL_ROMAN_KEYWORDS.includes(w)) tamilScore++;
    if (PUNJABI_ROMAN_KEYWORDS.includes(w)) punjabiScore++;
  }

  const scores: { code: LanguageCode; score: number }[] = [
    { code: 'or', score: odiaScore },
    { code: 'hi', score: hindiScore },
    { code: 'mr', score: marathiScore },
    { code: 'te', score: teluguScore },
    { code: 'bn', score: bengaliScore },
    { code: 'ta', score: tamilScore },
    { code: 'pa', score: punjabiScore },
  ];

  scores.sort((a, b) => b.score - a.score);

  if (scores[0].score > 0) {
    const best = scores[0];
    const meta = LANGUAGE_METADATA[best.code];
    return {
      code: best.code,
      name: meta.name,
      nativeName: meta.nativeName,
      script: 'Latin / Romanized',
      isRomanized: true,
    };
  }

  // 3. Fallback to user's selected UI language or English
  const finalCode = preferredFallback || 'en';
  const meta = LANGUAGE_METADATA[finalCode] || LANGUAGE_METADATA.en;

  return {
    code: finalCode,
    name: meta.name,
    nativeName: meta.nativeName,
    script: meta.script,
    isRomanized: false,
  };
}
