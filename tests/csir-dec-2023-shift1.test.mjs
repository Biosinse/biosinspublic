import assert from 'node:assert/strict';
import test from 'node:test';
import {makePages} from '../components/pages.mjs';
import {originalPaper,paperAssets,validatePaper} from '../data/past-papers.mjs';
import {choose,summarise} from '../js/past-paper-model.mjs';

const root='/exams/csir-net/life-sciences/previous-year-papers/2023/december/shift-1/';
const prefix='/assets/papers/csir-2023-december-shift-1/';
const select=()=>originalPaper('csir-net','life-sciences',2023,'december','shift-1');

test('December 2023 Shift 1 serves 145 native questions, 14 native tables and 29 original crops',()=>{
 const p=select();assert.ok(p);assert.ok(validatePaper(p));
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);
 assert.deepEqual(p.parts.map(x=>x.limit),[15,35,25]);
 assert.deepEqual(p.questions.map(q=>Number(q.id)).sort((a,b)=>a-b),Array.from({length:145},(_,i)=>703001+i));
 assert.equal(p.questions[0].id,'703002');assert.equal(p.questions[144].id,'703102');
 const paths=new Set(paperAssets().filter(a=>a.path.startsWith(prefix)).map(a=>a.path));
 assert.equal(paths.size,29);
 assert.equal(p.questions.filter(q=>q.image).length,21);
 assert.deepEqual(p.questions.filter(q=>q.optionFigures).map(q=>q.n),[10,134]);
 assert.deepEqual(p.questions.filter(q=>q.withheld).map(q=>q.n),[115]);
 for(const q of p.questions){
  if(q.withheld){assert.deepEqual(q.options,[]);assert.deepEqual(q.optionText,[]);assert.equal(q.image,undefined);assert.equal(q.optionFigures,undefined);assert.match(q.stem,/not displayed or scored/u);continue;}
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
 assert.equal((html.match(/<table/g)||[]).length,14);
 assert.equal((html.match(/\/assets\/papers\/csir-2023-december-shift-1\/figure-[^"]+\.png/g)||[]).length,29);
 assert.doesNotMatch(html,/\[\[figure\]\]|<iframe\b|<embed\b|Application No/);
});

test('December 2023 Shift 1 matches NTA alternatives and credits the dropped question only when attempted',()=>{
 const p=select();assert.ok(p);
 assert.equal(p.answerKeyType,'official-source-copy');
 assert.match(p.keySource,/Notice_20240213113136\.pdf#page=3$/);
 assert.equal(Object.keys(p.answerKey).length,145);
 assert.deepEqual(p.answerKey['703070'],['703070-local-1','703070-local-3']);
 assert.deepEqual(p.answerKey['703098'],['703098-local-2','703098-local-4']);
 assert.equal(p.answerKey['703092'],'dropped');
 assert.equal(p.answerKey['703105'],'excluded');
 assert.equal(summarise(p,{'703105':'703105-local-1'}).score,0);
 assert.equal(choose(p,{},p.questions[114],0),false);
 for(const [id,opts,marks] of [['703070',[1,3],2],['703098',[2,4],4]])
  for(const i of opts)assert.equal(summarise(p,{[id]:id+'-local-'+i}).score,marks);
 for(const i of [1,2,3,4])assert.equal(summarise(p,{'703092':'703092-local-'+i}).score,4);
 assert.equal(summarise(p,{}).score,0);
 const answers={};
 for(const part of p.parts){
  const qs=p.questions.filter(q=>q.part===part.id&&!q.withheld).slice(0,part.limit);
  for(const q of qs)assert.equal(choose(p,answers,q,p.answerKey[q.id]==='dropped'?0:q.options.indexOf(p.answerKey[q.id][0])),true);
 }
 assert.equal(summarise(p,answers).score,200);
});
