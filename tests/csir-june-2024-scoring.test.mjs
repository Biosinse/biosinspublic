import {existsSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {originalPaper} from '../data/past-papers.mjs';
import {choose,summarise} from '../js/past-paper-model.mjs';

// NTA June 2024 final key, p. 5 (26 July, first shift): 703630 accepts 1 or 2.
// https://www.nta.ac.in/Download/Notice/Notice_20240911185103.pdf#page=5
const id='703630';
const options=[1,2,3,4].map(i=>`${id}-local-${i}`);
const fixture={
 parts:[{id:'C',limit:25,positive:4,negative:1}],
 questions:[{id,n:129,part:'C',options}],
 answerKey:{[id]:options.slice(0,2)},
};

test('CSIR June 2024 Shift 1 Q129 awards full credit for either official answer',()=>{
 const release=originalPaper('csir-net','life-sciences',2024,'june','shift-1');
 const manifest=new URL('../data/papers/csir-2024-june-shift-1/manifest.json',import.meta.url);
 // Run against the real paper once its manifest is committed, not a fallback.
 if(existsSync(manifest))assert.ok(release,'June 2024 Shift 1 must be registered once released');
 const paper=release??fixture;
 const q=paper.questions.find(row=>row.id===id);
 assert.ok(q);
 assert.equal(q.n,129);
 assert.equal(q.part,'C');
 assert.equal(q.options.length,4);
 assert.deepEqual(paper.answerKey[id],q.options.slice(0,2));

 for(const i of [0,1,2,3]){
  const answers={};
  assert.equal(choose(paper,answers,q,i),true);
  const result=summarise(paper,answers);
  const correct=i<2;
  assert.equal(result.attempted,1);
  assert.equal(result.correct,correct?1:0);
  assert.equal(result.wrong,correct?0:1);
  assert.equal(result.excluded,0);
  assert.equal(result.score,correct?4:-1);
 }
 assert.equal(summarise(paper,{}).score,0);
});
