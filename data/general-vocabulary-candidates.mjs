import {generalVocabularyWords,generalVocabularySpellings,generalVocabularyRecords} from './general-vocabulary.mjs';
import {synonymExamTerms} from './fingerprint-exam-synonyms.mjs';
import {antonymExamTerms} from './fingerprint-exam-antonyms.mjs';
import {oneWordExamTerms} from './fingerprint-exam-one-word.mjs';
import {idiomExamTerms} from './fingerprint-exam-idioms.mjs';
import {spellingExamTerms} from './fingerprint-exam-spellings.mjs';
import {synonymCandidates} from './fingerprint-synonym-candidates.mjs';
import {antonymCandidates} from './fingerprint-antonym-candidates.mjs';
import {oneWordCandidates} from './fingerprint-one-word-candidates.mjs';
import {idiomCandidates} from './fingerprint-idiom-candidates.mjs';
import {phrasalCandidates} from './fingerprint-phrasal-candidates.mjs';
import {confusingCandidates} from './fingerprint-confusing-candidates.mjs';
import {editorialCandidates} from './fingerprint-editorial-candidates.mjs';
import {specialCandidates} from './fingerprint-special-candidates.mjs';
import {synonymPairCandidates} from './fingerprint-synonym-pair-candidates.mjs';
import {antonymPairCandidates} from './fingerprint-antonym-pair-candidates.mjs';

// Editorial intake, not a verified dictionary or answer key.
// Keep unreviewed records separate from the completed study records.
const makeRows=(words,pairs={})=>words.map(word=>({word,...(pairs[word]?.length?{suggestions:pairs[word]}:{}),status:'pending-review'}));
// Question options are lexical candidates only, including distractors.
// Do not infer a synonym relationship or an exam tag from page proximity.
const knownLexical=new Set([...synonymCandidates,...antonymCandidates,...oneWordCandidates,...editorialCandidates,...generalVocabularyWords.map(row=>row.word.toLowerCase())]);
const optionWords=[...new Set([...synonymExamTerms,...antonymExamTerms,...oneWordExamTerms])].filter(word=>!knownLexical.has(word)).sort((a,b)=>a.localeCompare(b,'en'));
const knownSpellings=new Set(generalVocabularySpellings.map(row=>row.word.toLowerCase()));
const extraSpellingCandidates=spellingExamTerms.filter(word=>!['ans','dev'].includes(word)&&!knownSpellings.has(word));
export const vocabularyCandidateSections={
 'word-meanings':makeRows(optionWords),
 synonyms:makeRows(synonymCandidates,synonymPairCandidates),
 antonyms:makeRows(antonymCandidates,antonymPairCandidates),
 'one-word-substitutions':makeRows(oneWordCandidates.filter(word=>!generalVocabularyRecords['one-word-substitutions'].some(row=>typeof row==='string'?row.toLowerCase().startsWith(word+' ('):row.word===word))),
 'idioms-and-phrases':makeRows([...new Set([...idiomCandidates,...idiomExamTerms])].sort((a,b)=>a.localeCompare(b,'en'))),
 spellings:makeRows(extraSpellingCandidates),
 'phrasal-verbs':makeRows(phrasalCandidates),
 'confusing-words':makeRows(confusingCandidates),
 'special-vocabulary':Object.entries(specialCandidates).flatMap(([category,words])=>makeRows(words).map(row=>({...row,category}))),
 'reading-vocabulary':makeRows(editorialCandidates)
};
export const vocabularyCandidateCount=Object.values(vocabularyCandidateSections).reduce((n,rows)=>n+rows.length,0);
