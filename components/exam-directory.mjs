import {microscopyLessons} from './unit14-microscopy.mjs';
import {medicalImagingLessons} from './unit14-medical-imaging.mjs';
import {unit14Chapters} from '../data/csir-unit14-study-index.mjs';
import {electrophysiologyLessons} from './unit14-electrophysiology.mjs';
import {studyIndex,textbookOnly,unit13Introduction} from './study-index.mjs';
import {unit13VectorCosmids} from './unit13-vector-cosmids.mjs';
import {unit13VectorM13} from './unit13-vector-m13.mjs';
import {unit13VectorLambda} from './unit13-vector-lambda.mjs';
import {unit13VectorPgem} from './unit13-vector-pgem.mjs';
import {unit13VectorPuc} from './unit13-vector-puc.mjs';
import {unit13VectorPbr322} from './unit13-vector-pbr322.mjs';
import {unit13VectorIncompatibility} from './unit13-vector-incompatibility.mjs';
import {unit13VectorMultipleSites} from './unit13-vector-multiple-sites.mjs';
import {unit13VectorMarkers} from './unit13-vector-markers.mjs';
import {unit13VectorCopyNumber} from './unit13-vector-copy-number.mjs';
import {unit13VectorFoundations} from './unit13-vector-foundations.mjs';
import {unit13TopoisomerasesTopo} from './unit13-topoisomerases-topo.mjs';
import {unit13DnaseRnase} from './unit13-dnase-rnase.mjs';
import {unit13S1MungBean} from './unit13-s1-mung-bean.mjs';
import {unit13ExoEndoNucleases} from './unit13-exo-endo-nucleases.mjs';
import {unit13PolynucleotideKinase} from './unit13-polynucleotide-kinase.mjs';
import {unit13AlkalinePhosphatase} from './unit13-alkaline-phosphatase.mjs';
import {unit13TerminalTransferase} from './unit13-terminal-transferase.mjs';
import {unit13ReverseTranscriptase} from './unit13-reverse-transcriptase.mjs';
import {unit13Sections} from '../data/csir-unit13-study-index.mjs';
import {unit13RecognitionPalindromes} from './unit13-recognition-palindromes.mjs';
import {unit13ThermostablePolymerases} from './unit13-thermostable-polymerases.mjs';
import {unit13T4DnaPolymerase} from './unit13-t4-dna-polymerase.mjs';
import {unit13PolIKlenow} from './unit13-pol-i-klenow.mjs';
import {unit13DnaLigases} from './unit13-dna-ligases.mjs';
import {unit13MethylationSensitivity} from './unit13-methylation-sensitivity.mjs';
import {unit13StarActivity} from './unit13-star-activity.mjs';
import {unit13IsoNeoIsocaudomers} from './unit13-iso-neo-isocaudomers.mjs';
import {unit13StickyBluntEnds} from './unit13-sticky-blunt-ends.mjs';
import {unit13RestrictionNomenclature} from './unit13-restriction-nomenclature.mjs';
import {unit13RestrictionClassification} from './unit13-restriction-classification.mjs';
import {unit13RestrictionStudy} from './unit13-restriction-study.mjs';
import {tetrapodsAmniotesChapterTitle,tetrapodsAmniotesChapterDescription,unit09TetrapodsAmniotesChapter} from './unit09-tetrapods-amniotes-chapter.mjs';
import {earlyVertebratesChapterTitle,earlyVertebratesChapterDescription,unit09EarlyVertebratesChapter} from './unit09-early-vertebrates-chapter.mjs';
import {protostomesChapterTitle,protostomesChapterDescription,unit09ProtostomesChapter} from './unit09-protostomes-chapter.mjs';
import {earlyAnimalLineagesChapterTitle,earlyAnimalLineagesChapterDescription,unit09EarlyAnimalLineagesChapter} from './unit09-early-animal-lineages-chapter.mjs';
import {plantAnatomyChapterTitle,plantAnatomyChapterDescription,unit09PlantAnatomyChapter} from './unit09-plant-anatomy-chapter.mjs';
import {floweringPlantsChapterTitle,floweringPlantsChapterDescription,unit09FloweringPlantsChapter} from './unit09-flowering-plants-chapter.mjs';
import {gymnospermsChapterTitle,gymnospermsChapterDescription,unit09GymnospermsChapter} from './unit09-gymnosperms-chapter.mjs';
import {fernsChapterTitle,fernsChapterDescription,unit09FernsChapter} from './unit09-ferns-chapter.mjs';
import {bryophytesChapterTitle,bryophytesChapterDescription,unit09BryophytesChapter} from './unit09-bryophytes-chapter.mjs';
import {fungalRolesChapterTitle,fungalRolesChapterDescription,unit09FungalRolesChapter} from './unit09-fungal-roles-chapter.mjs';
import {fungiChapterTitle,fungiChapterDescription,unit09FungiChapter} from './unit09-fungi-chapter.mjs';
import {moldsChapterTitle,moldsChapterDescription,unit09MoldsChapter} from './unit09-molds-chapter.mjs';
import {protozoaChapterTitle,protozoaChapterDescription,unit09ProtozoaChapter} from './unit09-protozoa-chapter.mjs';
import {algaeChapterTitle,algaeChapterDescription,unit09AlgaeChapter} from './unit09-algae-chapter.mjs';
import {microbialRolesChapterTitle,microbialRolesChapterDescription,unit09MicrobialRolesChapter} from './unit09-microbial-roles-chapter.mjs';
import {virusesChapterTitle,virusesChapterDescription,unit09VirusesChapter} from './unit09-viruses-chapter.mjs';
import {microbialChapterTitle,microbialChapterDescription,unit09MicrobialChapter} from './unit09-microbial-chapter.mjs';
import {taxonomyChapterTitle,taxonomyChapterDescription,unit09TaxonomyChapter} from './unit09-taxonomy-chapter.mjs';
import {humanEvolutionChapterTitle,humanEvolutionChapterDescription,unit09HumanEvolutionChapter} from './unit09-human-evolution-chapter.mjs';
import {unit09StudyIntroduction} from './unit09-study-introduction.mjs';
import {chapterTitle,chapterDescription,unit09OriginChapter} from './unit09-origin-chapter.mjs';
import {cellularChapterTitle,cellularChapterDescription,unit09CellularChapter} from './unit09-cellular-chapter.mjs';
import {mechanismsChapterTitle,mechanismsChapterDescription,unit09MechanismsChapter} from './unit09-mechanisms-chapter.mjs';
import {speciationChapterTitle,speciationChapterDescription,unit09SpeciationChapter} from './unit09-speciation-chapter.mjs';
import {extinctionChapterTitle,extinctionChapterDescription,unit09ExtinctionChapter} from './unit09-extinction-chapter.mjs';
import {radiationChapterTitle,radiationChapterDescription,unit09RadiationChapter} from './unit09-radiation-chapter.mjs';
import {coevolutionChapterTitle,coevolutionChapterDescription,unit09CoevolutionChapter} from './unit09-coevolution-chapter.mjs';
import {addGateXLPages} from './gate-xl-2027.mjs';
import {csirPypPracticePanel} from './csir-pyp-practice.mjs';
import {originalPaper} from '../data/past-papers.mjs';
import {addHighYieldPages,tableLibraryRoot,tableUnitUrl} from './csir-revision-tables.mjs';
import {paperYearPanel,makePaperPages} from './past-paper.mjs';
import {practicePanel} from './biology-practice.mjs';
import {scientificIcon,scientificSymbol,examSymbol,paperSymbol,unitSymbol} from './scientific-icons.mjs';
import {upesscRoot,zoologyUnits,unitUrl} from '../data/upessc.mjs';

