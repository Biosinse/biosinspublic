import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { makeDirectoryPages } from '../components/exam-directory.mjs';
const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.02 adapts the original audited classification lesson with separate CRISPR terminology',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const lesson=Object.values(pages.get(chapter+'02/')).filter(s=>typeof s==='string').join('\n');
  for(const item of ['AAC(N₆)GTGC','5′ overhang','25/27','16,384','separate classification','4ZCF','1ERI','CC0 usage terms']) assert.ok(lesson.includes(item),item);
  assert.doesNotMatch(lesson,/<details>|Reveal answer and explanation/);
  const ids=[...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]); assert.equal(ids[0],1); assert.equal(ids.at(-1),16); assert.ok(ids.length>=12 && ids.every((id,i)=>i===0||id>ids[i-1]));
  assert.ok(existsSync('assets/csir-unit13/4zcf-assembly-1.jpeg'));
  assert.ok(pages.has(chapter+'01/') && pages.has(chapter+'03/'));
  assert.doesNotMatch(lesson,/Lesson in preparation/);
});
