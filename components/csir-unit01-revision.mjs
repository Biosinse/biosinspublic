import {unit01Batch01} from '../data/csir-unit01-batch01.mjs';
import {escape} from './ui.mjs';
import {revisionButton,revisionTable} from './revision-reader-ui.mjs';

export const unit01Topics=[
 ['atoms-and-molecular-structure','Atoms and Molecular Structure'],['chemical-bonds','Chemical Bonds and Molecular Interactions'],['water-ph-buffers','Water, pH and Buffers'],['amino-acids','Amino Acids'],['proteins','Proteins'],['carbohydrates','Carbohydrates'],['lipids','Lipids'],['nucleic-acids','Nucleic Acids'],['vitamins-coenzymes','Vitamins and Coenzymes'],['physical-biochemistry','Physical Biochemistry'],['thermodynamics-bioenergetics','Thermodynamics and Bioenergetics'],['enzymes','Enzymes and Enzyme Kinetics'],['carbohydrate-metabolism','Carbohydrate Metabolism'],['biological-oxidation','Biological Oxidation and Respiration'],['lipid-metabolism','Lipid Metabolism'],['amino-acid-metabolism','Amino Acid and Nitrogen Metabolism'],['nucleotide-metabolism','Nucleotide Metabolism'],['integrated-metabolism','Integrated Metabolism']
];
export const unit01Sections=unit01Batch01;
export const unit01TableCount=unit01Sections.reduce((n,s)=>n+s.tables.length,0);
const figures={"atoms-and-molecular-structure":{"0":{"slug":"atomic-particles","title":"Atomic composition","caption":"Protons and neutrons occupy the nucleus; electrons occupy quantum states outside it."},"8":{"slug":"hybrid-orbitals","title":"Carbon hybridisation","caption":"Idealised carbon geometries: linear sp, trigonal planar sp² and tetrahedral sp³."},"13":{"slug":"carbon-functional-groups","title":"Representative functional groups","caption":"Condensed structures; R denotes the rest of a molecule."}},"chemical-bonds":{"0":{"slug":"bond-types","title":"Bonding patterns","caption":"Shared pairs, electrostatic association and a donor–acceptor bond are distinguished schematically."},"6":{"slug":"hydrogen-bond","title":"Hydrogen-bond directionality","caption":"A donor X–H contacts an acceptor with available electron density. Solid line: covalent bond; dashed line: hydrogen bond."},"14":{"slug":"bilayer-packing","title":"Hydrophobic assembly","caption":"Polar heads contact water while hydrocarbon tails are buried; no covalent bonds join neighbouring lipids."}},"water-ph-buffers":{"0":{"slug":"water-hydration","title":"Water polarity and ion hydration","caption":"Negative oxygen ends orient towards a cation; positive hydrogen ends orient towards an anion. Molecular positions are schematic."},"11":{"slug":"protonation","title":"Protonation relative to pKa","caption":"For a single acid dissociation, the protonated fraction is 1/(1+10^(pH−pKa)); the deprotonated fraction is its complement."},"19":{"slug":"titration","title":"Weak acid titration","caption":"Idealised titration of 0.1 M acetic acid with 0.1 M strong base at 25 °C. The half-equivalence pH is approximately the pKa (4.76)."}}};
const path=(root,slug)=>root+slug+'/';
const number=n=>String(n).padStart(2,'0');
const anchor=i=>'table-'+number(i+1);
const figure=f=>{const src='/assets/csir/unit01/original/'+f.slug+'-biosins.svg';return '<figure class="hy-science-figure hy-original-figure hy-blended-plate"><a class="hy-figure-media hy-enlarge-figure" href="'+src+'" target="_blank" rel="noopener"><img src="'+src+'" alt="'+escape(f.title)+'" width="900" height="480" loading="lazy" decoding="async"></a><figcaption>'+escape(f.caption)+'</figcaption></figure>';};
const refs='<details class="hy-reference"><summary>Reference material</summary><p><a href="https://openstax.org/books/chemistry-2e/pages/1-introduction">OpenStax Chemistry 2e</a> · <a href="https://openstax.org/books/biology-2e/pages/2-introduction">OpenStax Biology 2e</a> · <a href="https://goldbook.iupac.org/terms/view/P04524">IUPAC: pH</a> · <a href="https://goldbook.iupac.org/terms/view/H02899">IUPAC: hydrogen bond</a></p></details>';
export function unit01Overview(root,card,grid,legacy){
 const live=grid(unit01Sections.map((s,i)=>card(path(root,s.slug),s.title,'Section '+number(i+1),s.tables.length+' comparison tables','molecule')));
 const remaining=unit01Topics.slice(unit01Sections.length);
 return live+(remaining.length?'<details class="hy-reference"><summary>Remaining planned topics ('+remaining.length+')</summary><ol>'+remaining.map(([,name])=>'<li>'+escape(name)+'</li>').join('')+'</ol></details>':'')+'<details class="hy-reference"><summary>Earlier revision material</summary>'+legacy+'</details>';
}
export function addUnit01ContinuousPages({root,addPage}){
 for(const [i,s] of unit01Sections.entries()){
  const index='<details class="hy-outline unit01-table-index"><summary>Table index · '+s.tables.length+' tables</summary><ol>'+s.tables.map((t,j)=>'<li><a href="#'+anchor(j)+'">'+escape(t.title)+'</a></li>').join('')+'</ol></details>';
  const nav='<nav class="hy-nav hy-nav-bottom" aria-label="Section navigation"><div class="hy-nav-buttons">'+(i>0?revisionButton(path(root,unit01Sections[i-1].slug),'Previous: '+unit01Sections[i-1].title,{back:true}):'')+revisionButton(root,'All Unit 01 sections',{symbol:'book'})+(i+1<unit01Sections.length?revisionButton(path(root,unit01Sections[i+1].slug),'Next: '+unit01Sections[i+1].title,{primary:true}):'')+'</div></nav>';
  const body=index+s.tables.map((t,j)=>(figures[s.slug]?.[j]?figure(figures[s.slug][j]):'')+'<div class="unit01-table-block" id="'+anchor(j)+'">'+revisionTable(number(j+1)+' · '+t.title,t.headers,t.rows,{detailed:true,compact:true})+'</div>').join('')+refs+nav;
  const p=addPage(path(root,s.slug),s.title,'Unit 01 · '+s.tables.length+' comparison tables',[],body);
  p.styles.push('/css/csir-unit01-continuous.css');
 }
}
