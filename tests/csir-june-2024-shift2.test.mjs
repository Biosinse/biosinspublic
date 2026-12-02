import assert from 'node:assert/strict';
import test from 'node:test';
import {makePages} from '../components/pages.mjs';
import {originalPaper,paperAssets,validatePaper} from '../data/past-papers.mjs';
import {choose,summarise} from '../js/past-paper-model.mjs';

const root='/exams/csir-net/life-sciences/previous-year-papers/2024/june/shift-2/';
const prefix='/assets/papers/csir-2024-june-shift-2/';

test('June 2024 Shift 2 exposes all 145 native questions and 40 verified original figure crops',()=>{
 const p=originalPaper('csir-net','life-sciences',2024,'june','shift-2');
 assert.ok(p);
 assert.equal(validatePaper(p),true);
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);
 assert.deepEqual(p.parts.map(x=>x.limit),[15,35,25]);
 assert.deepEqual(p.questions.map(q=>Number(q.id)).sort((a,b)=>a-b),Array.from({length:145},(_,i)=>703001+i));
 assert.equal(p.questions[0].id,'703002');
 assert.equal(p.questions[144].id,'703111');
 assert.equal(p.questions.reduce((n,q)=>n+q.optionText.length,0),580);

 const files=paperAssets().filter(a=>a.path.startsWith(prefix));
 assert.equal(files.length,40);
 const paths=new Set(files.map(a=>a.path));
 assert.equal(paths.size,40);
 for(const f of files){
  assert.match(f.path,/\/figure-\d+(?:-option-\d+)?\.png$/);
  assert.deepEqual([...f.bytes.subarray(0,8)],[137,80,78,71,13,10,26,10]);
 }
 assert.equal(p.questions.filter(q=>q.image).length,28);
 assert.deepEqual(p.questions.filter(q=>q.optionFigures).map(q=>q.n),[47,84,109]);
 assert.equal(p.questions[102].image,prefix+'figure-103.png');
 for(const q of p.questions){
  assert.equal(new Set(q.optionText).size,4);
  assert.ok(q.optionText.every(x=>x.trim()));
  assert.doesNotMatch(q.stem+' '+q.optionText.join(' '),/https?:\/\/|Save & Print|Application No|Chosen Option/i);
  if(q.image)assert.ok(paths.has(q.image));
  for(const fig of q.optionFigures??[])assert.ok(paths.has(fig.image));
 }

 const pages=new Map(makePages().map(x=>[x.path,x]));
 assert.ok(pages.has(root));
 assert.ok(pages.has(root+'attend/'));
 const html=pages.get(root+'view/').content;
 assert.equal((html.match(/data-question-number="/g)||[]).length,145);
 assert.equal((html.match(/class="paper-native-options"/g)||[]).length,145);
 assert.equal((html.match(/<table/g)||[]).length,15);
 assert.equal((html.match(/\/assets\/papers\/csir-2024-june-shift-2\/figure-[^"]+\.png/g)||[]).length,40);
 assert.doesNotMatch(html,/\[\[figure\]\]|<iframe\b|<embed\b|Application No/);
});

test('June 2024 Shift 2 uses the official final key and enforces scoring and attempt limits',()=>{
 const p=originalPaper('csir-net','life-sciences',2024,'june','shift-2');
 assert.equal(p.answerKeyType,'official-source-copy');
 assert.match(p.keySource,/Notice_20240911185103\.pdf#page=6$/);
 assert.equal(Object.keys(p.answerKey).length,145);
 assert.ok(Object.values(p.answerKey).every(x=>Array.isArray(x)&&x.length===1));
 assert.deepEqual(p.answerKey['703002'],['703002-local-2']);
 assert.deepEqual(p.answerKey['703111'],['703111-local-1']);

 const correct={};
 for(const part of p.parts){
  const qs=p.questions.filter(q=>q.part===part.id);
  for(const q of qs.slice(0,part.limit)) assert.equal(choose(p,correct,q,q.options.indexOf(p.answerKey[q.id][0])),true);
  assert.equal(choose(p,correct,qs[part.limit],0),false);
 }
 const score=summarise(p,correct);
 assert.equal(score.attempted,75);
 assert.equal(score.correct,75);
 assert.equal(score.score,200);
 assert.equal(summarise(p,{'703002':'703002-local-1'}).score,-0.5);
 assert.equal(summarise(p,{'703111':'703111-local-2'}).score,-1);
 assert.notEqual(p.id,originalPaper('csir-net','life-sciences',2024,'june','shift-1').id);
});
