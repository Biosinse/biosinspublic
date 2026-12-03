import test from 'node:test';
import assert from 'node:assert/strict';
import {makeGeneralExamPages} from '../components/general-exams.mjs';
import {states,kannadaChapters,groups,root,stateExamNames,catalogueEntryCount} from '../data/general-exams.mjs';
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
 assert.equal(groups.length,10);
 assert.equal(Object.keys(stateExamNames).length,36);
 assert.ok(states.every(s=>stateExamNames[s.title]?.length));
 assert.ok(catalogueEntryCount>500);
 assert.ok(groups.every(g=>new Set(g.families.map(f=>f.slug)).size===g.families.length));
 assert.equal(kannadaChapters.length,26);
 assert.deepEqual(kannadaChapters.map(c=>c.number),Array.from({length:26},(_,i)=>i+1));
 assert.ok(kannadaChapters.every(c=>c.status==='planned'));
});

test('each state and category family has a browseable directory',()=>{
 const routes=new Set(makeGeneralExamPages().map(p=>p.path));
 for(const s of states) assert.ok(routes.has(root+'state/'+s.slug+'/'));
 for(const g of groups) for(const f of g.families) assert.ok(routes.has(root+g.slug+'/'+f.slug+'/'));
});
