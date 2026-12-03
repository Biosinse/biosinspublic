import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {makePages} from '../components/pages.mjs';
import {originalPaper,paperAssets,validatePaper} from '../data/past-papers.mjs';
import {choose,summarise} from '../js/past-paper-model.mjs';

const cycle='december-2022-june-2023';
const root='/exams/csir-net/life-sciences/previous-year-papers/2023/'+cycle+'/shift-1/';
const prefix='/assets/papers/csir-2023-'+cycle+'-shift-1/';
const folder='../data/papers/csir-2023-'+cycle+'-shift-1/';
const load=f=>JSON.parse(readFileSync(new URL(folder+f,import.meta.url),'utf8'));
const select=()=>originalPaper('csir-net','life-sciences',2023,cycle,'shift-1');

test('June 2023 Shift 1 preserves all 145 native questions, original diagrams and native HTML tables',()=>{
 const p=select();assert.ok(p);assert.ok(validatePaper(p));
 const source=load('source-index.draft.json').rows;
 assert.deepEqual(p.parts.map(x=>[x.count,x.limit]),[[20,15],[50,35],[75,25]]);
 assert.equal(p.questions.length,145);
 assert.deepEqual(p.questions.map(x=>x.id),source.map(x=>x.questionId));
 assert.equal(p.questions[0].id,'702001');
 assert.equal(p.questions[144].id,'703145');
 const paths=new Set(paperAssets().filter(a=>a.path.startsWith(prefix)).map(a=>a.path));
 assert.equal(paths.size,29);
 assert.deepEqual(p.questions.filter(q=>q.withheld).map(q=>q.n),[65,117]);
 assert.ok(!paths.has(prefix+'figure-117.png'));
 for(const [i,q] of p.questions.entries()){
  assert.equal(q.n,i+1);
  if(q.withheld){assert.deepEqual(q.options,[]);assert.deepEqual(q.optionText,[]);assert.equal(q.image,undefined);assert.equal(q.optionFigures,undefined);assert.match(q.stem,/not displayed or scored/u);continue;}
  assert.deepEqual(q.options,[1,2,3,4].map(n=>q.id+'-local-'+n));
  assert.equal(new Set(q.optionText).size,4);
  assert.ok(q.stem.trim());assert.ok(q.optionText.every(t=>t.trim()));
  assert.doesNotMatch(q.stem+' '+q.optionText.join(' '),/Save & Print|Question Description|Chosen Option|Pathfinder Academy|[\u0900-\u097f]/i);
  if(q.image)assert.ok(paths.has(q.image));
  for(const f of q.optionFigures??[])if(f)assert.ok(paths.has(f.image));
 }
 const pages=new Map(makePages().map(p=>[p.path,p]));
 assert.ok(pages.has(root+'attend/'));
 const html=pages.get(root+'view/').content;
 assert.equal((html.match(/data-question-number="/g)||[]).length,145);
 assert.equal((html.match(/\/assets\/papers\/csir-2023-december-2022-june-2023-shift-1\/figure-[^"]+\.png/g)||[]).length,paths.size);
 assert.equal((html.match(/<table class="paper-data-table"/g)||[]).length,19);
 assert.doesNotMatch(html,/\[\[(?:figure|table)\]\]|<iframe\b|<embed\b|Application No/);
});

test('June 2023 Shift 1 precisely preserves all 145 NTA answers and maximum scoring',()=>{
 const p=select();assert.ok(p);
 assert.equal(p.answerKeyType,'official-source-copy');
 assert.match(p.keySource,/Final_Answer_Keys_All_Subjects_Dec-2022_June-2023_07Oct2025\.pdf#page=3$/);
 const source=load('source-index.draft.json').rows;
 assert.deepEqual(p.answerKey,Object.fromEntries(source.map(x=>[x.questionId,x.withheld?'excluded':x.correctSourceOptions.map(i=>x.questionId+'-local-'+i)])));
 assert.equal(summarise(p,{'702001':'702001-local-3'}).score,2);
 assert.equal(summarise(p,{'702001':'702001-local-2'}).score,-0.5);
 const answers={};
 for(const part of p.parts)
  for(const q of p.questions.filter(q=>q.part===part.id&&!q.withheld).slice(0,part.limit))
   assert.equal(choose(p,answers,q,q.options.indexOf(p.answerKey[q.id][0])),true);
 assert.equal(summarise(p,answers).score,200);
 for(const id of ['703065','703117']){
  const q=p.questions.find(x=>x.id===id);
  assert.equal(choose(p,{},q,0),false);assert.equal(summarise(p,{[id]:id+'-local-1'}).score,0);
 }
});
