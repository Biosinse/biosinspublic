// Recompose subject selectors and study-unit indexes without changing routes or lesson content.
import {examDirectory} from '../data/exam-directory.mjs';
import {generalStudyRoot,generalStudySubjects} from './general-study.mjs';
const unitRx=/\/unit-(\d+)\/(?:study\/)?$/;
const palettes={
 'general-awareness':'atlas','reasoning':'logic','quantitative-aptitude':'math','english':'language','languages':'language','general-science':'science','computer-knowledge':'circuit','teaching-research-aptitude':'book','banking-financial-awareness':'finance','environment-sustainability':'leaf'
};
function pattern(title,href){
 const key=href.slice(generalStudyRoot.length).split('/')[0];
 if(href.startsWith(generalStudyRoot)&&palettes[key])return palettes[key];
 const t=(title+' '+href).toLowerCase();
 if(/biochem|molecular|chemistry|biotech|genetic/.test(t))return 'science';
 if(/botany|plant|ecology|environment|agriculture/.test(t))return 'leaf';
 if(/zoology|animal|physiology|life.science|biology|microbio/.test(t))return 'cell';
 if(/math|aptitude|statistic|physic/.test(t))return 'math';
 if(/computer|informatics|digital/.test(t))return 'circuit';
 if(/english|kannada|language/.test(t))return 'language';
 if(/history|geograph|state.gk|awareness/.test(t))return 'atlas';
 return 'book';
}
function markCards(html,type){
 return html.replace(/<a\b([^>]*\bclass="(?:directory-card|gate-xl-card|up-subject-card|up-unit-card)"[^>]*)>([\s\S]*?)<\/a>/g,(all,attrs,body)=>{
  const href=attrs.match(/\bhref="([^"]+)"/)?.[1]||'';
  if(type==='unit'){
   const n=href.match(unitRx)?.[1]||body.match(/\bUnit\s+(\d+)/i)?.[1];
   if(!n)return all;
   return '<a'+attrs+' data-study-unit="'+String(n).padStart(2,'0')+'">'+body+'<span aria-hidden="true" class="study-unit-index">'+String(n).padStart(2,'0')+'</span></a>';
  }
  const title=(body.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/)?.[1]||href).replace(/<[^>]+>/g,' ');
  return '<a'+attrs+' data-subject-pattern="'+pattern(title,href)+'">'+body+'</a>';
 });
}
export function applySubjectStudio(pages){
 const map=new Map(pages.map(p=>[p.path,p]));
 const subjects=new Set([generalStudyRoot,'/exams/gate-xl/','/exams/cuet/ug/','/exams/cuet/pg/','/exams/kset/paper-ii/','/exams/ugc-net-biosciences/paper-ii/']);
 const units=new Set();
 for(const [id] of generalStudySubjects)subjects.add(generalStudyRoot+id+'/');
 for(const exam of examDirectory){
  const root='/exams/'+exam.slug+'/';
  if(exam.papers.length>1||['niper-jee','set-slet'].includes(exam.slug))subjects.add(root);
  for(const paper of exam.papers)units.add(root+paper.slug+'/study/');
 }
 for(const [type,paths] of [['subject',subjects],['unit',units]]){
  for(const path of paths){
   const page=map.get(path);if(!page)continue;
   page.bodyClass=(page.bodyClass||'')+' study-studio-page study-studio-'+type;
   page.styles=[...new Set([...(page.styles||[]),'/css/subject-studio.css'])];
   page.content=markCards(page.content,type);
  }
 }
}
