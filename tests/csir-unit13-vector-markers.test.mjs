import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
const a='/exams/csir-net/life-sciences/unit-13/study/a/';
test('marker evidence lesson expresses distinct denominators and retains adjacent routes',()=>{
 const pages=makeDirectoryPages();
 const ch=pages.filter(p=>p.path.startsWith(a+'02/') && /\/02\/\d{2}\/$/.test(p.path));
 assert.equal(ch.length,22);
 const get=(path)=> {const page=pages.find(x=>x.path===path);assert.ok(page,path);return Object.values(page).filter(v=>typeof v==='string').join(' ');};
 const lesson=get(a+'02/03/');
 assert.equal((lesson.match(/<details>/g)||[]).length,8);
 assert.equal((lesson.match(/<h2 id="part-/g)||[]).length,15);
 assert.match(lesson,/85.71%/);
 assert.match(lesson,/threefold enrichment/);
 assert.doesNotMatch(lesson,/Lesson in preparation/);
 assert.match(get(a+'02/02/'),/Origin of replication and copy number/i);
 assert.match(get(a+'01/02/'),/Restriction Endonucleases/);
});
