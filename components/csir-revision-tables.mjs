import {revisionTables} from '../data/csir-revision-tables.mjs';
import {escape} from './ui.mjs';
import {unit02Overview,addUnit02Pages} from './csir-unit02-revision.mjs';

const pad=n=>String(n).padStart(2,'0');
export const tableLibraryRoot='/exams/csir-net/life-sciences/quick-revision/high-yield-tables/';
export const tableUnitUrl=i=>tableLibraryRoot+'unit-'+pad(i+1)+'/';
const sectionUrl=(i,j)=>tableUnitUrl(i)+'section-'+pad(j+1)+'/';
const topicUrl=(i,j,k)=>sectionUrl(i,j)+'subsection-'+pad(k+1)+'/';
const tableCount=sections=>sections.reduce((n,s)=>n+s[1].length,0);
const note='<div class="directory-notice"><strong>High-yield starter collection</strong><p>Original BioSins revision notes for the revised 14-unit syllabus. Unit 02 is being expanded in official syllabus A–E order, with a detailed illustrated A1 collection available. Other units retain the starter selection. Editorial priorities are not measured PYQ-frequency rankings.</p></div>';
const references=['Lehninger Principles of Biochemistry','Molecular Biology of the Cell (Alberts et al.)','Molecular Biology of the Gene (Watson et al.)','Molecular Biology of the Cell (Alberts et al.); Kuby Immunology','Developmental Biology (Gilbert and Barresi)','Plant Physiology and Development (Taiz et al.)','Guyton and Hall Textbook of Medical Physiology','Genetics: A Conceptual Approach (Pierce)','Evolution (Futuyma and Kirkpatrick); Campbell Biology','Ecology (Begon et al.); An Introduction to Behavioural Ecology (Davies et al.)','NCBI BLAST documentation; EMBL-EBI training resources','Bioprocess Engineering: Basic Concepts (Shuler et al.)','Molecular Biotechnology (Glick et al.)','Molecular Cloning (Sambrook and Russell); NCBI Bookshelf'];
function renderTable(title,rows){
 return '<div class="hy-table-wrap" role="region" aria-label="'+escape(title)+'" tabindex="0"><table class="hy-table"><caption>'+escape(title)+'</caption><thead><tr><th scope="col">Concept</th><th scope="col">Core fact</th><th scope="col">Exam distinction</th></tr></thead><tbody>'+rows.map(([term,fact,distinction])=>'<tr><th scope="row">'+escape(term)+'</th><td>'+escape(fact)+'</td><td>'+escape(distinction)+'</td></tr>').join('')+'</tbody></table></div>';
}
export function addHighYieldPages({add,card,grid,p,pc,unitSymbol}){
 if(p.units.length!==revisionTables.length)throw Error('Revision units do not match directory');
 const root=tableLibraryRoot,crumbs=[...pc,['Quick Revision',pc.at(-1)[1]+'quick-revision/'],['High-Yield Tables',root]];
 const addPage=(url,title,desc,trail,body)=>add(url,title,desc,trail,body,true);
 addPage(root,'High-Yield Tables','Select a unit, section and subsection to revise.',[...crumbs.slice(0,-1),['High-Yield Tables']],note+grid(p.units.map((u,i)=>card(tableUnitUrl(i),u,'Unit '+pad(i+1),i===1?'9 illustrated tables · official A–E structure':tableCount(revisionTables[i])+' starter tables · '+revisionTables[i].length+' sections',unitSymbol(u,p)))));
 revisionTables.forEach((sections,i)=>{
 const u=p.units[i],unit=tableUnitUrl(i),uc=[...crumbs,['Unit '+pad(i+1),unit]];
 const starter=grid(sections.map(([title,topics],j)=>card(sectionUrl(i,j),title,'Starter section '+pad(j+1),topics.length+' preliminary tables','book')));
 addPage(unit,'Unit '+pad(i+1)+' · '+u,'Choose a revision section.',[...crumbs,['Unit '+pad(i+1)]],i===1?unit02Overview({root:unit,card,grid})+'<h2 class="directory-heading">Earlier starter material</h2><p>Preliminary comparisons retained until the detailed illustrated sections replace them.</p>'+starter:starter);
 if(i===1)addUnit02Pages({root:unit,uc,addPage,card,grid});
 sections.forEach(([title,topics],j)=>{
 const section=sectionUrl(i,j),sc=[...uc,[title,section]];
 addPage(section,title,'Choose a subsection to open its revision table.',[...uc,[title]],grid(topics.map(([name,rows],k)=>card(topicUrl(i,j,k),name,'Subsection '+pad(j+1)+'.'+pad(k+1),rows.length+' concept comparisons','book'))));
 topics.forEach(([name,rows],k)=>{
 const nav='<nav class="hy-nav" aria-label="Table navigation">'+(k>0?'<a href="'+topicUrl(i,j,k-1)+'">← Previous table</a>':'')+'<a href="'+section+'">All section tables</a>'+(k+1<topics.length?'<a href="'+topicUrl(i,j,k+1)+'">Next table →</a>':j+1<sections.length?'<a href="'+sectionUrl(i,j+1)+'">Next section →</a>':i+1<p.units.length?'<a href="'+tableUnitUrl(i+1)+'">Next unit →</a>':'<a href="'+root+'">All units →</a>')+'</nav>';
 addPage(topicUrl(i,j,k),name,'Unit '+pad(i+1)+' · '+title+' · Quick revision for Parts B and C.',[...sc,[name]],renderTable(name,rows)+'<p class="hy-reference"><strong>Further reading:</strong> '+escape(references[i])+'.</p>'+nav);
 });
 });
 });
}
