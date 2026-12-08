import {unit01Overview,addUnit01ContinuousPages,unit01TableCount} from './csir-unit01-revision.mjs';
import {detailedUnit,detailedCount} from './csir-unit03-revision.mjs';
import {unit09Sections,unit09Previews,unit09Detailed} from '../data/csir-unit09-detailed.mjs';
import {unit04Sections,unit04Previews,unit04Detailed} from '../data/csir-unit04-detailed.mjs';
import {unit03Sections,unit03Detailed} from '../data/csir-unit03-detailed.mjs';
import {revisionTables} from '../data/csir-revision-tables.mjs';
import {escape} from './ui.mjs';
import {revisionNavigation,revisionTable} from './revision-reader-ui.mjs';
import {unit02Overview,addUnit02Pages,countDetailedUnit02Tables} from './csir-unit02-revision.mjs';

const pad=n=>String(n).padStart(2,'0');
export const tableLibraryRoot='/exams/csir-net/life-sciences/quick-revision/high-yield-tables/';
export const tableUnitUrl=i=>tableLibraryRoot+'unit-'+pad(i+1)+'/';
const sectionUrl=(i,j)=>tableUnitUrl(i)+'section-'+pad(j+1)+'/';
const topicUrl=(i,j,k)=>sectionUrl(i,j)+'subsection-'+pad(k+1)+'/';
const tableCount=sections=>sections.reduce((n,s)=>n+s[1].length,0);
const note='<div class="directory-notice"><strong>High-yield starter collection</strong><p>Original BioSins revision notes for the revised 14-unit syllabus. Units 02 and 03 offer detailed comparisons and original illustrations. Units 04 and 09 have focused study pages, with tables and illustrations in syllabus order. Check each section for the topics already published. Editorial priorities are not measured PYQ-frequency rankings.</p></div>';
const references=['Lehninger Principles of Biochemistry','Molecular Biology of the Cell (Alberts et al.)','Molecular Biology of the Gene (Watson et al.)','Molecular Biology of the Cell (Alberts et al.); Kuby Immunology','Developmental Biology (Gilbert and Barresi)','Plant Physiology and Development (Taiz et al.)','Guyton and Hall Textbook of Medical Physiology','Genetics: A Conceptual Approach (Pierce)','Evolution (Futuyma and Kirkpatrick); Campbell Biology','Ecology (Begon et al.); An Introduction to Behavioural Ecology (Davies et al.)','NCBI BLAST documentation; EMBL-EBI training resources','Bioprocess Engineering: Basic Concepts (Shuler et al.)','Molecular Biotechnology (Glick et al.)','Molecular Cloning (Sambrook and Russell); NCBI Bookshelf'];
function renderTable(title,rows){return revisionTable(title,['Concept','Defining property','Related function or relationship'],rows);}
export function addHighYieldPages({add,card,grid,p,pc,unitSymbol}){
 if(p.units.length!==revisionTables.length)throw Error('Revision units do not match directory');
 const root=tableLibraryRoot,crumbs=[...pc,['Quick Revision',pc.at(-1)[1]+'quick-revision/'],['Comparison Tables',root]];
 const addPage=(url,title,desc,trail,body)=>{
  // Keep a single parent link instead of a long breadcrumb trail.
  const parent=url.slice(0,-1).slice(0,url.slice(0,-1).lastIndexOf('/')+1);
  const segment=parent.split('/').filter(Boolean).at(-1);
  const label=segment==='quick-revision'?'Quick Revision':segment==='high-yield-tables'?'Comparison Tables':/^unit-\d+$/.test(segment)?'Unit '+segment.slice(5):/^section-/.test(segment)?'Section '+segment.slice(8).toUpperCase():/^subsection-/.test(segment)?'All '+segment.slice(11).toUpperCase()+' tables':'Back';
  return add(url,title,desc,[[label,parent],[title]],body,true);
 };
 addPage(root,'Comparison Tables','Select a unit, section and subsection to revise.',[...crumbs.slice(0,-1),['Comparison Tables']],note+grid(p.units.map((u,i)=>card(tableUnitUrl(i),u,'Unit '+pad(i+1),i===0?unit01TableCount+' tables · continuous topic pages':i===1?countDetailedUnit02Tables()+' detailed tables · official A–E structure':i===2?detailedCount(unit03Detailed)+' detailed tables · official A–D structure':i===3?Object.keys(unit04Previews).length+' study pages · '+detailedCount(unit04Detailed)+' detailed tables':i===8?Object.keys(unit09Previews).length+' study pages · '+detailedCount(unit09Detailed)+' detailed tables':tableCount(revisionTables[i])+' starter tables · '+revisionTables[i].length+' sections',unitSymbol(u,p)))));
 revisionTables.forEach((sections,i)=>{
 const u=p.units[i],unit=tableUnitUrl(i),uc=[...crumbs,['Unit '+pad(i+1),unit]];
 const starter=grid(sections.map(([title,topics],j)=>card(sectionUrl(i,j),title,'Starter section '+pad(j+1),topics.length+' preliminary tables','book')));
 const unit03=i===2?detailedUnit({root:unit,uc,addPage,card,grid,code:'03',title:'Fundamental processes',outline:unit03Sections,content:unit03Detailed,syllabusPage:4}):'';
 const unit04=i===3?detailedUnit({root:unit,uc,addPage,card,grid,code:'04',title:'Cell communication and cell signaling',outline:unit04Sections,content:unit04Detailed,syllabusPage:5,previews:unit04Previews}):'';
 const unit09=i===8?detailedUnit({root:unit,uc,addPage,card,grid,code:'09',title:'Evolution and diversity of life forms',outline:unit09Sections,content:unit09Detailed,syllabusPage:10,previews:unit09Previews}):'';
 addPage(unit,'Unit '+pad(i+1)+' · '+u,'Choose a revision section.',[...crumbs,['Unit '+pad(i+1)]],i===0?unit01Overview(unit,card,grid,starter):i===1?unit02Overview({root:unit,card,grid})+'<h2 class="directory-heading">Earlier starter material</h2><p>Preliminary comparisons retained until the detailed illustrated sections replace them.</p>'+starter:i===2?unit03+'<h2 class="directory-heading">Starter material</h2>'+starter:i===3?unit04+'<h2 class="directory-heading">Earlier starter material</h2>'+starter:i===8?unit09+'<h2 class="directory-heading">Earlier starter material</h2>'+starter:starter);
 if(i===0)addUnit01ContinuousPages({root:unit,addPage});
 if(i===1)addUnit02Pages({root:unit,uc,addPage,card,grid});
 sections.forEach(([title,topics],j)=>{
 const section=sectionUrl(i,j),sc=[...uc,[title,section]];
 addPage(section,title,'',[...uc,[title]],grid(topics.map(([name,rows],k)=>card(topicUrl(i,j,k),name,'Subsection '+pad(j+1)+'.'+pad(k+1),rows.length+' concept comparisons','book'))));
 topics.forEach(([name,rows],k)=>{
 const navigation={previous:k>0?{href:topicUrl(i,j,k-1),label:'Previous table'}:null,section:{href:section,label:'All section tables'},next:k+1<topics.length?{href:topicUrl(i,j,k+1),label:'Next table'}:j+1<sections.length?{href:sectionUrl(i,j+1),label:'Next section'}:i+1<p.units.length?{href:tableUnitUrl(i+1),label:'Next unit'}:{href:root,label:'All units'},position:k+1,total:topics.length};
 addPage(topicUrl(i,j,k),name,'Unit '+pad(i+1)+' · '+title+' · Quick revision for Parts B and C.',[...sc,[name]],revisionNavigation({...navigation,top:true})+renderTable(name,rows)+'<p class="hy-reference"><strong>Further reading:</strong> '+escape(references[i])+'.</p>'+revisionNavigation(navigation));
 });
 });
 });
}
