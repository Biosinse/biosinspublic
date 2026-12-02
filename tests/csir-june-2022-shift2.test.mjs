import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {makePages} from '../components/pages.mjs';
import {originalPaper,paperAssets,validatePaper} from '../data/past-papers.mjs';
import {choose,summarise} from '../js/past-paper-model.mjs';

const root='/exams/csir-net/life-sciences/previous-year-papers/2022/june/shift-2/';
const prefix='/assets/papers/csir-2022-june-shift-2/';
const select=()=>originalPaper('csir-net','life-sciences',2022,'june','shift-2');
const raw=()=>JSON.parse(readFileSync(new URL('../data/papers/csir-2022-june-shift-2/native-questions.json',import.meta.url),'utf8'));

test('June 2022 Shift 2 preserves 145 native questions and all 580 actual printed option IDs',()=>{
 const p=select();assert.ok(p);assert.ok(validatePaper(p));
 assert.deepEqual(p.parts.map(x=>[x.count,x.limit]),[[20,15],[50,35],[75,25]]);
 assert.deepEqual(p.questions.map(q=>Number(q.id)).sort((a,b)=>a-b),Array.from({length:145},(_,i)=>i+146));
 assert.deepEqual(p.questions.flatMap(q=>q.options.map(Number)).sort((a,b)=>a-b),Array.from({length:580},(_,i)=>i+581));
 assert.deepEqual(p.questions[0].options,['581','582','583','584']);
 assert.equal(p.questions[0].id,'146');assert.equal(p.questions[144].id,'290');

 const paths=new Set(paperAssets().filter(a=>a.path.startsWith(prefix)).map(a=>a.path));
 assert.equal(paths.size,26);
 for(const q of p.questions){
  assert.equal(q.optionText.length,4);assert.equal(new Set(q.optionText).size,4);
  assert.ok(q.stem.trim());assert.ok(q.optionText.every(t=>t.trim()));
  assert.doesNotMatch(q.stem+' '+q.optionText.join(' '),/Save & Print|Application No|Chosen Option|Pathfinder Academy|https?:\/\//i);
  if(q.image)assert.ok(paths.has(q.image));
  for(const f of q.optionFigures??[])if(f)assert.ok(paths.has(f.image));
 }
 const pages=new Map(makePages().map(p=>[p.path,p]));
 assert.ok(pages.has(root+'attend/'));
 const html=pages.get(root+'view/').content;
 assert.equal((html.match(/data-question-number="/g)||[]).length,145);
 assert.equal((html.match(/\/assets\/papers\/csir-2022-june-shift-2\/figure-[^"]+\.png/g)||[]).length,paths.size);
 assert.equal((html.match(/<table class="paper-data-table"/g)||[]).length,18);
 assert.doesNotMatch(html,/\[\[(?:figure|table)\]\]|<iframe\b|<embed\b|Application No/);
});

test('June 2022 Shift 2 original crops use only examined document pages and carry source bounds',()=>{
 const q=raw()[9];
 assert.equal(q.id,'155');
 assert.equal(q.figure.kind,'original-crop');
 assert.equal(q.figure.page,3);
 assert.deepEqual(q.optionText,['B','D','C','A']);
 for(const row of raw())for(const f of [row.figure,...(row.optionFigures??[])].filter(Boolean))
  for(const piece of f.pieces??[f])assert.ok(piece.page>=1&&piece.page<=73);
});

test('June 2022 official alternatives and attempted-only drop score correctly',()=>{
 const p=select();assert.ok(p);
 assert.equal(p.answerKeyType,'official-source-copy');
 assert.match(p.keySource,/Final_Answer_Keys_All_Subjects_June-2022_07Oct2025\.pdf#page=5$/);
 assert.equal(Object.keys(p.answerKey).length,145);
 for(const [id,opts,marks] of [['269',['1075','1076'],4]]){
  assert.deepEqual(p.answerKey[id],opts);
  for(const option of opts)assert.equal(summarise(p,{[id]:option}).score,marks);
 }
 assert.equal(p.answerKey['226'],'dropped');
 for(const option of ['901','902','903','904'])assert.equal(summarise(p,{'226':option}).score,4);
 assert.equal(summarise(p,{}).score,0);
 const answers={};
 for(const part of p.parts) {
  const qs=p.questions.filter(q=>q.part===part.id).slice(0,part.limit);
  for(const q of qs)assert.equal(choose(p,answers,q,p.answerKey[q.id]==='dropped'?0:q.options.indexOf(p.answerKey[q.id][0])),true);
 }
 assert.equal(summarise(p,answers).score,200);
});
