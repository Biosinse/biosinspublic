import {karnatakaPapers} from '../data/karnataka-past-papers.mjs';
import {kannadaPracticeRecords} from '../data/kannada-practice-bank.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {makeGeneralExamPages,generalCatalogueSection,focusWindow,focusExams,recruitmentGroups,recruitmentSubgroups,stateExamRequestEmail} from '../components/general-exams.mjs';
import {makePages} from '../components/pages.mjs';
import {makeSharedSubjectPages} from '../components/shared-subjects.mjs';
const bankContent=slug=>makeSharedSubjectPages().find(p=>p.path==='/subjects/general-kannada/reference/'+slug+'/').content;
import {states,kannadaChapters,groups,root,stateExamNames,catalogueEntryCount} from '../data/general-exams.mjs';
test('general exam routes are unique, scoped, registered and internally linked',()=>{
 const pages=makeGeneralExamPages(), all=makePages(), routes=new Set(all.map(p=>p.path));
 assert.equal(routes.size,all.length);
 assert.ok(routes.has(root));
 assert.equal(pages.length,108+3*karnatakaPapers.length+Object.values(recruitmentSubgroups).reduce((n,v)=>n+v.length,0));
 for(const p of pages){
   assert.ok(p.path.startsWith(root));
   assert.ok(routes.has(p.path));
   for(const [,link] of p.content.matchAll(/href="(\/exams\/general\/[^"]*)"/g)) assert.ok(routes.has(link),link);
   assert.ok(p.styles.includes('/css/general-exams.css')||(/\/previous-year-papers\/[^/]+\/(view|attend)\/$/.test(p.path)&&p.styles.includes('/css/past-paper.css')));
   assert.equal(p.indexable,/\/(alphabet|sandhi|samasa|tadbhava-tatsama|nouns|pronouns|verbs|adjectives|gender|number|case-suffixes|tenses|indeclinables|synonyms|antonyms|multiple-meanings|idioms|proverbs|figures-of-speech|prosody|sentence-correction|spelling|kannada-literature|authors-and-works|literary-awards|comprehension)\/$/.test(p.path));
 }
 for(const [,link] of generalCatalogueSection().matchAll(/href="(\/exams\/general\/[^"]*)"/g)) assert.ok(routes.has(link),link);
});
test('all states and territories are represented and Kannada outline is ordered',()=>{
 assert.equal(states.length,36);
 assert.equal(states.filter(s=>s.kind==='State').length,28);
 assert.equal(new Set(states.map(s=>s.slug)).size,36);
 assert.equal(groups.length,10);
 assert.equal(Object.keys(stateExamNames).length,36);
 assert.ok(states.every(s=>stateExamNames[s.title]?.length));
 assert.equal(catalogueEntryCount,808);
 assert.equal(kannadaChapters.length,26);
 assert.deepEqual(kannadaChapters.map(c=>c.number),Array.from({length:26},(_,i)=>i+1));
 assert.equal(kannadaChapters[0].status,'available');
 assert.ok(kannadaChapters.every(c=>c.status==='available'&&c.slug));
});
test('each state and category family has a browseable directory',()=>{
 const routes=new Set(makeGeneralExamPages().map(p=>p.path));
 for(const s of states) assert.ok(routes.has(root+'state/'+s.slug+'/'));
 for(const g of groups) for(const f of g.families) assert.ok(routes.has(root+g.slug+'/'+f.slug+'/'));
});

import {vowels,vargas,ungrouped,quiz,combine,scoreQuiz} from '../data/kannada-alphabet.mjs';
test('Kannada alphabet inventory and original quiz',()=>{assert.equal(vowels.length,13);assert.equal(vargas.length,5);assert.equal(vargas.flatMap(v=>v[3].split(' ')).length,25);assert.equal(ungrouped.length,9);assert.equal(quiz.length,30);assert.ok(quiz.every(q=>q.options.length===4&&q.a>=0&&q.a<4&&q.why));assert.equal(combine('ಕ','ೀ'),'ಕೀ');assert.deepEqual(scoreQuiz(quiz.map(q=>q.a)),{correct:30,wrong:0,skipped:0,score:30});assert.deepEqual(scoreQuiz([]),{correct:0,wrong:0,skipped:30,score:0});assert.equal(scoreQuiz(quiz.map(q=>(q.a+1)%4)).score,-7.5);});

