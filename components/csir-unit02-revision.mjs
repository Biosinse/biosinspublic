import {existsSync} from 'node:fs';
import {cellWallTables} from '../data/csir-unit02-a1.mjs';
import {escape,icon} from './ui.mjs';
import {revisionButton,revisionNavigation,revisionTable,revisionHeading} from './revision-reader-ui.mjs';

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
 return '<figure class="hy-science-figure"><a class="hy-figure-media" href="'+escape(full)+'" target="_blank" rel="noopener noreferrer" aria-label="View original scientific figure"><img src="'+escape(src)+'" alt="'+escape(caption)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a><figcaption><span class="hy-kicker">'+icon('cell')+' Scientific illustration</span><strong>Visual anchor</strong><p>'+escape(caption)+'</p>'+revisionButton(full,'View full figure',{external:true})+'<details class="hy-credits"><summary>Image attribution</summary><p>'+escape(author)+' · '+anchor(licenseUrl,license)+' · resized display</p></details></figcaption></figure>';
}
// Prefer the matching first-party illustration only when its asset is present.
const localA1Figures={
 1:'Representative prokaryotic and eukaryotic cell organization; compare the nucleoid, nucleus and cellular compartments.',
 2:'Compare the Gram-positive thick peptidoglycan envelope with the Gram-negative outer membrane, periplasm and thin peptidoglycan.',
 3:'Representative cell wall compositions and animal extracellular matrix across major groups; structures vary by species.',
 6:'Compare selected bacterial envelope components, including lipopolysaccharide, teichoic acids and the mycobacterial envelope.',
 7:'Compare a capsule, slime layer, S-layer and biofilm extracellular matrix.'
};
export function a1LocalFigure(index){
 const number=index+1,caption=localA1Figures[number];
 if(!caption)return null;
 const src='/assets/csir/unit02/a1/table-'+pad(number)+'.webp';
 if(!existsSync(new URL('..'+src,import.meta.url)))return null;
 return {src,caption};
}
function a1ScientificFigure(t,index){
 const local=a1LocalFigure(index);
 if(!local)return scientificFigure(t.figure);
 const {src,caption}=local;
 return '<figure class="hy-science-figure"><a class="hy-figure-media" href="'+escape(src)+'" target="_blank" rel="noopener noreferrer" aria-label="View full BioSins illustration"><img src="'+escape(src)+'" alt="'+escape(caption)+'" loading="lazy" decoding="async"></a><figcaption><span class="hy-kicker">'+icon('cell')+' Scientific illustration</span><strong>Visual anchor</strong><p>'+escape(caption)+'</p>'+revisionButton(src,'View full figure',{external:true})+'<details class="hy-credits"><summary>Image attribution</summary><p>BioSins · AI-assisted educational illustration · Schematic, not to scale.</p></details></figcaption></figure>';
}
function renderDetailedTable(t){return revisionTable(t.title,t.headers,t.rows,{detailed:true});}
function pyqPanel(t){
 if(!t.pyq?.length)return '<p class="hy-pyq-status">Syllabus-based revision. No exact PYQ mapping verified for this table yet.</p>';
 return '<section class="hy-pyq">'+revisionHeading('PYQ connections','question')+t.pyq.map(([label,concept,slug])=>'<article><h3>'+escape(label)+'</h3><p>'+escape(concept)+'</p>'+revisionButton(repoRoot+slug+'/native-questions.json','View source question',{external:true})+'</article>').join('')+'</section>';
}
export function unit02Overview({root,card,grid}){
 return '<div class="hy-unit-summary"><span class="eyebrow">Unit 02 · Revised syllabus</span><h2>Cellular organization — illustrated revision library</h2><p>9 detailed tables ready · 38 planned conceptual subsections</p><div class="hy-resource-buttons">'+revisionButton(syllabus,'Official syllabus',{symbol:'book',external:true})+'</div></div>'+grid(unit02Sections.map(([letter,title,topics])=>card(sectionPath(root,letter),title,'Section '+letter,topics.length+' conceptual subsections · '+(letter==='A'?'9 illustrated tables ready':'Expansion pending'),'book')));
}
export function addUnit02Pages({root,uc,addPage,card,grid}){
 unit02Sections.forEach(([letter,title,topics])=>{
  const url=sectionPath(root,letter),sc=[...uc,['Section '+letter,url]];
  const ready=letter==='A';
  const outline='<section class="hy-outline">'+revisionHeading('Subsection roadmap','branch')+'<p class="hy-outline-intro">Follow the syllabus sequence. Completed material is available to open; planned topics remain clearly marked.</p><ol>'+topics.map((topic,i)=>'<li class="'+(ready&&i===0?'hy-ready':'hy-pending')+'"><div class="hy-topic-icon">'+icon(ready&&i===0?'book':'cell')+'</div><div class="hy-topic-copy"><span class="hy-kicker">'+letter+(i+1)+'</span><strong>'+escape(topic)+'</strong><span class="hy-topic-status">'+(ready&&i===0?'9 illustrated tables available':'In preparation')+'</span></div>'+(ready&&i===0?revisionButton(a1Path(root),'Open tables',{primary:true}):'<span class="hy-pending-label">Planned</span>')+'</li>').join('')+'</ol></section><div class="hy-nav-buttons">'+revisionButton(root,'All unit sections',{back:true})+'</div>';
  addPage(url,'Section '+letter+' · '+title,'Concept-wise table collection in official syllabus order.',[...uc,['Section '+letter]],outline);
  if(!ready)return;
  const a1=a1Path(root),ac=[...sc,['A1 · Cell wall and cellular envelopes',a1]];
  addPage(a1,'A1 · Cell wall and cellular envelopes','Nine concept-wise, illustrated revision tables.',[...sc,['A1']],'<div class="hy-nav-buttons hy-index-actions">'+revisionButton(url,'All Section A subsections',{back:true})+'</div>'+grid(cellWallTables.map((t,i)=>card(tablePath(root,i),t.title,'A1.'+pad(i+1),t.rows.length+' detailed comparisons · scientific figure','book'))));
  cellWallTables.forEach((t,i)=>{
   const navigation={previous:i>0?{href:tablePath(root,i-1),label:'Previous table'}:null,section:{href:a1,label:'All A1 tables'},next:i+1<cellWallTables.length?{href:tablePath(root,i+1),label:'Next table'}:{href:url,label:'Section A roadmap'},position:i+1,total:cellWallTables.length};
   const nav=revisionNavigation(navigation);
   const body='<div class="hy-detail-meta"><span>'+icon('cell')+' Unit 02 · A1.'+pad(i+1)+'</span><span>'+icon('book')+' '+t.rows.length+' comparison rows</span><span>'+icon('spark')+' Parts B &amp; C</span></div>'+revisionNavigation({...navigation,top:true})+a1ScientificFigure(t,i)+renderDetailedTable(t)+'<aside class="hy-takeaway">'+revisionHeading('Exam takeaway','spark')+'<p>'+escape(t.takeaway)+'</p></aside>'+pyqPanel(t)+'<details class="hy-reference"><summary>'+icon('book')+' Further reading and syllabus</summary><div class="hy-resource-buttons">'+revisionButton('https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells','OpenStax Microbiology',{external:true})+revisionButton('https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells','OpenStax Biology 2e',{external:true})+revisionButton(syllabus,'Official syllabus',{external:true})+'</div></details>'+nav;
   addPage(tablePath(root,i),t.title,'Illustrated concept comparison and examination distinctions.',[...ac,[t.title]],body);
  });
 });
}
