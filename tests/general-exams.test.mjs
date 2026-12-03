import test from 'node:test';
import assert from 'node:assert/strict';
import {makeGeneralExamPages} from '../components/general-exams.mjs';
import {states,kannadaChapters,groups,root} from '../data/general-exams.mjs';
test('general exam routes are unique, scoped, and internally linked',()=>{
 const pages=makeGeneralExamPages(), routes=new Set(pages.map(p=>p.path));
 assert.equal(routes.size,pages.length);
 assert.ok(routes.has(root));
 for(const p of pages){
   assert.ok(p.path.startsWith(root));
   for(const [,link] of p.content.matchAll(/href="(\/general-exams\/[^"]*)"/g)) assert.ok(routes.has(link),link);
   assert.ok(p.styles.includes('/css/general-exams.css'));
 }
});
test('all states and territories are represented and Kannada outline is ordered',()=>{
 assert.equal(states.length,36);
 assert.equal(states.filter(s=>s.kind==='State').length,28);
 assert.equal(new Set(states.map(s=>s.slug)).size,36);
 assert.equal(groups.length,6);
 assert.equal(kannadaChapters.length,26);
 assert.deepEqual(kannadaChapters.map(c=>c.number),Array.from({length:26},(_,i)=>i+1));
 assert.ok(kannadaChapters.every(c=>c.status==='planned'));
});