import {examDirectory,groups,yearSlots,activeExamsForGroup} from '../data/exam-directory.mjs';
import {pageIntro,escape,icon,button,preparationBanner} from './ui.mjs';
import {ecologyRoot} from '../data/ecology.mjs';
const root=e=>'/exams/'+e.slug+'/';
const paperRoot=(e,p)=>root(e)+p.slug+'/';
const unitRoot=(e,p,i)=>paperRoot(e,p)+'unit-'+String(i+1).padStart(2,'0')+'/';
const base=[['Competitive Exams','/exams/']];
const source=(url,label='Official syllabus / examination source')=>url?'<p class="directory-source"><a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+' ↗</a></p>':'';
const wrap=(title,description,crumbs,body)=>'<div class="container exam-directory">'+pageIntro({eyebrow:'BioSins / Exam preparation',title:escape(title),description:escape(description),crumbs})+body+'</div>';
const card=(url,title,meta,copy,symbol=scientificSymbol(title))=>'<a class="directory-card" href="'+escape(url)+'">'+scientificIcon(symbol)+'<span class="eyebrow">'+escape(meta)+'</span><h3>'+escape(title)+'</h3><p>'+escape(copy)+'</p></a>';
const grid=cards=>'<div class="directory-grid">'+cards.join('')+'</div>';

// CSIR Life Sciences archive: cycle year is not necessarily the examination date.
// Sources: CSIR-HRDG Question-Answer Keys Archive and NTA examination schedules.
// https://csirhrdg.res.in/Home/Index/1/Default/3545/81
// https://pathfinderacademy.in/csir-net-life-sciences-previous-year-question-papers.html
const lsArchive=(e,p)=>e.slug==='csir-net'&&p.slug==='life-sciences';
const lsYears=Array.from({length:16},(_,i)=>2026-i);
const lsCycle=(slug,label,date,entries)=>({slug,label,date,entries});
const lsShift=(n,status='pending')=>({slug:'shift-'+n,label:'Shift '+n,status,kind:'shift'});
const lsPair=(slug,label,date)=>lsCycle(slug,label,date,[lsShift(1),lsShift(2)]);
const lsSingle=(slug,label,date,status='pending')=>lsCycle(slug,label,date,[{slug:'paper',label:'Single paper',status}]);
// Printed booklet codes are variants, not separate CBT shifts. Confirm actual question equivalence at import.
const lsBooklets=(slug,label,date)=>lsCycle(slug,label,date,['A','B','C'].map(code=>({slug:'set-'+code.toLowerCase(),label:'Booklet '+code,status:'pending',kind:'booklet'})));
const lsHistorical={
 2026:[lsCycle('december','December 2026 · Life Sciences and Biotechnology','19 December 2026',[lsShift(2,'scheduled')]),lsCycle('june','June 2026','17 July 2026',[lsShift(1,'ready')])],
 2025:[lsCycle('december','December 2025','18 December 2025',[lsShift(1)]),lsCycle('june','June 2025','28 July 2025',[lsShift(1)])],
 2024:[lsPair('december','December 2024','1 March 2025'),lsPair('june','June 2024','26 July 2024')],
 2023:[lsPair('december','December 2023','26 December 2023'),lsPair('december-2022-june-2023','December 2022 – June 2023 (merged cycle)','6 June 2023')],
 2022:[lsPair('june','June 2022','17 September 2022')],
 2021:[lsPair('june','June 2021','17 February 2022')],
 2020:[lsPair('june','June 2020','21 November 2020')],
 2019:[lsCycle('december','December 2019','15 December 2019; regional re-exam 27 December 2019',[{slug:'2019-12-15',label:'Main examination · 15 December',status:'pending'},{slug:'2019-12-27-assam-meghalaya',label:'Assam and Meghalaya re-exam · 27 December',status:'pending'}]),lsBooklets('june','June 2019','16 June 2019')]
};
const printedDates={
 2018:['16 December 2018','17 June 2018'],
 2017:['17 December 2017','18 June 2017'],
 2016:['18 December 2016','19 June 2016'],
 2015:['20 December 2015','21 June 2015'],
 2014:['21 December 2014','22 June 2014'],
 2013:['22 December 2013','23 June 2013'],
 2012:['23 December 2012','17 June 2012'],
 2011:['December 2011','19 June 2011']
};
const lsCycles=y=>lsHistorical[y]||['december','june'].map((m,i)=>{
 const label=(m==='june'?'June ':'December ')+y,date=printedDates[y][i];
 if(y>=2015||(y===2014&&m==='december')||(y===2013&&m==='june')||(y===2013&&m==='june'))return lsBooklets(m,label,date);
 if(y===2013&&m==='december')return lsCycle(m,label,date,[{slug:'paper',label:'Main examination · printed paper',status:'pending',kind:'printed'},{slug:'guwahati',label:'Guwahati · additional paper',date:'Guwahati examination date to verify',status:'pending',kind:'regional'}]);
 if(y===2012)return lsCycle(m,label,date,[{slug:'set-a',label:'Booklet A',status:'pending',kind:'booklet'}]);
 return lsCycle(m,label,date,[{slug:'paper',label:'Printed paper · booklet codes to verify',status:'pending',kind:'printed'}]);
});
const lsImported=(year,cycle,entry)=>originalPaper('csir-net','life-sciences',year,cycle,entry);
const lsEntries=y=>lsCycles(y).map(c=>({...c,entries:c.entries.map(x=>({...x,status:lsImported(y,c.slug,x.slug)?'ready':x.status==='scheduled'?'scheduled':'pending'}))}));
const lsYearGrid=url=>grid(lsYears.map(y=>{const cycles=lsEntries(y);return card(url+y+'/',String(y),cycles.some(c=>c.entries.some(x=>x.status==='ready'))?'Original paper available':'Historical archive',cycles.map(c=>c.label).join(' · ')+(y===2022?' · merged December cycle linked':'') ,'calendar');}));
const lsNotice='<div class="directory-notice"><strong>Session and shift archive</strong><p>Years follow the official examination cycle, not the calendar date on which the exam took place. Distinct shifts, merged cycles and regional re-examinations are listed separately. Printed booklet codes A, B and C are variants of an examination, not additional shifts. Additional booklet codes require source verification. Pending entries are not yet playable; no duplicate or invented papers are created.</p></div>';

