import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {makePages} from '../components/pages.mjs';
import {originalPaper,paperAssets,validatePaper} from '../data/past-papers.mjs';
import {choose,summarise,sanitise,counts} from '../js/past-paper-model.mjs';

const cycle='december';
const root='/exams/csir-net/life-sciences/previous-year-papers/2017/'+cycle+'/set-a/';
const prefix='/assets/papers/csir-2017-'+cycle+'-set-a/';
const folder='../data/papers/csir-2017-'+cycle+'-set-a/';
const load=f=>JSON.parse(readFileSync(new URL(folder+f,import.meta.url),'utf8'));
const select=()=>originalPaper('csir-net','life-sciences',2017,cycle,'set-a');

test('December 2017 Booklet A preserves all 145 native questions, original diagrams and native HTML tables',()=>{
 const p=select();assert.ok(p);assert.ok(validatePaper(p));
 const source=load('source-index.draft.json').rows;
 assert.deepEqual(p.parts.map(x=>[x.count,x.limit]),[[20,15],[50,35],[75,25]]);
 assert.equal(p.questions.length,145);
 assert.deepEqual(p.questions.map(x=>x.id),source.map(x=>x.questionId));
 assert.equal(p.questions[0].id,'set-a-q001');
 assert.equal(p.questions[144].id,'set-a-q145');
 assert.deepEqual(p.questions.filter(q=>q.withheld).map(q=>q.n),source.filter(x=>x.correctSourceOptionIds==='excluded').map(x=>x.n));
 assert.equal(p.questions.filter(q=>!q.withheld).length,145-source.filter(x=>x.correctSourceOptionIds==='excluded').length);
 const paths=new Set(paperAssets().filter(a=>a.path.startsWith(prefix)).map(a=>a.path));
 assert.equal(paths.size,load('native-questions.json').reduce((n,q)=>n+Number(!!q.figure)+(q.optionFigures??[]).filter(Boolean).length,0));
 const q88=load('native-questions.json')[87];assert.equal(q88.figure.kind,'original-crop-stacked');assert.equal(q88.figure.pieces[0].page,q88.figure.pieces[1].page);assert.ok(q88.figure.pieces[0].box[3]<=q88.figure.pieces[1].box[1]);

 for(const [i,q] of p.questions.entries()){
  assert.equal(q.n,i+1);
  if(q.withheld){assert.deepEqual(q.options,[]);assert.deepEqual(q.optionText,[]);assert.equal(q.image,undefined);assert.match(q.stem,/not displayed or scored/);continue;}
  assert.deepEqual(q.options,source[i].sourceOptionIds);
  assert.equal(new Set(q.optionText).size,4);
  assert.ok(q.stem.trim());assert.ok(q.optionText.every(t=>t.trim()));
  assert.doesNotMatch(q.stem+' '+q.optionText.join(' '),/Save & Print|Question Description|Chosen Option|Pathfinder Academy|[\u0900-\u097f]/i);
  if(q.image)assert.ok(paths.has(q.image));
  for(const f of q.optionFigures??[])if(f)assert.ok(paths.has(f.image));
 }
 const pages=new Map(makePages().map(p=>[p.path,p]));
 assert.ok(pages.has(root+'attend/'));
 assert.ok(pages.has(root.replace('set-a','set-b')+'attend/'));
 for(const other of ['set-c']){const route=root.replace('set-a',other);assert.ok(!pages.has(route+'attend/'));assert.match(pages.get(route).content,/Awaiting original paper import/);}

 const html=pages.get(root+'view/').content;
 assert.equal((html.match(/data-question-number="/g)||[]).length,145);
 assert.equal((html.match(/\/assets\/papers\/csir-2017-december-set-a\/figure-[^"]+\.png/g)||[]).length,paths.size);
 assert.equal((html.match(/<table class="paper-data-table"/g)||[]).length,17);
 assert.doesNotMatch(html,/\[\[(?:figure|table)\]\]|<iframe\b|<embed\b|Application No/);
});

test('December 2017 Booklet A scores available attempts by the official CSIR-HRDG key',()=>{
 const p=select();assert.ok(p);
 assert.equal(p.answerKeyType,'official-source-copy');
 assert.match(p.keySource,/20190710101246498Lifekey_Dec2017\.pdf#page=1$/);
 const source=load('source-index.draft.json').rows;
 assert.deepEqual(p.answerKey,Object.fromEntries(source.map(x=>[x.questionId,Array.isArray(x.correctSourceOptionIds)?x.correctSourceOptionIds.map(String):x.correctSourceOptionIds])));
 assert.equal(summarise(p,{'set-a-q001':'1'}).score,2);
 assert.equal(summarise(p,{'set-a-q001':'4'}).score,-0.5);
 assert.equal(summarise(p,{'set-a-q145':'3'}).score,4);
 assert.equal(summarise(p,{'set-a-q145':'2'}).score,-1);
 assert.equal(summarise(p,{}).score,0);
 const drops={'set-a-q070':2,'set-a-q080':4};
 assert.deepEqual(Object.keys(p.answerKey).filter(k=>p.answerKey[k]==='dropped'),Object.keys(drops));
 for(const [id,value] of Object.entries(drops))
  for(const option of ['1','2','3','4'])assert.equal(summarise(p,{[id]:option}).score,value);
 assert.match(p.source,/bilingual booklet/);
 assert.equal(summarise(p,{'set-a-q070':'1','set-a-q080':'1'}).score,6);

 assert.ok(Object.values(p.answerKey).every(x=>x==='excluded'||x==='dropped'||Array.isArray(x)&&x.length>=1));
 const answers={};
 for(const part of p.parts)
  for(const q of p.questions.filter(q=>q.part===part.id&&!q.withheld).slice(0,part.limit))
   assert.equal(choose(p,answers,q,p.answerKey[q.id]==='dropped'?0:q.options.indexOf(p.answerKey[q.id][0])),true);
 assert.equal(summarise(p,answers).score,200);
});

test('Withheld December 2017 Booklet A questions cannot take attempts, score or retain saved answers',()=>{
 const p=select(), withheld=p.questions.filter(q=>q.withheld);
 assert.ok(withheld.some(q=>q.n===52));assert.ok(withheld.some(q=>q.n===137));
 assert.ok(p.parts.every(part=>p.questions.filter(q=>q.part===part.id&&!q.withheld).length>=part.limit));
 const fake=Object.fromEntries(withheld.map(q=>[q.id,'bad']));
 assert.deepEqual(counts(p,fake),{A:0,B:0,C:0});
 for(const q of withheld)assert.equal(choose(p,{},q,0),false);
 const clean=sanitise(p,{id:p.id,started:100,deadline:1000,index:75,answers:fake,flags:Object.keys(fake)});
 assert.deepEqual(clean.answers,{});assert.deepEqual(clean.flags,[]);
 const score=summarise(p,fake);
 assert.equal(score.withheld,withheld.length);assert.equal(score.skipped,145-withheld.length);assert.equal(score.attempted,0);
 assert.equal(score.excluded,0);assert.equal(score.score,0);
 const pages=new Map(makePages().map(p=>[p.path,p]));
 const body=pages.get(root+'view/').content;
 for(const {n} of withheld){
  const a=body.match(new RegExp('<article[^>]+id="question-'+n+'"[^>]*>[\\s\\S]*?</article>'))?.[0];
  assert.ok(a);assert.doesNotMatch(a,/paper-native-options|Correct answer/);
 }
});
