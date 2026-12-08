import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {buildExamSelection} from '../components/exam-selection.mjs';
import {groups,activeExamSlugs,examDirectory} from '../data/exam-directory.mjs';
import {directoryLanding} from '../components/exam-directory.mjs';
import {recruitmentGroups} from '../components/general-exams.mjs';
const pages=makePages();
const byPath=new Map(pages.map(p=>[p.path,p]));
const cards=html=>[...html.matchAll(/<a class="directory-card" href="([^"]+)"/g)].map(m=>m[1]);
const routes={ug:['/exams/kcet/biology/','/exams/cuet/ug/','/exams/neet-ug/','/exams/kset/'],pg:['/exams/gate-xl/','/exams/gate-bt/biotechnology/','/exams/gate-ey/ecology-evolution/'],research:['/exams/csir-net/life-sciences/','/exams/gate-xl/','/exams/gate-bt/biotechnology/'],teaching:['/exams/set-slet/','/exams/kset/']};
test('Exactly four active categories, with requested exam cards and shared destinations',()=>{
 assert.deepEqual(groups.map(g=>g[0]),Object.keys(routes));
 assert.deepEqual(cards(directoryLanding()),Object.keys(routes).map(k=>'/exams/category/'+k+'/'));
 for(const [group,expected] of Object.entries(routes)){
  const p=byPath.get('/exams/category/'+group+'/');
  assert.deepEqual(cards(p.content),expected,group);
  for(const route of expected)assert.ok(byPath.has(route),route);
 }
 assert.deepEqual(cards(byPath.get('/exams/cuet/').content),['/exams/cuet/ug/']);
 assert.ok(examDirectory.some(e=>e.slug==='jgeebils'));
 assert.ok(examDirectory.some(e=>e.group==='applied'));
});
test('My Exams offers the same active exam groups; all removed routes are excluded from discovery',()=>{
 const biology=buildExamSelection(pages).find(n=>n.label==='Biology & Life Sciences');
 assert.deepEqual(biology.children.map(n=>n.children.length),[4,3,3,2]);
 assert.ok(!JSON.stringify(biology).includes('CUET PG'));
 assert.ok(!JSON.stringify(biology).includes('IIT JAM'));
 assert.ok(!JSON.stringify(biology).includes('TIFR'));
 for(const p of pages.filter(p=>/^\/exams\/(?:iit-jam|gat-b|aiims-msc|jgeebils|dbt-bet|upessc|assistant-professor|iiser-iat|nest|ugc-net-biosciences|asrb|dhr-bret|gate-bm|gate-es)\//.test(p.path)||p.path.startsWith('/exams/cuet/pg'))){
  assert.equal(p.indexable,false,p.path);assert.equal(p.libraryHidden,true,p.path);
 }
 assert.ok(!recruitmentGroups.some(g=>g.slug==='central/government-organisations'));
 assert.ok(!byPath.get('/exams/general/recruitment/').content.includes('Other Central Recruitment'));
 assert.ok(byPath.has('/subjects/general-kannada/'));
});
