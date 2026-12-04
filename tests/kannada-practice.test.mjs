import test from 'node:test';
import assert from 'node:assert/strict';
import {kannadaPracticeData,kannadaPracticeRecords,kannadaVerifiedPyqs,kannadaWrittenExercises} from '../data/kannada-practice-bank.mjs';
import {quiz as alphabetQuiz} from '../data/kannada-alphabet.mjs';
import {grammarChapters} from '../data/kannada-grammar.mjs';
import {makePages} from '../components/pages.mjs';
test('standalone Kannada bank preserves every question, option, key and passage from the original lessons',()=>{
 const originals=kannadaPracticeRecords.filter(q=>q.source==='original');
 assert.equal(originals.length,alphabetQuiz.length+grammarChapters.reduce((n,c)=>n+c.quiz.length,0));
 assert.equal(originals.length,678);
 assert.equal(new Set(originals.map(q=>q.id)).size,originals.length);
 for(const [slug,quiz] of [['alphabet',alphabetQuiz],...grammarChapters.map(c=>[c.slug,c.quiz])]){
  const records=originals.filter(q=>q.topic===slug);
  assert.equal(records.length,quiz.length);
  records.forEach((q,i)=>{assert.equal(q.q,quiz[i].q);assert.deepEqual(q.options,quiz[i].options);assert.equal(q.a,quiz[i].a);assert.ok(q.why&&q.english);assert.equal(q.exam,null);});
 }
 const reading=originals.filter(q=>q.topic==='comprehension');assert.equal(reading.length,28);assert.equal(new Set(reading.map(q=>q.passage.title)).size,4);
 assert.ok(kannadaVerifiedPyqs.every(q=>q.source==='pyq'&&q.exam&&q.year&&q.paper&&q.questionNumber));
 assert.equal(kannadaPracticeData().topics.length,26);
});
test('all Kannada chapter pages are reading-only and link to the correct practice topic',()=>{
 const pages=makePages(),base='/exams/general/state/karnataka/fda-sda/paper-2/kannada/';
 for(const topic of kannadaPracticeData().topics){
  const page=pages.find(p=>p.path===base+topic.slug+'/');assert.ok(page,topic.slug);
  assert.doesNotMatch(page.content,/id="ge-quiz"|data-kg-question data-correct=/);
  assert.ok(page.content.includes('/subjects/general-kannada/practice/?topic='+topic.slug));
 }
 const studio=pages.find(p=>p.path==='/subjects/general-kannada/practice/');assert.ok(studio);
 assert.ok(studio.scripts.includes('/js/kannada-practice.js'));
 for(const name of ['source','exam','topic','count','mode'])assert.ok(studio.content.includes('name="'+name+'"'));
});

test('written exercises are preserved outside reading pages',()=>{
 const expected=grammarChapters.flatMap(c=>c.sections.filter(s=>s.answers.length));
 assert.equal(kannadaWrittenExercises.length,expected.length);
 assert.equal(kannadaWrittenExercises.reduce((n,s)=>n+s.answers.length,0),expected.reduce((n,s)=>n+s.answers.length,0));
 const pages=makePages();assert.ok(pages.find(p=>p.path==='/subjects/general-kannada/practice/written/').content.includes('ಮಾದರಿ ಉತ್ತರಗಳು'));
 for(const page of pages.filter(p=>p.path.startsWith('/exams/general/state/karnataka/fda-sda/paper-2/kannada/')))assert.doesNotMatch(page.content,/class="kg-written"/);
});