import {kannadaSections,expansions,uiKn,whyKn,articulationKn} from '../data/kannada-localisation.mjs';
import {kannadaAlphabetBody} from '../components/kannada-alphabet.mjs';
test('Kannada localisation has complete 22-section translations and expanded concepts',()=>{
 assert.equal(kannadaSections.length,22);assert.equal(expansions.length,22);
 assert.equal(whyKn.length,30);assert.equal(articulationKn.length,5);
 for(const [id,title,body] of kannadaSections){assert.doesNotMatch(title,/[A-Za-z]/,id);for(const line of body.split('\n'))if(!line.startsWith('@'))assert.doesNotMatch(line,/[A-Za-z]/,id+' '+line);}
 assert.ok(expansions.every(([kn,en])=>kn.length>100&&en.length>100));
 const html=kannadaAlphabetBody();
 assert.match(html,/data-ka-mode="kn"/);assert.match(html,/data-ka-mode="bilingual"/);
 assert.doesNotMatch(html,/id="ge-quiz"/);assert.match(html,/data-kp-chapter-link href="\/subjects\/general-kannada\/practice\/\?topic=alphabet"/);
 assert.equal((html.match(/id="ge-kag-series"/g)||[]).length,1);
 assert.equal((html.match(/data-ge-check="/g)||[]).length,14);
 assert.match(html,/class="ka-kannada" lang="kn" hidden/);
});

test('simple Kannada preserves study content and exam facts',()=>{
 assert.match(expansions[3][0],/ಅ ಸ್ವರಕ್ಕಿಂತ ಆ ಸ್ವರವನ್ನು ಉಚ್ಚರಿಸಲು ಹೆಚ್ಚು ಸಮಯ ಬೇಕಾಗುತ್ತದೆ/);
 assert.match(expansions[13][0],/ಕಾ, ಇ ಸ್ವರವನ್ನು ಸೇರಿಸಿದರೆ ಕಿ/);
 assert.match(expansions[14][0],/ಕ್ \+ ಕ = ಕ್ಕ/);
 assert.match(kannadaSections.find(s=>s[0]==='kagunita')[2],/34 × 15 = 510/);
 assert.equal(whyKn.length,quiz.length);
 assert.ok(expansions.every(([kn,en])=>!/[A-Za-z]/.test(kn)&&/[A-Za-z]/.test(en)));
});

import {grammarChapters} from '../data/kannada-grammar.mjs';
import {grammarBody} from '../components/kannada-grammar.mjs';
test('Kannada grammar chapters retain complete lessons and original quizzes',()=>{
 assert.deepEqual(grammarChapters.map(c=>c.number),[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26]);
 const expectedCounts={"sandhi":[12,8,0],"samasa":[12,8,3],"tadbhava-tatsama":[12,7,4],"nouns":[24,11,4],"pronouns":[28,8,5],"verbs":[28,8,5],"adjectives":[28,8,5],"gender":[28,7,5],"number":[28,7,5],"case-suffixes":[28,8,5],"tenses":[28,7,5],"indeclinables":[28,7,5],"synonyms":[28,5,5],"antonyms":[28,5,5],"multiple-meanings":[28,5,5],"idioms":[28,5,5],"proverbs":[28,5,5],"figures-of-speech":[28,8,5],"prosody":[28,8,5],"sentence-correction":[28,8,5],"spelling":[28,8,5],"kannada-literature":[28,8,5],"authors-and-works":[28,8,5],"literary-awards":[28,8,5],"comprehension":[28,8,5]};
 assert.deepEqual(Object.fromEntries(grammarChapters.map(c=>[c.slug,[c.quiz.length,c.sections.length,c.sections.flatMap(s=>s.answers).length]])),expectedCounts);
 assert.equal(grammarChapters.find(c=>c.slug==='tadbhava-tatsama').sections.flatMap(s=>s.pairs).length,24);
 for(const c of grammarChapters){
  assert.ok(c.quiz.every(q=>q.options.length===4&&q.a>=0&&q.a<4&&q.why&&q.english));
  const html=grammarBody(c,root+'state/karnataka/fda-sda/paper-2/kannada/',grammarChapters);
  assert.doesNotMatch(html,/data-kg-question/);assert.ok(html.includes('/subjects/general-kannada/practice/?topic='+c.slug));assert.equal(kannadaPracticeRecords.filter(q=>q.topic===c.slug).length,c.quiz.length);
  assert.match(html,/data-kg-mode="kn"/);assert.match(html,/data-kg-mode="bilingual"/);
  assert.equal((html.match(/data-kg-pair data-first=/g)||[]).length,c.slug==='tadbhava-tatsama'?24:0);
 }
});

test('numbered alphabet legends stay in native HTML and existing controls remain available',()=>{
 const html=kannadaAlphabetBody();
 assert.match(html,/ಉಚ್ಚಾರಣಾ ಸ್ಥಾನಗಳು/);
 assert.match(html,/ka-legend-en/);
 assert.match(html,/ಮೂರು ಅಥವಾ ಹೆಚ್ಚು ಮಾತ್ರೆಗಳು/);
 assert.equal((html.match(/data-ge-art="/g)||[]).length,5);
 assert.doesNotMatch(html,/data-ge-explanation="/);assert.equal(kannadaPracticeRecords.filter(q=>q.topic==='alphabet').length,30);
});
test('grammar chapters reuse alphabet square tiles and preserve bilingual content',()=>{
 for(const c of grammarChapters){
  const html=grammarBody(c,root+'state/karnataka/fda-sda/paper-2/kannada/',grammarChapters);
  assert.match(html,/kg-category-tiles/);
  assert.match(html,/ಕನ್ನಡ \+ ಇಂಗ್ಲಿಷ್/);
  assert.ok(c.sections.every(s=>s.english.length>100));
 }
});

test('focus catalogue contains only selected examination stages inside the agreed window and hides inactive directories',()=>{
 const pages=makeGeneralExamPages();const get=slug=>pages.find(p=>p.path===root+slug+'/');
 assert.equal(focusWindow.through,'2027-08-31');assert.equal(focusWindow.from,'2026-12-03');
 assert.equal(focusExams.length,22);assert.equal(new Set(focusExams.map(e=>e.title)).size,22);
 for(const e of focusExams){assert.ok(e.start>=focusWindow.from&&e.end<=focusWindow.through,e.title);assert.ok(e.start<=e.end);assert.match(e.source,/^https:\/\//);assert.ok(e.status&&e.dates);}
 for(const category of ['entrance','eligibility']){const page=get(category);assert.ok(page.focusDirectory);assert.equal((page.content.match(/class="directory-card"/g)||[]).length,3);assert.doesNotMatch(page.content,/ge-focus-card/);}
 for(const slug of ['state/bihar','judiciary','central/insurance','technical/psu-recruitment']){const p=get(slug);assert.ok(p.libraryHidden);assert.equal(p.indexable,false);assert.doesNotMatch(p.content,/ge-entry-list|ge-focus-card/);}
 assert.match(get('state/karnataka').content,/KEA FDA &amp; SDA 2026/);assert.match(get('state/karnataka/fda-sda/paper-2/kannada/alphabet').content,/ವರ್ಣಮಾಲೆ/);
});

test('recruitment opens five prioritised group cards and preserves archived dated exam records',()=>{
 const pages=makeGeneralExamPages();const get=slug=>pages.find(p=>p.path===root+slug+'/');
 const recruitment=get('recruitment');
 assert.ok(recruitment.focusDirectory);
 assert.equal((recruitment.content.match(/class="directory-card ge-category-card"/g)||[]).length,5);
 assert.doesNotMatch(recruitment.content,/class="directory-card ge-focus-card"/);
 assert.deepEqual(recruitmentGroups.map(g=>g.title),['SSC','State Recruitment','Banking & Insurance','Railways','UPSC — Prelims']);
 const entries=focusExams.filter(e=>e.category==='recruitment'&&e.route!=='central/government-organisations');
 assert.deepEqual(recruitmentSubgroups['central/government-organisations'].map(s=>s[0]),['epfo','esic','fci','ib','isro-admin'],'archived recruiting-body definitions retained');
 assert.doesNotMatch(recruitment.content,/Other Central Recruitment|href="[^" ]*central\/government-organisations\//);
 for(const e of entries)assert.ok(recruitmentGroups.filter(g=>g.matches(e)).length<=1,e.title);
 for(const g of recruitmentGroups){
  assert.ok(recruitment.content.includes('href="'+root+g.slug+'/"'),g.title);
  const p=get(g.slug);assert.ok(p,g.title);
  assert.ok(p.content.includes('href="'+root+'recruitment/"'),g.title);
 }
 for(const [group,subgroups] of Object.entries(recruitmentSubgroups)){
  const parent=get(group);
  assert.doesNotMatch(parent.content,/class="directory-card ge-focus-card"/);
  for(const [slug,title,description,pattern] of subgroups){
   const route=group+'/'+slug;
   assert.ok(parent.content.includes('href="'+root+route+'/"'),route);
   const child=get(route);
   assert.equal(child.title,title);
   const matching=entries.filter(e=>pattern.test(e.title));
   assert.equal((child.content.match(/class="directory-card ge-focus-card"/g)||[]).length,matching.length,title);
   if(!matching.length)assert.match(child.content,/Schedule not verified/);
   assert.match(child.content,/href="\/exams\/english-practice\/"/);
  }
 }
 assert.match(get('central/upsc').content,/UPSC Civil Services 2027 · Prelims/);
 assert.match(get('central/upsc').content,/CSAT · Paper II/);
 assert.doesNotMatch(get('central/upsc').content,/UPSC NDA|UPSC Engineering Services|Forest Service|mains/i);
 assert.doesNotMatch(get('central/upsc').content,/SSC CHSL|IBPS CSA/);
 assert.match(get('central/ssc/chsl').content,/SSC CHSL 2026/);
 assert.match(get('central/banking/ibps').content,/IBPS CSA/);
 assert.match(get('central/banking/ibps-rrb').content,/IBPS RRB Office Assistant/);
 assert.match(get('state/karnataka').content,/KEA FDA &amp; SDA 2026/);
 const state=get('state').content;
 assert.ok(state.includes('href="'+root+'state/karnataka/"'));
 assert.doesNotMatch(state,/href="[^"]*state\/(bihar|tamil-nadu|kerala)\//);
 assert.match(state,/Want your state’s exam on BioSins/);
 if(stateExamRequestEmail)assert.ok(state.includes('mailto:'+stateExamRequestEmail));
 else {assert.match(state,/Email requests are not open yet/);assert.doesNotMatch(state,/mailto:/);}
});

test('noun lesson has 9 categories, 24 original questions, native tables and dynamic progress',()=>{
 const c=grammarChapters.find(c=>c.slug==='nouns');
 assert.equal(c.categories.length,9);
 assert.equal(c.quiz.length,24);
 assert.equal(c.sections.length,11);
 assert.equal(c.sections.flatMap(s=>s.checks).length,5);
 const html=grammarBody(c,root+'state/karnataka/fda-sda/paper-2/kannada/',grammarChapters);
 assert.match(html,/data-kp-chapter-link/);
 assert.match(html,/kg-compass/);
 assert.match(html,/ನಾಮಪ್ರಕೃತಿ/);
 assert.doesNotMatch(html,/data-kg-question/);assert.equal(kannadaPracticeRecords.filter(q=>q.topic==='nouns').length,24);
 assert.ok(c.refs.every(r=>r.url.startsWith('https://')));
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,24);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('pronoun lesson is linked from the directory and nouns, with native legend and 28 scored questions',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='pronouns');
 assert.ok(content('').includes('href="'+base+'pronouns/"'));
 assert.match(content('pronouns/'),/data-kg-visual="roles"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 assert.equal(c.sections.flatMap(s=>s.answers).length,5);
});

test('verb lesson has original balanced practice, native illustration legend, and matching adjacent links',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='verbs');
 assert.ok(content('').includes('href="'+base+'verbs/"'));
 assert.match(content('verbs/'),/data-kg-visual="verb-roles"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('adjective lesson preserves bilingual practice, an HTML legend and adjacent live navigation',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='adjectives');
 assert.ok(content('').includes('href="'+base+'adjectives/"'));
 assert.match(content('adjectives/'),/data-kg-visual="adjective-scene"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('gender lesson publishes all agreement patterns and navigates from adjectives',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='gender');
 assert.ok(content('').includes('href="'+base+'gender/"'));
 assert.match(content('gender/'),/data-kg-visual="gender-agreement"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('number lesson links from gender and includes a bilingual original quiz and native legend',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='number');
 assert.ok(content('').includes('href="'+base+'number/"'));
 assert.match(content('number/'),/data-kg-visual="number-orchard"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('case suffixes lesson links from number; its case table, SVG legend and bilingual quiz are published',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='case-suffixes');
 assert.ok(content('').includes('href="'+base+'case-suffixes/"'));
 assert.match(content('case-suffixes/'),/data-kg-visual="case-library"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(c.sections[1].tables[0].rows.length,7);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('tenses lesson distinguishes tense form and time, with native legend and adjacent navigation',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='tenses');
 assert.ok(content('').includes('href="'+base+'tenses/"'));
 assert.match(content('tenses/'),/data-kg-visual="tense-timeline"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('indeclinables chapter teaches six main categories with native legend and valid adjacent navigation',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='indeclinables');
 assert.ok(content('').includes('href="'+base+'indeclinables/"'));
 assert.match(content('indeclinables/'),/data-kg-visual="indeclinable-rain"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(c.sections[1].tables[0].rows.length,6);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('synonyms chapter has a native searchable 646-entry collection and original quiz',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='synonyms'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,646);
 assert.equal(c.bank.groups.length,14);
 assert.equal(new Set(rows.map(r=>r[0])).size,646);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)));
 assert.equal((bankContent('synonyms').match(/<tr data-kg-bank-row>/g)||[]).length,646);
 assert.match(bankContent('synonyms'),/data-kg-bank-search/);
 assert.match(content('synonyms/'),/data-kg-visual="synonym-paths"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('antonyms chapter has 575 unique unordered pairs, native filter and original scored practice',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='antonyms'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,575);
 assert.equal(new Set(rows.map(r=>r.slice(0,2).sort().join(' / '))).size,575);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)&&r[0]!==r[1]));
 assert.equal((bankContent('antonyms').match(/<tr data-kg-bank-row>/g)||[]).length,575);
 assert.match(content('antonyms/'),/data-kg-visual="antonym-axis"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('multiple meanings chapter has 326 unique headwords with distinct contexts and scored quiz',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='multiple-meanings'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,326);
 assert.equal(new Set(rows.map(r=>r[0])).size,326);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)&&r[1].includes(';')&&r[2].includes(' / ')));
 assert.equal((bankContent('multiple-meanings').match(/<tr data-kg-bank-row>/g)||[]).length,326);
 assert.match(content('multiple-meanings/'),/data-kg-visual="meaning-fork"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('idioms has 302 unique searchable expressions with original contexts and scored practice',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='idioms'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,302);
 assert.equal(new Set(rows.map(r=>r[0])).size,302);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)));
 assert.equal((bankContent('idioms').match(/<tr data-kg-bank-row>/g)||[]).length,302);
 assert.match(content('idioms/'),/data-kg-visual="idiom-horizon"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('proverbs contains 195 useful sayings with native search and adjacent chapter links',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='proverbs'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,195);
 assert.equal(new Set(rows.map(r=>r[0])).size,195);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)));
 assert.equal((bankContent('proverbs').match(/<tr data-kg-bank-row>/g)||[]).length,195);
 assert.match(content('proverbs/'),/data-kg-visual="proverb-drops"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('figures of speech pairs a numbered comparison with a native legend and original balanced practice',()=>{
 const pages=makeGeneralExamPages();
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='figures-of-speech');
 assert.equal(c.original,true);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.match(content('figures-of-speech/'),/data-kg-visual="figures-river"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('').includes('href="'+base+'figures-of-speech/"'));
});

test('prosody compares syllable weight and time, pairs its metrical diagram with a native legend, and links adjacent chapters',()=>{
 const pages=makeGeneralExamPages();
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='prosody');
 assert.equal(c.original,true);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 assert.match(content('prosody/'),/data-kg-visual="prosody-beats"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('').includes('href="'+base+'prosody/"'));
});

test('sentence correction provides meaning-preserving repairs, a native proofreading legend, and linked practice',()=>{
 const pages=makeGeneralExamPages();
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='sentence-correction');
 assert.equal(c.original,true);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 assert.equal(c.quiz[0].options[c.quiz[0].a],'ಅವಳು ನಿನ್ನೆ ಮನೆಗೆ ಹೋದಳು.');
 assert.match(content('sentence-correction/'),/data-kg-visual="sentence-proof"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('').includes('href="'+base+'sentence-correction/"'));
});

test('spelling adds contextual Kannada orthography, a native sign legend, and linked practice',()=>{
 const pages=makeGeneralExamPages(),base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='spelling');
 assert.equal(c.original,true);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 assert.match(content('spelling/'),/data-kg-visual="spelling-signs"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('').includes('href="'+base+'spelling/"'));
});

test('Kannada literature distinguishes forms and movements with native timeline legend and original practice',()=>{
 const pages=makeGeneralExamPages(),base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='kannada-literature');
 assert.equal(c.original,true);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 assert.match(content('kannada-literature/'),/data-kg-visual="literature-timeline"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('').includes('href="'+base+'kannada-literature/"'));
});

test('authors and works publishes 300 original bibliographic study rows, alternate-title search, and linked practice',()=>{
 const pages=makeGeneralExamPages(),base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='authors-and-works');
 const rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,300);
 assert.equal(new Set(rows.map(r=>r[0])).size,300);
 assert.ok(rows.every(r=>r.length===4&&r.every(x=>x.trim().length>0)));
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 const html=content('authors-and-works/');
 assert.equal((bankContent('authors-and-works').match(/<tr data-kg-bank-row>/g)||[]).length,300);
 assert.match(bankContent('authors-and-works'),/data-kg-bank-search/);
 assert.match(html,/data-kg-visual="author-work-map"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('').includes('href="'+base+'authors-and-works/"'));
});

