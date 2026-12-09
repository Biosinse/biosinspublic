import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {makeDirectoryPages} from '../components/exam-directory.mjs';

const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
const paths=()=>new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
test('13A.01.03 publishes independently and keeps neighboring lesson states',()=>{
  const pages=paths();
  const content=p=>Object.values(pages.get(p)).filter(s=>typeof s==='string').join('\n');
  assert.match(content(chapter+'01/'),/Restriction–Modification Systems/);
  assert.match(content(chapter+'02/'),/Lesson in preparation/);
  assert.match(content(chapter+'06/'),/Lesson in preparation/);
  assert.match(content(chapter),/13A\.01\.03/);
  const lesson=content(chapter+'03/');
  assert.match(lesson,/M\.EcoRI/);
  assert.match(lesson,/Accession 1ERI/);
  assert.match(lesson,/Back to chapter/);
  assert.equal((lesson.match(/<details>/g)||[]).length,9);
  assert.deepEqual([...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:17},(_,i)=>i+1));
  assert.ok(existsSync('assets/csir-unit13/1eri-assembly-1.jpeg'));
});
