import test from 'node:test';
import assert from 'node:assert/strict';
import {addCurrentAffairsPages,currentAffairsRoot} from '../components/current-affairs.mjs';
import {makeGeneralStudyPages} from '../components/general-study.mjs';
test('yearly CA routes are unique and integrated',()=>{const pages=makeGeneralStudyPages();const root=currentAffairsRoot+'yearly/2026/';const paths=pages.map(p=>p.path);for(const route of [currentAffairsRoot,currentAffairsRoot+'yearly/',root,root+'timeline/',root+'pointers/',root+'practice/',root+'union-budget-2026-27/',root+'india-ai-impact-summit/']){assert.equal(paths.filter(p=>p===route).length,1,route);assert.ok(pages.find(p=>p.path===route).styles.includes('/css/current-affairs.css'));}assert.ok(pages.find(p=>p.path===currentAffairsRoot.replace('current-affairs/','')).content.includes(currentAffairsRoot));});
test('study views share original story facts and practice is separate',()=>{const pages=new Map();addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);const root=currentAffairsRoot+'yearly/2026/';assert.match(pages.get(root+'pointers/'),/12.22 lakh crore/);assert.match(pages.get(root+'practice/'),/Reveal answer/);assert.doesNotMatch(pages.get(root+'union-budget-2026-27/'),/Reveal answer/);assert.match(pages.get(root+'india-ai-impact-summit/'),/GODL-India/);});

test('January and February stories have distinct visuals and chronological navigation',()=>{const pages=new Map();addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);const root=currentAffairsRoot+'yearly/2026/';const timeline=pages.get(root+'timeline/');assert.ok(timeline.indexOf('12 January 2026')<timeline.indexOf('26 January 2026'));assert.ok(timeline.indexOf('30 January 2026')<timeline.indexOf('1 February 2026'));for(const id of ['republic-day-2026','india-eu-trade-agreement','economic-survey-2025-26','ramsar-january-additions','pslv-c62-eos-n1'])assert.ok(pages.has(root+id+'/'));assert.match(pages.get(root+'republic-day-2026/'),/Kartavya Path/);assert.match(pages.get(root+'india-eu-trade-agreement/'),/CC BY 4.0/);assert.match(pages.get(root+'economic-survey-2025-26/'),/January 2026 Economic Survey estimates/);assert.match(pages.get(root+'pslv-c62-eos-n1/'),/unsuccessful/);assert.match(pages.get(root+'topics/economy/'),/Economic Survey/);assert.doesNotMatch(pages.get(root+'topics/economy/').replace(/<script type="application\/json" data-ca-manifest>[\s\S]*?<\/script>/g,''),/Ramsar wetlands/);});

test('expanded batch has standalone explainers, visuals and separate recall',()=>{const pages=new Map();addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);const root=currentAffairsRoot+'yearly/2026/';for(const id of ['biopharma-shakti','semicon-2','national-science-day','t20-world-cup-2026','isro-aiims-space-medicine','academy-awards-2026','world-tb-day-2026','wto-mc14','world-health-day-2026','gaganyaan-iadt02']){const body=pages.get(root+id+'/');assert.ok(body,id);assert.match(body,/ca-concept-steps/);assert.doesNotMatch(body,/Reveal answer/);}assert.match(pages.get(root+'topics/sports/'),/T20 World Cup/);assert.match(pages.get(root+'timeline/'),/July/);});


test('verified milestone lessons are discoverable by month, topic and separate practice',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 const ids=['piprahwa-relics-exposition','export-preparedness-index-2024','kavach-rail-safety-january','pm-rahat-2026','india-oman-cepa-entry-into-force','fifa-world-cup-2026'];
 for(const id of ids){
   const body=pages.get(root+id+'/');
   assert.ok(body,id);
   assert.match(body,/ca-concept-steps/);
   assert.doesNotMatch(body,/Reveal answer/);
   assert.match(pages.get(root+'pointers/'),new RegExp(id));
 }
 assert.match(pages.get(root+'months/january/'),/14 January 2026/);
 assert.match(pages.get(root+'months/january/'),/30 January 2026/);
 assert.match(pages.get(root+'kavach-rail-safety-january/'),/472\.3 route km/);
 assert.match(pages.get(root+'months/june/'),/1 June 2026/);
 assert.match(pages.get(root+'topics/sports/'),/fifa-world-cup-2026/);
 assert.match(pages.get(root+'practice/'),/Spain/);
 assert.match(pages.get(root+'timeline/'),/19 July 2026/);
});


