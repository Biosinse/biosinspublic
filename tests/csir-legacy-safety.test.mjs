import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync} from 'node:fs';
import {originalPaper,paperAssets,validatePaper} from '../data/past-papers.mjs';
import {viewPaper,attendPaper} from '../components/past-paper.mjs';
import {choose,sanitise,summarise} from '../js/past-paper-model.mjs';

test('legacy paper policy exclusions preserve printed slots, remove assets, and cannot score or accept restored answers',()=>{
 for(const [year,cycle,entry,folder,held] of [
  [2025,'june','shift-1','csir-2025-june',{78:'835594768',100:'835594744'}],
  [2024,'december','shift-1','csir-2024-december-shift-1',{95:'703206',115:'703189',116:'703184'}],
  [2024,'december','shift-2','csir-2024-december-shift-2',{119:'703589'}]
 ]){
  const p=originalPaper('csir-net','life-sciences',year,cycle,entry);
  assert.ok(validatePaper(p));assert.equal(p.questions.length,145);
  assert.deepEqual(p.questions.map(q=>q.n),Array.from({length:145},(_,i)=>i+1));
  const read=viewPaper(p,'/');const mock=attendPaper(p,'/');
  for(const [ns,id] of Object.entries(held)){
   const n=Number(ns),q=p.questions[n-1];
   assert.equal(q.id,id);assert.equal(q.withheld,true);assert.equal(p.answerKey[id],'excluded');
   assert.deepEqual(q.options,[]);assert.deepEqual(q.optionText,[]);
   assert.equal(q.stem,'This question is not displayed or scored.');
   assert.equal(q.image,undefined);assert.equal(q.optionFigures,undefined);
   assert.ok(!paperAssets().some(({path})=>new RegExp(`/${folder}/figure-${n}(?:[.-])`).test(path)));
   assert.ok(!existsSync(new URL(`../data/papers/${folder}/original-figures/figure-${n}.png`,import.meta.url)));
   assert.match(read,new RegExp(`id="question-${n}"`));assert.match(mock,/not displayed or scored/u);
   assert.deepEqual(sanitise(p,{id:p.id,started:0,deadline:1,index:0,answers:{[id]:"stale"},flags:[id]}).answers,{});
   assert.equal(summarise(p,{[id]:0}).score,0);
   assert.equal(choose(p,{},q,0),false);
  }
 }
});
