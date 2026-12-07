import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {shell} from '../components/ui.mjs';
import {readFileSync} from 'node:fs';
const pages=makePages();
test('English Practice belongs to the General Study English subject, not the homepage',()=>{
 const html=pages.find(p=>p.path==='/').content;
 assert.doesNotMatch(html,/home-practice-card|href="\/exams\/english-practice\/"|home-shared-subjects/);
 const subject=pages.find(p=>p.path==='/exams/general/study/english/').content;
 assert.equal((subject.match(/href="\/exams\/english-practice\/"/g)||[]).length,1);
 assert.doesNotMatch(html,/class="hub-beyond-grid"/);
});
test('shared navigation distinguishes current page and current section',()=>{
 const html=shell({title:'Test',description:'Test',content:'Test',pillar:'exams',path:'/exams/example/'});
 assert.match(html,/href="\/biology\/" aria-current="location"/);
 assert.match(html,/<nav id="mobile-nav"[^>]*hidden>/);
 assert.match(html,/<a href="\/saved\/">My Preparation/);
 const landing=shell({title:'Test',description:'Test',content:'Test',pillar:'',path:'/biology/'});
 assert.match(landing,/href="\/biology\/" aria-current="page"/);
 const general=shell({title:"Test",description:"Test",content:"Test",pillar:"exams",path:"/exams/general/"});
 assert.match(general,/href="\/exams\/general\/" aria-current="page"/);
});
test('responsive navigation CSS and script share a breakpoint',()=>{
 const css=readFileSync(new URL('../css/premium.css',import.meta.url),'utf8');
 const js=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 assert.match(css,/max-width:1000px/);
 assert.match(js,/min-width: 1001px/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});

test('shared short-page footer uses dynamic viewport height and a flexible main region',()=>{
 const css=readFileSync(new URL('../css/editorial-design.css',import.meta.url),'utf8');
 assert.match(css,/flex-direction:column;min-height:100vh;min-height:100dvh/);
 assert.match(css,/>main#main\{flex:1 0 auto;min-height:0\}/);
});

test('Header does not duplicate the exam picker; it remains available from My Exams and My Preparation',()=>{
 for(const p of [{path:'/',pillar:''},{path:'/biology/',pillar:''},{path:'/exams/general/',pillar:'exams'}]){
  const html=shell({title:'BioSins',description:'Free learning',content:'',...p});
  const header=html.split('<header class="site-header">')[1].split('</header>')[0];
  assert.doesNotMatch(header,/header-exam-select|#select-exam|Select your exam/);
  for(const href of ['/biology/','/exams/general/','/library/','/saved/','/account/'])assert.ok(header.includes('href="'+href+'"'),href);
 }
 for(const path of ['/','/saved/']){
  const page=pages.find(p=>p.path===path);
  assert.ok(page,path);
  assert.equal((page.content.match(/id="select-exam"/g)||[]).length,1);
  assert.ok(page.content.includes('data-exam-selector'));
 }
});
