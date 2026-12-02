import {cellWallTables} from '../data/csir-unit02-a1.mjs';
import {escape} from './ui.mjs';

export const unit02Sections=[
 ['A','Cell wall and cell membrane: structure and function', ['Cell wall and cellular envelopes','Membrane architecture and models','Membrane proteins','Passive transport and osmosis','Active transport and membrane pumps','Ion channels and electrical properties','Intracellular protein sorting','Vesicular transport and intracellular trafficking']],
 ['B','Structural organization and function of intracellular organelles',['Comparative organelle organization','Nucleus and nuclear dynamics','Endoplasmic reticulum','Golgi apparatus','Lysosomes and endosomal compartments','Mitochondria','Peroxisomes','Plastids and chloroplasts','Vacuoles and specialized organelles','Actin cytoskeleton','Microtubules','Intermediate filaments and cytoskeletal integration']],
 ['C','Organization of genes and chromosomes',['Genome and gene organization','Unique and repetitive DNA','Chromatin structure','Chromosome structure and organization','Transposable elements']],
 ['D','Cell division and cell cycle',['Cell-cycle fundamentals','Molecular regulation of cell cycle','Mitosis','Meiosis','Cell-cycle experimental biology','Apoptosis','Necrosis and other cell-death mechanisms','Autophagy']],
 ['E','Microbial physiology',['Microbial growth and nutrition','Microbial growth kinetics','Microbial cell division','Microbial stress responses','Antimicrobial resistance']]
];
const syllabus='https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20260121115025355Merged_Syllabus_CSIR-DBT_21Jan2026.pdf';
const sourceRoot='https://commons.wikimedia.org/wiki/File:';
const imgRoot='https://commons.wikimedia.org/wiki/Special:FilePath/';
const repoRoot='https://github.com/Biosinse/biosinspublic/blob/main/data/papers/';
const pad=n=>String(n).padStart(2,'0');
const sectionPath=(root,letter)=>root+'section-'+letter.toLowerCase()+'/';
const a1Path=root=>sectionPath(root,'A')+'subsection-a1/';
const tablePath=(root,i)=>a1Path(root)+'table-'+pad(i+1)+'/';
const anchor=(url,label)=>'<a href="'+escape(url)+'">'+escape(label)+'</a>';
function scientificFigure([file,author,license,licenseUrl,caption]){
 const path=encodeURIComponent(file.replaceAll(' ','_'));
 const full=sourceRoot+path;
 const src=imgRoot+path+'?width=640';
 return '<figure class="hy-science-figure"><a href="'+escape(full)+'" target="_blank" rel="noopener noreferrer" aria-label="View original scientific figure"><img src="'+escape(src)+'" alt="'+escape(caption)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a><figcaption><strong>Visual anchor</strong> '+escape(caption)+'<span class="hy-image-credit">'+escape(author)+' · '+anchor(licenseUrl,license)+' · '+anchor(full,'Original / full-size figure')+' · resized display</span></figcaption></figure>';
}
function renderDetailedTable(t){
 return '<div class="hy-table-wrap hy-detailed" role="region" aria-label="'+escape(t.title)+'" tabindex="0"><table class="hy-table"><caption>'+escape(t.title)+'</caption><thead><tr>'+t.headers.map(h=>'<th scope="col">'+escape(h)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(row=>'<tr><th scope="row">'+escape(row[0])+'</th>'+row.slice(1).map(c=>'<td>'+escape(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function pyqPanel(t){
 if(!t.pyq?.length)return '<p class="hy-pyq-status">Syllabus-based revision. No exact PYQ mapping verified for this table yet.</p>';
 return '<section class="hy-pyq"><h2>PYQ connections</h2>'+t.pyq.map(([label,concept,slug])=>'<article><h3>'+anchor(repoRoot+slug+'/native-questions.json',label)+'</h3><p>'+escape(concept)+'</p></article>').join('')+'</section>';
}
export function unit02Overview({root,card,grid}){
 return '<div class="hy-unit-summary"><span class="eyebrow">Unit 02 · Revised syllabus</span><h2>Cellular organization — illustrated revision library</h2><p>9 detailed tables ready · 38 planned conceptual subsections · '+anchor(syllabus,'Official syllabus')+'</p></div>'+grid(unit02Sections.map(([letter,title,topics])=>card(sectionPath(root,letter),title,'Section '+letter,topics.length+' conceptual subsections · '+(letter==='A'?'9 illustrated tables ready':'Expansion pending'),'book')));
}
export function addUnit02Pages({root,uc,addPage,card,grid}){
 unit02Sections.forEach(([letter,title,topics])=>{
  const url=sectionPath(root,letter),sc=[...uc,['Section '+letter,url]];
  const ready=letter==='A';
  const outline='<section class="hy-outline"><h2>Planned subsection sequence</h2><ol>'+topics.map((topic,i)=>'<li><strong>'+letter+(i+1)+' · '+escape(topic)+'</strong><span>'+ (ready&&i===0?anchor(a1Path(root),'9 illustrated tables →'):'In preparation')+'</span></li>').join('')+'</ol></section>';
  addPage(url,'Section '+letter+' · '+title,'Concept-wise table collection in official syllabus order.',[...uc,['Section '+letter]],outline);
  if(!ready)return;
  const a1=a1Path(root),ac=[...sc,['A1 · Cell wall and cellular envelopes',a1]];
  addPage(a1,'A1 · Cell wall and cellular envelopes','Nine concept-wise, illustrated revision tables.',[...sc,['A1']],grid(cellWallTables.map((t,i)=>card(tablePath(root,i),t.title,'A1.'+pad(i+1),t.rows.length+' detailed comparisons · scientific figure','book'))));
  cellWallTables.forEach((t,i)=>{
   const nav='<nav class="hy-nav" aria-label="Table navigation">'+(i>0?anchor(tablePath(root,i-1),'← Previous table'):'')+anchor(a1,'All A1 tables')+(i+1<cellWallTables.length?anchor(tablePath(root,i+1),'Next table →'):'')+'</nav>';
   const body='<div class="hy-detail-meta"><span>Unit 02 · A1.'+pad(i+1)+'</span><span>'+t.rows.length+' comparison rows</span><span>Parts B &amp; C</span></div>'+scientificFigure(t.figure)+renderDetailedTable(t)+'<aside class="hy-takeaway"><strong>Exam takeaway</strong><p>'+escape(t.takeaway)+'</p></aside>'+pyqPanel(t)+'<p class="hy-reference">Further reading: '+anchor('https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells','OpenStax Microbiology, cellular organization')+' · '+anchor('https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells','OpenStax Biology 2e, eukaryotic cells')+' · '+anchor(syllabus,'Official syllabus')+'</p>'+nav;
   addPage(tablePath(root,i),t.title,'Illustrated concept comparison and examination distinctions.',[...ac,[t.title]],body);
  });
 });
}
