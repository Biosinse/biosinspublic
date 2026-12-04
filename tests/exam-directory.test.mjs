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
   for(const section of ['','study/','quick-revision/','previous-year-papers/','practice/'])assert.ok(byPath.has(pr+section),pr+section);
   for(const year of yearSlots)assert.ok(byPath.has(pr+'previous-year-papers/'+year+'/'));
   for(let i=0;i<p.units.length;i++){
    const u=pr+'unit-'+String(i+1).padStart(2,'0')+'/';
    for(const section of ['','study/','quick-revision/','previous-year-papers/','practice/'])assert.ok(byPath.has(u+section),u+section);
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
 assert.match(page.content,/BioSins has not imported full GATE XL papers here/);
 assert.match(page.content,/Open official GATE downloads/);
 assert.doesNotMatch(page.content,/data-paper-exam/);
 assert.equal(page.indexable,false);
});

test('every subject dashboard offers exactly four modes and no duplicate unit grid',()=>{
 for(const e of examDirectory)for(const p of e.papers){
  const root='/exams/'+e.slug+'/'+p.slug+'/';
  const html=byPath.get(root).content;
  const gateXL=e.slug==='gate-xl';
  if(gateXL){
   const modes=html.match(/<nav class="gate-xl-mode-nav"[^>]*>(.*?)<\/nav>/s)?.[1];
   assert.ok(modes,root);
   assert.equal((modes.match(/<li>/g)||[]).length,4,root);
  }else assert.equal((html.match(/class="directory-card"/g)||[]).length,4,root);
  assert.doesNotMatch(html,/Units and topics/);
  for(const route of ['study/','quick-revision/','previous-year-papers/','practice/'])assert.ok(html.includes('href="'+root+route+'"'));
  const practice=byPath.get(root+'practice/').content;
  const csirPYQ=e.slug==='csir-net'&&p.slug==='life-sciences';
  if(gateXL) assert.match(practice,/data-gate-xl="practice"/);
  else assert.match(practice,csirPYQ?/data-csir-pace/:/data-biology-practice/);
  assert.doesNotMatch(practice,csirPYQ?/data-biology-practice/:/data-csir-pace/);
 }
});
test('KSET is a separate teaching eligibility pathway from KCET',()=>{
 const kcet=examDirectory.find(e=>e.slug==='kcet'),kset=examDirectory.find(e=>e.slug==='kset');
 assert.equal(kcet.group,'ug');assert.equal(kset.group,'teaching');
 assert.equal(kset.papers.find(p=>p.slug==='life-sciences').units.length,13);
 assert.match(byPath.get('/exams/kset/paper-ii/').content,/Paper II · 28/);
 assert.match(byPath.get('/exams/kcet/').content,/Biology/);
});

test('single-paper CSIR card opens the four-mode dashboard directly, including legacy URL',()=>{
 const root='/exams/csir-net/life-sciences/';
 const landing=byPath.get('/exams/category/research/').content;
 assert.match(landing,/<a class="directory-card" href="\/exams\/csir-net\/life-sciences\/"/);
 for(const route of ['/exams/csir-net/',root]){
  const html=byPath.get(route).content;
  assert.equal((html.match(/class="directory-card"/g)||[]).length,4,route);
  assert.doesNotMatch(html,/Choose your subject or examination paper/);
  for(const mode of ['study/','quick-revision/','previous-year-papers/','practice/'])assert.ok(html.includes('href="'+root+mode+'"'));
 }
});

test('biology exam landing contains only the five category directory cards',()=>{
 const cardLinks=html=>[...html.matchAll(/<a class="directory-card" href="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(cardLinks(byPath.get('/exams/').content),groups.map(([key])=>'/exams/category/'+key+'/'));
 for(const [key] of groups){
  const actual=cardLinks(byPath.get('/exams/category/'+key+'/').content);
  const expected=examDirectory.flatMap(e=>e.slug==='cuet'?(key==='ug'||key==='pg'?['/exams/cuet/'+key+'/']:[]):e.group===key?[e.existing||(e.papers.length===1&&!['niper-jee','set-slet'].includes(e.slug)?'/exams/'+e.slug+'/'+e.papers[0].slug+'/':'/exams/'+e.slug+'/')]:[]);
  assert.deepEqual(actual,expected,key);
  for(const href of actual)assert.ok(byPath.has(href),href);
 }
});
test('CUET UG and PG each have a separate card and a level-specific subject page',()=>{
 const cardLinks=html=>[...html.matchAll(/<a class="directory-card" href="([^"]+)"/g)].map(m=>m[1]);
 const cuet=examDirectory.find(e=>e.slug==='cuet');
 assert.deepEqual(cardLinks(byPath.get('/exams/cuet/').content),['/exams/cuet/ug/','/exams/cuet/pg/']);
 for(const level of ['ug','pg'])assert.deepEqual(cardLinks(byPath.get('/exams/cuet/'+level+'/').content),cuet.papers.filter(p=>p.slug.startsWith(level+'-')).map(p=>'/exams/cuet/'+p.slug+'/'));
});

test('single-subject exam legacy links expose the same four modes without another subject card',()=>{
 for(const e of examDirectory.filter(e=>e.papers.length===1&&!['niper-jee','set-slet'].includes(e.slug))){
 const path='/exams/'+e.slug+'/',subject=path+e.papers[0].slug+'/',html=byPath.get(path).content;
 assert.equal((html.match(/class="directory-card"/g)||[]).length,4,path);
 for(const mode of ['study/','quick-revision/','previous-year-papers/','practice/'])assert.ok(html.includes('href="'+subject+mode+'"'),path+mode);
 }
});
test('CSIR archive separates full papers and unit-tagged practice',()=>{
 const root='/exams/csir-net/life-sciences/previous-year-papers/';
 assert.equal((byPath.get(root).content.match(/class="directory-card"/g)||[]).length,2);
 assert.ok(byPath.get(root+'by-year/').content.includes(root+'2024/'));
 assert.equal((byPath.get(root+'by-unit/').content.match(/class="directory-card"/g)||[]).length,14);
});

test('exam dashboard studio preserves the four modes and canonical guide destinations',()=>{
 for(const e of examDirectory)for(const p of e.papers){
  const root='/exams/'+e.slug+'/'+p.slug+'/',page=byPath.get(root);
  assert.ok(page.styles.includes('/css/dashboard-studio.css'),root);
  for(const mode of ['study','revision','papers','practice'])assert.ok(page.content.includes('data-dashboard-mode="'+mode+'"'),root+' '+mode);
  assert.ok(page.content.includes('href="'+root+'syllabus/"'),root);
  assert.ok(page.content.includes('href="'+root+'exam-pattern/"'),root);
  assert.ok(!byPath.get(root+'study/').styles.includes('/css/dashboard-studio.css'),root);
 }
 const alias=byPath.get('/exams/csir-net/').content;
 assert.ok(alias.includes('href="/exams/csir-net/life-sciences/syllabus/"'));
 const cgl=byPath.get('/exams/general/central/ssc/cgl/');
 assert.ok(cgl.styles.includes('/css/dashboard-studio.css'));
 assert.match(cgl.content,/These are not exam-specific question banks/);
 assert.ok(cgl.content.includes('href="/exams/general/study/"'));
});
