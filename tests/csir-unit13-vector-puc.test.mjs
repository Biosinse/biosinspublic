import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
const a='/exams/csir-net/life-sciences/unit-13/study/a/';
test('chapter 02 concept 7 renders its conceptual map and fixed ratios',()=>{
 const pages=makeDirectoryPages();
 const ch=pages.filter(p=>p.path.startsWith(a+'02/') && /\/02\/\d{2}\/$/.test(p.path));
 assert.equal(ch.length,22);
 const get=(path)=> {const page=pages.find(x=>x.path===path);assert.ok(page,path);return Object.values(page).filter(v=>typeof v==='string').join(' ');};
 const lesson=get(a+'02/07/');
 assert.equal((lesson.match(/<details>/g)||[]).length,8);
 assert.equal((lesson.match(/<h2 id="part-/g)||[]).length,15);
 assert.match(lesson,/43.75%/);
 assert.match(lesson,/reference direction/);
 assert.doesNotMatch(lesson,/Lesson in preparation/);
 assert.match(get(a+'02/02/'),/Origin of replication and copy number/i);
 assert.match(get(a+'01/02/'),/Restriction Endonucleases/);
});
