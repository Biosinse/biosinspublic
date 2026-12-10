import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const plantAnatomyChapterTitle='22. Plant Bodies: Roots, Stems and Leaves';
export const plantAnatomyChapterDescription='Root growth and branching, stem structure, leaf anatomy and the clues that distinguish modified organs.';
const source=new URL('../editorial-drafts/evolution/22-plant-anatomy/',import.meta.url);
const prefix='/assets/study/unit09/chapter22/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'young-root':['young-root.svg',1020,560,'Longitudinal view of a root showing cap, apical meristem, elongating region, root hairs and a side root.','The root cap covers the tip. Root hairs are epidermal extensions, but the lateral root begins within the parent root. Drawn schematically, not to scale.'],
 'root-sections':['root-sections.svg',1010,565,'Simplified buttercup and maize root cross-sections showing two different arrangements of xylem and phloem.','Compare the central lobed xylem of the buttercup pattern with the ring of separate strands in the maize pattern. These are representative examples, not general rules for identifying clades.'],
};
const photos={
 'photo-root':['ranunculus-root','A round transverse section of a buttercup root with broad outer tissue and compact central vascular tissue.','Most of this section is cortex outside the compact central cylinder. The source gives the scale bar as 0.31 mm. [Jon Houseman, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ranunculus_root.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-stem':['tilia-stem','A stained young linden stem section showing radially arranged vascular tissue between the outer surface and the pith.','A section through part of a young linden stem. The dense vascular tissue lies inside the outer protective region, toward the pith. [Berkshire Community College Bioscience Image Library](https://commons.wikimedia.org/wiki/File:Woody_Dicot_Stem_Primary_Phloem_and_Xylem_in_One_Year_Tilia_%2835120342926%29.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The enlargement is unchanged.'],
 'photo-leaf':['ligustrum-leaf-wide','A stained leaf section with compact cells above loosely packed cells and a central midrib.','In this privet leaf section, compare the compact upper palisade tissue with the spaces in the lower spongy region. The midrib is the thickened portion near the centre. [Berkshire Community College Bioscience Image Library](https://commons.wikimedia.org/wiki/File:Angiosperm_Morphology_The_Mesophytic_Dicotyledonous_Leaf_of_Ligustrum_%2836198193464%29.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid plant-anatomy chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-plant-anatomy-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Storage root','A swollen root without a repeated pattern of leaf-bearing nodes.','Sweet potato'],
 ['Stem tuber','A swollen stem with buds associated with nodes.','Potato'],
 ['Bulb','A short central stem with fleshy leaf bases storing reserves.','Onion'],
 ['Leaf-derived tendril','A climbing structure that develops from part of a leaf.','Pea'],
];
function comparison(){
 return '<div class="u09-plant-anatomy-table"><table><caption>Recognizing modified plant organs</caption><thead><tr><th scope="col">Modification</th><th scope="col">Structural clue</th><th scope="col">Example</th></tr></thead><tbody>'+
 groups.map(([name,clue,example])=>'<tr><th scope="row">'+inline(name)+'</th><td>'+inline(clue)+'</td><td>'+inline(example)+'</td></tr>').join('')+'</tbody></table></div>';
}
function illustration(name,num){
 if(figures[name]){
  const [f,w,h,alt,caption]=figures[name],url=prefix+f;
  return figure(url,url,w,h,alt,caption,num);
 }
 const [id,alt,caption]=photos[name],m=media[id];
 const attrs=' srcset="'+escape(m.small)+' 640w, '+escape(m.large)+' 1100w" sizes="(max-width: 720px) 90vw, 690px"';
 return figure(m.small,m.original,m.width,m.height,alt,caption,num,attrs);
}
export function unit09PlantAnatomyChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='plant-anatomy-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (22\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='22.'+n)throw Error('Invalid plant-anatomy section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{organ-comparison-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed plant anatomy table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed plant anatomy list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==5)throw Error('A plant-anatomy figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-plant-anatomy="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'f4/">Previous: Flowering Plants</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Animal Body Plans</a>':'')+'</nav></article>';
}
export const unit09PlantAnatomyAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
