import {csirPracticeTaxonomy,csirPracticeSyllabus} from '../data/csir-pyp-practice-bank.mjs';
import {recruitmentSubgroups} from './general-exams.mjs';
import {generalStudySubjects,generalStudyRoot} from './general-study.mjs';
import {examDirectory} from '../data/exam-directory.mjs';
import {escape,pageIntro,icon} from './ui.mjs';
const csir='/exams/csir-net/life-sciences/';
const source='https://csirhrdg.res.in/Home/Index/1/InPage/37/26';
const card=(href,title,desc)=>'<a class="directory-card" href="'+escape(href)+'">'+icon('book')+'<h3>'+escape(title)+'</h3><p>'+escape(desc)+'</p></a>';
const grid=items=>'<div class="directory-grid">'+items.join('')+'</div>';
const table=(heads,rows)=>'<div class="ge-table" role="region" tabindex="0" aria-label="Examination pattern"><table><thead><tr>'+heads.map(h=>'<th scope="col">'+escape(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((x,i)=>i===0?'<th scope="row">'+escape(x)+'</th>':'<td>'+escape(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const link=(url,label)=>'<p><a href="'+escape(url)+'">'+escape(label)+'</a></p>';
export function addExamGuides(pages){
 const byPath=new Map(pages.map(p=>[p.path,p]));
 const add=(path,title,desc,parent,body)=>{if(byPath.has(path))return;const p={path,title,description:desc,pillar:'exams',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / Exam guide',title:escape(title),description:escape(desc),crumbs:[['Exams','/exams/'],[parent.title,parent.path],[title]]})+body+'</div>',indexable:false};pages.push(p);byPath.set(path,p);};
 const addLinks=(p,items)=>{const at=p.content.lastIndexOf('</div>');p.content=p.content.slice(0,at)+'<section class="directory-group"><h2>Know your examination</h2>'+grid(items)+'</section>'+p.content.slice(at);};
 const roots=new Map();
 for(const e of examDirectory)for(const paper of e.papers){const path='/exams/'+e.slug+'/'+paper.slug+'/';if(byPath.has(path))roots.set(path,{e,paper});}
 // The existing revised CSIR taxonomy is already structured and source-linked.
 for(const [path,{e,paper}] of roots){
  const p=byPath.get(path),guide=path+'syllabus/',pattern=path+'exam-pattern/';
  if(path===csir){
   const units=csirPracticeTaxonomy;
   add(guide,'Syllabus · Life Sciences & Biotechnology','Revised 14-unit syllabus; subsection numbering is a BioSins learning aid.',p,link(csirPracticeSyllabus.url,'Official revised syllabus · 21 January 2026')+grid(units.map(u=>card(guide+u.id+'/',u.id.replace('u','Unit ')+' · '+u.label,u.sections.length+' sections'))));
   for(const u of units){
    const unitPath=guide+u.id+'/';
    add(unitPath,u.label,'Choose a section, then open its numbered learning topics.',p,link(guide,'All syllabus units')+u.sections.map(sec=>'<details class="directory-notice"><summary><strong>'+escape(sec.id.split('-').at(-1).toUpperCase()+' · '+sec.label)+'</strong></summary><ol>'+sec.subsections.map(sub=>'<li>'+escape(sub.label)+'</li>').join('')+'</ol></details>').join(''));
   }
   add(pattern,'Exam Pattern · Life Sciences & Biotechnology','Published CSIR-HRDG examination scheme; check the applicable session bulletin for amendments.',p,'<section class="directory-notice"><h2>3 hours · 200 marks</h2><p>Single multiple-choice paper. Answer up to 75 questions across Parts A, B and C.</p></section>'+table(['Part','Questions offered','Maximum attempts','Marks per correct answer','Wrong answer','Maximum marks'],[['A','20','15','2','−0.5','30'],['B','50','35','2','−0.5','70'],['C','75','25','4','−1','100']])+link(source,'Official CSIR-HRDG examination scheme'));
  }else if(e.slug==='gate-xl'){
   add(guide,'Syllabus · '+paper.name,'Use the published GATE 2027 topic-by-topic syllabus map.',p,link(path+'study/','Open the complete section and topic map'));
   add(pattern,'Exam Pattern · GATE XL','GATE 2027 paper structure.',p,table(['Component','Marks','Requirement'],[['General Aptitude','15','Compulsory'],['Chemistry','25','Compulsory'],['Elective 1','30','Choose two electives'],['Elective 2','30','Choose two electives']])+link('/exams/gate-xl/','GATE XL paper structure')+link(e.source,'Official GATE syllabus and paper information'));
  }else{
   add(guide,'Syllabus · '+paper.name,'Published BioSins unit outline; finer official mapping is pending.',p,'<ol>'+paper.units.map((u,i)=>'<li>'+escape(u)+'</li>').join('')+'</ol>'+(paper.source||e.source?link(paper.source||e.source,'Official examination syllabus / source'):'')+link(path+'study/','Study by unit'));
   add(pattern,'Exam Pattern · '+paper.name,'Detailed marking and timing are awaiting session-specific verification.',p,'<p>Refer to the applicable official examination notice. Unverified question counts, marks and negative marking are not shown.</p>'+(e.source?link(e.source,'Official examination information'):''));
  }
  addLinks(p,[card(guide,'Syllabus','Unit, section and subsection map.'),card(pattern,'Exam Pattern','Question distribution, timing and marking scheme.')]);
 }
 // General exams: use individual exam paths only, not umbrella organisations or subject libraries.
 const general='/exams/general/';
 const generalRoots=['state/karnataka/fda-sda',...Object.entries(recruitmentSubgroups).flatMap(([g,items])=>items.map(t=>g+'/'+t[0]))];
 const officialFor=slug=>slug.startsWith('central/ssc/')?'https://ssc.gov.in/for-candidates/syllabus':slug.startsWith('central/banking/')?'https://www.ibps.in/':slug.startsWith('central/railways/')?'https://www.rrbapply.gov.in/':'https://cetonline.karnataka.gov.in/kea/';
 for(const slug of generalRoots){
  const path=general+slug+'/',p=byPath.get(path);if(!p)continue;
  const guide=path+'syllabus/',pattern=path+'exam-pattern/';
  const fda=slug.endsWith('fda-sda'),cgl=slug==='central/ssc/cgl';
  const groups=fda?['general-awareness','languages','english','computer-knowledge']:cgl?['general-awareness','reasoning','quantitative-aptitude','english','computer-knowledge']:[];
  const study=groups.length?grid(generalStudySubjects.filter(g=>groups.includes(g[0])).map(g=>card(generalStudyRoot+g[0]+'/',g[1],'Shared study library'))):link(generalStudyRoot,'Browse General Study');
  add(guide,'Syllabus · '+p.title,'Exam-specific official mapping is being reviewed.',p,(groups.length?'<p>Preparation roadmap, not an exhaustive official syllabus. Check the applicable notice for exact paper coverage.</p>':'<p>Detailed unit, section and subsection mapping has not yet been verified for this examination.</p>')+study+link(officialFor(slug),'Official examination authority'));
  if(cgl)add(pattern,'Exam Pattern · SSC CGL 2026','Based on the 21 May 2026 SSC notification.',p,'<h2>Tier I · 100 questions · 200 marks</h2><p>60 minutes, with separate 15-minute subject timers. Correct +2; wrong −0.50.</p>'+table(['Subject','Questions','Marks','Time'],[['Reasoning','25','50','15 min'],['General Awareness','25','50','15 min'],['Quantitative Aptitude','25','50','15 min'],['English','25','50','15 min']])+'<h2>Tier II · Paper I (compulsory)</h2>'+table(['Component','Questions','Marks','Time'],[['Mathematical Abilities','30','90','30 min'],['Reasoning','30','90','30 min'],['English','45','135','40 min'],['General Awareness','25','75','20 min'],['Computer Knowledge (qualifying)','20','60','15 min'],['DEST (qualifying)','1 task','—','15 min']])+'<p>Session I lasts 135 minutes; Session II lasts 15 minutes. Wrong objective answers in Paper I deduct 1 mark. Statistics Paper II and Finance & Economics Paper III are post-specific: 100 questions, 200 marks, 120 minutes each; wrong answers deduct 0.50. Refer to the notice for scribe/compensatory time and post-specific qualifying standards.</p>'+link('https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf','Official SSC CGL 2026 notice · sections 13.8–13.9'));
  else add(pattern,'Exam Pattern · '+p.title,'Session-specific scheme awaiting verification.',p,'<p>Question counts, section timing, marking, qualifying requirements and negative marks will be listed after checking the applicable official notice.</p>'+link(officialFor(slug),'Official examination authority'));
  addLinks(p,[card(guide,'Syllabus','Study roadmap and official syllabus source.'),card(pattern,'Exam Pattern','Official scheme and verification status.')]);
 }

}
