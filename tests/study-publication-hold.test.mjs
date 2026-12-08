import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {applyStudyPublicationHold,shouldWithdrawStudyPage} from '../scripts/study-publication-hold.mjs';
import {notePath,examNotePath} from '../data/catalog.mjs';
import {ecologyNotes} from '../data/ecology.mjs';
const pages=makePages(),out=applyStudyPublicationHold(pages);
const paths=new Set(pages.filter(shouldWithdrawStudyPage).map(p=>p.path));
const evolution='/exams/csir-net/life-sciences/unit-09/study/';
test('Published reading content is withdrawn, but its original route survives',()=>{
 assert.equal(out.length,pages.length);
 for(const path of [notePath,evolution,evolution+'a1/',evolution+'a2/',...ecologyNotes.filter(n=>n.available).map(n=>n.url)]){
  assert.ok(paths.has(path),path);
  const page=out.find(p=>p.path===path);
  assert.equal(page.indexable,false);assert.equal(page.libraryHidden,true);assert.match(page.content,/Study material is currently unavailable/);
  assert.doesNotMatch(page.content,/u09a1-reader|u09a1-figure|<article class="note/);
 }
 assert.equal(out.filter(p=>p.bodyClass==='study-publication-hold').length,paths.size);
 console.log('Withdrawn routes:',JSON.stringify([...paths]));
});
test('Kannada, revision, practice, question papers, outlines and Explore stay intact',()=>{
 let kannada=0,revision=0,practice=0,papers=0;
 for(const [i,p] of pages.entries()){
  if(/(?:^|\/)(?:general-kannada|kannada)(?:\/|$)/i.test(p.path)){kannada++;assert.strictEqual(out[i],p)}
  if(p.path.includes('/quick-revision/')){revision++;assert.strictEqual(out[i],p)}
  if(p.path.includes('/practice/')){practice++;assert.strictEqual(out[i],p)}
  if(p.path.includes('/previous-year-papers/')){papers++;assert.strictEqual(out[i],p)}
  if(p.path.startsWith('/explore/')||p.path===examNotePath)assert.strictEqual(out[i],p);
 }
 assert.ok(kannada>0&&revision>0&&practice>0&&papers>0);
 assert.strictEqual(out.find(p=>p.path==='/exams/gate-xl/'),pages.find(p=>p.path==='/exams/gate-xl/'));
 console.log('Protected pages:',{kannada,revision,practice,papers});
});
