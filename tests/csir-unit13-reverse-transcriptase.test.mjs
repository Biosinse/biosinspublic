import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { makeDirectoryPages } from '../components/exam-directory.mjs';
const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.13 teaches RNA to DNA direction and credited nonviral telomerase structure',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const lesson=Object.values(pages.get(chapter+'13/')).filter(s=>typeof s==='string').join('\n');
  for(const item of ['RNA–DNA hybrid','5′-G C A T-3′','5′-C T G A-3′','3:2','7BG9','3.80 Å','CC0 1.0','clinchem.2003.026161']) assert.ok(lesson.includes(item),item);
  assert.doesNotMatch(lesson,/<details>|Reveal answer and explanation/);
  const ids=[...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]); assert.equal(ids[0],1); assert.equal(ids.at(-1),15); assert.ok(ids.length>=11 && ids.every((id,i)=>i===0||id>ids[i-1]));
  assert.ok(existsSync('assets/csir-unit13/7bg9-assembly-1.jpeg'));
  assert.ok(pages.has(chapter+'14/'));
  assert.doesNotMatch(lesson,/Lesson in preparation/);
});
