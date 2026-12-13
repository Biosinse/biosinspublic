import {blackbookOws} from './blackbook-ows-reviewed.mjs';
import {generalStudyIntake} from './general-study-intake.mjs';
import {spellingBank} from './english-spelling-bank.mjs';
import {fingerprintSpellingBank} from './english-fingerprint-spelling-bank.mjs';

// Stable intake categories: later uploads append records to these sections.
// Keep the spelling data in its existing files; this index does not duplicate it.
export const generalVocabularyRoot='/exams/general/study/collections/word-bank/';
export const vocabularySections=[
 {id:'word-meanings',title:'Word Meanings'},
 {id:'synonyms',title:'Synonyms'},
 {id:'antonyms',title:'Antonyms'},
 {id:'spellings',title:'Spellings'},
 {id:'one-word-substitutions',title:'One-word Substitutions'},
 {id:'idioms-and-phrases',title:'Idioms and Phrases'},
 {id:'phrasal-verbs',title:'Phrasal Verbs'},
 {id:'confusing-words',title:'Confusing Words'},
 {id:'special-vocabulary',title:'Special Vocabulary',subsections:['Phobias','Manias','Philes','Words for killing and killers','Age','Sleep','Places','Branches of study (-logy)','Writing and recording (-graphy)','Forms of government','Worship','Instruments','Literary terms']},
 {id:'reading-vocabulary',title:'Reading and Editorial Vocabulary'},
];
const groups=generalStudyIntake['word-bank'];
export const generalVocabularyWords=groups['English Vocabulary'].map(row=>{
 const m=row.match(/^(.+?) \(([^)]+)\): (.+?) Synonyms: (.+?) Antonyms: (.+?) Example: (.+)$/);
 if(!m)throw new Error('Invalid vocabulary row: '+row);
 const strip=s=>s.replace(/\.$/,'');
 return {word:m[1],partOfSpeech:m[2],meaning:strip(m[3]),synonyms:strip(m[4]),antonyms:strip(m[5]),example:m[6]};
}).sort((a,b)=>a.word.localeCompare(b.word,'en'));
export const generalVocabularySpellings=[...spellingBank,...fingerprintSpellingBank].sort((a,b)=>a.word.localeCompare(b.word,'en'));
export const generalVocabularyRecords={
 'word-meanings':generalVocabularyWords,
 synonyms:generalVocabularyWords.map(({word,synonyms})=>({word,meaning:synonyms})),
 antonyms:generalVocabularyWords.map(({word,antonyms})=>({word,meaning:antonyms})),
 spellings:generalVocabularySpellings,
 'one-word-substitutions':[...groups['One-word Substitution'],...blackbookOws.filter(row=>!groups['One-word Substitution'].some(existing=>existing.toLowerCase().startsWith(row.word+' (')))],
 'idioms-and-phrases':groups['Idioms and Phrases'],
 'phrasal-verbs':[],
 'confusing-words':[],
 'special-vocabulary':[],
 'reading-vocabulary':[],
};
export const vocabularyEntryCount=generalVocabularyWords.length+generalVocabularySpellings.length+generalVocabularyRecords['one-word-substitutions'].length+generalVocabularyRecords['idioms-and-phrases'].length;
