import test from 'node:test';
import assert from 'node:assert/strict';
import {makeGeneralExamPages,generalCatalogueSection,focusWindow,focusExams,recruitmentGroups,recruitmentSubgroups,stateExamRequestEmail} from '../components/general-exams.mjs';
import {makePages} from '../components/pages.mjs';
import {states,kannadaChapters,groups,root,stateExamNames,catalogueEntryCount} from '../data/general-exams.mjs';
test('general exam routes are unique, scoped, registered and internally linked',()=>{
 const pages=makeGeneralExamPages(), all=makePages(), routes=new Set(all.map(p=>p.path));
 assert.equal(routes.size,all.length);
 assert.ok(routes.has(root));
 assert.equal(pages.length,107+Object.values(recruitmentSubgroups).reduce((n,v)=>n+v.length,0));
 for(const p of pages){
   assert.ok(p.path.startsWith(root));
   assert.ok(routes.has(p.path));
   for(const [,link] of p.content.matchAll(/href="(\/exams\/general\/[^"]*)"/g)) assert.ok(routes.has(link),link);
   assert.ok(p.styles.includes('/css/general-exams.css'));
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
 assert.equal((html.match(/id="ge-quiz"/g)||[]).length,1);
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
 assert.deepEqual(grammarChapters.map(c=>c.quiz.length),[12,12,12,24,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28]);
 assert.deepEqual(grammarChapters.map(c=>c.sections.length),[8,8,7,11,8,8,8,7,7,8,7,7,5,5,5,5,5,8,8,8,8,8,8,8,8]);
 assert.equal(grammarChapters[2].sections.flatMap(s=>s.pairs).length,24);
 assert.deepEqual(grammarChapters.map(c=>c.sections.flatMap(s=>s.answers).length),[0,3,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5]);
 for(const c of grammarChapters){
  assert.ok(c.quiz.every(q=>q.options.length===4&&q.a>=0&&q.a<4&&q.why&&q.english));
  const html=grammarBody(c,root+'state/karnataka/fda-sda/paper-2/kannada/',grammarChapters);
  assert.equal((html.match(/data-kg-question data-correct=/g)||[]).length,c.quiz.length);
  assert.match(html,/data-kg-mode="kn"/);assert.match(html,/data-kg-mode="bilingual"/);
  assert.equal((html.match(/data-kg-pair data-first=/g)||[]).length,c.number===4?24:0);
 }
});

test('numbered alphabet legends stay in native HTML and existing controls remain available',()=>{
 const html=kannadaAlphabetBody();
 assert.match(html,/ಉಚ್ಚಾರಣಾ ಸ್ಥಾನಗಳು/);
 assert.match(html,/ka-legend-en/);
 assert.match(html,/ಮೂರು ಅಥವಾ ಹೆಚ್ಚು ಮಾತ್ರೆಗಳು/);
 assert.equal((html.match(/data-ge-art="/g)||[]).length,5);
 assert.equal((html.match(/data-ge-explanation="/g)||[]).length,30);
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
 for(const category of ['entrance','eligibility']){const page=get(category);assert.ok(page.focusDirectory);assert.equal((page.content.match(/class="directory-card ge-focus-card"/g)||[]).length,focusExams.filter(e=>e.category===category).length);}
 for(const slug of ['state/bihar','judiciary','central/insurance','technical/psu-recruitment']){const p=get(slug);assert.ok(p.libraryHidden);assert.equal(p.indexable,false);assert.doesNotMatch(p.content,/ge-entry-list|ge-focus-card/);}
 assert.match(get('state/karnataka').content,/KEA FDA &amp; SDA 2026/);assert.match(get('state/karnataka/fda-sda/paper-2/kannada/alphabet').content,/ವರ್ಣಮಾಲೆ/);
});

test('recruitment opens five group cards and preserves the dated exam records',()=>{
 const pages=makeGeneralExamPages();const get=slug=>pages.find(p=>p.path===root+slug+'/');
 const recruitment=get('recruitment');
 assert.ok(recruitment.focusDirectory);
 assert.equal((recruitment.content.match(/class="directory-card ge-category-card"/g)||[]).length,5);
 assert.doesNotMatch(recruitment.content,/class="directory-card ge-focus-card"/);
 assert.deepEqual(recruitmentGroups.map(g=>g.title),['SSC','Banking','UPSC','Railways','State Recruitment']);
 const entries=focusExams.filter(e=>e.category==='recruitment');
 for(const e of entries)assert.equal(recruitmentGroups.filter(g=>g.matches(e)).length,1,e.title);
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
 assert.match(get('central/upsc').content,/UPSC NDA &amp; NA I 2027/);
 assert.match(get('central/upsc').content,/UPSC Engineering Services 2027/);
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
 assert.match(html,/data-kg-progress max="24"/);
 assert.match(html,/kg-compass/);
 assert.match(html,/ನಾಮಪ್ರಕೃತಿ/);
 assert.equal((html.match(/data-kg-question data-correct=/g)||[]).length,24);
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
 assert.ok(content('nouns/').includes('data-kg-next href="'+base+'pronouns/"'));
 assert.ok(content('pronouns/').includes('data-kg-prev href="'+base+'nouns/"'));
 assert.match(content('pronouns/'),/data-kg-next[^>]*><span>ಮುಂದಿನ ಅಧ್ಯಾಯ<\/span><strong>ಕ್ರಿಯಾಪದ<\/strong>/);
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
 assert.ok(content('pronouns/').includes('data-kg-next href="'+base+'verbs/"'));
 assert.ok(content('verbs/').includes('data-kg-prev href="'+base+'pronouns/"'));
 assert.match(content('verbs/'),/data-kg-next[^>]*><span>ಮುಂದಿನ ಅಧ್ಯಾಯ<\/span><strong>ಗುಣವಾಚಕ<\/strong>/);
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
 assert.ok(content('verbs/').includes('data-kg-next href="'+base+'adjectives/"'));
 assert.ok(content('adjectives/').includes('data-kg-prev href="'+base+'verbs/"'));
 assert.match(content('adjectives/'),/data-kg-next[^>]*><span>ಮುಂದಿನ ಅಧ್ಯಾಯ<\/span><strong>ಲಿಂಗ<\/strong>/);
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
 assert.ok(content('adjectives/').includes('data-kg-next href="'+base+'gender/"'));
 assert.ok(content('gender/').includes('data-kg-prev href="'+base+'adjectives/"'));
 assert.match(content('gender/'),/data-kg-next[^>]*><span>ಮುಂದಿನ ಅಧ್ಯಾಯ<\/span><strong>ವಚನ<\/strong>/);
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
 assert.ok(content('gender/').includes('data-kg-next href="'+base+'number/"'));
 assert.ok(content('number/').includes('data-kg-prev href="'+base+'gender/"'));
 assert.match(content('number/'),/data-kg-next[^>]*><span>ಮುಂದಿನ ಅಧ್ಯಾಯ<\/span><strong>ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ<\/strong>/);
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
 assert.ok(content('number/').includes('data-kg-next href="'+base+'case-suffixes/"'));
 assert.ok(content('case-suffixes/').includes('data-kg-prev href="'+base+'number/"'));
 assert.match(content('case-suffixes/'),/data-kg-next[^>]*><span>ಮುಂದಿನ ಅಧ್ಯಾಯ<\/span><strong>ಕಾಲಗಳು<\/strong>/);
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
 assert.ok(content('case-suffixes/').includes('data-kg-next href="'+base+'tenses/"'));
 assert.ok(content('tenses/').includes('data-kg-prev href="'+base+'case-suffixes/"'));
 assert.match(content('tenses/'),/data-kg-next[^>]*><span>ಮುಂದಿನ ಅಧ್ಯಾಯ<\/span><strong>ಅವ್ಯಯಗಳು<\/strong>/);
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
 assert.ok(content('tenses/').includes('data-kg-next href="'+base+'indeclinables/"'));
 assert.ok(content('indeclinables/').includes('data-kg-prev href="'+base+'tenses/"'));
 assert.match(content('indeclinables/'),/data-kg-next[^>]*><span>ಮುಂದಿನ ಅಧ್ಯಾಯ<\/span><strong>ಸಮಾನಾರ್ಥಕ ಪದಗಳು<\/strong>/);
 assert.match(content('indeclinables/'),/data-kg-visual="indeclinable-rain"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.equal(c.sections[1].tables[0].rows.length,6);
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
});

test('synonyms chapter has a native searchable 120-entry collection and original quiz',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='synonyms'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,120);
 assert.equal(c.bank.groups.length,6);
 assert.equal(new Set(rows.map(r=>r[0])).size,120);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)));
 assert.equal((content('synonyms/').match(/<tr data-kg-bank-row>/g)||[]).length,120);
 assert.match(content('synonyms/'),/data-kg-bank-search/);
 assert.match(content('synonyms/'),/data-kg-visual="synonym-paths"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('indeclinables/').includes('data-kg-next href="'+base+'synonyms/"'));
 assert.ok(content('synonyms/').includes('data-kg-prev href="'+base+'indeclinables/"'));
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('antonyms chapter has 120 unique unordered pairs, native filter and original scored practice',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='antonyms'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,120);
 assert.equal(new Set(rows.map(r=>r.slice(0,2).sort().join(' / '))).size,120);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)&&r[0]!==r[1]));
 assert.equal((content('antonyms/').match(/<tr data-kg-bank-row>/g)||[]).length,120);
 assert.match(content('antonyms/'),/data-kg-visual="antonym-axis"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('synonyms/').includes('data-kg-next href="'+base+'antonyms/"'));
 assert.ok(content('antonyms/').includes('data-kg-prev href="'+base+'synonyms/"'));
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('multiple meanings chapter has 79 unique headwords with distinct contexts and scored quiz',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='multiple-meanings'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,79);
 assert.equal(new Set(rows.map(r=>r[0])).size,79);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)&&r[1].includes(';')&&r[2].includes(' / ')));
 assert.equal((content('multiple-meanings/').match(/<tr data-kg-bank-row>/g)||[]).length,79);
 assert.match(content('multiple-meanings/'),/data-kg-visual="meaning-fork"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('antonyms/').includes('data-kg-next href="'+base+'multiple-meanings/"'));
 assert.ok(content('multiple-meanings/').includes('data-kg-prev href="'+base+'antonyms/"'));
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('idioms has 72 unique searchable expressions with original contexts and scored practice',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='idioms'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,72);
 assert.equal(new Set(rows.map(r=>r[0])).size,72);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)));
 assert.equal((content('idioms/').match(/<tr data-kg-bank-row>/g)||[]).length,72);
 assert.match(content('idioms/'),/data-kg-visual="idiom-horizon"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('multiple-meanings/').includes('data-kg-next href="'+base+'idioms/"'));
 assert.ok(content('idioms/').includes('data-kg-prev href="'+base+'multiple-meanings/"'));
 assert.equal(new Set(c.quiz.map(q=>q.q)).size,28);
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
});

