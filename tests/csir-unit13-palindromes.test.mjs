import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {makeDirectoryPages} from '../components/exam-directory.mjs';

const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.04 publishes a complete lesson under its own concept route',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const content=p=>Object.values(pages.get(p)).filter(s=>typeof s==='string').join('\n');
  assert.ok(pages.has(chapter+'02/'));
  assert.match(content(chapter+'03/'),/9\.1\.213-c/);
  assert.ok(pages.has(chapter+'06/'));
  assert.match(content(chapter),/13A\.01\.04/);
  const lesson=content(chapter+'04/');
  assert.match(lesson,/Recognition Sequences and Palindromes/);
  assert.match(lesson,/Accession 3A4K/);
  assert.match(lesson,/IUBMB base codes/);
  assert.match(lesson,/CCWGG/);
  assert.doesNotMatch(lesson,/<details>|Reveal answer and explanation/);
  const ids=[...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]); assert.equal(ids[0],1); assert.equal(ids.at(-1),18); assert.ok(ids.length>=14 && ids.every((id,i)=>i===0||id>ids[i-1]));
  assert.ok(existsSync('assets/csir-unit13/3a4k-assembly-1.jpeg'));
});
