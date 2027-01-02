import {examDirectory} from '../data/exam-directory.mjs';
import {csirPracticeTaxonomy,csirPracticeSyllabus} from '../data/csir-pyp-practice-bank.mjs';
import {escape as e,pageIntro} from './ui.mjs';
const csir='/exams/csir-net/life-sciences/';
const csirScheme='https://www.csirhrdg.res.in/Home/Index/1/InPage/37/26';
const source=(url,label)=>url?'<p class="directory-source"><a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(label)+'</a></p>':'';
const table=(headers,rows)=>'<div class="ge-table" role="region" tabindex="0" aria-label="Exam pattern table"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>i===0?'<th scope="row">'+e(v)+'</th>':'<td>'+e(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const nested=(units)=>units.map(([title,sections],i)=>'<details class="directory-notice"><summary><strong>'+e(String(i+1).padStart(2,'0')+' · '+title)+'</strong></summary>'+sections.map(([name,topics,href],j)=>'<section><h3>'+e(String(i+1)+'.'+String(j+1)+' '+name)+'</h3><ol>'+topics.map(t=>'<li>'+e(t)+'</li>').join('')+'</ol>'+(href?'<p><a href="'+e(href)+'">Study this topic</a></p>':'')+'</section>').join('')+'</details>').join('');
export function addExamGuides(pages){
 const map=new Map(pages.map(p=>[p.path,p]));
 const append=(p,html)=>{const i=p.content.lastIndexOf('</div>');if(i>=0)p.content=p.content.slice(0,i)+html+p.content.slice(i);else p.content+=html;};
 const add=(path,title,description,crumbs,body)=>{if(map.has(path))return;const p={path,title,description,pillar:'exams',bodyClass:'exam-directory-page',styles:['/css/exam-directory.css','/css/learning-hubs.css'],content:'<div class="container exam-directory">'+pageIntro({eyebrow:'BioSins / Exam guide',title:e(title),description:e(description),crumbs})+body+'</div>',indexable:false};pages.push(p);map.set(path,p);};
 const entries=new Map();
 for(const exam of examDirectory)for(const paper of exam.papers){const path='/exams/'+exam.slug+'/'+paper.slug+'/';if(map.has(path))entries.set(path,{exam,paper});}
 for(const [path,{exam,paper}] of entries){
  const p=map.get(path),crumbs=[['Competitive Exams','/exams/'],[p.title,path]],syllabus=path+'syllabus/',pattern=path+'exam-pattern/';
  let syllabusBody='',patternBody='';
  if(path===csir){
   syllabusBody='<p>Revised syllabus dated '+e(csirPracticeSyllabus.revision)+'. Official section letters are preserved; numbered subsections are BioSins study subdivisions.</p>'+source(csirPracticeSyllabus.url,'Official revised syllabus')+nested(csirPracticeTaxonomy.map(u=>[u.label,u.sections.map(s=>[s.id.split('-').at(-1).toUpperCase()+' · '+s.label,s.subsections.map(t=>t.label),path+'unit-'+u.id.slice(1)+'/study/'])]));
   patternBody=source(csirScheme,'CSIR-HRDG examination scheme')+'<h2>Single paper · 180 minutes · 200 marks</h2>'+table(['Part','Questions','Attempt up to','Marks per correct','Penalty per wrong','Maximum marks'],[['A','20','15','2','−0.5','30'],['B','50','35','2','−0.5','70'],['C','75','25','4','−1','100']])+'<p>Part A covers aptitude; Part B tests subject knowledge; Part C tests analytical application. Consult the cycle-specific notice for instructions.</p>';
  }else if(path.startsWith('/exams/gate-xl/')){
   syllabusBody='<p>Use the existing 2027 syllabus map for this paper, with its official section and topic breakdown.</p><p><a class="button button-outline" href="'+path+'study/">Open detailed 2027 syllabus</a></p>'+source(paper?.source||exam?.source,'Official examination source');
  }else if(paper){
   syllabusBody=source(paper.source||exam.source,'Official examination source')+'<p>Existing unit-level roadmap; section and subsection verification is not complete. Open a unit to see its study pathway.</p><ol>'+paper.units.map((u,i)=>{const href=path+'unit-'+String(i+1).padStart(2,'0')+'/study/';return '<li>'+(map.has(href)?'<a href="'+href+'">'+e(u)+'</a>':e(u))+'</li>';}).join('')+'</ol>';
  }
  if(!patternBody)patternBody='<p>Cycle-specific marking, timing, stages and qualifying rules are awaiting source verification. No figures are assumed.</p>'+source(paper?.source||exam?.source,'Official examination source');
  add(syllabus,p.title+' · Syllabus','Browse the examination syllabus in a structured study roadmap.',[...crumbs,['Syllabus']],syllabusBody);
  add(pattern,p.title+' · Exam Pattern','Question structure, scoring, timing and stages.',[...crumbs,['Exam Pattern']],patternBody);
  append(p,'<section class="directory-group exam-guide-links"><h2>Examination guide</h2><p><a class="button button-outline" href="'+syllabus+'">Detailed Syllabus</a> <a class="button button-outline" href="'+pattern+'">Exam Pattern</a></p></section>');
 }
}