test('December 2025 lookback is distinct from December 2026 and precedes January',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,{title,body}),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 const december=pages.get(root+'months/december-2025/');
 assert.equal(december.title,'December 2025');
 for(const id of ['operation-sagar-bandhu','subansiri-unit2-inauguration','rashtriya-vigyan-puraskar-2025','santhali-constitution-release']){
  assert.ok(pages.has(root+id+'/'),id);
  assert.match(december.body,new RegExp(id));
 }
 assert.match(pages.get(root+'santhali-constitution-release/').body,/25 December 2025/);
 const timeline=pages.get(root+'timeline/').body;
 assert.ok(timeline.indexOf('25 December 2025')<timeline.indexOf('3 January 2026'));
 assert.match(pages.get(root+'months/march/').body,/khelo-india-tribal-games-2026/);
 assert.match(pages.get(root+'practice/').body,/Ol Chiki/);
});


test('third audit batch includes distinct dated milestones, category rankings and month routes',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 const ids=['padma-awards-2026','australian-open-2026','winter-olympics-2026','ramsar-surha-tal-100','ramsar-glaw-lake-101','ramsar-october-103','nvs03-launch','dakar-youth-olympics','cop31-antalya','swachh-survekshan-2025-26','cosmos-mysuru-planetarium'];
 for(const id of ids){
  const body=pages.get(root+id+'/');
  assert.ok(body,id);
  assert.match(body,/ca-concept-steps/);
  assert.doesNotMatch(body,/Reveal answer/);
  assert.match(pages.get(root+'pointers/'),new RegExp(id));
 }
 const timeline=pages.get(root+'timeline/');
 assert.ok(timeline.indexOf('5 June 2026')<timeline.indexOf('3 August 2026'));
 assert.ok(timeline.indexOf('3 August 2026')<timeline.indexOf('15 October 2026'));
 assert.match(pages.get(root+'nvs03-launch/'),/3 December 2026/);
 assert.match(pages.get(root+'swachh-survekshan-2025-26/'),/Super Swachh League: Navi Mumbai/);
 assert.match(pages.get(root+'swachh-survekshan-2025-26/'),/Million-plus category: Visakhapatnam/);
 assert.match(pages.get(root+'cop31-antalya/'),/22 November 2026/);
 assert.match(pages.get(root+'months/november/'),/cosmos-mysuru-planetarium/);
 assert.match(pages.get(root+'practice/'),/Elena Rybakina|Carlos Alcaraz/);
});


test('fourth audit batch distinguishes historical survey estimates, rebasing and budget proposals',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 for(const id of ['survey-external-trade-2025-26','survey-msme-2025-26','survey-employment-2025-26','budget-2026-rail-corridors','budget-infrastructure-risk-guarantee','gdp-base-year-2022-23','survey-fiscal-strategy-2025-26','gdp-q2-fy27']){
  const body=pages.get(root+id+'/');
  assert.ok(body,id);
  assert.match(body,/ca-concept-steps/);
  assert.doesNotMatch(body,/Reveal answer/);
  assert.match(pages.get(root+'pointers/'),new RegExp(id));
  assert.match(pages.get(root+'topics/economy/'),new RegExp(id));
 }
 assert.match(pages.get(root+'gdp-base-year-2022-23/'),/7\.6%/);
 assert.match(pages.get(root+'gdp-q2-fy27/'),/7\.9%/);
 assert.match(pages.get(root+'budget-2026-rail-corridors/'),/proposed/);
 assert.match(pages.get(root+'months/november/'),/gdp-q2-fy27/);
});


test('fifth audit batch distinguishes indices, release vintages and UN observances',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 for(const id of ['cpi-rebasing-2024','wpi-ppi-rebasing-2022-23','iip-rebasing-2022-23','survey-pli-2025-26','survey-banking-npa-2025-26','survey-inflation-2025-26','human-development-report-2026','corruption-perceptions-index-2025','world-wetlands-day-2026','un-international-years-2026']){
  const body=pages.get(root+id+'/');
  assert.ok(body,id);
  assert.match(body,/ca-concept-steps/);
  assert.doesNotMatch(body,/Reveal answer/);
  assert.match(pages.get(root+'pointers/'),new RegExp(id));
 }
 assert.match(pages.get(root+'cpi-rebasing-2024/'),/2024=100/);
 assert.match(pages.get(root+'iip-rebasing-2022-23/'),/superseded/);
 assert.match(pages.get(root+'human-development-report-2026/'),/India rank 127; HDI 0\.700/);
 assert.match(pages.get(root+'un-international-years-2026/'),/International Year of Volunteers for Sustainable Development/);
 assert.match(pages.get(root+'months/december/'),/human-development-report-2026/);
 assert.match(pages.get(root+'topics/reports-indices/'),/corruption-perceptions-index-2025/);
 assert.match(pages.get(root+'practice/'),/Mining, manufacturing and electricity/);
});


