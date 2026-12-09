import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { makeDirectoryPages } from '../components/exam-directory.mjs';

const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.07 publishes a standalone star activity lesson with original analytical questions',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const lesson=Object.values(pages.get(chapter+'07/')).filter(s=>typeof s==='string').join('\n');
  for(const item of ['NAATTN','G/AATTC','3′-CTTAA/G-5′','Fidelity Index','FI_B ≥ 32 ÷ 2 = 16','1ERI','CC0 1.0','gkn182','3310']) assert.ok(lesson.includes(item),item);
  assert.equal((lesson.match(/<details>/g)||[]).length,8);
  assert.deepEqual([...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
  assert.ok(existsSync('assets/csir-unit13/1eri-assembly-1.jpeg'));
  assert.ok(pages.has(chapter+'08/'));
  assert.doesNotMatch(lesson,/Lesson in preparation/);
});
