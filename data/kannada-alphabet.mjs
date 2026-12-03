// Original editorial study material; not official previous-year questions.
export const vowels=[["ಅ","","a","short"],["ಆ","ಾ","ā","long"],["ಇ","ಿ","i","short"],["ಈ","ೀ","ī","long"],["ಉ","ು","u","short"],["ಊ","ೂ","ū","long"],["ಋ","ೃ","ṛ","short"],["ಎ","ೆ","e","short"],["ಏ","ೇ","ē","long"],["ಐ","ೈ","ai","long"],["ಒ","ೊ","o","short"],["ಓ","ೋ","ō","long"],["ಔ","ೌ","au","long"]];
export const vargas=[["ಕ ವರ್ಗ","ಕಂಠ್ಯ","Velar","ಕ ಖ ಗ ಘ ಙ","Back of tongue approaches the soft palate.",[190,106]],["ಚ ವರ್ಗ","ತಾಲವ್ಯ","Palatal","ಚ ಛ ಜ ಝ ಞ","Tongue blade/front approaches the hard palate; modern sounds often affricated.",[244,99]],["ಟ ವರ್ಗ","ಮೂರ್ಧನ್ಯ","Retroflex","ಟ ಠ ಡ ಢ ಣ","Tongue tip curls towards the region behind the alveolar ridge.",[280,112]],["ತ ವರ್ಗ","ದಂತ್ಯ","Dental","ತ ಥ ದ ಧ ನ","Tongue tip or blade approaches the upper teeth.",[306,126]],["ಪ ವರ್ಗ","ಓಷ್ಠ್ಯ","Bilabial","ಪ ಫ ಬ ಭ ಮ","Both lips form the primary closure.",[326,142]]];
export const ungrouped='ಯ ರ ಲ ವ ಶ ಷ ಸ ಹ ಳ'.split(' ');
export const quiz=[
  {
    "q": "ಸಾಮಾನ್ಯ ಆಧುನಿಕ ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಎಷ್ಟು ಅಕ್ಷರಗಳಿವೆ?",
    "options": [
      "49",
      "50",
      "52",
      "48"
    ],
    "a": 0,
    "why": "13 vowels + 34 consonants + 2 yogavahas = 49."
  },
  {
    "q": "ಸ್ವರಗಳು ಎಷ್ಟು?",
    "options": [
      "12",
      "13",
      "15",
      "34"
    ],
    "a": 1,
    "why": "The conventional inventory has 13 independent vowels."
  },
  {
    "q": "ವ್ಯಂಜನಗಳು ಎಷ್ಟು?",
    "options": [
      "25",
      "32",
      "34",
      "36"
    ],
    "a": 2,
    "why": "25 grouped and 9 ungrouped consonants."
  },
  {
    "q": "ಯೋಗವಾಹಗಳು ಎಷ್ಟು?",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "a": 3,
    "why": "Anusvara and visarga are the two yogavahas."
  },
  {
    "q": "ಹ್ರಸ್ವ ಸ್ವರಗಳ ಸಂಖ್ಯೆ ಎಷ್ಟು?",
    "options": [
      "6",
      "7",
      "8",
      "5"
    ],
    "a": 0,
    "why": "ಅ ಇ ಉ ಋ ಎ ಒ are the six short vowels in the conventional school classification."
  },
  {
    "q": "ದೀರ್ಘ ಸ್ವರಗಳ ಸಂಖ್ಯೆ ಎಷ್ಟು?",
    "options": [
      "6",
      "7",
      "9",
      "13"
    ],
    "a": 1,
    "why": "ಆ ಈ ಊ ಏ ಐ ಓ ಔ are conventionally grouped as seven long vowels; ಐ and ಔ are diphthongs."
  },
  {
    "q": "ವರ್ಗೀಯ ವ್ಯಂಜನಗಳು ಎಷ್ಟು?",
    "options": [
      "20",
      "24",
      "25",
      "34"
    ],
    "a": 2,
    "why": "Five rows of five letters."
  },
  {
    "q": "ಅವರ್ಗೀಯ ವ್ಯಂಜನಗಳು ಎಷ್ಟು?",
    "options": [
      "5",
      "8",
      "10",
      "9"
    ],
    "a": 3,
    "why": "ಯ ರ ಲ ವ ಶ ಷ ಸ ಹ ಳ."
  },
  {
    "q": "ಕ ವರ್ಗದ ಉಚ್ಚಾರಣಾ ಸ್ಥಾನ ಯಾವುದು?",
    "options": [
      "ಕಂಠ್ಯ",
      "ತಾಲವ್ಯ",
      "ದಂತ್ಯ",
      "ಓಷ್ಠ್ಯ"
    ],
    "a": 0,
    "why": "The ಕ row is conventionally called ಕಂಠ್ಯ (velar)."
  },
  {
    "q": "ಚ ವರ್ಗದ ಉಚ್ಚಾರಣಾ ಸ್ಥಾನ ಯಾವುದು?",
    "options": [
      "ದಂತ್ಯ",
      "ತಾಲವ್ಯ",
      "ಮೂರ್ಧನ್ಯ",
      "ಕಂಠ್ಯ"
    ],
    "a": 1,
    "why": "The ಚ row is traditionally palatal."
  },
  {
    "q": "ಟ ವರ್ಗದ ಉಚ್ಚಾರಣಾ ಸ್ಥಾನ ಯಾವುದು?",
    "options": [
      "ಓಷ್ಠ್ಯ",
      "ಕಂಠ್ಯ",
      "ಮೂರ್ಧನ್ಯ",
      "ತಾಲವ್ಯ"
    ],
    "a": 2,
    "why": "Retroflex sounds use a curled or raised tongue tip."
  },
  {
    "q": "ತ ವರ್ಗದ ಉಚ್ಚಾರಣಾ ಸ್ಥಾನ ಯಾವುದು?",
    "options": [
      "ಕಂಠ್ಯ",
      "ಓಷ್ಠ್ಯ",
      "ತಾಲವ್ಯ",
      "ದಂತ್ಯ"
    ],
    "a": 3,
    "why": "The ತ row is dental."
  },
  {
    "q": "ಪ ವರ್ಗದ ಉಚ್ಚಾರಣಾ ಸ್ಥಾನ ಯಾವುದು?",
    "options": [
      "ಓಷ್ಠ್ಯ",
      "ದಂತ್ಯ",
      "ತಾಲವ್ಯ",
      "ಮೂರ್ಧನ್ಯ"
    ],
    "a": 0,
    "why": "Both lips are involved in the ಪ row."
  },
  {
    "q": "ಇವುಗಳಲ್ಲಿ ಮಹಾಪ್ರಾಣ ಯಾವುದು?",
    "options": [
      "ಕ",
      "ಖ",
      "ಗ",
      "ಙ"
    ],
    "a": 1,
    "why": "ಖ is the aspirated voiceless stop of the ಕ row."
  },
  {
    "q": "ಇವುಗಳಲ್ಲಿ ಅಲ್ಪಪ್ರಾಣ ಯಾವುದು?",
    "options": [
      "ಘ",
      "ಛ",
      "ಗ",
      "ಭ"
    ],
    "a": 2,
    "why": "ಗ is the unaspirated voiced stop."
  },
  {
    "q": "ಕ ವರ್ಗದ ಅನುನಾಸಿಕ ಯಾವುದು?",
    "options": [
      "ಕ",
      "ಗ",
      "ಘ",
      "ಙ"
    ],
    "a": 3,
    "why": "ಙ is the nasal in the ಕ row."
  },
  {
    "q": "ಚ ವರ್ಗದ ಅನುನಾಸಿಕ ಯಾವುದು?",
    "options": [
      "ಞ",
      "ಚ",
      "ಜ",
      "ಝ"
    ],
    "a": 0,
    "why": "ಞ is the fifth letter in the ಚ row."
  },
  {
    "q": "ಟ ವರ್ಗದ ಅನುನಾಸಿಕ ಯಾವುದು?",
    "options": [
      "ಟ",
      "ಣ",
      "ಡ",
      "ಠ"
    ],
    "a": 1,
    "why": "ಣ is the retroflex nasal."
  },
  {
    "q": "ತ ವರ್ಗದ ಅನುನಾಸಿಕ ಯಾವುದು?",
    "options": [
      "ಥ",
      "ಧ",
      "ನ",
      "ದ"
    ],
    "a": 2,
    "why": "ನ is the dental nasal in the traditional row."
  },
  {
    "q": "ಪ ವರ್ಗದ ಅನುನಾಸಿಕ ಯಾವುದು?",
    "options": [
      "ಪ",
      "ಫ",
      "ಬ",
      "ಮ"
    ],
    "a": 3,
    "why": "ಮ is the bilabial nasal."
  },
  {
    "q": "ಅನುಸ್ವಾರವನ್ನು ಗುರುತಿಸಿ.",
    "options": [
      "ಂ",
      "ಃ",
      "್",
      "ಾ"
    ],
    "a": 0,
    "why": "ಂ is anusvara."
  },
  {
    "q": "ವಿಸರ್ಗವನ್ನು ಗುರುತಿಸಿ.",
    "options": [
      "ಂ",
      "ಃ",
      "್",
      "ಿ"
    ],
    "a": 1,
    "why": "ಃ is visarga."
  },
  {
    "q": "ಕ + ಈ ಸ್ವರದ ಚಿಹ್ನೆ = ?",
    "options": [
      "ಕಿ",
      "ಕೆ",
      "ಕೀ",
      "ಕೈ"
    ],
    "a": 2,
    "why": "The dependent sign for ಈ is ೀ."
  },
  {
    "q": "ಕ + ಔ ಸ್ವರದ ಚಿಹ್ನೆ = ?",
    "options": [
      "ಕೋ",
      "ಕೈ",
      "ಕು",
      "ಕೌ"
    ],
    "a": 3,
    "why": "The dependent sign for ಔ is ೌ."
  },
  {
    "q": "ಕನ್ನಡದಲ್ಲಿ ಹಲಂತ ಚಿಹ್ನೆ ಯಾವುದು?",
    "options": [
      "್",
      "ಂ",
      "ಃ",
      "ೂ"
    ],
    "a": 0,
    "why": "Virama ್ cancels the inherent vowel."
  },
  {
    "q": "ಕ್ + ಕ = ?",
    "options": [
      "ಕಕ",
      "ಕ್ಕ",
      "ಕಾ",
      "ಕಂ"
    ],
    "a": 1,
    "why": "The same consonant joins to make ಕ್ಕ."
  },
  {
    "q": "ಕ್ + ಷ = ?",
    "options": [
      "ಕಷ",
      "ಕ್ಚ",
      "ಕ್ಷ",
      "ಕಾ"
    ],
    "a": 2,
    "why": "ಕ್ಷ is a conjunct rather than an additional basic consonant."
  },
  {
    "q": "ಇವುಗಳಲ್ಲಿ ಅವರ್ಗೀಯ ವ್ಯಂಜನ ಯಾವುದು?",
    "options": [
      "ಕ",
      "ಚ",
      "ಪ",
      "ಯ"
    ],
    "a": 3,
    "why": "ಯ is not in the five grouped rows."
  },
  {
    "q": "ಇವುಗಳಲ್ಲಿ ಹ್ರಸ್ವ ಸ್ವರ ಯಾವುದು?",
    "options": [
      "ಎ",
      "ಏ",
      "ಆ",
      "ಊ"
    ],
    "a": 0,
    "why": "ಎ is short; ಏ is its long counterpart."
  },
  {
    "q": "ವರ್ಗೀಯ ವ್ಯಂಜನಗಳಲ್ಲಿ ಮಹಾಪ್ರಾಣ ಸ್ಪರ್ಶ ವ್ಯಂಜನಗಳು ಎಷ್ಟು?",
    "options": [
      "5",
      "10",
      "15",
      "25"
    ],
    "a": 1,
    "why": "The second and fourth members of each of five rows are aspirated stops."
  }
];
export function combine(consonant,sign){return consonant+sign;}
export function scoreQuiz(answers,penalty=.25){let correct=0,wrong=0;quiz.forEach((q,i)=>{if(Number.isInteger(answers[i])&&answers[i]>=0&&answers[i]<q.options.length){if(answers[i]===q.a)correct++;else wrong++;}});return {correct,wrong,skipped:quiz.length-correct-wrong,score:correct-penalty*wrong};}
