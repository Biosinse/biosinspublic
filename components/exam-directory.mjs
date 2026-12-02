import {originalPaper} from '../data/past-papers.mjs';
import {paperYearPanel,makePaperPages} from './past-paper.mjs';
import {practicePanel} from './biology-practice.mjs';
import {scientificIcon,scientificSymbol,examSymbol,paperSymbol,unitSymbol} from './scientific-icons.mjs';
import {upesscRoot,zoologyUnits,unitUrl} from '../data/upessc.mjs';

import {examDirectory,groups,yearSlots} from '../data/exam-directory.mjs';
import {pageIntro,escape,icon,button} from './ui.mjs';
import {ecologyRoot} from '../data/ecology.mjs';
const root=e=>'/exams/'+e.slug+'/';
const paperRoot=(e,p)=>root(e)+p.slug+'/';
const unitRoot=(e,p,i)=>paperRoot(e,p)+'unit-'+String(i+1).padStart(2,'0')+'/';
const base=[['Competitive Exams','/exams/']];
const source=(url,label='Official syllabus / examination source')=>url?'<p class="directory-source"><a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+' ↗</a></p>':'';
const wrap=(title,description,crumbs,body)=>'<div class="container exam-directory">'+pageIntro({eyebrow:'BioSins / Exam preparation',title:escape(title),description:escape(description),crumbs})+body+'</div>';
const card=(url,title,meta,copy,symbol=scientificSymbol(title))=>'<a class="directory-card" href="'+escape(url)+'">'+scientificIcon(symbol)+'<span class="eyebrow">'+escape(meta)+'</span><h3>'+escape(title)+'</h3><p>'+escape(copy)+'</p><span class="text-link">Open '+icon('arrow')+'</span></a>';
const grid=cards=>'<div class="directory-grid">'+cards.join('')+'</div>';
export function directoryLanding(){return groups.map(([key,label])=>'<section class="directory-group"><h2>'+escape(label)+'</h2>'+grid(examDirectory.filter(e=>e.group===key).map(e=>card(e.existing||root(e),e.name,e.cycle||'Exam pathway',e.papers.length+' subject or paper pathways',examSymbol(e.slug))))+'</section>').join('');}
const actions=(url,unit=false)=>'<div class="directory-grid directory-actions">'+[card(url+'study/','Study','Learn','Detailed lessons and concept explanations.','book'),card(url+'quick-revision/','Quick Revision','Review','Concise revision material.','spark'),card(url+'previous-year-papers/','Previous Year Papers','Explore archives',unit?'Unit-tagged questions by year.':'Browse examination papers by year.','paper'),card(url+'practice/','Practice at Your Own Pace','Personalise','Choose units, sections, topics and question count.','practice')].join('')+'</div>';
const yearGrid=(url,exam,paper)=>grid(yearSlots.map(y=>{const py=exam&&paper?originalPaper(exam.slug,paper.slug,y):null;return card(url+y+'/',String(y),py?'Original paper available':'Archive year',py?py.session+' · '+py.questions.length+' questions · Attend or view':'Check paper availability.','calendar');}));
const yearNote=(e,unit=false)=>'<div class="directory-notice"><strong>Archive status</strong><p>Year cards are navigation slots. No paper is claimed as hosted or verified until an individual paper and its session have been checked.'+(unit?' Unit-tagged questions have not been extracted.':'')+'</p></div>'+source(e.archive||e.source,e.archive?'Official paper archive (choose year and paper)':'Official examination source');
const pending=(type)=>'<div class="directory-notice"><strong>'+escape(type)+' content in preparation</strong><p>This page is organised for future verified BioSins material. No completed lesson, revision sheet or previous-year paper is claimed.</p></div>';
export function makeDirectoryPages(){
const pages=[];const add=(path,title,description,crumbs,body,indexable=false)=>pages.push({path,title,description,pillar:'exams',content:wrap(title,description,crumbs,body),bodyClass:'exam-directory-page',styles:['/css/exam-directory.css'],indexable});
for(const e of examDirectory){
 if(e.existing)continue;
 const er=root(e), ec=[...base,[e.name,er]];
 add(er,e.name,'Choose your subject or examination paper.',[...base,[e.name]],(e.note?'<p class="directory-notice">'+escape(e.note)+'</p>':'')+source(e.source)+(e.legacy?'<p>'+button('Existing Assistant Professor subject directory',e.legacy,'outline')+'</p>':'')+(e.slug==='cuet'?['ug','pg'].map(level=>'<h2 class="directory-heading">CUET '+level.toUpperCase()+'</h2>'+grid(e.papers.filter(p=>p.slug.startsWith(level+'-')).map(p=>card(paperRoot(e,p),p.name,p.code,p.units.length+' study units',paperSymbol(p.slug,p.name))))).join(''):grid(e.papers.map(p=>card(paperRoot(e,p),p.name,p.code,p.units.length+' study units',paperSymbol(p.slug,p.name))))),e.slug==='csir-net'||e.slug==='upessc');
 for(const p of e.papers){
 const pr=paperRoot(e,p), pc=[...ec,[p.name,pr]];
 const intro='Choose how you want to prepare. Study and revision contain the unitwise outline; practice lets you build your own session.';
 add(pr,p.name,intro,[...ec,[p.name]],source(p.source||e.source)+actions(pr),e.slug==='csir-net'||e.slug==='upessc');
 add(pr+'practice/',p.name+' · Practice at Your Own Pace','Build a personalised biology practice session.',[...pc,['Practice at Your Own Pace']],practicePanel(e,p));
 pages.at(-1).styles.push('/css/biology-practice.css');pages.at(-1).scripts=['/js/biology-practice.js'];
 for(const [kind,label] of [['study','Study'],['quick-revision','Quick Revision']]){
 add(pr+kind+'/',p.name+' · '+label,'Choose a unit to continue.',[...pc,[label]],grid(p.units.map((u,i)=>card(unitRoot(e,p,i)+kind+'/',u,'Unit '+(i+1),label,unitSymbol(u,p)))));
 }
 const archive=pr+'previous-year-papers/';
 add(archive,p.name+' · Previous Year Papers','Browse by examination year.',[...pc,['Previous Year Papers']],(originalPaper(e.slug,p.slug,2026)?'<p class="directory-notice">June 2026 is available as a full original-paper reader and timed mock. Estimated scoring uses independently solved BioSins answers. Other years are awaiting import.</p>':yearNote(e))+yearGrid(archive,e,p)+'<h2 class="directory-heading">Unit-specific previous-year questions</h2>'+grid(p.units.map((u,i)=>card(unitRoot(e,p,i)+'previous-year-papers/',u,'Unit '+(i+1),'Browse unit-tagged archive.',unitSymbol(u,p)))));
 for(const y of yearSlots){
 const py=originalPaper(e.slug,p.slug,y),yr=archive+y+'/';
 if(py){
  add(yr,py.subject+' · '+py.session,'Choose Attend Mock or View Paper.',[...pc,['Previous Year Papers',archive],[String(y)]],paperYearPanel(py,yr),false);
  pages.at(-1).styles.push('/css/past-paper.css');
  pages.push(...makePaperPages(py,yr,[...pc,['Previous Year Papers',archive],[String(y),yr]]));
 }else add(yr,p.name+' · '+y,'Question paper and answer key availability.',[...pc,['Previous Year Papers',archive],[String(y)]],yearNote(e));
 }
 for(const [i,u] of p.units.entries()){
 const ur=unitRoot(e,p,i),uc=[...pc,[u,ur]];
 let existing=e.slug==='csir-net'&&i===9?'<p>'+button('Open existing Ecology notes',ecologyRoot)+'</p>':'';
 if(e.slug==='upessc'){const n=String(i+1).padStart(2,'0');const old=zoologyUnits.find(x=>x.number===n);const href=n==='02'?'/exams/upessc/zoology/cell-membrane/':old?unitUrl(old):upesscRoot+'unit-'+n+'/';existing='<p>'+button('Open existing UPESSC unit material',href)+'</p>';}
 add(ur,u,'Choose how to prepare this topic.',[...pc,[u]],actions(ur,true)+existing);
 add(ur+'practice/',u+' · Practice at Your Own Pace','Build a session with this unit preselected.',[...uc,['Practice at Your Own Pace']],practicePanel(e,p,String(i+1).padStart(2,'0')));
 pages.at(-1).styles.push('/css/biology-practice.css');pages.at(-1).scripts=['/js/biology-practice.js'];
 add(ur+'study/',u+' · Study','Concept explanations and study notes.',[...uc,['Study']],existing||pending('Study'));
 add(ur+'quick-revision/',u+' · Quick Revision','High-yield review.',[...uc,['Quick Revision']],pending('Quick revision'));
 const ua=ur+'previous-year-papers/';
 add(ua,u+' · Previous Year Papers','Browse unit-tagged questions by year.',[...uc,['Previous Year Papers']],yearNote(e,true)+yearGrid(ua)+'<p>'+button('Full examination papers',archive,'outline')+'</p>');
 for(const y of yearSlots)add(ua+y+'/',u+' · '+y,'Unit-specific question availability.',[...uc,['Previous Year Papers',ua],[String(y)]],yearNote(e,true)+'<p>'+button('Full paper archive for '+y,archive+y+'/','outline')+'</p>');
 }
 }
}
return pages;
}
