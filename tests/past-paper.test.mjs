import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {csir2026,validatePaper,paperAssets} from '../data/past-papers.mjs';
import {choose,counts,summarise,sanitise} from '../js/past-paper-model.mjs';
const p=csir2026,base='/exams/csir-net/life-sciences/previous-year-papers/2026/';
test('original paper contains every question and artwork with stable option IDs',()=>{
 assert.equal(validatePaper(p),true);
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);
 assert.deepEqual(p.parts.map(x=>x.limit),[15,35,25]);
 assert.equal(p.questions.length,145);
 assert.equal(p.questions[0].id,'458908856');
 assert.deepEqual(p.questions[0].options,['4589083421','4589083422','4589083423','4589083424']);
 const a=paperAssets();assert.equal(a.length,145);
 assert.equal(new Set(a.map(x=>x.path)).size,145);
 for(const x of a){assert.match(x.path,/\.jpg$/);assert.equal(x.bytes[0],255);assert.equal(x.bytes[1],216);}
 assert.equal(p.answerKeyType,'biosins-independent');assert.equal(Object.keys(p.answerKey).length,145);assert.equal(Object.values(p.answerKey).filter(x=>x==='excluded').length,5);
});
test('native year card and paper views are available, with no PDF embedding or personal response data',()=>{
 const map=new Map(makePages().map(x=>[x.path,x]));
 const year=map.get(base),reader=map.get(base+'view/'),mock=map.get(base+'attend/');
 assert.match(year.content,/Attend Mock/);assert.match(year.content,/View Paper/);
 assert.match(map.get(base.replace('2026/','')).content,/Original paper available/);
 assert.equal((reader.content.match(/data-question-number="/g)||[]).length,145);
 assert.equal((reader.content.match(/<img /g)||[]).length,145);
 for(const page of [year,reader,mock]){assert.doesNotMatch(page.content,/<(?:iframe|embed|object)\b|\.pdf["']|Chosen Option|Application No/i);}
 assert.match(mock.content,/data-paper-exam/);assert.match(mock.content,/independently solved BioSins key/);assert.equal((reader.content.match(/class="paper-solution"/g)||[]).length,145);
 assert.ok(mock.scripts.includes('/js/past-paper.js'));
 assert.match(reader.content,/data-zoom-in/);assert.match(reader.content,/data-bookmarks-only/);
});
test('mock enforces all three attempt limits and allows clearing and changing answers',()=>{
 const answers={};
 for(const part of p.parts){const qs=p.questions.filter(q=>q.part===part.id);
  for(const q of qs.slice(0,part.limit))assert.equal(choose(p,answers,q,0),true);
  assert.equal(choose(p,answers,qs[part.limit],0),false);
  assert.equal(choose(p,answers,qs[0],1),true);
  delete answers[qs[0].id];assert.equal(choose(p,answers,qs[part.limit],2),true);
 }
 assert.deepEqual(counts(p,answers),{A:15,B:35,C:25});
 const s=summarise(p,answers);assert.equal(s.attempted,75);assert.equal(s.skipped,70);assert.ok(Number.isFinite(s.score));assert.equal(s.correct+s.wrong+s.excluded,75);
});
test('invalid local attempts are rejected and valid answers retained without personal data',()=>{
 assert.equal(sanitise(p,{id:'wrong'}),null);
 const q=p.questions[0];const state=sanitise(p,{id:p.id,started:10,deadline:1000,index:0,answers:{[q.id]:q.options[1],fake:'bad'},flags:[q.id,'fake']});
 assert.deepEqual(state.answers,{[q.id]:q.options[1]});assert.deepEqual(state.flags,[q.id]);
});

test('independent key credits alternatives, excludes defective questions and applies negative marking',()=>{
 const answers={};
 for(const n of [2,41,45,63,72,80,83,100,109,118]){const q=p.questions[n-1];const key=p.answerKey[q.id];answers[q.id]=key==='excluded'?q.options[0]:key.at(-1);}
 const bad=p.questions[2];answers[bad.id]=bad.options.find(x=>!p.answerKey[bad.id].includes(x));
 const s=summarise(p,answers);
 assert.equal(s.correct,5);assert.equal(s.wrong,1);assert.equal(s.excluded,5);
 assert.equal(s.score,13.5);
});
