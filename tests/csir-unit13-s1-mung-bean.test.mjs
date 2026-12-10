import test from 'node:test';
import assert from 'node:assert/strict';
import { makeDirectoryPages } from '../components/exam-directory.mjs';
const path='/exams/csir-net/life-sciences/unit-13/study/a/01/18/';
test('13A.01.18 is independently rendered with credited visual evidence',()=>{
  const page=makeDirectoryPages().find(x=>x.path===path);
  assert.ok(page);
  const markup=Object.values(page).filter(v=>typeof v==='string').join(' ');
  for (const s of ["Vigna radiata", "120 − 21 + 1", "80 nucleotides", "5FB9", "CC0 1.0"]) assert.ok(markup.includes(s),s);
  assert.doesNotMatch(markup,/Lesson in preparation/);
  assert.doesNotMatch(markup,/<details>|Reveal answer and explanation/);
  const ids=[...markup.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]); assert.equal(ids[0],1); assert.equal(ids.at(-1),15); assert.ok(ids.length>=11 && ids.every((id,i)=>i===0||id>ids[i-1]));
});
