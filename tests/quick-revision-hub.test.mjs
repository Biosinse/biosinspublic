import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {revisionCategories} from '../components/quick-revision-hub.mjs';
const pages=makePages(),map=new Map(pages.map(p=>[p.path,p]));
test('revision dashboards link to existing categories and preserve subject routes',()=>{
 const roots=['/exams/csir-net/life-sciences/quick-revision/','/exams/gate-xl/chemistry/quick-revision/','/exams/general/quick-revision/','/exams/general/central/ssc/cgl/quick-revision/','/exams/general/state/karnataka/fda-sda/quick-revision/'];
 assert.equal(map.size,pages.length);
 for(const root of roots){
  const p=map.get(root);assert.ok(p,root);
  assert.match(p.content,/High-Yield Tables/);
  assert.match(p.content,/Active Recall Flashcards/);
  for(const [,href] of p.content.matchAll(/href="(\/exams\/[^"]+\/quick-revision\/[^"]*)"/g))assert.ok(map.has(href),href);
 }
 assert.equal(revisionCategories.length,10);
 assert.match(map.get(roots[0]+'flashcards/').content,/<details class="directory-notice">/);
 assert.match(map.get(roots[2]+'flashcards/').content,/<summary>/);
 assert.match(map.get(roots[0]+'one-liners/').content,/Hardy|Biomolecules/);
 assert.doesNotMatch(map.get(roots[0]+'one-liners/').content,/Something’s cooking!/);
 assert.equal((map.get(roots[0]+'one-liners/').content.match(/<li>/g)||[]).length,42);
 assert.match(map.get(roots[0]+'mechanisms/').content,/apoptosome/);
 assert.match(map.get(roots[0]+'formulae/').content,/Michaelis–Menten/);
 assert.equal((map.get(roots[0]+'flashcards/').content.match(/<details class="directory-notice">/g)||[]).length,19);
});
