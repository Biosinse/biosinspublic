import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

const directory=new URL('../editorial-drafts/evolution/01-origin-of-life/',import.meta.url);
const assetRoot='/assets/study/unit09/chapter01/';
const sources=[
 ['01-early-explanations.md',[1,3]],
 ['02-early-earth-atmosphere.md',[2]],
 ['03-chemical-evolution-and-miller.md',[4,5]],
 ['04-building-blocks-and-polymers.md',[6,7]],
 ['05-compartments-and-protocells.md',[8]],
 ['06-heredity-and-rna-world.md',[9]],
 ['07-possible-environments.md',[]],
 ['08-evidence-of-ancient-life.md',[10]]
];
const originals=[
 'zircon-two-lines-of-evidence.svg','miller-circulation.svg',
 'from-building-block-to-chain.svg','model-compartments.svg','rna-information-and-shape.svg','contrasting-origin-settings.svg','chemical-evolution-overview.svg',
 'early-earth-water-sequence.svg','early-earth-uv-shielding.svg','prebiotic-molecule-concentration.svg',
 'miller-chromatography-comparison.svg','alanine-alpha-beta.svg',
 'monomers-to-polymers.svg', 'adenine-purine-structure.svg', 'base-nucleoside-nucleotide.svg', 'peptide-bond-condensation.svg', 'fox-proteinoid-sequence.svg', 'wet-dry-polymerisation.svg', 'mineral-assisted-oligomers.svg',
 'compartment-concentration.svg', 'coacervate-phase-separation.svg', 'fatty-acid-amphiphile.svg', 'amphiphile-assemblies.svg', 'vesicle-growth-division.svg', 'clay-rna-encapsulation.svg', 'protocell-functional-model.svg',
 'rna-template-pairing.svg', 'group-i-ii-splicing.svg', 'rnase-p-processing.svg', 'ribosomal-peptide-transfer.svg', 'rna-template-copying-cycle.svg', 'rna-cross-replication.svg', 'rna-catalysed-selection.svg', 'rna-dna-sugar-comparison.svg',
 "vent-serpentinisation.svg", "vent-proton-gradient.svg", "pond-wet-dry-cycle.svg", "pond-vesicle-rehydration.svg", "mineral-surface-reactions.svg", "ice-solute-channels.svg", "iron-sulfur-thioester.svg",
 "stromatolite-growth.svg", "microfossil-silicification.svg", "carbon-isotope-fractionation.svg", "early-life-evidence-timeline.svg", "iron-formation-oxidation.svg", "luca-two-domain-tree.svg"
];
const media=[
 ['91bbe60a0565986243e623afe5f2992b14e2a5ab14c99f059c7b0c4b26a12e97','chapter01/nakashima-coacervate-growth-fig3.jpg'],
 ['f52429573e2a97cda06720b6dc2f2d7f679d00ed565a3727b6979209b8923522','chapter01/wacey-dresser-pseudofossils-fig5.jpg'],
 ['75bbb9a34dfe42e718b605048936f49ecbadd108738fb04e34c3a40a32ceb1e2','chapter01/nasa-ames-chemical-evolution.jpg'],
 ['10e3a89d05b584428ef885e8385d3d799f1c78133b9a852d5652c43f1c92e779','chapter01/hud-nucleotide-formation-fig1.jpg'],
 ['7f3aff673cf35c3a904c3a7af4950287246f0e5b560c4de8404d67235ad6e722','chapter01/hammerhead-5eaq.png'],
 ['5e1667c41e852d7d01a5b8c3d0e5bbf05f6b61757bef9f925d6fdc85063ccee5','chapter01/rnase-p-3q1q.png'],
 ['3bded9b318769e413e4583ee1267c78eff6ded575355beab21a7cc0ff4c2cb31','chapter01/ribosomal-subunit-1ffk.png'],
 ['f8de93e4e3602a5991a8a397d5a93d86207b920de5456c34b5caaa01789e5ec7','chapter01/east-pacific-rise-black-smoker.jpg'],
 ['f12bb9d8a0ad708972fc495f3dc758d8fe05793046cf9f8a0b215a9fa39da4db','chapter01/lost-city-carbonate-tower.jpg'],
 ['9581bd97c2abb9fdc3184ae670c1a012a5acb56823d1c7645075033426c829e4','chapter01/grand-prismatic-spring.jpg'],
 ['9e42da9f4c7874ef17f4dcdcfcbf91248460b31635079fa093853023ae59a68a','chapter01/hamelin-pool-stromatolites.jpg'],
 ['8b30cd9738f7620396133da8a4160dd9427affec24c0f43fc8d63878d066e233','chapter01/temagami-banded-iron.jpg'],
 ['e01c8eaf10d615e771f6d944b7c2c45f66ac81020ca3f52a0d26670f7f42aff6','chapter01/jack-hills-zircon-bse.jpg'],
 ['6968792e2e012e03eb55dab815763e86acc6f1f973d6197db4a9b97b35d9ac02','chapter01/noaa-ozone-uv-q2-1.jpg'],
 ['8e97df4a9ad5c13fb8cddedc3a8692352d7a4dc894b0d353ca738d367484f42e','chapter01/usgs-firehole-spring.jpg'],
 ['de82a4628398de38cad503c3544b89021822ad42ab4e57ec0d816e63da87b4d1','chapter01/montmorillonite-ibrzulya.jpg'],
 ['46b92c8fdea19f65827828406577a517c55ef6e480a4200b3df19a77b7a56262','chapter01/early-earth-realistic.png'],
 ['555579d73a2dc160022b34918000c7c004d728ca7b49eb04795159c1c8558d0d','chapter01/classical-atmosphere-realistic.png'],
 ['16bd0b738b0726052c9205520dbffb4937b957017c3f4693962ebbcc87d79f5a','chapter01/redi-realistic.png'],
 ['c51324f591fdc1ac95705819bc1d2e875b4e6e9abc742d6a3de6fce9f01c137e','chapter01/needham-spallanzani-realistic.png'],
 ['8b173a8de178ea78e598f6bcd295b2f0992f6318c9414a55c17bbe03c3eea49a','chapter01/pasteur-realistic.png'],
 ['9346714984dc5143557ee80f7595756d991425e0e0eb0ab4c4dfa51cdc1f067d','chapter01/pasteur-wellcome.jpg'],
 ['d13fdce5aae61d382d0d30967011420c52e75ea847b774e45dd0e5f0796c4e55','a1/pasteur.jpg'],
 ['1de7c354ade2ff862aa8b63b5432abdf59bbf066342504d5d6ae4080099b7de8','chapter01/strelley-pool.jpg'],
 ['081f249f762f6ee9d0d3b2f2ae764eb5d68d9a1da23420f76e9340b301541911','chapter14/paramecium-documentary.jpg'],
 ['6d775e65e262db9c7f3596fe1d5103ab26004e92f566a13e68883ccf7001db65','chapter10/heterocyst-bcc-original.jpg'],
 ['fa4e88a2166a5b2b0bf7fcd42ee9594b89797f995af26c5f4021af9f453590c6','a1/miller-urey.svg'],
 ['9d263d88fb326acbfa4a037e72980a3cf034ac543f121fb30a737bd9ba3119e3','a1/murchison.jpg']
].map(([hash,path])=>'https://media.biosins.com/media/v1/'+hash+'/assets/study/unit09/'+path);
// Chapter images are served from the exact hash-addressed media allowlist.
const assets=[...originals.map(name=>'figures/'+name),...media];

