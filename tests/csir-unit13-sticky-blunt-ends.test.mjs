import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {makeDirectoryPages} from '../components/exam-directory.mjs';

const chapter='/exams/csir-net/life-sciences/unit-13/study/a/01/';
test('13A.01.05 publishes a complete lesson under its own concept route',()=>{
  const pages=new Map(makeDirectoryPages().filter(p=>p.path.startsWith(chapter)).map(p=>[p.path,p]));
  const content=p=>Object.values(pages.get(p)).filter(s=>typeof s==='string').join('\n');
  assert.match(content(chapter+'02/'),/Lesson in preparation/);
  assert.match(content(chapter+'03/'),/9\.1\.213-c/);
  assert.match(content(chapter+'06/'),/Lesson in preparation/);
  assert.match(content(chapter),/13A\.01\.04/);
  const lesson=content(chapter+'05/');
  assert.match(lesson,/Sticky Ends, Blunt Ends and Compatible Ends/);
  assert.match(lesson,/Accession 1X9N/);
  assert.match(lesson,/Recognition motifs and end geometry/);
  assert.match(lesson,/GGTAC/);
  assert.equal((lesson.match(/<details>/g)||[]).length,8);
  assert.deepEqual([...lesson.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:16},(_,i)=>i+1));
  assert.ok(existsSync('assets/csir-unit13/1x9n-assembly-1.jpeg'));
});
