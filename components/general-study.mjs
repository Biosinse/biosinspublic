import {vocabularyCandidateSections,vocabularyCandidateCount} from '../data/general-vocabulary-candidates.mjs';
import {generalVocabularyRoot,generalVocabularyRecords,vocabularySections,vocabularyEntryCount} from '../data/general-vocabulary.mjs';
import {generalStudyIntake} from '../data/general-study-intake.mjs';
import {studyIndex} from './study-index.mjs';
import {escape as e,pageIntro,preparationBanner,icon} from './ui.mjs';
import {contactEmail,emailLink} from './contact.mjs';
import {generalStudyArtwork} from '../data/general-study-artwork.mjs';
export const generalStudyRoot='/exams/general/study/';
export const generalStudySubjects=[
 ['general-awareness','General Awareness','History, geography, polity, economy, current affairs and general knowledge.','globe',[
  ['History','Ancient India; medieval India; modern India; freedom struggle; world history'],
  ['Geography','Physical geography; Indian geography; world geography; maps'],
  ['Indian Polity','Constitution; fundamental rights and duties; Parliament; executive; judiciary; federalism; local government'],
  ['Economy','National income; inflation; fiscal policy; monetary policy; development'],
  ['Static GK','Arts and culture; awards; sports; institutions; books; national and international organisations','/exams/static-gk/'],
  ['State & UT GK','All 36 states and union territories: geography, history, culture, administration and economy','/subjects/state-gk/'],
  ['Current Affairs','National; international; science; economy; appointments; sports']]],
 ['reasoning','Reasoning','Verbal, non-verbal, logical and analytical reasoning.','branch',[
  ['Verbal reasoning','Analogy; classification; series; coding and decoding; blood relations; directions; ranking'],
  ['Logical reasoning','Syllogisms; statements and conclusions; assumptions; argument evaluation; Venn diagrams'],
  ['Analytical reasoning','Seating arrangements; puzzles; data sufficiency; decision making'],
  ['Non-verbal reasoning','Figure series; mirror and water images; embedded figures; paper folding; cubes and dice']]],
 ['quantitative-aptitude','Quantitative Aptitude','Arithmetic, algebra, geometry, mensuration and data interpretation.','spark',[
  ['Number system','Integers; fractions; decimals; divisibility; HCF and LCM; simplification'],
  ['Arithmetic','Percentage; ratio; averages; profit and loss; discount; interest; mixtures; partnership; time and work; pipes; speed and distance'],
  ['Algebra','Identities; expressions; linear equations; surds'],
  ['Geometry','Lines and angles; triangles; circles; quadrilaterals'],
  ['Mensuration','Perimeter; area; surface area; volume'],
  ['Trigonometry','Ratios; identities; heights and distances'],
  ['Data interpretation','Tables; bar charts; pie charts; line graphs; averages; basic statistics']]],
 ['english','English','Grammar, vocabulary, comprehension and language usage.','book',[
  ['Grammar','Parts of speech; agreement; tense; voice; narration; articles; prepositions; conjunctions'],
  ['English Vocabulary Practice','Timed practice; synonyms; antonyms; idioms; one-word substitutions; spelling; contextual meaning','/exams/english-practice/'],
  ['Reading and comprehension','Passages; inference; cloze tests; tone; main idea'],
  ['Usage and editing','Error detection; sentence improvement; rearrangement; sentence completion']]],
 ['languages','Languages','Study Kannada; request another language.','book',[
  ['General Kannada','Alphabet; grammar; vocabulary; literature; reference banks and practice','/subjects/general-kannada/']]],
 ['general-science','General Science','Physics, chemistry, biology and everyday science.','flask',[
  ['Physics','Motion; force; work; energy; heat; sound; light; electricity; magnetism'],
  ['Chemistry','Matter; atomic structure; periodic classification; reactions; acids and bases; metals; everyday chemistry'],
  ['Biology','Cells; tissues; nutrition; physiology; genetics; evolution; disease; health']]],
 ['computer-knowledge','Computer Knowledge','Computing, applications and digital literacy.','cell',[
  ['Fundamentals','Hardware; software; memory; input and output; operating systems'],
  ['Office applications','Word processing; spreadsheets; presentations; keyboard shortcuts'],
  ['Networking and internet','Networks; browsers; email; web services'],
  ['Digital safety','Malware; cybersecurity; passwords; privacy; digital services']]],
 ['teaching-research-aptitude','Teaching & Research Aptitude','Teaching, research methodology and higher education.','book',[
  ['Teaching aptitude','Learning; teaching methods; assessment; learner characteristics'],
  ['Research aptitude','Research design; methods; sampling; ethics; academic writing'],
  ['Communication and higher education','Communication; ICT; institutions; education policy']]],
 ['banking-financial-awareness','Banking & Financial Awareness','Financial systems, banking services and monetary policy.','globe',[
  ['Banking system','RBI; commercial banks; cooperative banks; financial inclusion'],
  ['Money and markets','Monetary policy; inflation; financial markets; instruments'],
  ['Banking services','Accounts; deposits; loans; digital payments; risk and regulation']]],
 ['environment-sustainability','Environment & Sustainability','Ecology, biodiversity, climate and environmental protection.','leaf',[
  ['Ecology and biodiversity','Ecosystems; food webs; biomes; conservation'],
  ['Environmental issues','Pollution; climate change; waste; resource management'],
  ['Environmental governance','Laws; international agreements; sustainable development goals']]]
];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const card=(title,desc,path,mark)=>'<a class="directory-card" href="'+e(path)+'">'+icon(mark,'ge-mark')+'<h3>'+e(title)+'</h3><p>'+e(desc)+'</p></a>';
const grid=items=>'<div class="directory-grid">'+items.join('')+'</div>';
export function generalStudyCards(){return grid(generalStudySubjects.map(([id,title,desc,mark])=>card(title,desc,generalStudyRoot+id+'/',mark)));}

