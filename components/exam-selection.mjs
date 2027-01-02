import {groups,activeExamsForGroup,activePapersForExam} from '../data/exam-directory.mjs';
const node=(label,children)=>({label,children});
const leaf=(label,path,id=path,shared=false)=>({label,path,id,shared});
export function buildExamSelection(pages){
 const paths=new Set(pages.map(p=>p.path));
 const pick=(...options)=>options.find(p=>paths.has(p));
 const biology=groups.map(([group,label])=>node(label,activeExamsForGroup(group).flatMap(e=>{
  const name=e.slug==='cuet'?'CUET UG':e.slug==='csir-net'?'Joint CSIR–UGC NET':e.name;
  const base='/exams/'+e.slug+'/';
  const papers=activePapersForExam(e).flatMap(p=>{
   const href=pick(base+p.slug+'/',e.existing,base);return href?[leaf(p.name,href,base+p.slug+'/')]:[];
  });
  if(!papers.length)return [];
  if(papers.length===1)return [leaf(name,papers[0].path,papers[0].id)];
  return [node(name,papers)];
 })));
 const clean=items=>items.flatMap(x=>x.children?(x.children=clean(x.children),x.children.length?[x]:[]):[x]);
 return clean([node('Biology & Life Sciences',biology)]);
}
export const examSelectionHome=()=>'<section class="container my-exams" id="my-exams" aria-labelledby="my-exams-title"><div class="my-exams-heading"><div><h2 id="my-exams-title">My Exams</h2><p>Choose the Biology exams you are preparing for. Find them here every time you visit on this browser.</p></div><button id="select-exam" type="button" class="my-exams-add" data-exam-select-open>Select your exam</button></div><div class="my-exams-grid" data-selected-exams></div><p data-exam-selection-status role="status" aria-live="polite"></p><dialog class="my-exams-dialog" data-exam-selector aria-labelledby="exam-selector-title"><div class="my-exams-heading"><h2 id="exam-selector-title">Select your exam</h2><button type="button" data-exam-select-close aria-label="Close exam selector">×</button></div><p data-exam-step aria-live="polite"></p><div class="my-exams-options" data-exam-options></div><div class="my-exams-controls"><button type="button" data-exam-back>Back</button><button type="button" data-exam-next disabled>Next</button></div></dialog><noscript><p><a href="/exams/">Biology &amp; Life Sciences exams</a></p></noscript></section>';
