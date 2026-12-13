import {vocabularyCandidateSections,vocabularyCandidateCount} from '../data/general-vocabulary-candidates.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {generalVocabularyRoot,generalVocabularyRecords,generalVocabularySpellings,generalVocabularyWords,vocabularySections,vocabularyEntryCount} from '../data/general-vocabulary.mjs';
import {makeGeneralStudyPages,generalStudyRoot} from '../components/general-study.mjs';
import {makeEnglishLibraryPages,englishRoot} from '../components/english-library.mjs';
test('Central general vocabulary collection includes both books and stable section keys',()=>{
 assert.equal(generalVocabularySpellings.length,2207);
 assert.equal(new Set(generalVocabularySpellings.map(row=>row.word.toLowerCase())).size,2207);
 assert.equal(generalVocabularyWords.length,20);
 assert.equal(vocabularyEntryCount,2434);
 assert.deepEqual(vocabularySections.map(s=>s.id),Object.keys(generalVocabularyRecords));
 assert.equal(generalVocabularyRecords.synonyms.length,20);
 assert.equal(generalVocabularyRecords.antonyms.length,20);
 assert.ok(generalVocabularyWords.every(r=>r.word&&r.meaning&&r.synonyms&&r.antonyms&&r.example));
});
test('General Studies and English link to one vocabulary collection and keep Mbook intact',()=>{
 const pages=makeGeneralStudyPages();
 const root=pages.find(p=>p.path===generalStudyRoot);
 const bank=pages.find(p=>p.path===generalVocabularyRoot);
 assert.ok(root.content.includes('href="'+generalVocabularyRoot+'"'));
 assert.ok(bank.content.includes('href="'+englishRoot+'spelling-bank/"'));
 assert.ok(bank.content.includes('2207 study entries'));
 for(const {id} of vocabularySections.filter(s=>s.id!=='spellings'&&generalVocabularyRecords[s.id].length))assert.ok(bank.content.includes('id="'+id+'"'));
 for(const {id} of vocabularySections.filter(s=>!generalVocabularyRecords[s.id].length))assert.ok(!bank.content.includes('href="#'+id+'"'));
 for(const [id,rows] of Object.entries(vocabularyCandidateSections)){if(rows.length)assert.ok(pages.some(p=>p.path===generalVocabularyRoot+id+'/'));}
 const english=makeEnglishLibraryPages();
 assert.ok(english.find(p=>p.path===englishRoot).content.includes('href="'+generalVocabularyRoot+'"'));
 assert.ok(english.some(p=>p.path===englishRoot+'mbook/'));
});

test('Exam-wise intake stays separate from completed records',()=>{
 assert.equal(vocabularyCandidateCount,12396);
 assert.equal(vocabularyCandidateSections['word-meanings'].length,4378);
 assert.equal(vocabularyCandidateSections['idioms-and-phrases'].length,1537);
 assert.equal(vocabularyCandidateSections.spellings.length,4);
 assert.ok(Object.values(vocabularyCandidateSections).flat().every(row=>row.status==='pending-review'));
 assert.equal(new Set(vocabularyCandidateSections['word-meanings'].map(r=>r.word)).size,4378);
});

test('Blackbook opening section adds original definitions without duplicate draft entries',()=>{
 const rows=generalVocabularyRecords['one-word-substitutions'];
 assert.equal(rows.length,201);
 const reviewed=new Set(rows.map(row=>typeof row==='string'?row.split(' (')[0].toLowerCase():row.word));
 assert.equal(reviewed.size,rows.length);
 assert.ok(vocabularyCandidateSections['one-word-substitutions'].every(row=>!reviewed.has(row.word)));
});
