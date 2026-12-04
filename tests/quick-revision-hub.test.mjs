import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {revisionCategories} from '../components/quick-revision-hub.mjs';
const pages=makePages(),map=new Map(pages.map(p=>[p.path,p]));
test('revision dashboards link to existing categories and preserve subject routes',()=>{
 const roots=['/exams/csir-net/life-sciences/quick-revision/','/exams/gate-xl/chemistry/quick-revision/','/exams/general/central/ssc/cgl/quick-revision/','/exams/general/state/karnataka/fda-sda/quick-revision/'];
 assert.equal(map.size,pages.length);
 for(const root of roots){
  const p=map.get(root);assert.ok(p,root);
  assert.match(p.content,/High-Yield Tables/);
  assert.match(p.content,/Active Recall Flashcards/);
  for(const [,href] of p.content.matchAll(/href="(\/exams\/[^"]+\/quick-revision\/[^"]*)"/g))assert.ok(map.has(href),href);
 }
 assert.equal(revisionCategories.length,10);
 assert.match(map.get(roots[0]+'flashcards/').content,/<details class="directory-notice">/);
 assert.ok(map.has(roots[2]+'flashcards/'));
 assert.ok(!map.has('/exams/general/quick-revision/'));
 assert.ok(!map.has('/exams/general/central/ssc/quick-revision/'));
 assert.match(map.get(roots[0]+'one-liners/').content,/Something’s cooking!/);
});
