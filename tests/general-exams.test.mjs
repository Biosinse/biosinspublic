import test from 'node:test';
import assert from 'node:assert/strict';
import {makeGeneralExamPages,generalCatalogueSection} from '../components/general-exams.mjs';
import {makePages} from '../components/pages.mjs';
import {states,kannadaChapters,groups,root,stateExamNames,catalogueEntryCount} from '../data/general-exams.mjs';
test('general exam routes are unique, scoped, registered and internally linked',()=>{
 const pages=makeGeneralExamPages(), all=makePages(), routes=new Set(all.map(p=>p.path));
 assert.equal(routes.size,all.length);
 assert.ok(routes.has(root));
 assert.equal(pages.length,76);
 for(const p of pages){
   assert.ok(p.path.startsWith(root));
   assert.ok(routes.has(p.path));
   for(const [,link] of p.content.matchAll(/href="(\/exams\/general\/[^"]*)"/g)) assert.ok(routes.has(link),link);
   assert.ok(p.styles.includes('/css/general-exams.css'));
   assert.equal(p.indexable,false);
 }
 for(const [,link] of generalCatalogueSection().matchAll(/href="(\/exams\/general\/[^"]*)"/g)) assert.ok(routes.has(link),link);
});
test('all states and territories are represented and Kannada outline is ordered',()=>{
 assert.equal(states.length,36);
 assert.equal(states.filter(s=>s.kind==='State').length,28);
 assert.equal(new Set(states.map(s=>s.slug)).size,36);
 assert.equal(groups.length,10);
 assert.equal(Object.keys(stateExamNames).length,36);
 assert.ok(states.every(s=>stateExamNames[s.title]?.length));
 assert.equal(catalogueEntryCount,808);
 assert.equal(kannadaChapters.length,26);
 assert.deepEqual(kannadaChapters.map(c=>c.number),Array.from({length:26},(_,i)=>i+1));
 assert.ok(kannadaChapters.every(c=>c.status==='planned'));
});
test('each state and category family has a browseable directory',()=>{
 const routes=new Set(makeGeneralExamPages().map(p=>p.path));
 for(const s of states) assert.ok(routes.has(root+'state/'+s.slug+'/'));
 for(const g of groups) for(const f of g.families) assert.ok(routes.has(root+g.slug+'/'+f.slug+'/'));
});