test('literary awards publishes 192 dated entries across distinct categories and preserves award roles',()=>{
 const pages=makeGeneralExamPages(),base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='literary-awards');
 const rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,192);
 assert.equal(new Set(c.bank.groups.flatMap(g=>g.rows.map(r=>[g.title,r[0],r[1]].join('|')))).size,192);
 assert.ok(rows.every(r=>r.length===4&&r.every(x=>x.trim().length>0)&&/^[0-9]{4}$/.test(r[0])));
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 const html=content('literary-awards/');
 assert.equal((bankContent('literary-awards').match(/<tr data-kg-bank-row>/g)||[]).length,192);
 assert.match(bankContent('literary-awards'),/data-kg-bank-search/);
 assert.match(html,/data-kg-visual="award-record-map"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(html.includes('16 ಮಾರ್ಚ್ 2026'));
 assert.ok(content('').includes('href="'+base+'literary-awards/"'));
});

test('comprehension publishes four grouped original passages, valid reread links, and completes the 26 chapter directory',()=>{
 const pages=makeGeneralExamPages(),base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='comprehension'),html=content('comprehension/');
 assert.deepEqual(c.passages.map(p=>p.start),[0,7,14,21]);
 assert.ok(c.passages.every(p=>p.body.length>400&&p.english.length>150));
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 assert.doesNotMatch(html,/data-kg-passage id=|data-kg-reread/);
 const passageRecords=kannadaPracticeRecords.filter(q=>q.topic==='comprehension');assert.equal(passageRecords.length,28);assert.equal(new Set(passageRecords.map(q=>q.passage.title)).size,4);for(const p of c.passages)assert.equal(passageRecords.filter(q=>q.passage.title===p.title&&q.passage.body===p.body).length,7);
 assert.match(html,/data-kg-visual="reading-evidence"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(kannadaChapters.every(ch=>content('').includes('href="'+base+ch.slug+'/"')));
});

