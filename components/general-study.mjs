import {escape,icon,pageIntro,preparationBanner} from './ui.mjs';
export const generalStudyRoot='/exams/general/study/';
export const contactEmail='hellobiogig@gmail.com';
export const contactLink=(subject,body='')=>'mailto:'+contactEmail+'?subject='+encodeURIComponent(subject)+(body?'&body='+encodeURIComponent(body):'');
export const generalStudySubjects=[
 ['general-awareness','General Awareness','globe',[['History','Ancient, medieval, modern India and world history'],['Geography','Physical, Indian, world and economic geography'],['Indian Polity','Constitution, rights, Parliament, judiciary and governance'],['Economy','National income, inflation, taxation, budgets and development'],['Static GK','Awards, organisations, culture, sports and important days','/exams/static-gk/'],['State & UT GK','Regional history, geography, culture and administration','/subjects/state-gk/'],['Current Affairs','National, international and state developments']]],
 ['reasoning','Reasoning','branch',[['Verbal reasoning','Analogy, classification, series, coding and decoding'],['Logical reasoning','Syllogisms, statements, conclusions and assumptions'],['Analytical reasoning','Seating arrangements, puzzles, directions and relations'],['Non-verbal reasoning','Figure series, mirrors, paper folding and spatial reasoning']]],
 ['quantitative-aptitude','Quantitative Aptitude','spark',[['Number system','Integers, divisibility, HCF, LCM and fractions'],['Arithmetic','Percentage, ratio, averages, profit and loss, interest, work and time, speed and distance'],['Algebra','Expressions, equations, inequalities and identities'],['Geometry','Lines, angles, triangles, circles and polygons'],['Mensuration','Perimeter, area, surface area and volume'],['Trigonometry','Ratios, identities, heights and distances'],['Data interpretation','Tables, charts, graphs and statistics']]],
 ['english','English','book',[['Grammar','Parts of speech, tense, agreement, articles and prepositions'],['Vocabulary','Synonyms, antonyms, idioms, one-word substitutions and spelling','/exams/english-practice/'],['Reading comprehension','Passages, inference and vocabulary in context'],['Usage and composition','Error spotting, sentence improvement, cloze and rearrangement']]],
 ['languages','Indian Languages','book',[['Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · Grammar, vocabulary, literature and practice','/subjects/general-kannada/']]],
 ['general-science','General Science','flask',[['Physics','Motion, force, energy, waves, electricity and optics'],['Chemistry','Matter, atoms, reactions, acids, bases and everyday chemistry'],['Biology','Cells, human physiology, health, plants and heredity'],['Everyday science','Scientific applications, technology and discoveries']]],
 ['computer-knowledge','Computer Knowledge','cell',[['Computer fundamentals','Hardware, software, memory and storage'],['Operating systems','Files, folders and system basics'],['Office applications','Word processing, spreadsheets and presentations'],['Networks and internet','Connectivity, web, email and digital services'],['Digital safety','Privacy, passwords and safe computing']]],
 ['teaching-research','Teaching & Research Aptitude','book',[['Teaching aptitude','Learning, methods, assessment and learner characteristics'],['Research aptitude','Research methods, ethics, sampling and reporting'],['Communication and higher education','Communication, ICT and institutions','/exams/ugc-net-paper-1/']]],
 ['banking-finance','Banking & Financial Awareness','globe',[['Banking fundamentals','Banks, deposits, loans and payment systems'],['Financial institutions','RBI, regulation and financial markets'],['Monetary policy','Policy rates, inflation and liquidity'],['Financial literacy','Interest, savings, insurance and digital payments']]],
 ['environment','Environment & Sustainability','leaf',[['Ecology and biodiversity','Ecosystems, conservation and protected areas'],['Climate and pollution','Climate change, air, water and waste'],['Sustainability','Resources, energy and environmental agreements']]]
];
const card=(title,desc,url,mark)=>'<a class="directory-card" href="'+escape(url)+'">'+icon(mark)+'<h3>'+escape(title)+'</h3><p>'+escape(desc)+'</p></a>';
const grid=cards=>'<div class="directory-grid">'+cards.join('')+'</div>';
export function generalStudyCard(){return card('General Study','Comprehensive subject libraries, shared across examinations.',generalStudyRoot,'book');}
export function makeGeneralStudyPages(){
 const pages=[];
 const add=(path,title,description,crumbs,body)=>pages.push({path,title,description,pillar:'exams',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / General Study',title:escape(title),description:escape(description),crumbs})+body+'</div>',indexable:false});
 const base=[['General Competitive Exams','/exams/general/'],['General Study',generalStudyRoot]];
 const slug=(i)=>'section-'+String(i+1).padStart(2,'0')+'/';
 add(generalStudyRoot,'General Study','Learn each subject once; use your exam pathway for syllabus-specific revision and papers.',[base[0],['General Study']],grid(generalStudySubjects.map(([id,name,mark,topics])=>card(name,topics.map(t=>t[0]).join(' · '),generalStudyRoot+id+'/',mark))));
 for(const [id,name,mark,topics] of generalStudySubjects){
  const path=generalStudyRoot+id+'/';
  const request=id==='languages'?'<section class="directory-notice"><h2>Request your language</h2><p>Kannada is currently available. Tell us which language you would like us to add.</p><a class="button button-outline" href="'+escape(contactLink('Language request','Language: \nExamination: \nRequested topics: '))+'">Request a language by email</a><p><a href="mailto:'+contactEmail+'">'+contactEmail+'</a></p></section>':'';
  add(path,name,'Choose a topic to study.',[...base,[name]],grid(topics.map(([title,desc,target],i)=>card(title,desc,target||path+slug(i),mark)))+request);
  topics.forEach(([title,desc,target],i)=>{if(!target)add(path+slug(i),title,desc,[...base,[name,path],[title]],'<section class="directory-notice"><h2>Topic outline</h2><ul>'+desc.split(', ').map(t=>'<li>'+escape(t)+'</li>').join('')+'</ul></section>'+preparationBanner(path,'Back to '+name));});
 }
 return pages;
}
