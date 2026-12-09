import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { makeDirectoryPages } from '../components/exam-directory.mjs';
const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.11 distinguishes T4, Pol I and Klenow and credits the actual T4 structure',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const lesson=Object.values(pages.get(chapter+'11/')).filter(s=>typeof s==='string').join('\n');
  for(const item of ['T4 DNA polymerase','gp43','3′→5′ proofreading','100 − 2 + 6','RB69','1NOZ','2.20 Å','CC0 1.0']) assert.ok(lesson.includes(item),item);
  assert.equal((lesson.match(/<details>/g)||[]).length,8);
  assert.deepEqual([...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
  assert.ok(existsSync('assets/csir-unit13/1noz-assembly-1.jpeg'));
  assert.ok(pages.has(chapter+'12/'));
  assert.doesNotMatch(lesson,/Lesson in preparation/);
});
