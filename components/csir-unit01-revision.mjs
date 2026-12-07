import {unit01Batch01} from '../data/csir-unit01-batch01.mjs';
import {escape} from './ui.mjs';
import {revisionButton,revisionTable} from './revision-reader-ui.mjs';

export const unit01Topics=[
 ['atoms-and-molecular-structure','Atoms and Molecular Structure'],['chemical-bonds','Chemical Bonds and Molecular Interactions'],['water-ph-buffers','Water, pH and Buffers'],['amino-acids','Amino Acids'],['proteins','Proteins'],['carbohydrates','Carbohydrates'],['lipids','Lipids'],['nucleic-acids','Nucleic Acids'],['vitamins-coenzymes','Vitamins and Coenzymes'],['physical-biochemistry','Physical Biochemistry'],['thermodynamics-bioenergetics','Thermodynamics and Bioenergetics'],['enzymes','Enzymes and Enzyme Kinetics'],['carbohydrate-metabolism','Carbohydrate Metabolism'],['biological-oxidation','Biological Oxidation and Respiration'],['lipid-metabolism','Lipid Metabolism'],['amino-acid-metabolism','Amino Acid and Nitrogen Metabolism'],['nucleotide-metabolism','Nucleotide Metabolism'],['integrated-metabolism','Integrated Metabolism']
];
export const unit01Sections=unit01Batch01;
export const unit01TableCount=unit01Sections.reduce((n,s)=>n+s.tables.length,0);
const figures={"atoms-and-molecular-structure":{"0":{"slug":"atomic-particles","title":"Atomic composition of helium-4","caption":"Helium-4 has two protons, two neutrons and two electrons when neutral. The diffuse blue region represents electronic probability density schematically; particles and distances are not to scale."},"1":{"slug":"nuclide-notation","title":"Reading a nuclide symbol","caption":"In ¹³C²⁺, the nucleus has six protons and seven neutrons. Removing two electrons from neutral carbon leaves four electrons. Mass number is a count, not the measured mass."},"2":{"slug":"isotope-isobar-isotone","title":"Comparing three nuclear relationships","caption":"Each row shows a pair of nuclei with one shared quantity. Electron counts are omitted; the numbers refer to protons, neutrons and nucleons."}}};
const path=(root,slug)=>root+slug+'/';
const number=n=>String(n).padStart(2,'0');
const anchor=i=>'table-'+number(i+1);
const figure=f=>{const src='/assets/csir/unit01/original/'+f.slug+'-biosins.svg';return '<figure class="hy-science-figure hy-original-figure hy-blended-plate"><a class="hy-figure-media hy-enlarge-figure" href="'+src+'" target="_blank" rel="noopener"><img src="'+src+'" alt="'+escape(f.title)+'" width="900" height="480" loading="lazy" decoding="async"></a><figcaption>'+escape(f.caption)+'</figcaption></figure>';};
const refs='<details class="hy-reference"><summary>Reference material</summary><p><a href="https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism">OpenStax: atomic structure and symbolism</a> · <a href="https://physics.nist.gov/cuu/Constants/">NIST CODATA fundamental constants</a> · <a href="https://goldbook.iupac.org/terms/view/R05258">IUPAC: relative atomic mass</a> · <a href="https://www.nist.gov/pml/atomic-weights-and-isotopic-compositions-column-descriptions">NIST: isotopic masses and abundance</a></p></details>';
export function unit01Overview(root,card,grid,legacy){
 const live=grid(unit01Sections.map((s,i)=>card(path(root,s.slug),s.title,'Section '+number(i+1),s.tables.length+' of 18 planned tables','molecule')));
 const remaining=unit01Topics.slice(unit01Sections.length);
 return live+(remaining.length?'<details class="hy-reference"><summary>Remaining planned topics ('+remaining.length+')</summary><ol>'+remaining.map(([,name])=>'<li>'+escape(name)+'</li>').join('')+'</ol></details>':'')+'<details class="hy-reference"><summary>Earlier revision material</summary>'+legacy+'</details>';
}
export function addUnit01ContinuousPages({root,addPage}){
 for(const [i,s] of unit01Sections.entries()){
  const index='<details class="hy-outline unit01-table-index"><summary>Table index · '+s.tables.length+' tables</summary><ol>'+s.tables.map((t,j)=>'<li><a href="#'+anchor(j)+'">'+escape(t.title)+'</a></li>').join('')+'</ol></details>';
  const nav='<nav class="hy-nav hy-nav-bottom" aria-label="Section navigation"><div class="hy-nav-buttons">'+(i>0?revisionButton(path(root,unit01Sections[i-1].slug),'Previous: '+unit01Sections[i-1].title,{back:true}):'')+revisionButton(root,'All Unit 01 sections',{symbol:'book'})+(i+1<unit01Sections.length?revisionButton(path(root,unit01Sections[i+1].slug),'Next: '+unit01Sections[i+1].title,{primary:true}):'')+'</div></nav>';
  const body=index+s.tables.map((t,j)=>(figures[s.slug]?.[j]?figure(figures[s.slug][j]):'')+'<div class="unit01-table-block" id="'+anchor(j)+'">'+revisionTable(number(j+1)+' · '+t.title,t.headers,t.rows,{detailed:true,compact:true})+'</div>').join('')+refs+nav;
  const p=addPage(path(root,s.slug),s.title,'Unit 01 · '+s.tables.length+' of 18 planned tables published in this section',[],body);
  p.styles.push('/css/csir-unit01-continuous.css');
 }
}
