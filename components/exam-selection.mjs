import {focusBiologyExam,focusRecruitmentGroup,focusRecruitmentExam} from '../data/focus-scope.mjs';
import {groups,activeExamsForGroup,activePapersForExam} from '../data/exam-directory.mjs';
import {focusExams,focusWindow,recruitmentSubgroups,recruitmentGroups,purposeCategories} from './general-exams.mjs';
const node=(label,children)=>({label,children});
const leaf=(label,path,id=path,shared=false)=>({label,path,id,shared});
export function buildExamSelection(pages){
 const paths=new Set(pages.map(p=>p.path));
 const general='/exams/general/';
 const pick=(...options)=>options.find(p=>paths.has(p));
 const biology=groups.map(([group,label])=>node(label,activeExamsForGroup(group).filter(focusBiologyExam).flatMap(e=>{
  const name=e.slug==='cuet'?'CUET UG':e.slug==='csir-net'?'Joint CSIR–UGC NET':e.name;
  const base='/exams/'+e.slug+'/';
  const papers=activePapersForExam(e).flatMap(p=>{
   const href=pick(base+p.slug+'/',e.existing,base);return href?[leaf(p.name,href,base+p.slug+'/')]:[];
  });
  if(!papers.length)return [];
  if(papers.length===1)return [leaf(name,papers[0].path,papers[0].id)];
  return [node(name,papers)];
 })));
 const active=focusExams.filter(e=>focusRecruitmentExam(e)&&e.end>=focusWindow.from&&e.start<=focusWindow.through);
 const byFamily=(items,route)=>items.flatMap(e=>{
  const href=pick(e.study?general+e.study+'/':'',general+route+'/',general+'subjects/');
  return href?[leaf(e.title,href,'general:'+e.title,!e.study)]:[];
 });
 const recruitment=recruitmentGroups.filter(focusRecruitmentGroup).map(g=>{
  const families=recruitmentSubgroups[g.slug];
  if(families)return node(g.title,families.flatMap(([slug,label])=>{
   const href=pick(general+g.slug+'/'+slug+'/');return href?[leaf(label,href)]:[];
  }));
  if(g.slug==='state')return node(g.title,[node('Karnataka',byFamily(active.filter(g.matches),'state/karnataka'))]);
  if(g.slug==='central/upsc')return node(g.title,[leaf('Civil Services Prelims',general+'central/upsc/','general:UPSC Civil Services 2027',false)]);
  return node(g.title,byFamily(active.filter(g.matches),g.slug));
 });
 const other=category=>{
  const byRoute=new Map();
  for(const e of active.filter(e=>e.category===category)){if(!byRoute.has(e.route))byRoute.set(e.route,[]);byRoute.get(e.route).push(e);}
  return [...byRoute].map(([route,items])=>node(pages.find(p=>p.path===general+route+'/')?.title||route.split('/').at(-1).replaceAll('-',' '),byFamily(items,route)));
 };
 const clean=items=>items.flatMap(x=>x.children?(x.children=clean(x.children),x.children.length?[x]:[]):[x]);
 return clean([node('Biology & Life Sciences',biology),node('General Competitive Exams',purposeCategories.filter(c=>c.slug==='recruitment').map(c=>node(c.title,c.slug==='recruitment'?recruitment:other(c.slug))))]);
}
export const examSelectionHome=()=>'<section class="container my-exams" id="my-exams" aria-labelledby="my-exams-title"><div class="my-exams-heading"><div><h2 id="my-exams-title">My Exams</h2><p>Choose the exams you are preparing for. Find them here every time you visit on this browser.</p></div><button id="select-exam" type="button" class="my-exams-add" data-exam-select-open>Select your exam</button></div><div class="my-exams-grid" data-selected-exams></div><p data-exam-selection-status role="status" aria-live="polite"></p><dialog class="my-exams-dialog" data-exam-selector aria-labelledby="exam-selector-title"><div class="my-exams-heading"><h2 id="exam-selector-title">Select your exam</h2><button type="button" data-exam-select-close aria-label="Close exam selector">×</button></div><p data-exam-step aria-live="polite"></p><div class="my-exams-options" data-exam-options></div><div class="my-exams-controls"><button type="button" data-exam-back>Back</button><button type="button" data-exam-next disabled>Next</button></div></dialog><noscript><p><a href="/exams/">Biology exams</a> · <a href="/exams/general/">General competitive exams</a></p></noscript></section>';
