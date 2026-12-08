import test from 'node:test';
import assert from 'node:assert/strict';
import {shell} from '../components/ui.mjs';
import {premiumHome} from '../components/home.mjs';
import {generalExamHub,generalHubPath,generalSubjects,generalDashboardRoutes} from '../components/general-exam-hub.mjs';
import {makePages} from '../components/pages.mjs';
import {groups} from '../data/general-exams.mjs';
test('homepage has two clean clickable learning portals and keeps shared subjects inside General Competitive Exams',()=>{
 const html=premiumHome(()=>'<form action="/search/"></form>');
 const portals=[...html.matchAll(/<a class="hub-feature (hub-science|hub-general)" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
 assert.deepEqual(portals.map(m=>[m[1],m[2]]),[['hub-science','/biology/'],['hub-general',generalHubPath]]);
 for(const m of portals){assert.doesNotMatch(m[3],/<a\b|<button\b|hub-mini-grid|hub-exam-links/);assert.doesNotMatch(m[3],/class="hub-primary-link"/);assert.match(m[3],/class="hub-feature-art"/);}
 assert.doesNotMatch(portals.map(m=>m[3]).join(" "),/hub-feature-icon/);
 assert.match(portals[0][3],/Biology &amp;<br>Life Sciences/);
 assert.match(portals[0][3],/CSIR NET · GATE XL · GATE BT · GATE EY · NEET UG · CUET UG · KCET · SET · KSET/);
 assert.match(portals[1][3],/General<br>Competitive<br>Exams/);
 assert.match(portals[1][3],/SSC · Railways · UPSC · Banking · State PSCs/);
 assert.doesNotMatch(portals.map(m=>m[3]).join(' '),/KPSC|UPESSC|FDA|SDA|IIT JAM|DBT BET|ICMR JRF/);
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
test('general exam hub offers only Recruitment Examinations and General Studies',()=>{
 const html=generalExamHub();
 const cards=[...html.matchAll(/<a class="(?:directory-card ge-category-card|hub-item)" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
 assert.deepEqual(cards.map(m=>m[1]),[generalHubPath+'recruitment/',generalHubPath+'study/']);
 assert.match(cards[0][2],/<h3>Recruitment Examinations<\/h3>/);
 assert.match(cards[1][2],/<h3>General Studies<\/h3>/);
 assert.doesNotMatch(html,/id="general-practice-title"|Practice at your pace|Test your preparation/);
 for(const slug of ['entrance','eligibility','practice/previous-year-papers','practice/mock-tests','practice/topic-practice'])assert.ok(!html.includes('href="'+generalHubPath+slug+'/"'));
});
test('new learning hubs are registered with their styles and link only to real paths',()=>{const pages=makePages();const paths=new Set(pages.map(p=>p.path));assert.equal(pages.filter(p=>p.path===generalHubPath).length,1);for(const path of ['/','/biology/',generalHubPath]){const page=pages.find(p=>p.path===path);assert.ok(page.styles.includes('/css/learning-hubs.css'));for(const m of page.content.matchAll(/href="(\/[^"#]*\/)"/g))assert.ok(paths.has(m[1]),m[1]);}});

test('general exam landing retains the recruitment emblem and approved artwork for both pathways',()=>{
 const html=generalExamHub();
 assert.deepEqual([...html.matchAll(/data-emblem="([^"]+)"/g)].map(m=>m[1]),['central']);
 assert.equal((html.match(/class="directory-card ge-category-card"/g)||[]).length,1);
 const page=makePages().find(p=>p.path===generalHubPath);
 const rendered=shell(page);
 assert.match(rendered,/studio-recruitment-artwork/);
 assert.match(rendered,/studio-general-studies-artwork/);
});
 
test('Biology landing provides exactly three independent learning destinations',()=>{const page=makePages().find(p=>p.path==='/biology/');assert.ok(page);const cards=[...page.content.matchAll(/class="hub-item biology-pathway-card" href="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(cards,['/academics/','/exams/','/explore/']);for(const label of ['Academics','Competitive Examinations','Explore'])assert.ok(page.content.includes('<h2>'+label+'</h2>'));});

test('shared header keeps universal actions and excludes unrelated learning paths',()=>{
 for(const [path,pillar] of [['/',''],['/biology/',''],['/academics/','academics'],['/exams/','exams'],['/explore/','explore'],['/exams/general/','exams'],['/exams/general/subjects/','exams'],['/exams/english-practice/','exams'],['/exams/static-gk/','exams']]){
  const html=shell({title:'Test',description:'Test',content:'',path,pillar});
  const header=html.match(/<header class="site-header">([\s\S]*?)<\/header>/)[1];
  assert.doesNotMatch(header,/href="\/(biology|exams\/general|academics|explore|exams)\/"|href="\/#select-exam"/);
  assert.match(header,/aria-label="Search BioSins"/);
  assert.match(header,/aria-label="My Preparation"/);
  assert.match(header,/href="\/account\/"/);
  const mobile=header.match(/<nav id="mobile-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
  for(const href of ['/library/','/saved/','/about/','/account/','/privacy/','/support/'])assert.ok(mobile.includes('href="'+href+'"'),href);
  const quick=html.match(/<nav class="mobile-quick-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
  const general=['/exams/general/','/exams/english-practice/','/exams/static-gk/'].some(prefix=>path.startsWith(prefix));
  assert.ok(quick.includes('href="'+(general?'/exams/general/':'/biology/')+'"'));
 }
});

test('purpose and practice views reuse real routes and distinguish available content from planned papers',()=>{const pages=makePages();const get=slug=>pages.find(p=>p.path===generalHubPath+slug+'/').content;assert.match(get('state/karnataka'),/KEA FDA &amp; SDA 2026/);assert.match(get('central/ssc/chsl'),/SSC CHSL 2026/);assert.doesNotMatch(get('recruitment'),/Choose your recruitment group|Exam dates can change/);assert.doesNotMatch(get('recruitment'),/class="directory-card ge-focus-card"/);assert.doesNotMatch(get('recruitment'),/Preparation focus|Explore category|Check reported schedule/);assert.match(get('central/ssc/chsl'),/ge-schedule-source/);assert.doesNotMatch(get('recruitment'),/SSC CGL 2027|NDA &amp; NA II|Police Bharti/);assert.match(get('practice/previous-year-papers'),/preparation-banner/);assert.match(get('practice/mock-tests'),/href="\/exams\/english-practice\/"/);assert.match(get('practice/topic-practice'),/paper-2\/kannada\//);});

test('ongoing applications are separate from the two primary pathways, with official sources and registration deadlines',()=>{
 const page=makePages().find(p=>p.path===generalDashboardRoutes.notifications);
 assert.match(page.content,/id="ongoing-applications-title">Latest Notifications/);
 assert.match(page.content,/data-registration-ends="2026-12-14"/);
 assert.match(page.content,/data-registration-ends="2026-12-15"/);
 assert.match(page.content,/https:\/\/hr\.wbhealth\.gov\.in\/ApplicantLogin\//);
 assert.ok(page.scripts.includes('/js/general-applications.js'));
 assert.match(page.content,/not a complete or automatically monitored vacancy feed/);
});

test('general dashboard has consolidated notifications, calendar, finder and career explorer without personal workspace',()=>{
 const html=generalExamHub();
 for(const marker of ['data-dashboard-preview="notifications"','data-dashboard-preview="calendar"','data-preview-limit="5"'])assert.ok(html.includes(marker),marker);
 assert.doesNotMatch(html,/data-notice-filter|data-calendar-filter|data-qualification-filter|data-agency-filter|class="general-career"/);
 const pages=makePages();
 for(const [key,marker] of [['notifications','data-notice-filter'],['calendar','data-calendar-filter'],['finder','data-qualification-filter'],['careers','career-explorer-title']]){
  const route=generalDashboardRoutes[key];assert.ok(html.includes('href="'+route+'"'),route);
  const destination=pages.find(p=>p.path===route);assert.ok(destination,route);assert.ok(destination.content.includes(marker),marker);
 }
 for(const [kind,limit] of [['notifications',5],['calendar',5]]){
  const panel=html.match(new RegExp('data-dashboard-preview="'+kind+'"[\\s\\S]*?<\\/section>'))[0];
  const visible=[...panel.matchAll(/<li data-preview-row[^>]*>/g)].filter(m=>!m[0].includes(' hidden'));
  assert.ok(visible.length<=limit);
 }
 assert.doesNotMatch(html,/data-prep-planner|data-exam-selector|Common Syllabus/);
 const page=makePages().find(p=>p.path==='/saved/');
 assert.equal(page.title,'My Preparation');assert.match(page.content,/data-exam-selector/);assert.match(page.content,/data-prep-planner/);
 assert.ok(page.scripts.includes('/js/exam-selection.js'));assert.ok(page.scripts.includes('/js/preparation-planner.js'));
});

test('top-level general hub uses a clean heading, five-row previews and six authority links',()=>{
 const html=generalExamHub();assert.doesNotMatch(html,/class="breadcrumbs"|BioSins \/ General competitive exams/);
 assert.equal((html.match(/data-preview-limit="5"/g)||[]).length,2);
 assert.equal((html.match(/class="general-official-link"/g)||[]).length,6);
 for(const domain of ['ssc.gov.in','cetonline.karnataka.gov.in','kpsc.karnataka.gov.in','www.ibps.in','rrb.indianrailways.gov.in','www.upsc.gov.in'])assert.ok(html.includes('https://'+domain+'/'),domain);
 const p=makePages().find(p=>p.path===generalHubPath+'recruitment/');assert.match(p.content,/class="breadcrumbs breadcrumb-back"/);assert.doesNotMatch(p.content,/BioSins \/ General exam preparation|Choose your recruitment group|Exam dates can change/);
 const output=shell(p);assert.equal((output.match(/class="studio-recruitment-group-artwork"/g)||[]).length,5);
});