const studyGlyphs={
  "general-awareness": "<circle cx=\"16\" cy=\"16\" r=\"12\"/><ellipse cx=\"16\" cy=\"16\" rx=\"5\" ry=\"12\"/><path d=\"M4 16h24M7 10q9 5 18 0M7 22q9-5 18 0\"/>",
  "reasoning": "<path d=\"M5 10h7V5h8v5h7v8h-5v9H10v-5H5z\"/><path d=\"M12 10v6h6v6m2-12v6h7\"/>",
  "quantitative-aptitude": "<rect x=\"7\" y=\"3\" width=\"18\" height=\"26\" rx=\"3\"/><rect x=\"10\" y=\"6\" width=\"12\" height=\"6\" rx=\"1\"/><path d=\"M11 17h2m6 0h2m-10 5h2m6 0h2m-10 4h2m6 0h2\"/>",
  "english": "<path d=\"M3 6q7-3 13 2 6-5 13-2v20q-7-3-13 2-6-5-13-2zM16 8v20M7 12h5m-5 5h5m8-5h5m-5 5h5\"/>",
  "languages": "<path d=\"M7 6h20v20H7a4 4 0 0 1 0-8h20M7 6a4 4 0 0 0-4 4v12M12 11h10m-10 4h6\"/><path d=\"M8 22h15\"/>",
  "general-science": "<path d=\"m12 4 7 3-5 11-7-3zM14 6l2-4 4 2-2 4M10 17l-1 4M7 22h14M19 11c8 2 9 15-1 17H5m0 0h24M23 25l3 3\"/>",
  "computer-knowledge": "<rect x=\"3\" y=\"5\" width=\"26\" height=\"19\" rx=\"2\"/><path d=\"M16 24v5m-7 0h14M3 20h26\"/>",
  "teaching-research-aptitude": "<path d=\"m2 12 14-7 14 7-14 7zM7 15v7q9 8 18 0v-7M29 13v8\"/>",
  "banking-financial-awareness": "<path d=\"m3 11 13-8 13 8H3zM5 28h22M3 30h26M7 15v10m6-10v10m6-10v10m6-10v10\"/>",
  "environment-sustainability": "<path d=\"M16 29V15M16 21C4 21 3 12 3 7c9 0 13 4 13 14ZM16 17C16 7 22 3 29 3c0 9-4 14-13 14Z\"/>"
};
const studyMedallion=id=>{const g='ge-study-gold-'+id;return '<span class="ge-category-medallion" data-emblem="'+e(id)+'" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="url(#'+g+')" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><defs><linearGradient id="'+g+'" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#fff0ba"/><stop offset=".45" stop-color="#eac477"/><stop offset="1" stop-color="#b78a40"/></linearGradient></defs>'+studyGlyphs[id]+'</svg></span>';};
const illustratedStudyCard=(id,title,desc,href,emblem=id)=>{const art=generalStudyArtwork[id];const scene=art?'<span class="editorial-card-scene" aria-hidden="true"><img class="studio-recruitment-group-artwork ge-study-artwork" src="'+e(art.path)+'" alt="" width="'+art.width+'" height="'+art.height+'" loading="lazy" decoding="async"></span>':'';return '<a class="directory-card ge-category-card ge-study-card'+(art?' ge-study-art-card':'')+'" href="'+e(href)+'">'+studyMedallion(emblem)+'<h3>'+e(title)+'</h3><p>'+e(desc)+'</p>'+scene+'</a>';};
const illustratedStudyGrid=items=>'<section class="ge-recruitment-categories">'+grid(items)+'</section>';
const illustratedStudyCards=()=>illustratedStudyGrid(generalStudySubjects.map(([id,title,desc])=>illustratedStudyCard(id,title,desc,generalStudyRoot+id+'/')));
function renderGeneralVocabulary(groups){
 const spellingPath='/exams/general/study/english/spelling-bank/';
 const populated=vocabularySections.filter(item=>generalVocabularyRecords[item.id].length||vocabularyCandidateSections[item.id]?.length);
 const index=studyIndex(populated.map(({id,title})=>'<a class="study-index-link" href="'+(id==='spellings'?spellingPath:generalVocabularyRecords[id].length?'#'+id:generalVocabularyRoot+id+'/')+'"><h3>'+e(title)+'</h3><p>'+(generalVocabularyRecords[id].length?generalVocabularyRecords[id].length+' study entries':'')+(vocabularyCandidateSections[id]?.length?(generalVocabularyRecords[id].length?' · ':'')+vocabularyCandidateSections[id].length+' draft entries':'')+'</p></a>'),'English vocabulary sections');
 const sections=populated.filter(({id})=>id!=='spellings'&&generalVocabularyRecords[id].length).map(({id,title})=>{
 const items=generalVocabularyRecords[id];
 const body=items.map(row=>typeof row==='string'?'<li>'+e(row)+'</li>':id==='word-meanings'?'<li><strong>'+e(row.word)+'</strong> ('+e(row.partOfSpeech)+'): '+e(row.meaning)+'. <strong>Example:</strong> '+e(row.example)+'</li>':'<li><strong>'+e(row.word)+'</strong>: '+e(row.meaning)+'</li>').join('');
 return '<section class="content-prose" id="'+id+'"><h2>'+e(title)+'</h2><ol>'+body+'</ol>'+(vocabularyCandidateSections[id]?.length?'<p><a href="'+generalVocabularyRoot+id+'/">Draft collection ('+vocabularyCandidateSections[id].length+' entries)</a></p>':'')+'</section>';
 }).join('');
 return '<section class="content-prose"><h2>English Vocabulary Bank</h2><p>'+vocabularyEntryCount.toLocaleString('en-IN')+' study entries across the vocabulary collection; '+vocabularyCandidateCount.toLocaleString('en-IN')+' additional draft records awaiting editorial review.</p>'+index+'</section>'+sections+'<section class="content-prose"><h2>General Hindi</h2><ol>'+groups['General Hindi'].map(item=>'<li>'+e(item)+'</li>').join('')+'</ol></section>';
}
function renderVocabularyDraft(id){
 const records=vocabularyCandidateSections[id]||[];
 const byGroup=new Map();
 for(const row of records){const key=row.category||row.word[0].toUpperCase();if(!byGroup.has(key))byGroup.set(key,[]);byGroup.get(key).push(row);}
 return '<p><a href="'+generalVocabularyRoot+'">All vocabulary sections</a></p><p>Editorial draft. Suggested word relationships and spellings have not yet been fully checked.</p>'+[...byGroup].map(([group,items])=>'<section class="content-prose"><h2>'+e(group)+'</h2><ol>'+items.map(row=>'<li><strong>'+e(row.word)+'</strong>'+(row.suggestions?.length?' — '+e(row.suggestions.join(', ')):'')+'</li>').join('')+'</ol></section>').join('');
}
export function makeGeneralStudyPages(){
 const pages=[],base=[['General Competitive Exams','/exams/general/'],['General Studies',generalStudyRoot]];
 const add=(path,title,desc,crumbs,body)=>pages.push({path,title,description:desc,pillar:'exams',bodyClass:(path===generalStudyRoot||path===generalStudyRoot+'languages/')?'general-exams-page recruitment-hub-page general-study-hub-page':'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css','/css/learning-hubs.css',...((path===generalStudyRoot||path===generalStudyRoot+'languages/')?['/css/general-study-list.css']:[])],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / General Studies',title:e(title),description:e(desc),crumbs})+body+'</div>',indexable:false});
 const intakeLabels={'pointers':'Pointers','formulae':'Formulae','word-bank':'Vocabulary Bank'};
 const intakeRoot=generalStudyRoot+'collections/';
 const intakeLinks=Object.entries(generalStudyIntake).map(([key,groups])=>{const count=key==='word-bank'?vocabularyEntryCount+groups['General Hindi'].length:Object.values(groups).flat().length;return '<a class="study-index-link" href="'+intakeRoot+key+'/"><h3>'+e(intakeLabels[key])+'</h3><p>'+count+' entries</p></a>';});
 add(generalStudyRoot,'General Studies','Browse the general study collection or explore subjects.',[base[0],['General Studies']],'<section class="content-prose"><h2>General Study Collection</h2>'+studyIndex(intakeLinks,'General Study Collection')+'</section>'+illustratedStudyCards());
 for(const [key,groups] of Object.entries(generalStudyIntake)){
   const body=key==='word-bank'?renderGeneralVocabulary(groups):Object.entries(groups).map(([group,items])=>'<section class="content-prose"><h2>'+e(group)+'</h2><ol>'+items.map(item=>'<li>'+e(item)+'</li>').join('')+'</ol></section>').join('');
   add(intakeRoot+key+'/',intakeLabels[key],'Browse '+intakeLabels[key].toLowerCase()+' across the General Study collection.',[...base,[intakeLabels[key]]],body);
 }
 for(const {id,title} of vocabularySections){if(vocabularyCandidateSections[id]?.length)add(generalVocabularyRoot+id+'/',title,'Vocabulary collection',[...base,['Vocabulary Bank',generalVocabularyRoot],[title]],renderVocabularyDraft(id));}
 for(const [id,title,desc,mark,sections] of generalStudySubjects){
  const root=generalStudyRoot+id+'/',crumbs=[...base,[title,root]];
  const links=id==='languages'?illustratedStudyGrid(sections.map(([name,topics,href])=>illustratedStudyCard('general-kannada',name,topics.replaceAll(';',' ·'),href,'languages'))):studyIndex(sections.map(([name,topics,href])=>card(name,topics.replaceAll(';',' ·'),href||root+slug(name)+'/',mark)));
  const request=id==='languages'?'<section class="directory-notice"><h2>Want to study another language?</h2><p>Tell us which language and examination you are preparing for.</p><p><a class="button button-outline" href="'+emailLink('BioSins language request','Language: \nExam: \nTopics needed: \n')+'">Request a language</a></p><a href="mailto:'+contactEmail+'">'+contactEmail+'</a></section>':'';
  add(root,title,desc,[...base,[title]],links+request);
  for(const [name,topics,href] of sections){if(href)continue;add(root+slug(name)+'/',name,'Study roadmap',[...crumbs,[name]],'<h2>Topics</h2><ol>'+topics.split(';').map(t=>'<li>'+e(t.trim())+'</li>').join('')+'</ol>'+preparationBanner(root,'All '+title+' topics'));}
 }
 return pages;
}
