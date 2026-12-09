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
  assert.equal((markup.match(/<details>/g)||[]).length,8);
  assert.equal((markup.match(/<h2 id="part-/g)||[]).length,15);
});
