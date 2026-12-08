import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {revisionCategories} from '../components/quick-revision-hub.mjs';
const pages=makePages(),map=new Map(pages.map(p=>[p.path,p]));
const csir='/exams/csir-net/life-sciences/quick-revision/';
const gate='/exams/gate-xl/chemistry/quick-revision/';
const cgl='/exams/general/central/ssc/cgl/quick-revision/';
const railway='/exams/general/central/railways/ntpc-graduate/quick-revision/';
const fda='/exams/general/state/karnataka/fda-sda/quick-revision/';
const cht='/exams/general/central/ssc/cht/quick-revision/';
const cards=p=>[...map.get(p).content.matchAll(/<a class="directory-card" href="([^"]+)"/g)].map(m=>m[1]);
test('Only applicable, populated revision methods are advertised; stable routes remain',()=>{
 assert.equal(map.size,pages.length);
 assert.deepEqual(revisionCategories.map(c=>c[1]),['Comparison Tables','Pointers','Mechanisms & Processes','Visual Revision','Formulas & Calculations','Flashcards','Common Mistakes','Revision Sheets','Grammar Rules','Vocabulary','Timelines','Shortcuts & Techniques']);
 const expected=[[csir,['high-yield-tables','one-liners','mechanisms','formulae','flashcards']],[gate,[]],[cgl,['formulae','flashcards']],[railway,['formulae']],[fda,['vocabulary']],[cht,[]]];
 for(const [root,slugs] of expected){
  assert.ok(map.has(root),root);
  assert.deepEqual(cards(root),slugs.map(s=>root+s+'/'),root);
  for(const href of cards(root)){assert.ok(map.has(href),href);assert.doesNotMatch(map.get(href).content,/Something’s cooking!/);}
  for(const slug of ['high-yield-tables','one-liners','mechanisms','images','formulae','graphs','mnemonics','concept-maps','flashcards'])assert.ok(map.has(root+slug+'/'),root+slug);
 }
 for(const p of pages.filter(p=>p.path.endsWith('/quick-revision/')&&!/\/unit-\d+\//.test(p.path))){
  for(const href of cards(p.path)){assert.ok(map.has(href),href);assert.doesNotMatch(map.get(href).content,/Something’s cooking!/);}
 }
 for(const path of ['/exams/general/','/exams/general/recruitment/','/exams/general/central/ssc/','/exams/static-gk/','/exams/general/study/']){assert.ok(!map.has(path+'quick-revision/'));assert.ok(!map.get(path).content.includes('href="'+path+'quick-revision/'));}
 assert.match(map.get(csir).content,/<h3>Pointers<\/h3>/);
 assert.equal(map.get(csir+'one-liners/').title,'Pointers');
 assert.equal(map.get(csir+'high-yield-tables/').title,'Comparison Tables');
 assert.match(map.get(csir+'one-liners/').content,/unit-01\//);
 assert.match(map.get(cgl+'flashcards/').content,/<summary>/);
 assert.ok(cards(fda+'vocabulary/').length>=4);
 for(const href of cards(fda+'vocabulary/'))assert.ok(map.has(href),href);
});
test('CSIR starter mechanisms, formulae and active recall are preserved',()=>{
 assert.match(map.get(csir+'mechanisms/').content,/apoptosome/);
 assert.match(map.get(csir+'formulae/').content,/Michaelis–Menten/);
 assert.equal((map.get(csir+'flashcards/').content.match(/<details class="directory-notice">/g)||[]).length,19);
 for(const slug of ['mechanisms','formulae','flashcards'])assert.doesNotMatch(map.get(csir+slug+'/').content,/Something’s cooking!/);
});
