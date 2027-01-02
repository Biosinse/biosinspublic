import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {shell} from '../components/ui.mjs';
import {readFileSync} from 'node:fs';
const pages=makePages();
test('General competitive exam routes are removed cleanly',()=>{
 const paths=new Set(pages.map(p=>p.path));
 for(const removed of ['/exams/general/','/exams/english-practice/','/subjects/general-kannada/','/exams/static-gk/'])assert.equal(paths.has(removed),false,removed);
});
test('Universal header stays focused on shared tools while mobile Study targets Biology',()=>{
 for(const [path,pillar] of [['/',''],['/biology/',''],['/exams/example/','exams'],['/tools/','']]){
  const html=shell({title:'Test',description:'Test',content:'Test',path,pillar});
  const header=html.split('<header class="site-header">')[1].split('</header>')[0];
  assert.doesNotMatch(header,/Biology &amp; Life Sciences|General Competitive Exams|desktop-nav|href="\/(?:biology|exams\/general)\/"/);
  assert.match(header,/<nav id="mobile-nav"[^>]*hidden>/);
  for(const url of ['/','/library/','/saved/','/account/'])assert.ok(header.includes('href="'+url+'"'),url);
  const quick=html.split('<nav class="mobile-quick-nav"')[1].split('</nav>')[0];
  assert.ok(quick.includes('href="/biology/"'));
 }
 const home=pages.find(p=>p.path==='/').content;
 for(const url of ['/academics/','/exams/'])assert.ok(home.includes('href="'+url+'"'),url);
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
 for(const p of [{path:'/',pillar:''},{path:'/biology/',pillar:''},{path:'/exams/csir-net/life-sciences/',pillar:'exams'}]){
  const html=shell({title:'BioSins',description:'Free learning',content:'',...p});
  const header=html.split('<header class="site-header">')[1].split('</header>')[0];
  assert.doesNotMatch(header,/header-exam-select|#select-exam|Select your exam/);
  for(const href of ['/library/','/saved/','/account/'])assert.ok(header.includes('href="'+href+'"'),href);
 }
 for(const path of ['/','/saved/']){
  const page=pages.find(p=>p.path===path);
  assert.ok(page,path);
  assert.equal((page.content.match(/id="select-exam"/g)||[]).length,1);
  assert.ok(page.content.includes('data-exam-selector'));
 }
});