test('annual index reports include verified edition ranks and chronological routes',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 for(const id of ['global-innovation-index-2026','global-gender-gap-report-2026','asia-power-index-2026']){
  assert.ok(pages.get(root+id+'/'),id);
  assert.match(pages.get(root+'topics/reports-indices/'),new RegExp(id));
  assert.match(pages.get(root+id+'/'),/ca-concept-steps/);
 }
 assert.match(pages.get(root+'global-innovation-index-2026/'),/38th among 139/);
 assert.match(pages.get(root+'global-gender-gap-report-2026/'),/131st/);
 assert.match(pages.get(root+'asia-power-index-2026/'),/40\.5/);
});


test('sixth audit batch connects summits, defence events and climate indices without conflating periods',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 for(const id of ['brics-summit-new-delhi','asean-india-summit-manila','east-asia-summit-2026','surya-kiran-xx','harimau-shakti-vi','sea-vigil-26','ccpi-2027','climate-risk-index-2027','g20-miami-2026']){
  assert.ok(pages.get(root+id+'/'),id);
  assert.match(pages.get(root+id+'/'),/ca-concept-steps/);
  assert.match(pages.get(root+'pointers/'),new RegExp(id));
 }
 assert.match(pages.get(root+'climate-risk-index-2027/'),/1996–2025/);
 assert.match(pages.get(root+'ccpi-2027/'),/28/);
 assert.match(pages.get(root+'g20-miami-2026/'),/not any unverified final outcomes/);
 assert.match(pages.get(root+'topics/defence-security/'),/surya-kiran-xx/);
 assert.match(pages.get(root+'months/december/'),/g20-miami-2026/);
});


test('observance reference separates recurring dates from event timeline and links to annual lessons',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 const calendar=pages.get(root+'calendar/');
 assert.ok(calendar);
 assert.equal((calendar.match(/class="ca-calendar-row"/g)||[]).length,49);
 assert.equal((calendar.match(/class="ca-calendar-month"/g)||[]).length,12);
 assert.match(calendar,/2026-01-12/);
 assert.match(calendar,/2026-08-12/);
 assert.match(calendar,/National Youth Day/);
 assert.match(calendar,/International Youth Day/);
 assert.match(calendar,/world-environment-day-2026/);
 assert.match(calendar,/https:\/\/www\.who\.int\/campaigns/);
 assert.match(pages.get(root),/calendar\/"/);
 assert.match(pages.get(root+'world-environment-day-2026/'),/Azerbaijan/);
 assert.match(pages.get(root+'national-voters-day-2026/'),/My India, My Vote/);
 assert.match(pages.get(root+'national-handloom-day-2026/'),/2019–20/);
 assert.doesNotMatch(pages.get(root+'timeline/'),/World Braille Day/);
 for(const id of ['national-voters-day-2026','national-youth-day-2026','world-water-day-2026','world-malaria-day-2026','world-no-tobacco-day-2026','world-environment-day-2026','world-blood-donor-day-2026','world-hepatitis-day-2026','national-handloom-day-2026','international-literacy-day-2026']){
  assert.ok(pages.get(root+id+'/'),id);
  assert.match(pages.get(root+id+'/'),/ca-concept-steps/);
  assert.match(pages.get(root+'topics/important-days/'),new RegExp(id));
 }
});


