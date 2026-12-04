import {examDirectory} from '../data/exam-directory.mjs';
import {styleScienceDashboard,styleGeneralDashboard} from './dashboard-studio.mjs';
import {csirPracticeTaxonomy,csirPracticeSyllabus} from '../data/csir-pyp-practice-bank.mjs';
import {generalStudySubjects,generalStudyRoot} from './general-study.mjs';
import {recruitmentSubgroups} from './general-exams.mjs';
import {escape as e,pageIntro} from './ui.mjs';
export const generalExamPaths=()=>['/exams/general/state/karnataka/fda-sda/',...Object.entries(recruitmentSubgroups).flatMap(([group,items])=>items.map(([slug])=>'/exams/general/'+group+'/'+slug+'/'))];
const cgl='/exams/general/central/ssc/cgl/',csir='/exams/csir-net/life-sciences/';
const cglNotice='https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf';
const csirScheme='https://www.csirhrdg.res.in/Home/Index/1/InPage/37/26';
const source=(url,label)=>url?'<p class="directory-source"><a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(label)+'</a></p>':'';
const table=(headers,rows)=>'<div class="ge-table" role="region" tabindex="0" aria-label="Exam pattern table"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>i===0?'<th scope="row">'+e(v)+'</th>':'<td>'+e(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const cglSubjects=['reasoning','general-awareness','quantitative-aptitude','english','computer-knowledge','general-science'];
const cglExtra=[
 ['Statistics (post-specific Paper II)',['Data collection and presentation','Central tendency and dispersion','Probability and distributions','Sampling and estimation','Correlation and regression','Hypothesis testing','ANOVA','Time series and index numbers']],
 ['Finance and Economics (post-specific Paper III)',['Accounting fundamentals','Financial statements','Comptroller and Auditor General and Finance Commission','Microeconomics','Indian economy','Money and banking','Economic reforms and information technology']]
];
const nested=(units)=>units.map(([title,sections],i)=>'<details class="directory-notice"><summary><strong>'+e(String(i+1).padStart(2,'0')+' · '+title)+'</strong></summary>'+sections.map(([name,topics,href],j)=>'<section><h3>'+e(String(i+1)+'.'+String(j+1)+' '+name)+'</h3><ol>'+topics.map(t=>'<li>'+e(t)+'</li>').join('')+'</ol>'+(href?'<p><a href="'+e(href)+'">Study this topic</a></p>':'')+'</section>').join('')+'</details>').join('');
export function addExamGuides(pages){
 const map=new Map(pages.map(p=>[p.path,p]));
 const append=(p,html)=>{const i=p.content.lastIndexOf('</div>');if(i>=0)p.content=p.content.slice(0,i)+html+p.content.slice(i);else p.content+=html;};
 const add=(path,title,description,crumbs,body)=>{if(map.has(path))return;const p={path,title,description,pillar:'exams',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css','/css/learning-hubs.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / Exam guide',title:e(title),description:e(description),crumbs})+body+'</div>',indexable:false};pages.push(p);map.set(path,p);};
 const entries=new Map();
 for(const exam of examDirectory)for(const paper of exam.papers){const path='/exams/'+exam.slug+'/'+paper.slug+'/';if(map.has(path))entries.set(path,{exam,paper});}
 for(const path of generalExamPaths())if(map.has(path))entries.set(path,{});
 for(const [path,{exam,paper}] of entries){
  const p=map.get(path),crumbs=[['Competitive Exams','/exams/'],[p.title,path]],syllabus=path+'syllabus/',pattern=path+'exam-pattern/';
  let syllabusBody='',patternBody='';
  if(path===csir){
   syllabusBody='<p>Revised syllabus dated '+e(csirPracticeSyllabus.revision)+'. Official section letters are preserved; numbered subsections are BioSins study subdivisions.</p>'+source(csirPracticeSyllabus.url,'Official revised syllabus')+nested(csirPracticeTaxonomy.map(u=>[u.label,u.sections.map(s=>[s.id.split('-').at(-1).toUpperCase()+' · '+s.label,s.subsections.map(t=>t.label),path+'unit-'+u.id.slice(1)+'/study/'])]));
   patternBody=source(csirScheme,'CSIR-HRDG examination scheme')+'<h2>Single paper · 180 minutes · 200 marks</h2>'+table(['Part','Questions','Attempt up to','Marks per correct','Penalty per wrong','Maximum marks'],[['A','20','15','2','−0.5','30'],['B','50','35','2','−0.5','70'],['C','75','25','4','−1','100']])+'<p>Part A covers aptitude; Part B tests subject knowledge; Part C tests analytical application. Consult the cycle-specific notice for instructions.</p>';
  }else if(path===cgl){
   syllabusBody=source(cglNotice,'SSC CGL 2026 notice, sections 13.10 and 13.11')+'<p>BioSins study roadmap grouped from the indicative syllabus. The common subjects below serve Tier I and compulsory Tier II Paper I as applicable; computer knowledge is Tier II. The additional papers apply only to the relevant posts. These subdivisions are editorial, not official numbering.</p>'+nested(generalStudySubjects.filter(s=>cglSubjects.includes(s[0])).map(([id,title,,,sections])=>[title,sections.map(([name,topics,href])=>[name,topics.split(';').map(t=>t.trim()),generalStudyRoot+id+'/'])]).concat(cglExtra.map(([title,topics])=>[title,[[title,topics]]])))+'<h2>Data entry skill test</h2><p>Tier II Paper I includes a qualifying data-entry task; consult the notice for detailed requirements.</p>';
   patternBody=source(cglNotice,'Official SSC CGL 2026 notice, sections 13.8–13.9 and 16')+'<h2>Tier I · 60 minutes · 200 marks</h2>'+table(['Subject','Questions','Marks','Minutes'],[['Reasoning','25','50','15'],['General Awareness','25','50','15'],['Quantitative Aptitude','25','50','15'],['English','25','50','15']])+'<p>Wrong answer: −0.50. Tier I is used for shortlisting.</p><h2>Tier II · compulsory Paper I</h2>'+table(['Subject','Questions','Marks','Minutes'],[['Mathematical Abilities','30','90','30'],['Reasoning','30','90','30'],['English','45','135','40'],['General Awareness','25','75','20'],['Computer Knowledge (qualifying)','20','60','15'],['Data Entry Speed Test (qualifying)','1 task','—','15']])+'<p>Session I: 135 minutes. Session II: 15 minutes. Objective Paper I penalty: −1 per wrong answer. The first two sections total 390 merit marks.</p><h2>Additional papers for specified posts</h2>'+table(['Paper','Questions','Marks','Duration'],[['II · Statistics (JSO / Statistical Investigator Grade II)','100','200','120 minutes'],['III · Finance and Economics (Assistant Audit / Accounts Officer)','100','200','120 minutes']])+'<p>Additional papers: −0.50 per wrong answer. Consult the notice for eligibility, qualifying standards, accommodations and final merit rules.</p>';
  }else if(path.startsWith('/exams/gate-xl/')){
   syllabusBody='<p>Use the existing 2027 syllabus map for this paper, with its official section and topic breakdown.</p><p><a class="button button-outline" href="'+path+'study/">Open detailed 2027 syllabus</a></p>'+source(paper?.source||exam?.source,'Official examination source');
  }else if(paper){
   syllabusBody=source(paper.source||exam.source,'Official examination source')+'<p>Existing unit-level roadmap; section and subsection verification is not complete. Open a unit to see its study pathway.</p><ol>'+paper.units.map((u,i)=>{const href=path+'unit-'+String(i+1).padStart(2,'0')+'/study/';return '<li>'+(map.has(href)?'<a href="'+href+'">'+e(u)+'</a>':e(u))+'</li>';}).join('')+'</ol>';
  }else if(path.endsWith('/fda-sda/')){
   syllabusBody='<p>Existing study pathway, not a verified recruitment syllabus. Paper-specific official mapping is pending.</p><h2>Paper II</h2><p><a href="/subjects/general-kannada/">General Kannada</a> · <a href="'+generalStudyRoot+'english/">English</a> · <a href="'+generalStudyRoot+'computer-knowledge/">Computer Knowledge</a></p><h2>General knowledge</h2><p><a href="'+generalStudyRoot+'general-awareness/">General Awareness</a></p>';
  }else{
   syllabusBody='<p>Official cycle-specific syllabus has not yet been mapped. Use the shared subject library in the meantime; its topics are not a claim about this examination’s syllabus.</p><p><a href="'+generalStudyRoot+'">General Study</a></p>';
  }
  if(!patternBody)patternBody='<p>Cycle-specific marking, timing, stages and qualifying rules are awaiting source verification. No figures are assumed.</p>'+source(paper?.source||exam?.source,'Official examination source');
  add(syllabus,p.title+' · Syllabus','Browse the examination syllabus in a structured study roadmap.',[...crumbs,['Syllabus']],syllabusBody);
  add(pattern,p.title+' · Exam Pattern','Question structure, scoring, timing and stages.',[...crumbs,['Exam Pattern']],patternBody);
  append(p,'<section class="directory-group exam-guide-links dashboard-guide" aria-label="Examination guide"><h2>Examination guide</h2><p><a class="button button-outline" href="'+syllabus+'">Detailed Syllabus</a> <a class="button button-outline" href="'+pattern+'">Exam Pattern</a></p></section>');
  if(exam){
   styleScienceDashboard(p,path);
   if(exam.papers.length===1&&!['niper-jee','set-slet'].includes(exam.slug)){
    const alias=map.get('/exams/'+exam.slug+'/');
    if(alias&&alias!==p)styleScienceDashboard(alias,path,{alias:true});
   }
  }else styleGeneralDashboard(p);
 }
}
