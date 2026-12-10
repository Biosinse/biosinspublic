import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { makeDirectoryPages } from '../components/exam-directory.mjs';
const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.09 publishes the comparative DNA ligases lesson with two experimental structures',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const lesson=Object.values(pages.get(chapter+'09/')).filter(s=>typeof s==='string').join('\n');
  for(const item of ['NAD⁺','PPi','NMN','AppDNA','6DT1','2OWO','6dt1-assembly-1.jpeg','2owo-assembly-1.jpeg','26857547']) assert.ok(lesson.includes(item),item);
  assert.doesNotMatch(lesson,/<details>|Reveal answer and explanation/);
  const ids=[...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]); assert.equal(ids[0],1); assert.equal(ids.at(-1),15); assert.ok(ids.length>=11 && ids.every((id,i)=>i===0||id>ids[i-1]));
  for(const id of ['6dt1','2owo']) assert.ok(existsSync('assets/csir-unit13/'+id+'-assembly-1.jpeg'));
  assert.ok(pages.has(chapter+'10/'));
  assert.doesNotMatch(lesson,/Lesson in preparation/);
});