test('CA landing is a study index, not a chronological article feed',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 const home=pages.get(root);
 assert.match(home,/Study by subject/);
 assert.match(home,/Study by month/);
 assert.match(home,/Quick revision/);
 assert.match(home,/class="ca-subject-list"/);
 assert.match(home,/class="ca-month-grid"/);
 assert.doesNotMatch(home,/class="ca-story-link"/);
 assert.doesNotMatch(home.replace(/<script type="application\/json" data-ca-manifest>[\s\S]*?<\/script>/g,''),/Operation Sagar Bandhu/);
 assert.match(home,/topics\/environment-ecology\//);
 assert.doesNotMatch(home,/topics\/planet-environment\//);
 assert.ok(pages.has(root+'topics/planet-environment/'));
 const economy=pages.get(root+'topics/economy/');
 assert.match(economy,/class="ca-contents"/);
 assert.match(economy,/class="ca-note"/);
 assert.match(economy,/12.22 lakh crore/);
 assert.match(economy,/Understand the topic/);
 assert.doesNotMatch(economy,/Reveal answer/);
 assert.match(pages.get(root+'months/january/'),/class="ca-facts"/);
 assert.match(pages.get(root+'topics/environment-ecology/'),/ramsar-january-additions/);
 assert.match(pages.get(root+'pointers/'),/class="ca-review-group"/);
 assert.match(pages.get(root+'practice/'),/class="ca-question"/);
 assert.match(pages.get(root+'practice/'),/Reveal answer/);
 assert.match(pages.get(root+'timeline/'),/class="ca-story-link"/);
});

test('interactive CA tools are scoped to the library and keep static learning content',()=>{
 const pages=makeGeneralStudyPages();
 const root=currentAffairsRoot+'yearly/2026/';
 const get=path=>pages.find(p=>p.path===path);
 const home=get(root).content;
 const raw=home.match(/<script type="application\/json" data-ca-manifest>([\s\S]*?)<\/script>/)[1];
 const manifest=JSON.parse(raw);
 assert.ok(manifest.length>=79);
 assert.equal(new Set(manifest.map(t=>t.id)).size,manifest.length);
 assert.ok(manifest.every(t=>t.url===root+t.id+'/'&&t.facts.length&&t.question&&t.answer&&t.subject));
 assert.match(home,/id="ca-find-input"/);
 assert.match(home,/data-ca-progress/);
 assert.ok(get(root).scripts.includes('/js/current-affairs-study.js'));
 assert.ok(!get(currentAffairsRoot.replace('current-affairs/','')).scripts.includes('/js/current-affairs-study.js'));
 assert.match(get(root+'topics/economy/').content,/data-ca-action="learned"/);
 assert.match(get(root+'topics/economy/').content,/data-ca-action="save"/);
 assert.match(get(root+'topics/economy/').content,/ca-status-filter/);
 assert.match(get(root+'saved/').content,/data-ca-saved/);
 assert.match(get(root+'practice/').content,/data-ca-session-subject/);
 assert.match(get(root+'practice/').content,/data-ca-start/);
 assert.match(get(root+'practice/').content,/Reveal answer/);
});


test('real photographs and diagrams are visible in subject notes and visual revision',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 const visuals=pages.get(root+'visuals/');
 assert.equal((visuals.match(/class="ca-visual-item"/g)||[]).length,58);
 assert.equal((visuals.match(/class="ca-photo"/g)||[]).length,43);
 assert.match(visuals,/archival photograph, not the 2025 inauguration/);
 assert.match(visuals,/not the IADT-02 event/);
 assert.match(visuals,/CC BY-SA 4.0/);
 assert.match(pages.get(root+'topics/economy/'),/class="ca-study-media"/);
 assert.match(pages.get(root+'topics/important-days/'),/Anopheles_stephensi.jpeg/);
 assert.match(pages.get(root+'gaganyaan-iadt02/'),/Indian Space Research Organisation/);
 assert.match(pages.get(root),/visuals\//);
});


test('exam tracks, atlas and new verified material connect to Study and Practice',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const base=currentAffairsRoot+'yearly/2026/';
 const home=pages.get(base), manifest=JSON.parse(home.match(/data-ca-manifest>([^<]+)<[/]script>/)[1]);
 assert.equal(manifest.length,105);
 assert.equal(new Set(manifest.map(m=>m.id)).size,manifest.length);
 for(const track of ['ssc','upsc','banking']){
  assert.match(home,new RegExp('exams/'+track+'/'));
  assert.ok(pages.get(base+'exams/'+track+'/').includes('practice/?exam='+track));
 }
 const bank=pages.get(base+'exams/banking/').split('<script')[0];
 assert.match(bank,/Digital Payments Index/);
 assert.match(bank,/December RBI monetary policy decision/);
 assert.doesNotMatch(bank,/Dakar 2026 Youth Olympic Games/);
 const atlas=pages.get(base+'atlas/');
 assert.match(atlas,/Natural Earth, public domain/);
 assert.equal((atlas.match(/id="ca-place-/g)||[]).length,17);
 for(const id of ['cop31-antalya','wto-mc14','australian-open-2026'])assert.ok(atlas.includes(base+id+'/'));
 const charts=pages.get(base+'rbi-digital-payments-index-march-2026/');
 assert.match(charts,/536.85/);assert.match(charts,/index points, not percentages/);
 assert.match(charts,/role="img"/);assert.equal((charts.match(/ca-graphic-watermark/g)||[]).length,15);
 assert.match(pages.get(base+'padma-awards-2026/'),/Enlarge image/);
});


test('the next edition keeps dates and separately verified media precise',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const base=currentAffairsRoot+'yearly/2026/';
 for(const id of ['asian-games-aichi-nagoya-2026','shilp-guru-handicrafts-awards-2025','unesco-henna-india-2026','india-bbnj-ratification-2026','panchayat-advancement-index-3-2026','bangkok-space-applications-declaration-2026','adb-india-state-projects-december-2026','india-myanmar-coastal-shipping-2026'])assert.ok(pages.has(base+id+'/'),id);
 assert.match(pages.get(base+'asian-games-aichi-nagoya-2026/'),/21 gold, 27 silver and 37 bronze/);
 assert.match(pages.get(base+'shilp-guru-handicrafts-awards-2025/'),/11 December 2026/);
 assert.match(pages.get(base+'india-bbnj-ratification-2026/'),/3 January 2027/);
 assert.match(pages.get(base+'india-bbnj-ratification-2026/'),/the site is not shown as an area beyond national jurisdiction/);
 assert.match(pages.get(base+'adb-india-state-projects-december-2026/'),/Illustrative; not identified as an ADB project site/);
 assert.match(pages.get(base+'atlas/'),/Nagoya, Japan/);
});

test('December follow-up links fresh topics to exam tracks and distinguishes legal milestones',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 for(const id of ["services-sector-conclave-2026","heritage-public-private-partnerships-2026","india-uk-economic-financial-dialogue-2026","delimitation-laws-2026","national-energy-conservation-day-2026"])assert.ok(pages.has(root+id+'/'),id);
 assert.match(pages.get(root+'exams/banking/'),/india-uk-economic-financial-dialogue-2026/);
 assert.match(pages.get(root+'exams/ssc/'),/national-energy-conservation-day-2026/);
 const law=pages.get(root+'delimitation-laws-2026/');
 assert.match(law,/107th Amendment/);
 assert.match(law,/constitutional maxima/);
 assert.match(law,/egazette.gov.in/);
 assert.match(pages.get(root+'visuals/'),/When does the reservation provision apply/);
});

test('the original 3D model is discoverable and distinct from event photographs',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const base=currentAffairsRoot+'yearly/2026/';
 assert.match(pages.get(base+'visuals/'),/data-ca-media-card="render"/);
 assert.match(pages.get(base+'national-energy-conservation-day-2026/'),/led-incandescent-comparison[.]svg/);
 const wetland=pages.get(base+'ramsar-surha-tal-100/');
 assert.match(wetland,/wetland-cross-section[.]svg/);
 assert.match(wetland,/not a photograph or a reconstruction of Surha Tal/);
 const heritage=pages.get(base+'heritage-public-private-partnerships-2026/');
 assert.match(heritage,/CC BY-SA 4.0/);
 assert.match(heritage,/Who does what under the Heritage PPP policy/);
});

