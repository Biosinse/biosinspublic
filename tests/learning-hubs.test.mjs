import test from 'node:test';
import assert from 'node:assert/strict';
import {shell} from '../components/ui.mjs';
import {premiumHome} from '../components/home.mjs';
import {generalExamHub,generalHubPath,generalSubjects} from '../components/general-exam-hub.mjs';
import {makePages} from '../components/pages.mjs';
import {groups} from '../data/general-exams.mjs';
test('homepage has two clean clickable learning portals and keeps shared subjects inside General Competitive Exams',()=>{
 const html=premiumHome(()=>'<form action="/search/"></form>');
 const portals=[...html.matchAll(/<a class="hub-feature (hub-science|hub-general)" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
 assert.deepEqual(portals.map(m=>[m[1],m[2]]),[['hub-science','/biology/'],['hub-general',generalHubPath]]);
 for(const m of portals){assert.doesNotMatch(m[3],/<a\b|<button\b|hub-mini-grid|hub-exam-links/);assert.doesNotMatch(m[3],/class="hub-primary-link"/);assert.match(m[3],/class="hub-feature-art"/);}
 assert.doesNotMatch(portals.map(m=>m[3]).join(" "),/hub-feature-icon/);
 assert.match(portals[0][3],/Biology &amp;<br>Life Sciences/);
 assert.match(portals[0][3],/CSIR NET · GATE · IIT JAM · NEET · SET Exams/);
 assert.match(portals[1][3],/General<br>Competitive<br>Exams/);
 assert.match(portals[1][3],/SSC · Railways · UPSC · Banking · State PSCs/);
 assert.doesNotMatch(portals.map(m=>m[3]).join(' '),/KPSC|KSET|UPESSC|FDA|SDA/);
 assert.match(html,/id="my-exams"/);
 assert.match(html,/class="container studio-home"/);
 assert.match(html,/class="studio-hero-art"/);
 assert.match(portals[0][3],/<img class="studio-biology-artwork" src="\/assets\/home-artwork-02-dna-aquatic\.png"/);
 assert.doesNotMatch(portals[0][3],/hub-feature-label|SCIENCE &amp; DISCOVERY|id="scope-metal"/);
 assert.match(portals[1][3],/<img class="studio-general-artwork" src="\/assets\/home-artwork-03-appointment-order\.webp" alt="" width="1536" height="768"/);
 assert.doesNotMatch(portals[1][3],/hub-feature-label|CAREERS &amp; OPPORTUNITIES|id="exam-calculator"/);
 assert.doesNotMatch(html,/data-workspace-recent|data-workspace-favourites|data-continue|Recently published/);
 assert.doesNotMatch(portals[1][3],/<svg\b/);
 assert.doesNotMatch(portals[1][3],/exam-gang\.webp/);
 assert.doesNotMatch(html,/home-shared-subjects|Aptitude &amp; Exam Support/);
 for(const href of ['/exams/english-practice/','/subjects/general-kannada/','/subjects/state-gk/','/exams/general/study/'])assert.ok(!html.includes('href="'+href+'"'),href);
});
test('general exam hub offers three purposes, shared subjects and three preparation destinations',()=>{const html=generalExamHub();const [catalogue,rest]=html.split('General Studies</h2>');assert.ok(rest);const [foundations,practice]=rest.split('Test your preparation</h2>');assert.ok(practice);assert.match(catalogue,/Choose your examination/);for(const slug of ['recruitment','entrance','eligibility'])assert.ok(catalogue.includes('href="'+generalHubPath+slug+'/"'));for(const slug of ['central','state','defence-police','teaching','judiciary','technical','professional'])assert.ok(!catalogue.includes('href="'+generalHubPath+slug+'/"'));assert.ok(foundations.includes('href="'+generalHubPath+'study/"'));assert.doesNotMatch(foundations,/href="\/exams\/english-practice\/"/);for(const slug of ['previous-year-papers','mock-tests','topic-practice'])assert.ok(practice.includes('href="'+generalHubPath+'practice/'+slug+'/"'));assert.doesNotMatch(practice,/Collection in preparation|Explore available practice|hub-item-link/);assert.match(html,/action="\/library\/"/);});
test('new learning hubs are registered with their styles and link only to real paths',()=>{const pages=makePages();const paths=new Set(pages.map(p=>p.path));assert.equal(pages.filter(p=>p.path===generalHubPath).length,1);for(const path of ['/','/biology/',generalHubPath]){const page=pages.find(p=>p.path===path);assert.ok(page.styles.includes('/css/learning-hubs.css'));for(const m of page.content.matchAll(/href="(\/[^"#]*\/)"/g))assert.ok(paths.has(m[1]),m[1]);}});

test('general exam purpose cards feature three unique original gold emblems',()=>{
 const html=generalExamHub();
 const emblems=[...html.matchAll(/data-emblem="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(emblems,['central','entrance','professional']);
 assert.equal(new Set(emblems).size,3);
 for(const slug of emblems)assert.ok(html.includes('id="ge-gold-'+slug+'"'));
 assert.equal((html.match(/class="directory-card ge-category-card"/g)||[]).length,3);
});

test('Biology landing provides exactly three independent learning destinations',()=>{const page=makePages().find(p=>p.path==='/biology/');assert.ok(page);const cards=[...page.content.matchAll(/class="hub-item biology-pathway-card" href="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(cards,['/academics/','/exams/','/explore/']);for(const label of ['Academics','Competitive Examinations','Explore'])assert.ok(page.content.includes('<h2>'+label+'</h2>'));});

test('shared navigation represents both learning worlds, not only biology',()=>{
 for(const [path,pillar,current] of [['/','',''],['/biology/','','/biology/'],['/academics/','academics','/biology/'],['/exams/','exams','/biology/'],['/explore/','explore','/biology/'],['/exams/general/','exams','/exams/general/'],['/exams/general/subjects/','exams','/exams/general/'],['/exams/english-practice/','exams','/exams/general/'],['/exams/static-gk/','exams','/exams/general/']]){
  const html=shell({title:'Test',description:'Test',content:'',path,pillar});
  const desktop=html.match(/<nav class="desktop-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
  const mobile=html.match(/<nav id="mobile-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
  for(const nav of [desktop,mobile]){
   assert.match(nav,/href="\/biology\/"[^>]*>Biology &amp; Life Sciences/);
   assert.match(nav,/href="\/exams\/general\/"[^>]*>General Competitive Exams/);
   assert.doesNotMatch(nav,/href="\/(academics|explore|exams)\/"|>Academics<|>Competitive Exams<|>Explore</);
   const active=[...nav.matchAll(/href="([^"]+)" aria-current="(?:page|location)"/g)].map(m=>m[1]);
   assert.deepEqual(active,current?[current]:[]);
  }
  assert.match(html,/class="search-link"|aria-label="Search BioSins"/);
  assert.match(html,/aria-label="My learning"/);
 }
});

test('purpose and practice views reuse real routes and distinguish available content from planned papers',()=>{const pages=makePages();const get=slug=>pages.find(p=>p.path===generalHubPath+slug+'/').content;assert.match(get('state/karnataka'),/KEA FDA &amp; SDA 2026/);assert.match(get('central/ssc/chsl'),/SSC CHSL 2026/);assert.match(get('recruitment'),/Choose your recruitment group/);assert.doesNotMatch(get('recruitment'),/class="directory-card ge-focus-card"/);assert.doesNotMatch(get('recruitment'),/Preparation focus|Explore category|Check reported schedule/);assert.match(get('central/ssc/chsl'),/ge-schedule-source/);assert.doesNotMatch(get('recruitment'),/SSC CGL 2027|NDA &amp; NA II|Police Bharti/);assert.match(get('practice/previous-year-papers'),/preparation-banner/);assert.match(get('practice/mock-tests'),/href="\/exams\/english-practice\/"/);assert.match(get('practice/topic-practice'),/paper-2\/kannada\//);});
