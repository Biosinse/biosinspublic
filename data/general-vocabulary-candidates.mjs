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
export const vocabularyCandidateSections={
 synonyms:makeRows(synonymCandidates,synonymPairCandidates),
 antonyms:makeRows(antonymCandidates,antonymPairCandidates),
 'one-word-substitutions':makeRows(oneWordCandidates),
 'idioms-and-phrases':makeRows(idiomCandidates),
 'phrasal-verbs':makeRows(phrasalCandidates),
 'confusing-words':makeRows(confusingCandidates),
 'special-vocabulary':Object.entries(specialCandidates).flatMap(([category,words])=>makeRows(words).map(row=>({...row,category}))),
 'reading-vocabulary':makeRows(editorialCandidates)
};
export const vocabularyCandidateCount=Object.values(vocabularyCandidateSections).reduce((n,rows)=>n+rows.length,0);
