import {gateXLFoundations,gateXLGeneralAptitude} from '../data/gate-xl-2027-foundations.mjs';
import {gateXLElectives} from '../data/gate-xl-2027-electives.mjs';
import {practiceConfig,practicePanel} from './biology-practice.mjs';
import {paperSymbol,scientificIcon,scientificSymbol} from './scientific-icons.mjs';
import {escape,icon} from './ui.mjs';

export const gateXLRoot='/exams/gate-xl/';
const officialIndex='https://gate2027.iitm.ac.in/exam_papers_and_syllabus';
const officialArchive='https://gate2027.iitm.ac.in/download';
const oldCodes={XL0:'P',XL1:'Q',XL2:'R',XL3:'S',XL4:'T',XL5:'U'};
const settings={
 study:['Study','Open the revised 2027 syllabus and its sections.'],
 'quick-revision':['Quick Revision','Check what is available for revision.'],
 'previous-year-papers':['Previous Year Papers','Find the official archive for older XL papers.'],
 practice:['Practice at Your Own Pace','Check for original BioSins starter practice.']
};

export const gateXLSubjects=[gateXLGeneralAptitude,...gateXLFoundations,...gateXLElectives];
const marks=subject=>subject.code==='GA'?15:subject.code==='XL0'?25:30;
const required=subject=>marks(subject)!==30;
const role=subject=>required(subject)?'Compulsory':'Elective';
const subjectUrl=subject=>gateXLRoot+subject.slug+'/';
const number=i=>String(i+1).padStart(2,'0');
export const gateXLSectionUrl=(subject,i)=>subjectUrl(subject)+'study/section-'+number(i)+'/';
const topicId=i=>'topic-'+number(i);
const html=(kind,body)=>'<div class="gate-xl" data-gate-xl="'+escape(kind)+'">'+body+'</div>';
const h2=(id,title)=>'<h2 id="'+escape(id)+'">'+escape(title)+'</h2>';
const link=(url,copy,opts={})=>'<a href="'+escape(url)+'"'+(opts.ext?' target="_blank" rel="noopener noreferrer"':'')+
 (opts.className?' class="'+escape(opts.className)+'"':'')+'>'+escape(copy)+(opts.ext?' <span class="gate-xl-external-arrow" aria-hidden="true">↗︎</span>':'')+'</a>';
const external=(url,name)=>link(url,name,{ext:true,className:'gate-xl-source'});
const heading=(eyebrow,title,description)=>'<div class="gate-xl-heading"><p class="gate-xl-kicker">'+escape(eyebrow)+'</p><strong class="gate-xl-heading-title">'+escape(title)+'</strong><p>'+escape(description)+'</p></div>';
const count=(n,singular)=>n+' '+singular+(n===1?'':'s');
const oldHint=subject=>oldCodes[subject.code]?' · 2026: '+oldCodes[subject.code]:' · Common to every GATE paper';
const actionLink=(url,label)=>link(url,label,{className:'gate-xl-action'});

function subjectCard(subject){
 const href=subjectUrl(subject);
 const symbol=subject.code==='GA'?'practice':paperSymbol(subject.slug,subject.title);
 return '<a class="gate-xl-card" data-xl-subject="'+escape(subject.code)+'" href="'+escape(href)+'">'+
   '<span class="gate-xl-card-icon" aria-hidden="true">'+scientificIcon(symbol)+'</span>'+
   '<span class="gate-xl-card-code">'+escape(subject.code+oldHint(subject))+'</span><h3>'+escape(subject.title)+'</h3>'+
   '<p>'+escape(marks(subject)+' marks · '+count(subject.sections.length,'syllabus section'))+'</p>'+
   '<span class="gate-xl-card-link">Open subject '+icon('arrow')+'</span></a>';
}

export function gateXLHub(){
 return html('hub',
   '<div class="gate-xl-pattern">'+heading('GATE 2027 · Paper structure','100 marks in total','General Aptitude and Chemistry are compulsory. Choose any two of the five Life Sciences electives.')+
   '<dl><div><dt>General Aptitude</dt><dd>15 marks</dd></div><div><dt>Chemistry · XL0</dt><dd>25 marks</dd></div><div><dt>2 electives</dt><dd>60 marks</dd></div></dl></div>'+
   '<section class="gate-xl-group" aria-labelledby="xl-required">'+h2('xl-required','Compulsory components')+
   '<div class="gate-xl-cards gate-xl-required">'+gateXLSubjects.filter(required).map(subjectCard).join('')+'</div></section>'+
   '<section class="gate-xl-group" aria-labelledby="xl-electives">'+h2('xl-electives','Choose any two electives')+
   '<p class="gate-xl-lead">Each elective is worth 30 marks. Use the section lists to compare what you need to study.</p>'+
   '<div class="gate-xl-cards">'+gateXLSubjects.filter(s=>!required(s)).map(subjectCard).join('')+'</div></section>'+
   '<p class="gate-xl-resources">'+external(officialIndex,'Official 2027 papers and syllabus · IIT Madras')+'</p>');
}

