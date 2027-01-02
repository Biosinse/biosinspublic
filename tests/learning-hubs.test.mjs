import test from 'node:test';
import assert from 'node:assert/strict';
import {shell} from '../components/ui.mjs';
import {premiumHome} from '../components/home.mjs';
import {makePages} from '../components/pages.mjs';

test('homepage highlights Academics and Exam Prep learning paths',()=>{
 const html=premiumHome();
 const portals=[...html.matchAll(/<a class="hub-feature (hub-academics|hub-exam-prep)" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
 assert.deepEqual(portals.map(m=>[m[1],m[2]]),[['hub-academics','/academics/'],['hub-exam-prep','/exams/']]);
 assert.match(portals[0][3],/>Academics<\/h3>/);
 assert.match(portals[0][3],/Undergraduate · Postgraduate · Advanced/);
 assert.match(portals[1][3],/>Exam Prep<\/h3>/);
 assert.match(portals[1][3],/CSIR NET · GATE XL · GATE BT · GATE EY · NEET UG · CUET UG · KCET · SET · KSET/);
 assert.ok(!html.includes('hub-tools'));
 assert.match(html,/id="my-exams"/);
 assert.match(html,/class="container studio-home"/);
 for(const href of ['/exams/general/','/exams/english-practice/','/subjects/general-kannada/','/subjects/state-gk/'])assert.ok(!html.includes('href="'+href+'"'),href);
});

test('Biology landing provides exactly three independent learning destinations',()=>{
 const page=makePages().find(p=>p.path==='/biology/');
 assert.ok(page);
 const cards=[...page.content.matchAll(/class="hub-item biology-pathway-card" href="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(cards,['/academics/','/exams/','/explore/']);
 for(const label of ['Academics','Competitive Examinations','Explore'])assert.ok(page.content.includes('<h2>'+label+'</h2>'));
});

test('shared header keeps universal actions and mobile Study points to Biology',()=>{
 for(const [path,pillar] of [['/',''],['/biology/',''],['/academics/','academics'],['/exams/','exams'],['/explore/','explore'],['/tools/','']]){
  const html=shell({title:'Test',description:'Test',content:'',path,pillar});
  const header=html.match(/<header class="site-header">([\s\S]*?)<\/header>/)[1];
  assert.doesNotMatch(header,/href="\/(biology|exams\/general|academics|explore|exams)\/"|href="\/#select-exam"/);
  assert.match(header,/aria-label="Search BioSins"/);
  assert.match(header,/aria-label="My Preparation"/);
  assert.match(header,/href="\/account\/"/);
  const quick=html.match(/<nav class="mobile-quick-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
  assert.ok(quick.includes('href="/biology/"'));
 }
});

test('My Preparation retains exam selector and study planner',()=>{
 const page=makePages().find(p=>p.path==='/saved/');
 assert.equal(page.title,'My Preparation');
 assert.match(page.content,/data-exam-selector/);
 assert.match(page.content,/data-prep-planner/);
 assert.ok(page.scripts.includes('/js/exam-selection.js'));
 assert.ok(page.scripts.includes('/js/preparation-planner.js'));
});
