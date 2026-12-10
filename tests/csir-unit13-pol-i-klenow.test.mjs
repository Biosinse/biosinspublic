import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { makeDirectoryPages } from '../components/exam-directory.mjs';
const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.10 publishes Pol I versus Klenow enzyme activities and editing-structure evidence',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const lesson=Object.values(pages.get(chapter+'10/')).filter(s=>typeof s==='string').join('\n');
  for(const item of ['exo-minus','5′→3′ nuclease','3′→5′ editing','nick translation','1KLN','8469987','CC0 1.0','30','43']) assert.ok(lesson.includes(item),item);
  assert.doesNotMatch(lesson,/<details>|Reveal answer and explanation/);
  const ids=[...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]); assert.equal(ids[0],1); assert.equal(ids.at(-1),15); assert.ok(ids.length>=11 && ids.every((id,i)=>i===0||id>ids[i-1]));
  assert.ok(existsSync('assets/csir-unit13/1kln-assembly-1.jpeg'));
  assert.ok(pages.has(chapter+'11/'));
  assert.doesNotMatch(lesson,/Lesson in preparation/);
});