function subjectIntro(subject){
 const explanation=subject.code==='GA'?'General Aptitude is common to all GATE papers.':
   subject.code==='XL0'?'Chemistry is required for every candidate taking Life Sciences.':
    'Choose this as one of your two Life Sciences electives.';
 return '<div class="gate-xl-subject-intro">'+heading(role(subject)+' · '+marks(subject)+' marks',subject.code+oldHint(subject),explanation)+
   '<p>'+external(subject.officialUrl,'Official '+subject.code+' syllabus')+'</p></div>';
}

function sectionList(subject,brief=false){
 return '<nav class="gate-xl-section-nav" aria-label="'+escape(subject.title+' syllabus sections')+'"><ol>'+
  subject.sections.map((s,i)=>'<li><a href="'+escape(gateXLSectionUrl(subject,i))+'"><span class="gate-xl-section-number" aria-hidden="true">'+number(i)+'</span>'+
   '<span class="gate-xl-topic-icon" aria-hidden="true">'+scientificIcon(scientificSymbol(s.title,subject.code==='GA'?'practice':paperSymbol(subject.slug,subject.title)))+'</span>'+
   '<span class="gate-xl-section-name"><strong>'+escape(s.title)+'</strong>'+(brief?'':'<span>'+escape(count(s.topics.length,'topic'))+'</span>')+'</span>'+
   '<span aria-hidden="true" class="gate-xl-chevron">›</span></a></li>').join('')+'</ol></nav>';
}

function subjectDashboard(subject){
 const href=subjectUrl(subject);
 return html('subject',subjectIntro(subject)+
   '<nav class="gate-xl-mode-nav" aria-label="'+escape(subject.title+' preparation methods')+'"><ul>'+
   Object.entries(settings).map(([slug,[title,copy]])=>'<li><a href="'+escape(href+slug+'/')+'"><strong>'+escape(title)+'</strong><span>'+escape(copy)+'</span></a></li>').join('')+
   '</ul></nav><section class="gate-xl-group" aria-labelledby="xl-sections">'+h2('xl-sections','Syllabus sections')+sectionList(subject,true)+'</section>');
}

function studyIndex(subject){
 return html('study',subjectIntro(subject)+'<section class="gate-xl-group" aria-labelledby="xl-sections">'+
  h2('xl-sections','2027 syllabus sections')+'<p class="gate-xl-lead">Open a section to see its topics. This is a syllabus map, not a set of full lessons.</p>'+
  sectionList(subject)+'</section>');
}

function sectionPage(subject,i){
 const section=subject.sections[i],prev=subject.sections[i-1],next=subject.sections[i+1];
 return html('section','<div class="gate-xl-section-meta"><p class="gate-xl-kicker">'+escape(subject.code+' · Section '+(i+1)+' of '+subject.sections.length)+'</p>'+
  '<p>'+external(subject.officialUrl,'Official '+subject.code+' syllabus')+'</p></div>'+
  (section.summary?'<p class="gate-xl-lead">'+escape(section.summary)+'</p>':'')+
  '<details class="gate-xl-topic-index"><summary>Jump to a topic</summary><nav aria-label="Jump to a syllabus topic"><ol>'+
  section.topics.map((topic,j)=>'<li><a href="#'+topicId(j)+'">'+escape(topic)+'</a></li>').join('')+'</ol></nav></details>'+
  '<section class="gate-xl-group" aria-labelledby="xl-topic-list">'+h2('xl-topic-list','Syllabus topics')+'<ul class="gate-xl-topics">'+
  section.topics.map((topic,j)=>'<li id="'+topicId(j)+'"><span class="gate-xl-topic-number" aria-hidden="true">'+number(j)+'</span>'+
   '<span>'+escape(topic)+'</span><a href="#'+topicId(j)+'" class="gate-xl-permalink" aria-label="'+escape('Link to syllabus topic '+(j+1))+ '">#</a></li>').join('')+
  '</ul></section>'+
  '<nav class="gate-xl-section-pager" aria-label="Syllabus section navigation">'+
   (prev?actionLink(gateXLSectionUrl(subject,i-1),'← Previous section: '+prev.title):'')+
   actionLink(subjectUrl(subject)+'study/','All '+subject.code+' sections')+
   (next?actionLink(gateXLSectionUrl(subject,i+1),'Next section: '+next.title+' →'):'')+'</nav>');
}

