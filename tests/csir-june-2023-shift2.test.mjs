import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {makePages} from '../components/pages.mjs';
import {originalPaper,paperAssets,validatePaper} from '../data/past-papers.mjs';
import {choose,summarise,sanitise,counts} from '../js/past-paper-model.mjs';

const cycle='december-2022-june-2023';
const root='/exams/csir-net/life-sciences/previous-year-papers/2023/'+cycle+'/shift-2/';
const prefix='/assets/papers/csir-2023-'+cycle+'-shift-2/';
const folder='../data/papers/csir-2023-'+cycle+'-shift-2/';
const load=f=>JSON.parse(readFileSync(new URL(folder+f,import.meta.url),'utf8'));
const select=()=>originalPaper('csir-net','life-sciences',2023,cycle,'shift-2');

test('June 2023 Shift 2 preserves all 145 native questions, original diagrams and native HTML tables',()=>{
 const p=select();assert.ok(p);assert.ok(validatePaper(p));
 const source=load('source-index.draft.json').rows;
 assert.deepEqual(p.parts.map(x=>[x.count,x.limit]),[[20,15],[50,35],[75,25]]);
 assert.equal(p.questions.length,145);
 assert.deepEqual(p.questions.map(x=>x.id),source.map(x=>x.questionId));
 assert.equal(p.questions[0].id,'703501');
 assert.equal(p.questions[144].id,'703645');
 assert.deepEqual(p.questions.filter(q=>q.withheld).map(q=>q.n),[27,89]);
 assert.equal(p.questions.filter(q=>!q.withheld).length,143);
 const paths=new Set(paperAssets().filter(a=>a.path.startsWith(prefix)).map(a=>a.path));
 assert.equal(paths.size,36);

 for(const [i,q] of p.questions.entries()){
  assert.equal(q.n,i+1);
  if(q.withheld){assert.deepEqual(q.options,[]);assert.deepEqual(q.optionText,[]);assert.equal(q.image,undefined);assert.match(q.stem,/not displayed or scored/);continue;}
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
 assert.equal((html.match(/\/assets\/papers\/csir-2023-december-2022-june-2023-shift-2\/figure-[^"]+\.png/g)||[]).length,paths.size);
 assert.equal((html.match(/<table class="paper-data-table"/g)||[]).length,12);
 assert.doesNotMatch(html,/\[\[(?:figure|table)\]\]|<iframe\b|<embed\b|Application No/);
});

test('June 2023 Shift 2 scores available attempts by the official NTA key',()=>{
 const p=select();assert.ok(p);
 assert.equal(p.answerKeyType,'official-source-copy');
 assert.match(p.keySource,/Final_Answer_Keys_All_Subjects_Dec-2022_June-2023_07Oct2025\.pdf#page=4$/);
 const source=load('source-index.draft.json').rows;
 assert.deepEqual(p.answerKey,Object.fromEntries(source.map(x=>[x.questionId,['703527','703589'].includes(x.questionId)?'excluded':x.correctSourceOptions==='dropped'?'dropped':x.correctSourceOptions.map(i=>x.questionId+'-local-'+i)])));
 assert.equal(summarise(p,{'703501':'703501-local-2'}).score,2);
 assert.equal(summarise(p,{'703501':'703501-local-3'}).score,-0.5);
 for (const i of [2,4])assert.equal(summarise(p,{'703544':'703544-local-'+i}).score,2);
 assert.equal(p.answerKey['703550'],'dropped');
 assert.equal(summarise(p,{}).score,0);
 for (const i of [1,2,3,4])assert.equal(summarise(p,{'703550':'703550-local-'+i}).score,2);
 const answers={};
 for(const part of p.parts)
  for(const q of p.questions.filter(q=>q.part===part.id&&!q.withheld).slice(0,part.limit))
   assert.equal(choose(p,answers,q,p.answerKey[q.id]==='dropped'?0:q.options.indexOf(p.answerKey[q.id][0])),true);
 assert.equal(summarise(p,answers).score,200);
});

test('Withheld June 2023 questions cannot take attempts, score or retain saved answers',()=>{
 const p=select(), withheld=p.questions.filter(q=>q.withheld);
 assert.deepEqual(withheld.map(q=>q.id),['703527','703589']);
 assert.deepEqual(p.parts.map(part=>p.questions.filter(q=>q.part===part.id&&!q.withheld).length),[20,49,74]);
 const fake=Object.fromEntries(withheld.map(q=>[q.id,q.id+'-local-3']));
 assert.deepEqual(counts(p,fake),{A:0,B:0,C:0});
 for(const q of withheld)assert.equal(choose(p,{},q,0),false);
 const clean=sanitise(p,{id:p.id,started:100,deadline:1000,index:26,answers:fake,flags:Object.keys(fake)});
 assert.deepEqual(clean.answers,{});assert.deepEqual(clean.flags,[]);
 const score=summarise(p,fake);
 assert.equal(score.withheld,2);assert.equal(score.skipped,143);assert.equal(score.attempted,0);
 assert.equal(score.excluded,0);assert.equal(score.score,0);
 const pages=new Map(makePages().map(p=>[p.path,p]));
 const body=pages.get(root+'view/').content;
 for(const n of [27,89]){
  const a=body.match(new RegExp('<article[^>]+id="question-'+n+'"[^>]*>[\\s\\S]*?</article>'))?.[0];
  assert.ok(a);assert.doesNotMatch(a,/paper-native-options|Correct answer/);
 }
});
