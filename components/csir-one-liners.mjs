import {escape} from './ui.mjs';
import {unit01OneLiners} from '../data/csir-one-liners-unit01.mjs';
export const oneLinerRoot='/exams/csir-net/life-sciences/quick-revision/one-liners/';
export const oneLinerUnits=["Structure and function of biomolecules","Cellular organization","Fundamental processes","Cell communication and cell signaling","Developmental biology","System physiology – plant","System physiology – animal","Inheritance biology","Evolution and diversity of life forms","Ecology and behavioural biology","Bioinformatics and computational biology","Biochemical engineering and industrial biotechnology","Advances in biotechnology","Methods in biology"];
export const oneLinerCollections={1:unit01OneLiners};
const unitPath=n=>oneLinerRoot+'unit-'+String(n).padStart(2,'0')+'/';
const sources=[['Official revised syllabus, Unit 1','https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20260121115025355Merged_Syllabus_CSIR-DBT_21Jan2026.pdf#page=2'],['Alberts et al., chemical components of cells','https://www.ncbi.nlm.nih.gov/books/NBK26883/'],['Alberts et al., catalysis and energy','https://www.ncbi.nlm.nih.gov/books/NBK26838/'],['OpenStax Biology: macromolecules','https://openstax.org/books/biology-2e/pages/3-chapter-summary'],['OpenStax Biology: cellular respiration','https://openstax.org/books/biology-2e/pages/7-chapter-summary'],['OpenStax Chemistry: buffers','https://openstax.org/books/chemistry-2e/pages/14-6-buffers'],['OpenStax Chemistry: colligative properties','https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties'],['Assay Guidance Manual: enzyme inhibition','https://www.ncbi.nlm.nih.gov/books/NBK92001/'],['Pentose phosphate pathway review','https://pmc.ncbi.nlm.nih.gov/articles/PMC4470864/']];
export function oneLinerOverview(card,grid){
 const ready=oneLinerUnits.flatMap((title,i)=>oneLinerCollections[i+1]?[card(unitPath(i+1),'Unit '+String(i+1).padStart(2,'0')+' · '+title,'Revise by topic','book')]:[]);
 const planned=oneLinerUnits.flatMap((title,i)=>oneLinerCollections[i+1]?[]:['<li>Unit '+String(i+1).padStart(2,'0')+' · '+escape(title)+'</li>']);
 return grid(ready)+(planned.length?'<details class="directory-notice"><summary>Upcoming units</summary><ol class="one-liner-planned">'+planned.join('')+'</ol></details>':'');
}
export function addOneLinerUnits(add,base,revisionPath){
 for(const [n,sections] of Object.entries(oneLinerCollections)){
 const title='Unit '+String(n).padStart(2,'0')+' · '+oneLinerUnits[n-1];
 const idx='<nav class="one-liner-index" aria-label="Topic index"><h2>Topics</h2><ol>'+sections.map(s=>'<li><a href="#'+s.slug+'">'+escape(s.title)+'</a></li>').join('')+'</ol></nav>';
 const body=idx+sections.map(s=>'<section class="one-liner-topic" id="'+s.slug+'"><h2>'+escape(s.title)+'</h2><ul>'+s.items.map(([term,fact])=>'<li><strong>'+escape(term)+'</strong> — '+escape(fact)+'</li>').join('')+'</ul></section>').join('')+'<details class="directory-notice"><summary>Reference material</summary><ul>'+sources.map(([label,url])=>'<li><a href="'+escape(url)+'">'+escape(label)+'</a></li>').join('')+'</ul><p>These are syllabus-derived recall statements, not a verified frequency ranking of previous-year questions.</p></details><p><a href="'+oneLinerRoot+'">All one-liner units</a></p>';
 const p=add(unitPath(n),title,'High-Yield One-Liners',[...base,['Quick Revision',revisionPath],['High-Yield One-Liners',oneLinerRoot],[title]],body);
 p.styles.push('/css/csir-one-liners.css');
 }
}
