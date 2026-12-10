import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit13RestrictionStudy} from '../components/unit13-restriction-study.mjs';
import {unit13RestrictionClassification} from '../components/unit13-restriction-classification.mjs';

const first=unit13RestrictionStudy(),second=unit13RestrictionClassification();
test('Unit 13 first two lessons retain scientific depth and native structured mechanisms',()=>{
 for(const html of [first,second]){
  assert.match(html,/<article class="u13-lesson">/);
  assert.match(html,/<ol><li>/);
  assert.match(html,/<th scope="col">/);
  assert.match(html,/<th scope="row">/);
  assert.match(html,/Part B/);
  assert.match(html,/Part C/);
  assert.match(html,/<details>/);
  assert.doesNotMatch(html,/not yet published|Imagine that a scientist|Like humans, bacteria/);
 }
 for(const term of ['base flipping','Hemimethylated DNA','Dam','Dcm','244.14','50%','McrBC'])assert.ok(first.includes(term),term);
 for(const term of ['HsdR','HsdM','HsdS','EcoP15I','FokI','DpnI','Cas12','16,384','Type IIM','BfiI'])assert.ok(second.includes(term),term);
 assert.match(second,/<caption>Classical restriction types compared<\/caption>/);
});
test('Existing scientific visual references and original practice are preserved',()=>{
 for(const url of ['https://commons.wikimedia.org/wiki/File:T4_phage_EM.jpg','https://www.rcsb.org/structure/1ERI','https://rebase.neb.com/rebase/rebase.html'])assert.ok(first.includes(url),url);
 for(const image of ['1eri-assembly-1.jpeg','4zcf-assembly-1.jpeg'])assert.ok(second.includes(image),image);
 for(const url of ['https://www.nature.com/articles/ncomms8363','https://pubmed.ncbi.nlm.nih.gov/16247004/'])assert.ok(second.includes(url),url);
 assert.doesNotMatch(second,/structure\/4ZCF\./);
});
test('Revised lessons remain accessible through their original routes',()=>{
 const pages=makePages();
 const prefix='/exams/csir-net/life-sciences/unit-13/study/a/01/';
 const chapter=pages.find(p=>p.path===prefix);
 assert.ok(chapter);
 for(const n of ['01','02']){
  const page=pages.find(p=>p.path===prefix+n+'/');
  assert.ok(page,n);
  assert.ok(chapter.content.includes(prefix+n+'/'),n);
  assert.ok(page.content.includes('aria-label="Concept navigation"'),n);
 }
 const page=pages.find(p=>p.path===prefix+'01/');
 assert.ok(page.content.includes(prefix+'02/'));
 assert.ok(pages.find(p=>p.path===prefix+'02/').content.includes(prefix+'03/'));
});
