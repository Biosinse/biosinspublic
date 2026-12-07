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
 for(const path of ['/exams/general/','/exams/general/recruitment/','/exams/general/central/ssc/','/exams/static-gk/','/exams/general/study/']){assert.ok(!map.has(path+'quick-revision/'));assert.ok(!map.get(path).content.includes('href="'+path+'quick-revision/'));}
 assert.match(map.get(roots[0]+'flashcards/').content,/<details class="directory-notice">/);
 assert.match(map.get(roots[2]+'flashcards/').content,/<summary>/);
 assert.match(map.get(roots[0]+'one-liners/').content,/unit-01\//);
 assert.doesNotMatch(map.get(roots[0]+'one-liners/').content,/Something’s cooking!/);
});

test('revision studio decorates real modes and leaves unimplemented libraries explicitly pending',()=>{
 const root='/exams/csir-net/life-sciences/quick-revision/';
 const p=map.get(root);assert.ok(p.styles.includes('/css/revision-studio.css'));
 assert.equal((p.content.match(/data-revision-mode=/g)||[]).length,10);
 assert.equal((p.content.match(/class="revision-mode-art"/g)||[]).length,10);
 for(const [slug] of revisionCategories){const mode=map.get(root+slug+'/');assert.ok(mode.styles.includes('/css/revision-studio.css'),slug);}
 assert.match(map.get(root+'flashcards/').content,/<details class="directory-notice">/);
 assert.match(map.get(root+'one-liners/').content,/Something’s cooking!/);
 assert.ok(!map.get('/').styles.includes('/css/revision-studio.css'));
});
