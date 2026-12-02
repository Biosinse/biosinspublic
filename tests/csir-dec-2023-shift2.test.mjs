import assert from 'node:assert/strict';
import test from 'node:test';
import {makePages} from '../components/pages.mjs';
import {originalPaper,paperAssets,validatePaper} from '../data/past-papers.mjs';
import {choose,summarise} from '../js/past-paper-model.mjs';

const root='/exams/csir-net/life-sciences/previous-year-papers/2023/december/shift-2/';
const prefix='/assets/papers/csir-2023-december-shift-2/';
const FIGURES=41,STEMS=25,TABLES=15,OPTION_ROWS=[17,107,115,133];
const select=()=>originalPaper('csir-net','life-sciences',2023,'december','shift-2');

test('December 2023 Shift 2 serves 145 native questions, native tables and original crops',()=>{
 const p=select();assert.ok(p);assert.ok(validatePaper(p));
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);
 assert.deepEqual(p.parts.map(x=>x.limit),[15,35,25]);
 assert.deepEqual(p.questions.map(q=>Number(q.id)).sort((a,b)=>a-b),Array.from({length:145},(_,i)=>703201+i));
 assert.equal(p.questions[0].id,'703205');assert.equal(p.questions[144].id,'703311');
 const paths=new Set(paperAssets().filter(a=>a.path.startsWith(prefix)).map(a=>a.path));
 assert.equal(paths.size,FIGURES);
 assert.equal(p.questions.filter(q=>q.image).length,STEMS);
 assert.deepEqual(p.questions.filter(q=>q.optionFigures).map(q=>q.n),OPTION_ROWS);
 for(const q of p.questions){
  assert.equal(q.optionText.length,4);assert.equal(new Set(q.optionText).size,4);
  assert.ok(q.stem.trim());assert.ok(q.optionText.every(o=>o.trim()));
  assert.doesNotMatch(q.stem+' '+q.optionText.join(' '),/Save & Print|Application No|Chosen Option|https?:\/\//i);
  if(q.image)assert.ok(paths.has(q.image));
  for(const f of q.optionFigures??[])assert.ok(paths.has(f.image));
 }
 const pages=new Map(makePages().map(p=>[p.path,p]));
 const html=pages.get(root+'view/').content;
 assert.ok(pages.has(root+'attend/'));
 assert.equal((html.match(/data-question-number="/g)||[]).length,145);
 assert.equal((html.match(/<table/g)||[]).length,TABLES);
 assert.equal((html.match(/\/assets\/papers\/csir-2023-december-shift-2\/figure-[^"]+\.png/g)||[]).length,FIGURES);
 assert.doesNotMatch(html,/\[\[figure\]\]|<iframe\b|<embed\b|Application No/);
});

test('December 2023 Shift 2 preserves all three official alternative answers',()=>{
 const p=select();assert.ok(p);
 assert.equal(p.answerKeyType,'official-source-copy');
 assert.match(p.keySource,/Notice_20240213113136\.pdf#page=4$/);
 assert.equal(Object.keys(p.answerKey).length,145);
 for(const [id,opts,marks] of [['703208',[3,4],2],['703222',[1,2],2],['703326',[2,3],4]]){
  assert.deepEqual(p.answerKey[id],opts.map(i=>id+'-local-'+i));
  for(const i of opts)assert.equal(summarise(p,{[id]:id+'-local-'+i}).score,marks);
 }
 assert.equal(Object.values(p.answerKey).filter(x=>x.length===2).length,3);
 assert.ok(Object.values(p.answerKey).every(x=>Array.isArray(x)));
 assert.equal(summarise(p,{}).score,0);
 const answers={};
 for(const part of p.parts)
  for(const q of p.questions.filter(q=>q.part===part.id).slice(0,part.limit))
   assert.equal(choose(p,answers,q,q.options.indexOf(p.answerKey[q.id][0])),true);
 assert.equal(summarise(p,answers).score,200);
});
