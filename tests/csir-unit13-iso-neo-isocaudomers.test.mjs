import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { makeDirectoryPages } from '../components/exam-directory.mjs';

const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.06 publishes a standalone lesson with audited cut pairs and credited structure',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const content=p=>Object.values(pages.get(p)).filter(s=>typeof s==='string').join('\n');
  const lesson=content(chapter+'06/');
  for(const item of ['C/CGG','CCC/GGG','C/CCGGG','G/GATCC','A/GATCT','GGATCT','AGATCC','1YFI','CC0 1.0','6190136','2.70 Å']) assert.ok(lesson.includes(item),item);
  assert.doesNotMatch(lesson,/<details>|Reveal answer and explanation/);
  const ids=[...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]); assert.equal(ids[0],1); assert.equal(ids.at(-1),15); assert.ok(ids.length>=11 && ids.every((id,i)=>i===0||id>ids[i-1]));
  assert.ok(existsSync('assets/csir-unit13/1yfi-assembly-1.jpeg'));
  assert.ok(pages.has(chapter+'07/'));
  assert.doesNotMatch(lesson,/Lesson in preparation/);
});
