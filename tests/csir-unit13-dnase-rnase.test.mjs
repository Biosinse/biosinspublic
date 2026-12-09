import test from 'node:test';
import assert from 'node:assert/strict';
import { makeDirectoryPages } from '../components/exam-directory.mjs';
const path='/exams/csir-net/life-sciences/unit-13/study/a/01/19/';
test('13A.01.19 is independently rendered with credited visual evidence',()=>{
  const page=makeDirectoryPages().find(x=>x.path===path);
  assert.ok(page);
  const markup=Object.values(page).filter(v=>typeof v==='string').join(' ');
  for (const s of ["DNase II", "2′,3′ phosphate", "RNase H", "1FS3", "2DNJ", "CC0 1.0"]) assert.ok(markup.includes(s),s);
  assert.doesNotMatch(markup,/Lesson in preparation/);
  assert.equal((markup.match(/<details>/g)||[]).length,8);
  assert.equal((markup.match(/<h2 id="part-/g)||[]).length,15);
});