export const chapterTitle='1. Origin of Life and Early Evolution';
export const chapterDescription='From early Earth and the first experiments to heredity and the evidence of ancient life.';
export const unit09ChapterAssets=()=>originals.map(name=>({
 path:assetRoot.slice(1)+name, bytes:readFileSync(new URL('figures/'+name,directory))
}));

function sourceUrl(v){
 const u=new URL(v);
 if(u.protocol!=='https:'||u.username||u.password)throw Error('Unsafe chapter reference URL');
 return escape(u.href);
}
// This reader accepts a deliberately narrow subset of the checked chapter's Markdown.
// All ordinary text is escaped and the image set is explicitly allowlisted.
function inline(s){
 const tokens=/<a href="(https:\/\/[^"\s]+)">([^<>]+)<\/a>|\[([^\]\n]+)\]\((https:\/\/[^\s()]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|<(sub|sup)>([^<>]+)<\/\7>/g;
 let out='', at=0;
 for(const m of s.matchAll(tokens)){
  out+=escape(s.slice(at,m.index));
  if(m[1]||m[3])out+='<a href="'+sourceUrl(m[1]||m[4])+'">'+escape(m[2]||m[3])+'</a>';
  else if(m[5])out+='<strong>'+inline(m[5])+'</strong>';
  else if(m[6])out+='<em>'+inline(m[6])+'</em>';
  else out+='<'+m[7]+'>'+escape(m[8])+'</'+m[7]+'>';
  at=m.index+m[0].length;
 }
 return out+escape(s.slice(at));
}
function figure(block,number){
 const m=block.match(/^<figure>\s*<a href="([^"]+)"><img src="([^"]+)"([^>]*)><\/a>\s*<figcaption>([\s\S]+)<\/figcaption>\s*<\/figure>$/);
 if(!m||m[1]!==m[2]||!assets.includes(m[1]))throw Error('Unexpected Chapter 1 figure');
 const values=Object.fromEntries([...m[3].matchAll(/\b(width|height|alt)="([^"]+)"/g)].map(x=>x.slice(1)));
 if(!values.alt||!/^\d+$/.test(values.width)||!/^\d+$/.test(values.height))throw Error('Missing Chapter 1 image metadata');
 const u=escape(m[1].startsWith('figures/')?assetRoot+m[1].slice(8):m[1]);
 return '<figure class="u09a1-figure u09-origin-figure" data-chapter-figure="'+number+'">'
  +'<img src="'+u+'" width="'+values.width+'" height="'+values.height+'" loading="lazy" decoding="async" alt="'+escape(values.alt)+'">'
  +'<figcaption>'+inline(m[4])+' <a class="u09-origin-enlarge" href="'+u+'" aria-label="Open full-size image '+number+'">Open full-size image</a></figcaption></figure>';
}
function table(block){
 const [head,separator,...rows]=block.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(c=>c.trim()));
 if(!separator.every(c=>/^:?-+:?$/.test(c))||!rows.every(r=>r.length===head.length))throw Error('Malformed Chapter 1 table');
 return '<div class="u09a1-table"><table><thead><tr>'+head.map(c=>'<th scope="col">'+inline(c)+'</th>').join('')
  +'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((c,i)=>i===0?'<th scope="row">'+inline(c)+'</th>':'<td>'+inline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function renderBlocks(body,numberFigure){
 return body.trim().split(/\n\s*\n/).map(b=>{
   if(b.startsWith('<figure>'))return figure(b,numberFigure());
   if(b.startsWith('### '))return '<h3>'+inline(b.slice(4))+'</h3>';
   if(b.startsWith('#### '))return '<h4>'+inline(b.slice(5))+'</h4>';
   if(b.startsWith('|'))return table(b);
   if(/^(?:- |\d+\. |[a-z]\. )/.test(b)){
    const letters=/^[a-z]\. /.test(b),ordered=letters||/^\d+\./.test(b),tag=ordered?'ol':'ul';
    const markers=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /, lines=b.split('\n');
    if(!lines.every(l=>markers.test(l)))throw Error('Malformed Chapter 1 list');
    return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(markers,''))+'</li>').join('')+'</'+tag+'>';
   }
   return '<p>'+inline(b.replaceAll('\n',' '))+'</p>';
  }).join('\n');
}
function readSections(numberFigure){
 return sources.map(([path,aliases],index)=>{
  const raw=readFileSync(new URL(path,directory),'utf8').trim().replace(/^# [^\n]+\n+/, '');
  const [,number,title,body]=raw.match(/^## (1\.\d+) ([^\n]+)\s*\n([\s\S]*)$/)||[];
  if(number!=='1.'+(index+1))throw Error('Chapter 1 sections are not in reading order');
  return {id:'origin-'+(index+1),number,title,html:renderBlocks(body,numberFigure),aliases};
 });
}

export function unit09OriginChapter(){
 let item=0;
 const numberFigure=()=>++item;
 const introduction=readFileSync(new URL('00-introduction.md',directory),'utf8').trim().replace(/^### Introduction\n+/, '');
 const introHtml=renderBlocks(introduction,numberFigure);
 const sections=readSections(numberFigure);
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-origin="1">'
 +'<nav aria-label="Chapter contents" class="u09-origin-contents"><h2>Chapter contents</h2><ol>'
 +sections.map(({id,number,title})=>'<li><a href="#'+id+'"><span class="u09-origin-number">'+number+'</span> '+escape(title)+'</a></li>').join('')
 +'</ol></nav>'
 +'<div class="u09a1-section u09-introduction" id="origin-introduction" aria-labelledby="origin-introduction-title"><h2 id="origin-introduction-title">Introduction</h2>'+introHtml+'</div>'
 +sections.map(({id,number,title,html,aliases})=>'<section class="u09a1-section" id="'+id+'" aria-labelledby="'+id+'-title">'
 +aliases.map(n=>'<span class="u09-legacy-anchor" id="a1-'+n+'" aria-hidden="true"></span>').join('')
 +'<h2 id="'+id+'-title">'+number+' '+escape(title)+'</h2>'+html+'</section>').join('')
 +'</article>';
}

export function unit09WithheldChapter(studyUrl){
 return '<p>This chapter is being rebuilt. Earlier draft notes are not part of the current textbook.</p><p><a href="'+escape(studyUrl)+'">Back to Unit 09 Study</a></p>';
}