// Verify the complete approved learning path, not individual outdated chapter-number assumptions.
test('Kannada directory and all previous/next links follow the approved learning hierarchy',()=>{
 const order=["alphabet","spelling","nouns","gender","number","pronouns","adjectives","verbs","tenses","case-suffixes","indeclinables","sandhi","samasa","tadbhava-tatsama","synonyms","antonyms","multiple-meanings","idioms","proverbs","figures-of-speech","sentence-correction","comprehension","prosody","kannada-literature","authors-and-works","literary-awards"];
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages(),content=slug=>pages.find(p=>p.path===base+(slug?slug+'/':'')).content;
 assert.deepEqual(kannadaChapters.map(c=>c.slug),order);
 assert.deepEqual(grammarChapters.map(c=>c.slug),order.slice(1));
 const directory=content('');
 const positions=order.map(slug=>directory.indexOf('href="'+base+slug+'/"'));
 assert.ok(positions.every((p,i)=>p>=0&&(i===0||p>positions[i-1])));
 for(const [i,slug] of order.entries()){
  const html=content(slug);
  if(i>0)assert.ok(html.includes('data-kg-prev href="'+base+order[i-1]+'/"'),slug+' previous');
  else assert.doesNotMatch(html,/data-kg-prev href=/);
  if(i<order.length-1){
   const next=kannadaChapters[i+1];
   assert.ok(html.includes('data-kg-next href="'+base+next.slug+'/"><span>ಮುಂದಿನ ಅಧ್ಯಾಯ</span><strong>'+next.kn+'</strong>'),slug+' next label and target');
   assert.doesNotMatch(html,/data-kg-finish href=/);
  }else{
   assert.ok(html.includes('data-kg-finish href="'+base+'"'));
   assert.doesNotMatch(html,/data-kg-next href=/);
  }
 }
});

// This intentionally blocks merge until the six approved original binaries are present.