test('expanded photo coverage includes distinct licensed sources and preserves teaching diagrams',()=>{
 const pages=new Map();
 addCurrentAffairsPages((path,title,desc,crumbs,body)=>pages.set(path,body),[]);
 const root=currentAffairsRoot+'yearly/2026/';
 const visuals=pages.get(root+'visuals/');
 const imageSources=[...visuals.matchAll(/class="ca-photo"><a [^>]+><img src="([^"]+)"/g)].map(x=>x[1]);
 assert.equal(imageSources.length,43);
 assert.equal(new Set(imageSources).size,43);
 for(const id of ["brics-summit-new-delhi","budget-2026-rail-corridors","delimitation-laws-2026","g20-miami-2026","kavach-rail-safety-january","national-voters-day-2026","nvs03-launch","pslv-c62-eos-n1","rbi-december-mpc-2026","sebi-mutual-fund-regulations-2026","shilp-guru-handicrafts-awards-2025","cosmos-mysuru-planetarium","asean-india-summit-manila","east-asia-summit-2026","rashtriya-vigyan-puraskar-2025"]){
  const study=pages.get(root+id+'/');
  assert.match(study,/class="ca-photo"/,id);
  assert.match(study,/Photograph:/,id);
  assert.match(study,/Enlarge image:/,id);
 }
 assert.match(pages.get(root+'pslv-c62-eos-n1/'),/not the actual flight path/);
 assert.match(pages.get(root+'rbi-december-mpc-2026/'),/The December policy rate decision/);
 assert.match(pages.get(root+'budget-2026-rail-corridors/'),/not one of the seven links/);
 assert.match(pages.get(root+'delimitation-laws-2026/'),/Not a photograph of the December 2026 proceedings/);
});
