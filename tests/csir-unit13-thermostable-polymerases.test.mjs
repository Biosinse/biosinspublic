import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { makeDirectoryPages } from '../components/exam-directory.mjs';
const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.12 distinguishes thermostability, hot-start and proofreading',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const lesson=Object.values(pages.get(chapter+'12/')).filter(s=>typeof s==='string').join('\n');
  for(const item of ['Thermus aquaticus','Pyrococcus furiosus','3′→5′','56.68704','0.995%','1TAQ','2.40 Å','CC0 1.0','8891224']) assert.ok(lesson.includes(item),item);
  assert.doesNotMatch(lesson,/<details>|Reveal answer and explanation/);
  const ids=[...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]); assert.equal(ids[0],1); assert.equal(ids.at(-1),15); assert.ok(ids.length>=11 && ids.every((id,i)=>i===0||id>ids[i-1]));
  assert.ok(existsSync('assets/csir-unit13/1taq-assembly-1.jpeg'));
  assert.ok(pages.has(chapter+'13/'));
  assert.doesNotMatch(lesson,/Lesson in preparation/);
});
