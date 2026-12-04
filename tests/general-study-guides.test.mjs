import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {generalStudySubjects,generalStudyRoot,contactEmail} from '../components/general-study.mjs';
import {csirPracticeTaxonomy} from '../data/csir-pyp-practice-bank.mjs';
const pages=makePages(),map=new Map(pages.map(p=>[p.path,p]));
test('General Study is separate from exam revision and has one published language',()=>{
 assert.equal(generalStudySubjects.length,10);
 assert.deepEqual(generalStudySubjects.find(x=>x[0]==='languages')[3].map(x=>x[0]),['Kannada']);
 assert.ok(map.get(generalStudyRoot+'languages/').content.includes('mailto:'+contactEmail));
 for(const p of pages.filter(p=>p.path.startsWith(generalStudyRoot)))assert.doesNotMatch(p.content,/href="[^"]+quick-revision\//);
 for(const path of ['/exams/general/','/exams/general/recruitment/','/exams/general/central/ssc/','/exams/static-gk/'])assert.ok(!map.has(path+'quick-revision/'));
 for(const path of ['/exams/general/central/ssc/cgl/','/exams/general/state/karnataka/fda-sda/'])assert.ok(map.has(path+'quick-revision/'));
});
test('exam guide uses all revised CSIR units, source-checked patterns, and real destinations',()=>{
 const root='/exams/csir-net/life-sciences/';
 assert.equal(csirPracticeTaxonomy.length,14);
 for(const u of csirPracticeTaxonomy){const html=map.get(root+'syllabus/'+u.id+'/').content;assert.equal((html.match(/<details /g)||[]).length,u.sections.length);}
 assert.match(map.get(root+'exam-pattern/').content,/200 marks/);
 const cgl=map.get('/exams/general/central/ssc/cgl/exam-pattern/').content;
 assert.match(cgl,/15-minute subject timers/);
 assert.match(cgl,/Finance &amp; Economics/);
 assert.match(map.get('/contribute/').content,/mailto:hellobiogig@gmail.com/);
 assert.doesNotMatch(map.get('/contribute/').content,/github.com.*issues\/new/);
 for(const p of pages.filter(p=>p.path.startsWith(generalStudyRoot)||p.path.includes('/syllabus/')||p.path.endsWith('/exam-pattern/')))for(const [,href] of p.content.matchAll(/href="(\/[^"#]*\/)"/g))assert.ok(map.has(href),href);
});