test('proverbs contains 58 useful sayings with native search and adjacent chapter links',()=>{
 const base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const pages=makeGeneralExamPages();
 const content=path=>pages.find(p=>p.path===base+path)?.content;
 const c=grammarChapters.find(c=>c.slug==='proverbs'),rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,58);
 assert.equal(new Set(rows.map(r=>r[0])).size,58);
 assert.ok(rows.every(r=>r.length===4&&r.every(Boolean)));
 assert.equal((content('proverbs/').match(/<tr data-kg-bank-row>/g)||[]).length,58);
 assert.match(content('proverbs/'),/data-kg-visual="proverb-drops"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('idioms/').includes('data-kg-next href="'+base+'proverbs/"'));
 assert.ok(content('proverbs/').includes('data-kg-prev href="'+base+'idioms/"'));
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
 assert.ok(content('proverbs/').includes('data-kg-next href="'+base+'figures-of-speech/"'));
 assert.ok(content('figures-of-speech/').includes('data-kg-prev href="'+base+'proverbs/"'));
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
 assert.ok(content('figures-of-speech/').includes('data-kg-next href="'+base+'prosody/"'));
 assert.ok(content('prosody/').includes('data-kg-prev href="'+base+'figures-of-speech/"'));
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
 assert.ok(content('prosody/').includes('data-kg-next href="'+base+'sentence-correction/"'));
 assert.ok(content('sentence-correction/').includes('data-kg-prev href="'+base+'prosody/"'));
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
 assert.ok(content('sentence-correction/').includes('data-kg-next href="'+base+'spelling/"'));
 assert.ok(content('spelling/').includes('data-kg-prev href="'+base+'sentence-correction/"'));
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
 assert.ok(content('spelling/').includes('data-kg-next href="'+base+'kannada-literature/"'));
 assert.ok(content('kannada-literature/').includes('data-kg-prev href="'+base+'spelling/"'));
 assert.ok(content('').includes('href="'+base+'kannada-literature/"'));
});

