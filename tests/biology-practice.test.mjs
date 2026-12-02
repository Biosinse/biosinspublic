import test from 'node:test';
import assert from 'node:assert/strict';
import {examDirectory} from '../data/exam-directory.mjs';
import {starterQuestions} from '../data/biology-practice-bank.mjs';
import {practiceConfig} from '../components/biology-practice.mjs';
import {filteredQuestions,chooseQuestions,scoreSession} from '../js/biology-practice-model.mjs';
const config=(e,p)=>{const exam=examDirectory.find(x=>x.slug===e);return practiceConfig(exam,exam.papers.find(x=>x.slug===p));};
test('starter bank is original, unique and has answer explanations',()=>{
 assert.equal(new Set(starterQuestions.map(q=>q.id)).size,starterQuestions.length);
 for(const q of starterQuestions){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);assert.ok(q.explanation);assert.match(q.source,/original/);}
});
test('each question is mapped to an existing unit, section and subunit',()=>{
 for(const exam of examDirectory)for(const paper of exam.papers){
  const c=practiceConfig(exam,paper);
  assert.equal(c.units.length,paper.units.length);
  for(const q of c.questions){
   const u=c.units.find(u=>u.id===q.unit);assert.ok(u);
   const s=u.sections.find(s=>s.id===q.section);assert.ok(s);
   assert.ok(s.subunits.some(n=>n.id===q.subunit));
  }
 }
});
test('unit, section and subunit filters work, and all-unit pool deduplicates questions',()=>{
 const c=config('neet-ug','botany');
 assert.ok(filteredQuestions(c).length>=10);
 const q=c.questions.find(x=>x.id.endsWith('plant01'));
 const matches=filteredQuestions(c,{unit:q.unit,section:q.section,subunit:q.subunit});
 assert.ok(matches.some(x=>x.id===q.id));
 assert.ok(matches.every(x=>x.unit===q.unit&&x.section===q.section&&x.subunit===q.subunit));
 const all=filteredQuestions(c);assert.equal(new Set(all.map(x=>x.id.replace(/^\d+-/,''))).size,all.length);
});
test('existing CSIR ecology and UPESSC note codes remain selectable',()=>{
 const csir=config('csir-net','life-sciences');
 assert.ok(csir.units.find(x=>x.id==='10').sections.some(x=>x.id==='A'&&x.subunits.some(n=>n.id==='A1')));
 assert.ok(filteredQuestions(csir,{unit:'10',section:'A',subunit:'A1'}).length>0);
 const up=config('upessc','zoology');
 assert.ok(filteredQuestions(up,{unit:'02',section:'A',subunit:'A4'}).length>0);
});
test('question count, random sampling, empty pools and scoring are bounded',()=>{
 const pool=filteredQuestions(config('neet-ug','botany'));
 assert.throws(()=>chooseQuestions([],1));
 assert.throws(()=>chooseQuestions(pool,pool.length+1));
 assert.throws(()=>chooseQuestions(pool,1.5));
 const chosen=chooseQuestions(pool,3,()=>0.5);
 assert.equal(chosen.length,3);assert.equal(new Set(chosen.map(x=>x.id)).size,3);
 const score=scoreSession(chosen,{[chosen[0].id]:chosen[0].answer,[chosen[1].id]:(chosen[1].answer+1)%4});
 assert.deepEqual(score,{correct:1,wrong:1,skipped:1,total:3,accuracy:50});
});