const categoryRoot=key=>'/exams/category/'+key+'/';
const categoryInfo={ug:['Undergraduate examinations','KCET, CUET UG and NEET UG; quick access to KSET eligibility.','cap'],pg:['Postgraduate examinations','GATE Life Sciences, Biotechnology and Ecology & Evolution.','flask'],research:['Research & PhD examinations','CSIR NET and GATE Life Sciences and Biotechnology.','microscope'],teaching:['Teaching & eligibility examinations','SET and Karnataka SET.','chalkboard'],applied:['Agriculture, health & applied biosciences','Specialised agricultural, biomedical and pharmacy pathways.','farm']};
const cuetLevelRoot=level=>'/exams/cuet/'+level+'/';
const cuetPapers=(e,level)=>e.papers.filter(p=>p.slug.startsWith(level+'-'));
const cuetCard=(e,level)=>card(cuetLevelRoot(level),'CUET '+level.toUpperCase(),e.cycle||'Exam pathway',cuetPapers(e,level).length+' subject or paper pathways',examSymbol(e.slug));
const directSubject=e=>e.papers.length===1&&!['niper-jee','set-slet'].includes(e.slug);
const categoryExamCard=(e,key)=>e.slug==='cuet'?cuetCard(e,'ug'):card(e.existing||(directSubject(e)?paperRoot(e,e.papers[0]):root(e)),e.slug==='csir-net'?'Joint CSIR–UGC NET':e.name,e.slug==='kset'&&key==='ug'?'Teaching eligibility (not UG entrance)':e.cycle||'Exam pathway',directSubject(e)?e.papers[0].name:e.papers.length+' subject or paper pathways',examSymbol(e.slug));
const categoryExams=key=>activeExamsForGroup(key).map(e=>categoryExamCard(e,key));
const categoryBody=key=>key==='research'?'<h2 class="directory-heading">Research eligibility</h2>'+grid(activeExamsForGroup(key).filter(e=>e.slug==='csir-net').map(e=>categoryExamCard(e,key)))+'<h2 class="directory-heading">PhD entrance pathways</h2>'+grid(activeExamsForGroup(key).filter(e=>e.slug!=='csir-net').map(e=>categoryExamCard(e,key))):grid(categoryExams(key));
export function directoryLanding(){return grid(groups.map(([key])=>{const [title,copy,symbol]=categoryInfo[key];const count=categoryExams(key).length;return card(categoryRoot(key),title,count+' exam pathways',copy,symbol);}));}
const actions=(url,unit=false)=>'<div class="directory-grid directory-actions">'+[card(url+'study/','Study','Learn','Detailed lessons and concept explanations.','book'),card(url+'quick-revision/','Quick Revision','Review','Concise revision material.','spark'),card(url+'previous-year-papers/','Previous Year Papers','Explore archives',unit?'Unit-tagged questions by year.':'Browse examination papers by year.','paper'),card(url+'practice/','Practice at Your Own Pace','Personalise','Choose units, sections, topics and question count.','practice')].join('')+'</div>';
const yearGrid=(url,exam,paper)=>grid(yearSlots.map(y=>{const py=exam&&paper?originalPaper(exam.slug,paper.slug,y):null;return card(url+y+'/',String(y),py?'Original paper available':'Archive year',py?py.session+' · '+py.questions.length+' questions · Attend or view':'Check paper availability.','calendar');}));
const yearNote=(e,unit=false)=>'<div class="directory-notice"><strong>Archive status</strong><p>Year cards are navigation slots. No paper is claimed as hosted or verified until an individual paper and its session have been checked.'+(unit?' Unit-tagged questions have not been extracted.':'')+'</p></div>'+source(e.archive||e.source,e.archive?'Official paper archive (choose year and paper)':'Official examination source');
const practiceBody=(e,p,unit='')=>lsArchive(e,p)?csirPypPracticePanel(unit?'u'+unit:''):practicePanel(e,p,unit);
const addPracticeAssets=(page,e,p)=>{
 if(lsArchive(e,p)){
  page.bodyClass+=' csir-pace-page';
  page.styles.push('/css/past-paper.css','/css/csir-pyp-practice.css');
  page.scripts=['/js/csir-pyp-practice.js'];
 }else{
  page.styles.push('/css/biology-practice.css');
  page.scripts=['/js/biology-practice.js'];
 }
};
const pending=()=>preparationBanner();
export function makeDirectoryPages(){
const pages=[];const add=(path,title,description,crumbs,body,indexable=false)=>{
 const page={path,title,description,pillar:'exams',content:wrap(title,description,crumbs,body),bodyClass:'exam-directory-page'+(path.startsWith(tableLibraryRoot)?' hy-library-page':''),styles:['/css/exam-directory.css',...(path.startsWith(tableLibraryRoot)?['/css/revision-reader-v2.css']:[])],...(path.startsWith(tableLibraryRoot)?{scripts:['/js/revision-reader-v2.js']}:{}),indexable};
 pages.push(page);return page;
};
for(const [key] of groups){
 const [title,copy]=categoryInfo[key];
 add(categoryRoot(key),title,'Choose an examination to continue.',[...base,[title]],categoryBody(key),true);
}
// Retain the legacy category URL for existing breadcrumbs, without a visible landing card.
add(categoryRoot('applied'),'Agriculture, health & applied biosciences','This pathway is reserved for future expansion.',[...base,['Archived category']],preparationBanner('/exams/','Browse current examinations'),false).libraryHidden=true;
for(const e of examDirectory){
 if(e.existing)continue;
 if(e.slug==='gate-xl'){addGateXLPages({add,exam:e,base:[...base,[categoryInfo[e.group][0],categoryRoot(e.group)]],yearSlots});continue;}
 const er=root(e), categoryCrumbs=[...base,[categoryInfo[e.group][0],categoryRoot(e.group)]], ec=[...categoryCrumbs,[e.name,er]];
 if(!(directSubject(e)))add(er,e.slug==='cuet'?'CUET UG':e.name,e.slug==='cuet'?'Undergraduate subject pathways.':'Choose your subject or examination paper.',[...categoryCrumbs,[e.name]],(e.note?'<p class="directory-notice">'+escape(e.note)+'</p>':'')+source(e.source)+(e.legacy?'<p>'+button('Existing Assistant Professor subject directory',e.legacy,'outline')+'</p>':'')+(e.slug==='cuet'?grid([cuetCard(e,'ug')]):(['kset','ugc-net-biosciences'].includes(e.slug)?grid([card(e.slug==='kset'?er+'paper-1/':'/exams/ugc-net-paper-1/','Paper I','Common paper','Teaching and research aptitude','chalkboard'),card(er+'paper-ii/','Paper II','Subject paper','Choose a subject','book')]):grid(e.papers.map(p=>card(paperRoot(e,p),p.name,p.code,p.units.length+' study units',paperSymbol(p.slug,p.name)))))),e.slug==='csir-net'||e.slug==='upessc');
 if(e.slug==='cuet')for(const level of ['ug','pg']){
  const title='CUET '+level.toUpperCase(), categoryTitle=categoryInfo[level][0];
  add(cuetLevelRoot(level),title,'Choose your subject or examination paper.',[...base,[categoryTitle,categoryRoot(level)],[title]],source(cuetPapers(e,level)[0]?.source||e.source)+grid(cuetPapers(e,level).map(p=>card(paperRoot(e,p),p.name,p.code,p.units.length+' study units',paperSymbol(p.slug,p.name)))),true);
 }
 if(['kset','ugc-net-biosciences'].includes(e.slug)){
 if(e.slug==='ugc-net-biosciences')add(er+'paper-i/','Paper I','Common teaching and research aptitude.',[...ec,['Paper I']],'<p>'+button('Open Paper I syllabus outline','/exams/ugc-net-paper-1/','outline')+'</p>'+source(e.source));
 add(er+'paper-ii/','Paper II','Choose a subject.',[...ec,['Paper II']],grid(e.papers.filter(p=>p.slug!=='paper-1').map(p=>card(paperRoot(e,p),p.name,p.code,p.units.length+' study units',paperSymbol(p.slug,p.name)))));
 }
 for(const p of e.papers){
 const pr=paperRoot(e,p), parent=e.slug==='cuet'?[...base,[categoryInfo[p.slug.split('-')[0]][0],categoryRoot(p.slug.split('-')[0])],['CUET '+p.slug.split('-')[0].toUpperCase(),cuetLevelRoot(p.slug.split('-')[0])]]:directSubject(e)?categoryCrumbs:['kset','ugc-net-biosciences'].includes(e.slug)&&p.slug!=='paper-1'?[...ec,['Paper II',er+'paper-ii/']]:ec, pc=[...parent,[p.name,pr]];
 const intro='Choose how you want to prepare. Study and revision contain the unitwise outline; practice lets you build your own session.';
 const dashboard=(directSubject(e)&&e.note?'<p class="directory-notice">'+escape(e.note)+'</p>':'')+source(p.source||e.source)+actions(pr);
 add(pr,p.name,intro,[...parent,[p.name]],dashboard,e.slug==='csir-net'||e.slug==='upessc');
 // Keep the former exam URL working without showing a redundant subject selector.
 if(directSubject(e))add(er,p.name,intro,[...categoryCrumbs,[p.name]],dashboard,false);
 add(pr+'practice/',p.name+' · Practice at Your Own Pace','Build a personalised biology practice session.',[...pc,['Practice at Your Own Pace']],practiceBody(e,p));
 addPracticeAssets(pages.at(-1),e,p);
 for(const [kind,label] of [['study','Study'],['quick-revision','Quick Revision']]){
 add(pr+kind+'/',p.name+' · '+label,'Choose a unit to continue.',[...pc,[label]],(kind==='study'?studyIndex:grid)(p.units.map((u,i)=>card(kind==='quick-revision'&&lsArchive(e,p)?tableUnitUrl(i):unitRoot(e,p,i)+kind+'/',u,'Unit '+(i+1),label,unitSymbol(u,p)))));
 }
 if(lsArchive(e,p))addHighYieldPages({add,card,grid,p,pc,unitSymbol});
 const archive=pr+'previous-year-papers/';
 if(lsArchive(e,p)){
 add(archive,p.name+' · Previous Year Papers','Choose how to browse previous questions.',[...pc,['Previous Year Papers']],grid([card(archive+'by-year/','Year-wise papers','Full examination papers','Choose year, session and shift.','calendar'),card(archive+'by-unit/','Unit-wise questions','Topic-tagged practice','Choose a syllabus unit.','practice')]));
 add(archive+'by-year/',p.name+' · Year-wise papers','Choose an examination year.',[...pc,['Previous Year Papers',archive],['Year-wise papers']],lsNotice+lsYearGrid(archive));
 add(archive+'by-unit/',p.name+' · Unit-wise questions','Choose a unit to practise tagged questions.',[...pc,['Previous Year Papers',archive],['Unit-wise questions']],grid(p.units.map((u,i)=>card(unitRoot(e,p,i)+'practice/',u,'Unit '+(i+1),'Practice tagged questions',unitSymbol(u,p)))));
 for(const y of lsYears){
 const yr=archive+y+'/',yc=[...pc,['Previous Year Papers',archive],[String(y),yr]],cycles=lsEntries(y);
 add(yr,p.name+' · '+y,'Choose the official examination cycle.',[...pc,['Previous Year Papers',archive],[String(y)]],lsNotice+grid(cycles.map(c=>card(yr+c.slug+'/'+(c.entries.length===1?c.entries[0].slug+'/':''),c.label,c.entries.some(x=>x.status==='ready')?'Original paper available':c.entries.every(x=>x.status==='scheduled')?'Upcoming examination':'Archive cycle',c.date+' · '+c.entries.length+' paper entr'+(c.entries.length===1?'y':'ies')+(c.entries.some(x=>x.status==='ready')?' · Attend Mock or View Paper':''),'calendar')))+(y===2022?'<h2 class="directory-heading">Merged examination cycle</h2>'+grid([card(archive+'2023/december-2022-june-2023/','December 2022 – June 2023','Merged cycle','6 June 2023 · Shift 1 and Shift 2','calendar')]):''));
 for(const c of cycles){
 const cr=yr+c.slug+'/',cc=[...yc,[c.label,cr]];
 if(c.entries.length>1)add(cr,p.name+' · '+c.label,'Choose the individual examination paper.',[...yc,[c.label]],grid(c.entries.map(x=>card(cr+x.slug+'/',x.label,x.status==='ready'?'Original paper available':x.status==='scheduled'?'Upcoming':'Awaiting import',x.date||c.date,'paper'))));
 for(const x of c.entries){
 const xr=cr+x.slug+'/',xc=[...cc,[x.label,xr]];
 if(x.status==='ready'){
 const py=originalPaper(e.slug,p.slug,y,c.slug,x.slug);
 if(!py)throw Error('Ready CSIR paper has no imported data');
 add(xr,py.subject+' · '+py.session+' · '+x.label,'Choose Attend Mock or View Paper.',[...cc,[x.label]],paperYearPanel(py,xr));
 pages.at(-1).styles.push('/css/past-paper.css');pages.push(...makePaperPages(py,xr,xc));
 // Preserve original reader/mock URLs and the original paper ID used for saved attempts.
 if(y===2026&&c.slug==='june'&&x.slug==='shift-1')pages.push(...makePaperPages(py,yr,yc));
 }else{
 add(xr,p.name+' · '+c.label+' · '+x.label,x.status==='scheduled'?'Scheduled examination; no original paper exists yet.':'Original paper awaiting import.',[...cc,[x.label]],'<div class="directory-notice"><strong>'+escape(x.status==='scheduled'?'Upcoming examination':'Awaiting original paper import')+'</strong><p>'+escape(x.date||c.date)+'. '+(x.status==='scheduled'?'Attend Mock and View Paper will become available only after the exam and source validation.':'Attend Mock and View Paper will become available only after the distinct source paper is imported and checked.')+'</p></div>');
 }
 }
 if(c.entries.length===1){const target=pages.find(page=>page.path===cr+c.entries[0].slug+'/');pages.push({...target,path:cr,indexable:false});}
 }
 }
 }else{
 add(archive,p.name+' · Previous Year Papers','Browse by examination year.',[...pc,['Previous Year Papers']],(originalPaper(e.slug,p.slug,2026)?'<p class="directory-notice">June 2026 is available as a full original-paper reader and timed mock. Estimated scoring uses independently solved BioSins answers. Other years are awaiting import.</p>':yearNote(e))+yearGrid(archive,e,p)+'<h2 class="directory-heading">Unit-specific previous-year questions</h2>'+grid(p.units.map((u,i)=>card(unitRoot(e,p,i)+'previous-year-papers/',u,'Unit '+(i+1),'Browse unit-tagged archive.',unitSymbol(u,p)))));
 for(const y of yearSlots){
 const py=originalPaper(e.slug,p.slug,y),yr=archive+y+'/';
 if(py){
  add(yr,py.subject+' · '+py.session,'Choose Attend Mock or View Paper.',[...pc,['Previous Year Papers',archive],[String(y)]],paperYearPanel(py,yr),false);
  pages.at(-1).styles.push('/css/past-paper.css');
  pages.push(...makePaperPages(py,yr,[...pc,['Previous Year Papers',archive],[String(y),yr]]));
 }else add(yr,p.name+' · '+y,'Question paper and answer key availability.',[...pc,['Previous Year Papers',archive],[String(y)]],yearNote(e));
 }
 }
 for(const [i,u] of p.units.entries()){
 const ur=unitRoot(e,p,i),uc=[...pc,[u,ur]];
 let existing=e.slug==='csir-net'&&i===9?'<p>'+button('Open existing Ecology notes',ecologyRoot)+'</p>':'';
 if(e.slug==='upessc'){const n=String(i+1).padStart(2,'0');const old=zoologyUnits.find(x=>x.number===n);const href=n==='02'?'/exams/upessc/zoology/cell-membrane/':old?unitUrl(old):upesscRoot+'unit-'+n+'/';existing='<p>'+button('Open existing UPESSC unit material',href)+'</p>';}
 add(ur,u,'Choose how to prepare this topic.',[...pc,[u]],actions(ur,true)+existing);
 add(ur+'practice/',u+' · Practice at Your Own Pace','Build a session with this unit preselected.',[...uc,['Practice at Your Own Pace']],practiceBody(e,p,String(i+1).padStart(2,'0')));
 addPracticeAssets(pages.at(-1),e,p);
 const isUnit09=lsArchive(e,p)&&i===8;
 if(isUnit09){
  const study=ur+'study/',a1=study+'a1/',a2=study+'a2/',a3=study+'a3/',a4=study+'a4/',a5=study+'a5/',a6=study+'a6/',a7=study+'a7/',a8=study+'a8/',b1=study+'b1/',c1=study+'c1/',c2=study+'c2/',c3=study+'c3/',d1=study+'d1/',d2=study+'d2/',d3=study+'d3/',e1=study+'e1/',e2=study+'e2/',f1=study+'f1/',f2=study+'f2/',f3=study+'f3/',f4=study+'f4/',f5=study+'f5/',g1=study+'g1/',g2=study+'g2/',g3=study+'g3/',g4=study+'g4/';
  add(a1,chapterTitle,chapterDescription,[...uc,['Study',study],['Chapter 1']],unit09OriginChapter()+'<nav class="study-pager" aria-label="Chapter navigation">'+button('Next: Cellular Evolution and Multicellularity',a2,'outline')+'</nav>',true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css');
  add(a2,cellularChapterTitle,cellularChapterDescription,[...uc,['Study',study],['Chapter 2']],unit09CellularChapter(study,a3),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css');
  add(a3,mechanismsChapterTitle,mechanismsChapterDescription,[...uc,['Study',study],['Chapter 3']],unit09MechanismsChapter(study,a4),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css');
  add(a4,speciationChapterTitle,speciationChapterDescription,[...uc,['Study',study],['Chapter 4']],unit09SpeciationChapter(study,a5),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-speciation-chapter.css');
  add(a5,extinctionChapterTitle,extinctionChapterDescription,[...uc,['Study',study],['Chapter 5']],unit09ExtinctionChapter(study,a6),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css');
  add(a6,radiationChapterTitle,radiationChapterDescription,[...uc,['Study',study],['Chapter 6']],unit09RadiationChapter(study,a7),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-radiation-chapter.css');
  add(a7,coevolutionChapterTitle,coevolutionChapterDescription,[...uc,['Study',study],['Chapter 7']],unit09CoevolutionChapter(study,a8),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-coevolution-chapter.css');
  add(a8,humanEvolutionChapterTitle,humanEvolutionChapterDescription,[...uc,['Study',study],['Chapter 8']],unit09HumanEvolutionChapter(study,b1),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-human-evolution-chapter.css');
  add(b1,taxonomyChapterTitle,taxonomyChapterDescription,[...uc,['Study',study],['Chapter 9']],unit09TaxonomyChapter(study,c1),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-taxonomy-chapter.css');
  add(c1,microbialChapterTitle,microbialChapterDescription,[...uc,['Study',study],['Chapter 10']],unit09MicrobialChapter(study,c2),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-microbial-chapter.css');
  add(c2,virusesChapterTitle,virusesChapterDescription,[...uc,['Study',study],['Chapter 11']],unit09VirusesChapter(study,c3),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-viruses-chapter.css');
  add(c3,microbialRolesChapterTitle,microbialRolesChapterDescription,[...uc,['Study',study],['Chapter 12']],unit09MicrobialRolesChapter(study,d1),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-microbial-roles-chapter.css');
  add(d1,algaeChapterTitle,algaeChapterDescription,[...uc,['Study',study],['Chapter 13']],unit09AlgaeChapter(study,d2),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-algae-chapter.css');
  add(d2,protozoaChapterTitle,protozoaChapterDescription,[...uc,['Study',study],['Chapter 14']],unit09ProtozoaChapter(study,d3),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-protozoa-chapter.css');
  add(d3,moldsChapterTitle,moldsChapterDescription,[...uc,['Study',study],['Chapter 15']],unit09MoldsChapter(study,e1),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-molds-chapter.css');
  add(e1,fungiChapterTitle,fungiChapterDescription,[...uc,['Study',study],['Chapter 16']],unit09FungiChapter(study,e2),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-fungi-chapter.css');
  add(e2,fungalRolesChapterTitle,fungalRolesChapterDescription,[...uc,['Study',study],['Chapter 17']],unit09FungalRolesChapter(study,f1),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-fungal-roles-chapter.css');
  add(f1,bryophytesChapterTitle,bryophytesChapterDescription,[...uc,['Study',study],['Chapter 18']],unit09BryophytesChapter(study,f2),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-bryophytes-chapter.css');
  add(f2,fernsChapterTitle,fernsChapterDescription,[...uc,['Study',study],['Chapter 19']],unit09FernsChapter(study,f3),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-ferns-chapter.css');
  add(f3,gymnospermsChapterTitle,gymnospermsChapterDescription,[...uc,['Study',study],['Chapter 20']],unit09GymnospermsChapter(study,f4),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-gymnosperms-chapter.css');
  add(f4,floweringPlantsChapterTitle,floweringPlantsChapterDescription,[...uc,['Study',study],['Chapter 21']],unit09FloweringPlantsChapter(study,f5),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-flowering-plants-chapter.css');
  add(f5,plantAnatomyChapterTitle,plantAnatomyChapterDescription,[...uc,['Study',study],['Chapter 22']],unit09PlantAnatomyChapter(study,g1),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-plant-anatomy-chapter.css');
  add(g1,earlyAnimalLineagesChapterTitle,earlyAnimalLineagesChapterDescription,[...uc,['Study',study],['Chapter 23']],unit09EarlyAnimalLineagesChapter(study,g2),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-early-animal-lineages-chapter.css');
  add(g2,protostomesChapterTitle,protostomesChapterDescription,[...uc,['Study',study],['Chapter 24']],unit09ProtostomesChapter(study,g3),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-protostomes-chapter.css');
  add(g3,earlyVertebratesChapterTitle,earlyVertebratesChapterDescription,[...uc,['Study',study],['Chapter 25']],unit09EarlyVertebratesChapter(study,g4),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-early-vertebrates-chapter.css');
  add(g4,tetrapodsAmniotesChapterTitle,tetrapodsAmniotesChapterDescription,[...uc,['Study',study],['Chapter 26']],unit09TetrapodsAmniotesChapter(study),true).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css','/css/unit09-origin-chapter.css','/css/unit09-tetrapods-amniotes-chapter.css');
  existing=unit09StudyIntroduction()+studyIndex([card(a1,chapterTitle,'Study','Historical experiments, early Earth, cellular origins and evidence of ancient life.','book'),card(a2,cellularChapterTitle,'Study',cellularChapterDescription,'book'),card(a3,mechanismsChapterTitle,'Study',mechanismsChapterDescription,'book'),card(a4,speciationChapterTitle,'Study',speciationChapterDescription,'book'),card(a5,extinctionChapterTitle,'Study',extinctionChapterDescription,'book'),card(a6,radiationChapterTitle,'Study',radiationChapterDescription,'book'),card(a7,coevolutionChapterTitle,'Study',coevolutionChapterDescription,'book'),card(a8,humanEvolutionChapterTitle,'Study',humanEvolutionChapterDescription,'book'),card(b1,taxonomyChapterTitle,'Study',taxonomyChapterDescription,'book'),card(c1,microbialChapterTitle,'Study',microbialChapterDescription,'book'),card(c2,virusesChapterTitle,'Study',virusesChapterDescription,'book'),card(c3,microbialRolesChapterTitle,'Study',microbialRolesChapterDescription,'book'),card(d1,algaeChapterTitle,'Study',algaeChapterDescription,'book'),card(d2,protozoaChapterTitle,'Study',protozoaChapterDescription,'book'),card(d3,moldsChapterTitle,'Study',moldsChapterDescription,'book'),card(e1,fungiChapterTitle,'Study',fungiChapterDescription,'book'),card(e2,fungalRolesChapterTitle,'Study',fungalRolesChapterDescription,'book'),card(f1,bryophytesChapterTitle,'Study',bryophytesChapterDescription,'book'),card(f2,fernsChapterTitle,'Study',fernsChapterDescription,'book'),card(f3,gymnospermsChapterTitle,'Study',gymnospermsChapterDescription,'book'),card(f4,floweringPlantsChapterTitle,'Study',floweringPlantsChapterDescription,'book'),card(f5,plantAnatomyChapterTitle,'Study',plantAnatomyChapterDescription,'book'),card(g1,earlyAnimalLineagesChapterTitle,'Study',earlyAnimalLineagesChapterDescription,'book'),card(g2,protostomesChapterTitle,'Study',protostomesChapterDescription,'book'),card(g3,earlyVertebratesChapterTitle,'Study',earlyVertebratesChapterDescription,'book'),card(g4,tetrapodsAmniotesChapterTitle,'Study',tetrapodsAmniotesChapterDescription,'book')]);
 }
 if(lsArchive(e,p)&&i===12){
  const study=ur+'study/';
  const pad=n=>String(n).padStart(2,'0');
  const back=(label,url)=>'<nav class="study-pager" aria-label="Study navigation">'+button(label,url,'outline')+'</nav>';
  const chapterLessons=new Map([[0,unit13RestrictionStudy],[1,unit13RestrictionClassification],[2,unit13RestrictionNomenclature],[3,unit13RecognitionPalindromes],[4,unit13StickyBluntEnds],[5,unit13IsoNeoIsocaudomers],[6,unit13StarActivity],[7,unit13MethylationSensitivity],[8,unit13DnaLigases],[9,unit13PolIKlenow],[10,unit13T4DnaPolymerase],[11,unit13ThermostablePolymerases],[12,unit13ReverseTranscriptase],[13,unit13TerminalTransferase],[14,unit13AlkalinePhosphatase],[15,unit13PolynucleotideKinase],[16,unit13ExoEndoNucleases],[17,unit13S1MungBean],[18,unit13DnaseRnase],[19,unit13TopoisomerasesTopo]]);
  const vectorLessons=new Map([[0,unit13VectorFoundations],[1,unit13VectorCopyNumber],[2,unit13VectorMarkers],[3,unit13VectorMultipleSites],[4,unit13VectorIncompatibility],[5,unit13VectorPbr322],[6,unit13VectorPuc],[7,unit13VectorPgem],[8,unit13VectorLambda],[9,unit13VectorM13],[10,unit13VectorCosmids]]);
  const chapterMap=(slug,j)=>slug!=='a'?undefined:j===0?chapterLessons:j===1?vectorLessons:undefined;
  const lessonCount=chapterLessons.size+vectorLessons.size;
  const notice='<div class="directory-notice"><strong>Textbook study pathway</strong><p>Choose a section, then a chapter and an individual concept. Published notes are labelled Available; planned lessons are not presented as completed.</p></div>';
  for(const section of unit13Sections){
   const sc='13'+section.slug.toUpperCase(),sr=study+section.slug+'/',sb=[...uc,['Study',study],[sc+' '+section.title,sr]];
   for(const [j,ch] of section.chapters.entries()){
    const cc=sc+'.'+pad(j+1),cr=sr+pad(j+1)+'/',cb=[...sb,[cc+' '+ch.title,cr]];
    const lessons=chapterMap(section.slug,j),hasPublished=Boolean(lessons?.size);
    let chapterBody;
    if(ch.topics){
     for(const [k,topic] of ch.topics.entries()){
      const tc=cc+'.'+pad(k+1),tr=cr+pad(k+1)+'/',ready=Boolean(lessons?.has(k));
      const content=ready?textbookOnly(lessons.get(k)()):'<div class="directory-notice"><strong>Lesson in preparation</strong><p>This concept is part of the planned granular syllabus. Full textbook notes have not yet been published.</p></div>';
      const next=k+1<ch.topics.length?button('Next concept: '+ch.topics[k+1],cr+pad(k+2)+'/','outline'):'';
      add(tr,tc+' — '+topic,ready?'Textbook explanations, diagrams and worked examples.':'Planned textbook lesson.',[...cb,[tc+' '+topic]],content+'<nav class="study-pager" aria-label="Concept navigation">'+(k>0?button('Previous concept',cr+pad(k)+'/','outline'):'')+button('Back to chapter',cr,'outline')+next+'</nav>',ready);
      if(ready)pages.at(-1).styles.push('/css/unit13-study.css');
     }
     chapterBody='<h2 class="directory-heading">Contents</h2>'+studyIndex(ch.topics.map((topic,k)=>card(cr+pad(k+1)+'/',cc+'.'+pad(k+1)+' — '+topic,Boolean(lessons?.has(k))?'Available · Full textbook lesson':'Planned',Boolean(lessons?.has(k))?'Diagrams and worked examples':'Detailed notes will appear here when published.','book')));
    }else{
     chapterBody='<div class="directory-notice"><strong>Chapter in preparation</strong><p>'+ch.topicCount+' individual concepts are planned in the master syllabus for this chapter. The detailed concept pages and textbook lessons have not yet been published.</p></div>';
    }
    add(cr,cc+' — '+ch.title,ch.topicCount+' individual concepts in the expanded study index.',cb,chapterBody+back('Back to '+sc,sr),hasPublished);
   }
   add(sr,sc+' — '+section.title,section.description,sb,'<h2 class="directory-heading">Chapters</h2>'+studyIndex(section.chapters.map((ch,j)=>card(sr+pad(j+1)+'/',sc+'.'+pad(j+1)+' — '+ch.title,chapterMap(section.slug,j)?.size?chapterMap(section.slug,j).size+' of '+ch.topicCount+' lessons available':ch.topicCount+' concepts · Planned',ch.topics?'Browse individual concepts and open the published lessons.':'Open chapter overview.','book')))+back('Back to Unit 13 Study',study));
  }
  existing=unit13Introduction()+'<h2 class="directory-heading">Chapters</h2>'+unit13Sections.map(section=>{const sc='13'+section.slug.toUpperCase(),sr=study+section.slug+'/';return '<section class="study-index-section"><h3><a href="'+sr+'">'+escape(sc+' · '+section.title)+'</a></h3>'+studyIndex(section.chapters.map((ch,j)=>card(sr+pad(j+1)+'/',sc+'.'+pad(j+1)+' · '+ch.title,chapterMap(section.slug,j)?.size?chapterMap(section.slug,j).size+' of '+ch.topicCount+' lessons available':ch.topicCount+' concepts · Planned',ch.topics?'View contents':'Chapter overview','book')),'Chapters')+'</section>';}).join('');
 }
 if(lsArchive(e,p)&&i===13){
  const study=ur+'study/',chapter=study+'electrophysiology/';
  const published=new Map([...electrophysiologyLessons,...medicalImagingLessons,...microscopyLessons].map(lesson=>[lesson.title,lesson]));
  const lessonLinks=(chapter,lessons,chapterTitle)=>lessons.map((lesson,k)=>{
   const url=chapter+lesson.slug+'/';
   const prev=k?button('Previous concept',chapter+lessons[k-1].slug+'/','outline'):'';
   const next=k+1<lessons.length?button('Next: '+lessons[k+1].title,chapter+lessons[k+1].slug+'/','outline'):'';
   add(url,lesson.title,'Principles, scientific diagrams and worked examples.',[...uc,['Study',study],[chapterTitle,chapter],[lesson.title]],textbookOnly(lesson.html)+'<nav class="study-pager" aria-label="Concept navigation">'+prev+button('Back to chapter',chapter,'outline')+next+'</nav>',true).styles.push('/css/unit13-study.css');
   return card(url,lesson.title,'Available · Full textbook lesson','Principles, diagrams and interpretation.','book');
  });
  const links=lessonLinks(chapter,electrophysiologyLessons,'Electrophysiology');
  const imagingLinks=lessonLinks(study+'medical-imaging/',medicalImagingLessons,'Medical and Functional Imaging');
  const microscopyLinks=lessonLinks(study+'microscopy/',microscopyLessons,'Microscopy and Cellular Imaging');
  const groups=unit14Chapters.map((ch,j)=>{
   const url=study+ch.slug+'/',ready=ch.slug==='electrophysiology'||ch.slug==='medical-imaging'||ch.slug==='microscopy',num=String(j+1).padStart(2,'0');
   const body='<h2 class="directory-heading">Contents</h2>'+(ready?studyIndex(ch.slug==='electrophysiology'?links:ch.slug==='medical-imaging'?imagingLinks:microscopyLinks):'')+'<ol class="study-index" aria-label="Planned topics">'+ch.topics.filter(t=>!ready||!published.has(t)).map(t=>'<li><div class="study-index-link"><span class="eyebrow">Planned</span><h3>'+escape(t)+'</h3></div></li>').join('')+'</ol>';
   add(url,'Chapter '+num+' · '+ch.title,ch.topics.length+' concepts',[...uc,['Study',study],[ch.title]],body+'<nav class="study-pager" aria-label="Chapter navigation">'+button('Back to Unit 14',study,'outline')+'</nav>',ready).styles.push('/css/unit13-study.css');
   return card(url,'Chapter '+num+' · '+ch.title,ready?ch.topics.filter(t=>published.has(t)).length+' of '+ch.topics.length+' lessons available':ch.topics.length+' concepts · Planned',ch.topics.slice(0,3).join(' · '),'book');
  });
  existing='<article class="u13-lesson"><h2>Introduction to Methods in Biology</h2><p>Biological techniques help isolate, identify, measure and visualize living systems. The study pathway progresses from experimental foundations and sample preparation to molecular measurements, imaging, field methods and data interpretation.</p><p>Each technique is organized around its principle, measurable signal, interpretation, applications and limitations. Sequencing and gene expression methods connect with Unit 13 biotechnology.</p></article><h2 class="directory-heading">Chapters</h2>'+studyIndex(groups,'Methods in Biology chapters');
 }
 add(ur+'study/',u+' · Study','Concept explanations and study notes.',[...uc,['Study']],(existing||pending('Study'))+'<nav class="study-pager" aria-label="Unit navigation">'+(i>0?button('Previous: '+p.units[i-1],unitRoot(e,p,i-1)+'study/','outline'):'')+button('All units',pr+'study/','outline')+(i+1<p.units.length?button('Next: '+p.units[i+1],unitRoot(e,p,i+1)+'study/','outline'):'')+'</nav>');
 if(isUnit09)pages.at(-1).styles.push('/css/unit09-a1-study.css','/css/unit09-textbook.css');
 if(lsArchive(e,p)&&(i===12||i===13))pages.at(-1).styles.push('/css/unit13-study.css');

 if(lsArchive(e,p)){const target=pages.find(page=>page.path===tableUnitUrl(i));pages.push({...target,path:ur+'quick-revision/',indexable:false});}else add(ur+'quick-revision/',u+' · Quick Revision','High-yield review.',[...uc,['Quick Revision']],pending('Quick revision'));
 const ua=ur+'previous-year-papers/';
 add(ua,u+' · Previous Year Papers','Browse unit-tagged questions by year.',[...uc,['Previous Year Papers']],yearNote(e,true)+(lsArchive(e,p)?lsYearGrid(ua):yearGrid(ua))+'<p>'+button('Full examination papers',archive,'outline')+'</p>');
 for(const y of (lsArchive(e,p)?lsYears:yearSlots))add(ua+y+'/',u+' · '+y,'Unit-specific question availability.',[...uc,['Previous Year Papers',ua],[String(y)]],yearNote(e,true)+'<p>'+button('Full paper archive for '+y,archive+y+'/','outline')+'</p>');
 }
 }
}
return pages;
}
