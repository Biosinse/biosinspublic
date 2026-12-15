import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {examDirectory} from '../data/exam-directory.mjs';
import {generalStudySubjects,generalStudyRoot} from '../components/general-study.mjs';
const pages=new Map(makePages().map(p=>[p.path,p]));
test('all registered subject study indexes preserve their unit destinations',()=>{
 for(const e of examDirectory)for(const p of e.papers){
  const root='/exams/'+e.slug+'/'+p.slug+'/',page=pages.get(root+'study/');
  assert.ok(page.styles.includes('/css/subject-studio.css'),root);
  if(e.slug==='gate-xl'){assert.match(page.content,/gate-xl-section-nav/);continue}
  const ids=[...page.content.matchAll(/data-study-unit="(\d+)"/g)].map(m=>m[1]);
  assert.deepEqual(ids,p.units.map((_,i)=>String(i+1).padStart(2,'0')),root);
  for(const n of ids)assert.ok(page.content.includes('href="'+root+'unit-'+n+'/study/"'),root+n);
  assert.ok(!pages.get(root+'practice/').styles.includes('/css/subject-studio.css'));
 }
});
test('general study keeps all shared subjects, using distinct pattern families',()=>{
 const h=pages.get(generalStudyRoot);
 assert.equal((h.content.match(/data-subject-pattern=/g)||[]).length,generalStudySubjects.length);
 assert.ok(new Set([...h.content.matchAll(/data-subject-pattern="([^"]+)"/g)].map(m=>m[1])).size>=8);
 for(const [id] of generalStudySubjects){
  const route=generalStudyRoot+id+'/';
  assert.ok(h.content.includes('href="'+route+'"'));
  assert.ok(pages.get(route).styles.includes('/css/subject-studio.css'));
 }
 assert.ok(!pages.get('/').styles.includes('/css/subject-studio.css'));
});
