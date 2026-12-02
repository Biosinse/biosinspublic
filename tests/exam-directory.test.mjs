import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {examDirectory,groups,yearSlots} from '../data/exam-directory.mjs';
const pages=makePages(), byPath=new Map(pages.map(p=>[p.path,p]));
test('all exam groups and routes exist without duplicate URLs',()=>{
 assert.equal(byPath.size,pages.length);
 for(const e of examDirectory){
  assert.ok(groups.some(([g])=>g===e.group));
  const base='/exams/'+e.slug+'/';
  assert.ok(byPath.has(base),base);
  for(const p of e.papers){
   const pr=base+p.slug+'/';
   for(const section of ['','study/','quick-revision/','previous-year-papers/'])assert.ok(byPath.has(pr+section),pr+section);
   for(const year of yearSlots)assert.ok(byPath.has(pr+'previous-year-papers/'+year+'/'));
   for(let i=0;i<p.units.length;i++){
    const u=pr+'unit-'+String(i+1).padStart(2,'0')+'/';
    for(const section of ['','study/','quick-revision/','previous-year-papers/'])assert.ok(byPath.has(u+section),u+section);
    for(const year of yearSlots)assert.ok(byPath.has(u+'previous-year-papers/'+year+'/'));
   }
  }
 }
});
test('CUET UG and PG are distinct and GATE 2027 sections have current codes',()=>{
 assert.match(byPath.get('/exams/cuet/').content,/CUET UG/);
 assert.match(byPath.get('/exams/cuet/').content,/CUET PG/);
 assert.match(byPath.get('/exams/gate-xl/').content,/XL4/);
});
test('archive placeholders are not described as published papers',()=>{
 const page=byPath.get('/exams/gate-xl/zoology/previous-year-papers/2026/');
 assert.match(page.content,/No paper is claimed/);
 assert.equal(page.indexable,false);
});
