import {escape as e,pageIntro,preparationBanner,icon} from './ui.mjs';
import {contactEmail,emailLink} from './contact.mjs';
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
export function makeGeneralStudyPages(){
 const pages=[],base=[['General Competitive Exams','/exams/general/'],['General Studies',generalStudyRoot]];
 const add=(path,title,desc,crumbs,body)=>pages.push({path,title,description:desc,pillar:'exams',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css','/css/learning-hubs.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / General Studies',title:e(title),description:e(desc),crumbs})+body+'</div>',indexable:false});
 add(generalStudyRoot,'General Studies','Shared subject libraries for competitive exams. Choose a subject to study in depth.',[base[0],['General Studies']],generalStudyCards());
 for(const [id,title,desc,mark,sections] of generalStudySubjects){
  const root=generalStudyRoot+id+'/',crumbs=[...base,[title,root]];
  const links=grid(sections.map(([name,topics,href])=>card(name,topics.replaceAll(';',' ·'),href||root+slug(name)+'/',mark)));
  const request=id==='languages'?'<section class="directory-notice"><h2>Want to study another language?</h2><p>Tell us which language and examination you are preparing for.</p><p><a class="button button-outline" href="'+emailLink('BioSins language request','Language: \nExam: \nTopics needed: \n')+'">Request a language</a></p><a href="mailto:'+contactEmail+'">'+contactEmail+'</a></section>':'';
  add(root,title,desc,[...base,[title]],links+request);
  for(const [name,topics,href] of sections){if(href)continue;add(root+slug(name)+'/',name,'Study roadmap',[...crumbs,[name]],'<h2>Topics</h2><ol>'+topics.split(';').map(t=>'<li>'+e(t.trim())+'</li>').join('')+'</ol>'+preparationBanner(root,'All '+title+' topics'));}
 }
 return pages;
}