test('authors and works publishes 100 original bibliographic study rows, alternate-title search, and linked practice',()=>{
 const pages=makeGeneralExamPages(),base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='authors-and-works');
 const rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,100);
 assert.equal(new Set(rows.map(r=>r[0])).size,100);
 assert.ok(rows.every(r=>r.length===4&&r.every(x=>x.trim().length>0)));
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 const html=content('authors-and-works/');
 assert.equal((html.match(/<tr data-kg-bank-row>/g)||[]).length,100);
 assert.match(html,/data-kg-bank-search/);
 assert.match(html,/data-kg-visual="author-work-map"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('kannada-literature/').includes('data-kg-next href="'+base+'authors-and-works/"'));
 assert.ok(html.includes('data-kg-prev href="'+base+'kannada-literature/"'));
 assert.ok(content('').includes('href="'+base+'authors-and-works/"'));
});

test('literary awards publishes 120 dated entries across distinct categories and preserves award roles',()=>{
 const pages=makeGeneralExamPages(),base=root+'state/karnataka/fda-sda/paper-2/kannada/';
 const content=s=>pages.find(p=>p.path===base+s).content;
 const c=grammarChapters.find(c=>c.slug==='literary-awards');
 const rows=c.bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,120);
 assert.equal(new Set(c.bank.groups.flatMap(g=>g.rows.map(r=>[g.title,r[0],r[1]].join('|')))).size,120);
 assert.ok(rows.every(r=>r.length===4&&r.every(x=>x.trim().length>0)&&/^[0-9]{4}$/.test(r[0])));
 assert.deepEqual([0,1,2,3].map(a=>c.quiz.filter(q=>q.a===a).length),[7,7,7,7]);
 assert.ok(c.quiz.every(q=>new Set(q.options).size===4));
 const html=content('literary-awards/');
 assert.equal((html.match(/<tr data-kg-bank-row>/g)||[]).length,120);
 assert.match(html,/data-kg-bank-search/);
 assert.match(html,/data-kg-visual="award-record-map"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(html.includes('16 ಮಾರ್ಚ್ 2026'));
 assert.ok(content('authors-and-works/').includes('data-kg-next href="'+base+'literary-awards/"'));
 assert.ok(html.includes('data-kg-prev href="'+base+'authors-and-works/"'));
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
 assert.equal((html.match(/data-kg-passage id=/g)||[]).length,4);
 for(let i=1;i<=4;i++) assert.equal((html.match(new RegExp('data-kg-reread href="#kg-passage-'+i+'"','g'))||[]).length,7);
 assert.match(html,/data-kg-visual="reading-evidence"[\s\S]+?<\/figure><div class="ge-table"><table>/);
 assert.ok(content('literary-awards/').includes('data-kg-next href="'+base+'comprehension/"'));
 assert.ok(html.includes('data-kg-prev href="'+base+'literary-awards/"'));
 assert.ok(html.includes('data-kg-finish href="'+base+'"'));
 assert.ok(kannadaChapters.every(ch=>content('').includes('href="'+base+ch.slug+'/"')));
});