function resourcePanel(subject,mode,exam,paper,unit=''){
 const href=subjectUrl(subject), syllabus=href+'study/';
 if(mode==='quick-revision')return html('revision',heading('Availability','Quick Revision notes not yet available',
  'The revised 2027 syllabus is available to browse; this page does not have verified GATE XL revision notes yet.')+
  '<p class="gate-xl-resources">'+actionLink(syllabus,'Open 2027 syllabus sections')+'</p>');
 if(mode==='previous-year-papers')return html('archive',heading('Official archive','Read past papers from IIT Madras',
  'BioSins has not imported full GATE XL papers here. Use the official downloads and look for Life Sciences (XL). Use the section codes printed on the paper for that year.')+
  '<p class="gate-xl-resources">'+external(officialArchive,'Open official GATE downloads')+' '+actionLink(syllabus,'View the 2027 syllabus')+'</p>');
 const practice=paper&&practiceConfig(exam,paper).questions.some(q=>!unit||q.unit===unit);
 return html('practice',heading('Availability',practice?'Original starter questions':'Practice set not yet available',practice?
  'These BioSins questions use the earlier topic labels. They are not official papers or a complete 2027 syllabus question bank.':
  'No reviewed BioSins starter questions are available for this subject or legacy topic yet.')+
  '<p class="gate-xl-resources">'+actionLink(syllabus,'View the 2027 syllabus')+' '+external(officialArchive,'Open official GATE downloads')+'</p>')+
  (practice?practicePanel(exam,paper,unit):'');
}

function legacyUnitPanel(subject,oldTitle){
 return html('legacy',heading('Earlier BioSins outline',oldTitle,
  'This address is retained from the earlier topic list. Its number is not a section number in the revised 2027 syllabus.')+
  '<p class="gate-xl-resources">'+actionLink(subjectUrl(subject)+'study/','Open the official 2027 syllabus map')+'</p>');
}

export function addGateXLPages({add,exam,base,yearSlots}){
 const examCrumbs=[...base,[exam.name,gateXLRoot]];
 function xl(path,title,description,crumbs,body,indexable=false,starter=false){
  const created=add(path,title,description,crumbs,body,indexable);
  created.bodyClass+=' gate-xl-page';
  created.styles.push('/css/gate-xl-2027.css');
  if(starter){created.styles.push('/css/biology-practice.css');created.scripts=['/js/biology-practice.js'];}
 }
 xl(gateXLRoot,exam.name,'Explore the revised GATE 2027 Life Sciences syllabus and paper structure.',[...base,[exam.name]],gateXLHub(),true);
 for(const subject of gateXLSubjects){
  const href=subjectUrl(subject), paper=exam.papers.find(p=>p.slug===subject.slug);
  const crumbs=[...examCrumbs,[subject.title,href]];
  xl(href,subject.title+' · GATE XL','GATE 2027 · '+subject.code+' · '+role(subject)+' · '+marks(subject)+' marks.',[...examCrumbs,[subject.title]],subjectDashboard(subject),true);
  xl(href+'study/',subject.title+' · Study','Browse the revised GATE 2027 syllabus section by section.',[...crumbs,['Study']],studyIndex(subject),true);
  for(const [i,section] of subject.sections.entries()){
   xl(gateXLSectionUrl(subject,i),section.title,'GATE 2027 · '+subject.title+' · Section '+(i+1),[...crumbs,['Study',href+'study/'],['Section '+(i+1)]],sectionPage(subject,i),true);
  }
  for(const mode of Object.keys(settings).filter(k=>k!=='study')){
   const [label,description]=settings[mode];
   xl(href+mode+'/',subject.title+' · '+label,description,[...crumbs,[label]],resourcePanel(subject,mode,exam,paper),false,
    mode==='practice'&&Boolean(paper&&practiceConfig(exam,paper).questions.length));
  }
  if(!paper)continue;
  const archive=href+'previous-year-papers/';
  for(const y of yearSlots){
   xl(archive+y+'/',subject.title+' · '+y,'Previous-year paper archive link.',[...crumbs,['Previous Year Papers',archive],[String(y)]],
    resourcePanel(subject,'previous-year-papers',exam,paper));
  }
  for(const [i,oldTitle] of paper.units.entries()){
   const n=number(i), url=href+'unit-'+n+'/', uCrumbs=[...crumbs,[oldTitle,url]];
   const details=legacyUnitPanel(subject,oldTitle);
   xl(url,oldTitle,'Earlier GATE XL topic address.',[...crumbs,[oldTitle]],details);
   for(const [mode,[label]] of Object.entries(settings)){
    const withPractice=mode==='practice'&&practiceConfig(exam,paper).questions.some(q=>q.unit===n);
    const body=details+(mode==='study'||mode==='quick-revision'?'':resourcePanel(subject,mode,exam,paper,n));
    xl(url+mode+'/',oldTitle+' · '+label,'Earlier GATE XL topic address.',[...uCrumbs,[label]],body,false,withPractice);
   }
   for(const y of yearSlots){
    xl(url+'previous-year-papers/'+y+'/',oldTitle+' · '+y,'Earlier GATE XL topic archive address.',
      [...uCrumbs,['Previous Year Papers',url+'previous-year-papers/'],[String(y)]],
      details+resourcePanel(subject,'previous-year-papers',exam,paper,n));
   }
  }
 }
}
