import {cellWallTables} from '../data/csir-unit02-a1.mjs';
import {unit02Extended} from '../data/csir-unit02-extended.mjs';
import {unit02ReferenceCache} from '../data/csir-unit02-reference-cache.mjs';
import {escape,icon,logo} from './ui.mjs';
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
const topicPath=(root,code)=>sectionPath(root,code[0])+'subsection-'+code.toLowerCase()+'/';
const tablePath=(root,code,i)=>topicPath(root,code)+'table-'+pad(i+1)+'/';
const topicTables=code=>code==='A1'?cellWallTables:unit02Extended[code]||[];
export const countDetailedUnit02Tables=()=>cellWallTables.length+Object.values(unit02Extended).reduce((sum,t)=>sum+t.length,0);
const sources = {
 A:['https://openstax.org/books/biology-2e/pages/5-2-passive-transport','OpenStax: membrane transport'],
 B:['https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells','OpenStax: eukaryotic cells'],
 C:['https://openstax.org/books/biology-2e/pages/14-2-dna-structure-and-sequencing','OpenStax: DNA and packaging'],
 D:['https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle','OpenStax: cell cycle'],
 E:['https://openstax.org/books/microbiology/pages/9-1-how-microbes-grow','OpenStax: microbial growth']
};
const localA1 = {
 0:{src:'/assets/csir/unit02/original/cell-organization-biosins.webp',caption:'Compare the unenclosed nucleoid in a representative bacterium with DNA enclosed by a nuclear envelope in an animal cell. Both contain ribosomes. The illustration is not to scale.',width:1672,height:941,blended:true},
 1:{src:'/assets/csir/unit02/original/gram-envelopes-biosins.webp',caption:'In the typical Gram-positive envelope, thick peptidoglycan sits outside one cytoplasmic membrane. In the typical Gram-negative envelope, thin peptidoglycan sits in the periplasm between two membranes; LPS faces out from the outer membrane. Schematic, not to scale.',width:1774,height:887,blended:true},
 2:{src:'/assets/csir/unit02/original/cell-coverings-biosins.webp',caption:'Three representative surface architectures, not to scale: bacterial peptidoglycan, an archaeal protein S-layer over an ether-lipid membrane, and fungal chitin–glucan wall material. Archaeal envelopes vary; see the table for other groups and covering types.',width:861,height:928,blended:true},
 3:{src:'/assets/csir/unit02/original/peptidoglycan-crosslinks-biosins.webp',caption:'Two alternating NAG–NAM glycan strands, with peptide stems attached only to NAM. The highlighted direct 4→3 cross-link connects donor D-Ala at position 4 and acceptor meso-DAP at position 3. The four labels number each stem from its own NAM. NAG and NAM are joined by β(1→4) bonds. This is a representative mature schematic, not an atom-by-atom structure.',width:1536,height:1024,blended:true},
 4:{src:'/assets/csir/unit02/original/peptidoglycan-assembly-biosins.webp',caption:'The cytoplasmic side is below the plasma membrane. A lipid carrier holds the NAG–NAM–peptide building block (Lipid II), which a flippase exposes to the outer face. Above the membrane, extending a glycan strand is distinct from connecting neighboring strands through their peptide stems. Beads represent parts schematically, not the number of amino acid residues.',width:1753,height:897,blended:true},
 5:{src:'/assets/csir/unit02/original/bacterial-surface-components-biosins.webp',caption:'Three close-ups, not to scale. Left: a porin and outward-facing LPS in an isolated outer membrane. Center: wall teichoic acid attaches to peptidoglycan, whereas lipoteichoic acid is tethered to the cytoplasmic membrane. Right: the mycolate-rich outer layer lies above arabinogalactan and peptidoglycan; the cytoplasmic membrane lies below them.',width:1752,height:897,blended:true},
 6:{src:'/assets/csir/unit02/original/surface-coats-and-matrix-biosins.webp',caption:'A capsule forms an organized coat around one cell, slime is diffuse, an S-layer is an ordered surface array, and biofilm matrix is shared by multiple cells. Idealized structural views, not to scale.',width:1448,height:1086,blended:true},
 7:{src:'/assets/csir/unit02/original/plant-wall-layers-biosins.webp',caption:'A shared pectin-rich middle lamella sits between the two primary walls. Each depicted cell has a secondary wall on the inner side of its primary wall, next to its plasma membrane. The enlarged fibers illustrate cellulose microfibrils; colors and thicknesses are schematic, and not every plant cell has a secondary wall.',width:1672,height:941,blended:true},
 8:{src:'/assets/csir/unit02/original/wall-loss-and-plasmolysis-biosins.webp',caption:'In the intact plant cell the plasma membrane lies against the wall. In plasmolysis the cell contents retract, leaving a gap while the cell wall remains intact. The rounded plant protoplast has a plasma membrane but no wall. These are idealized plant views, not to scale; the table separately distinguishes bacterial wall-deficient forms.',width:1774,height:887,blended:true}
};
function originalFigure({src,caption,width,height,underlay=false,blended=false}){
 const sizes=Number.isInteger(width)&&Number.isInteger(height)?' width="'+width+'" height="'+height+'"':'';
 const brand=underlay?'<span class="hy-brand-underlay" aria-hidden="true">'+logo().replace(/<a class="brand"[^>]*>/,'<span class="brand">').replace('</a>','</span>')+'</span>':'';
 return '<figure class="hy-science-figure hy-original-figure'+(blended?' hy-blended-plate':'')+'"><a class="hy-figure-media hy-enlarge-figure" href="'+escape(src)+'" target="_blank" rel="noopener" aria-label="Enlarge diagram (opens in a new tab)">'+brand+'<img src="'+escape(src)+'" alt="'+escape(caption)+'"'+sizes+' loading="lazy" decoding="async"><span class="hy-enlarge-label" aria-hidden="true">Tap to enlarge <span aria-hidden="true">↗︎</span></span></a><figcaption><p>'+escape(caption)+'</p></figcaption></figure>';
}
const anchor=(url,label)=>'<a href="'+escape(url)+'">'+escape(label)+'</a>';
function scientificFigure(figure,local){
 const legacy=Array.isArray(figure);
 const [file,author,license,licenseUrl,caption]=legacy?figure:[figure.file,figure.author,figure.license,figure.licenseUrl,figure.caption];
 const path=file?encodeURIComponent(file.replaceAll(' ','_')):'';
 const full=legacy?sourceRoot+path:figure.source;
 const src=local||(legacy?imgRoot+path+'?width=640':figure.src||imgRoot+path+'?width=960');
 const filePage=path?sourceRoot+path:full;
 return '<figure class="hy-science-figure hy-published-figure"><a class="hy-figure-media" href="'+escape(filePage)+'" target="_blank" rel="noopener noreferrer" aria-label="Open scientific figure source"><img src="'+escape(src)+'" alt="'+escape(caption)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a><figcaption><p>'+escape(caption)+'</p><p class="hy-image-credit"><strong>Image credit:</strong> '+escape(author)+' · '+anchor(licenseUrl,license)+' · unmodified image, resized display</p><div class="hy-resource-buttons">'+revisionButton(full,'Original source',{external:true})+(filePage!==full?revisionButton(filePage,'Full-size figure',{external:true}):'')+'</div></figcaption></figure>';
}
function tableFigures(t,code,i){
 const item=code==='A1'?localA1[i]:null;
 const original=item?.src?originalFigure(item):item?originalFigure({src:'/assets/csir/unit02/a1/table-'+item[0]+'.webp',caption:item[1]}):t.originalFigure?originalFigure(t.originalFigure):'';
 const books=t.publishedFigures||t.figures||(t.figure?[t.figure]:[]);
 const all=(code==='A1'&&t.figure&&(t.title.startsWith('Capsules,')||t.title.startsWith('Protoplasts,')))?[t.figure,...books]:books;
 const attributed=all.map((f,j)=>scientificFigure(f,j===0?unit02ReferenceCache[code.toLowerCase()+'-'+(i+1)]:null)).join('');
 return original+(original&&attributed?'<details class="hy-reference hy-supplementary"><summary>'+icon('book')+' Published reference figures and credits</summary>'+attributed+'</details>':attributed);
}
function renderDetailedTable(t){return revisionTable(t.title,t.headers,t.rows,{detailed:true});}
function pyqPanel(t){
 if(!t.pyq?.length)return '<p class="hy-pyq-status">Syllabus-based revision. No exact PYQ mapping verified for this table yet.</p>';
 return '<section class="hy-pyq">'+revisionHeading('PYQ connections','question')+t.pyq.map(([label,concept,slug])=>'<article><h3>'+escape(label)+'</h3><p>'+escape(concept)+'</p>'+revisionButton(repoRoot+slug+'/native-questions.json','View source question',{external:true})+'</article>').join('')+'</section>';
}
export function unit02Overview({root,card,grid}){
 const ready=unit02Sections.reduce((sum,[l,,topics])=>sum+topics.filter((_,i)=>topicTables(l+(i+1)).length).length,0);
 const planned=unit02Sections.reduce((sum,[,,topics])=>sum+topics.length,0);
 return '<div class="hy-unit-summary"><span class="eyebrow">Unit 02 · Revised syllabus</span><h2>Cellular organization</h2><p>'+countDetailedUnit02Tables()+' detailed tables · '+ready+' of '+planned+' conceptual subsections covered</p><div class="hy-resource-buttons">'+revisionButton(syllabus,'Official syllabus',{symbol:'book',external:true})+'</div></div>'+grid(unit02Sections.map(([letter,title,topics])=>{
  const n=topics.reduce((sum,_,i)=>sum+topicTables(letter+(i+1)).length,0);
  return card(sectionPath(root,letter),title,'Section '+letter,topics.length+' conceptual subsections · '+(n?n+' tables':'In preparation'),'book');
 }));
}
export function addUnit02Pages({root,uc,addPage,card,grid}){
 const ordered=unit02Sections.flatMap(([l,,topics])=>topics.map((name,i)=>({code:l+(i+1),name}))).filter(x=>topicTables(x.code).length);
 unit02Sections.forEach(([letter,title,topics])=>{
  const url=sectionPath(root,letter),sc=[...uc,['Section '+letter,url]];
  const outline='<section class="hy-outline">'+revisionHeading('Subsection roadmap','branch')+'<p class="hy-outline-intro">Pick a concept to open its exam-focused comparisons.</p><ol>'+topics.map((topic,i)=>{
   const code=letter+(i+1),items=topicTables(code),ready=!!items.length;
   return '<li class="'+(ready?'hy-ready':'hy-pending')+'"><div class="hy-topic-icon">'+icon(ready?'book':'cell')+'</div><div class="hy-topic-copy"><span class="hy-kicker">'+code+'</span><strong>'+escape(topic)+'</strong><span class="hy-topic-status">'+(ready?items.length+(items.length===1?' table':' tables'):'In preparation')+'</span></div>'+(ready?revisionButton(topicPath(root,code),'Open tables',{primary:true}):'<span class="hy-pending-label">Planned</span>')+'</li>';
  }).join('')+'</ol></section><div class="hy-nav-buttons">'+revisionButton(root,'All unit sections',{back:true})+'</div>';
  addPage(url,'Section '+letter+' · '+title,'Concept-wise table collection in official syllabus order.',[...uc,['Section '+letter]],outline);
  topics.forEach((name,j)=>{
   const code=letter+(j+1),items=topicTables(code);
   if(!items.length)return;
   const sub=topicPath(root,code),ac=[...sc,[code+' · '+name,sub]],ordinal=ordered.findIndex(x=>x.code===code);
   const prev=ordered[ordinal-1],next=ordered[ordinal+1];
   addPage(sub,code+' · '+name,items.length+' concept-wise revision '+(items.length===1?'table.':'tables.'),[...sc,[code]],'<div class="hy-nav-buttons hy-index-actions">'+revisionButton(url,'All Section '+letter+' subsections',{back:true})+'</div>'+grid(items.map((t,i)=>card(tablePath(root,code,i),t.title,'Table '+pad(i+1),t.rows.length+' detailed comparisons','book'))));
   items.forEach((t,i)=>{
    const firstPrevious=prev?{href:topicPath(root,prev.code),label:'Previous subsection'}:null;
    const fallbackNext=next?{href:topicPath(root,next.code),label:'Next subsection'}:{href:root,label:'All unit sections'};
    const navigation={previous:i>0?{href:tablePath(root,code,i-1),label:'Previous table'}:firstPrevious,section:{href:sub,label:'All '+code+' tables'},next:i+1<items.length?{href:tablePath(root,code,i+1),label:'Next table'}:fallbackNext,position:i+1,total:items.length};
    const [refURL,refLabel]=sources[letter];
    const reading=(t.reading||[]).filter(x=>Array.isArray(x)&&x.length>=2).map(([label,href])=>revisionButton(href,label,{external:true})).join('');
    const body='<div class="hy-detail-meta"><span>'+icon('cell')+' Unit 02 · '+code+'</span><span>'+icon('book')+' '+t.rows.length+' comparison rows</span><span>'+icon('spark')+' Parts B &amp; C</span></div>'+revisionNavigation({...navigation,top:true})+tableFigures(t,code,i)+renderDetailedTable(t)+'<aside class="hy-takeaway">'+revisionHeading('Exam takeaway','spark')+'<p>'+escape(t.takeaway)+'</p></aside>'+pyqPanel(t)+'<details class="hy-reference"><summary>'+icon('book')+' Further reading and syllabus</summary><div class="hy-resource-buttons">'+revisionButton(refURL,refLabel,{external:true})+reading+revisionButton(syllabus,'Official syllabus',{external:true})+'</div></details>'+revisionNavigation(navigation);
    addPage(tablePath(root,code,i),t.title,'Exam-focused concept comparison for '+name+'.',[...ac,[t.title]],body);
   });
  });
 });
}
