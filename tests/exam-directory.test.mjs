import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {examDirectory,groups,yearSlots,activeExamsForGroup,activeBiologyExamSlugs} from '../data/exam-directory.mjs';
const pages=makePages(), byPath=new Map(pages.map(p=>[p.path,p]));
test('all exam groups and routes exist without duplicate URLs',()=>{
 assert.equal(byPath.size,pages.length);
 for(const e of examDirectory.filter(e=>e.slug==='csir-net')){
  assert.ok(groups.some(([g])=>g===e.group)||e.group==='applied');
  if(!activeBiologyExamSlugs.has(e.slug)){assert.equal(byPath.get('/exams/'+e.slug+'/').indexable,false);assert.equal(byPath.get('/exams/'+e.slug+'/').libraryHidden,true);}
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
test('deferred exam routes are not generated',()=>{for(const e of examDirectory.filter(e=>e.slug!=='csir-net'))assert.ok(!pages.some(p=>p.path.startsWith('/exams/'+e.slug+'/')),e.slug);});

test('deferred GATE archive placeholders are absent',()=>assert.ok(!byPath.has('/exams/gate-xl/zoology/previous-year-papers/2026/')));

test('every subject dashboard offers exactly four modes and no duplicate unit grid',()=>{
 for(const e of examDirectory.filter(e=>e.slug==='csir-net'))for(const p of e.papers){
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
test('KSET and KCET source definitions remain distinct while neither is published',()=>{const kcet=examDirectory.find(e=>e.slug==='kcet'),kset=examDirectory.find(e=>e.slug==='kset');assert.equal(kcet.group,'ug');assert.equal(kset.group,'teaching');assert.equal(kset.papers.find(p=>p.slug==='life-sciences').units.length,13);assert.ok(!byPath.has('/exams/kset/'));assert.ok(!byPath.has('/exams/kcet/'));});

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

test('biology exam landing opens CSIR directly',()=>{const links=h=>[...h.matchAll(/<a class="directory-card" href="([^"]+)"/g)].map(m=>m[1]);for(const p of ['/exams/','/exams/category/research/'])assert.deepEqual(links(byPath.get(p).content),['/exams/csir-net/life-sciences/']);for(const group of ['ug','pg','teaching','applied'])assert.ok(!byPath.has('/exams/category/'+group+'/'));});

test('CUET source retains separate undergraduate and postgraduate papers without public routes',()=>{const e=examDirectory.find(e=>e.slug==='cuet');for(const level of ['ug','pg'])assert.ok(e.papers.some(p=>p.slug.startsWith(level+'-')));assert.ok(!pages.some(p=>p.path.startsWith('/exams/cuet/')));});

test('single-subject exam legacy links expose the same four modes without another subject card',()=>{
 for(const e of examDirectory.filter(e=>e.slug==='csir-net'&&e.papers.length===1&&!['niper-jee','set-slet'].includes(e.slug))){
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
