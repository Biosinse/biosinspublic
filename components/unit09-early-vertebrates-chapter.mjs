import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const earlyVertebratesChapterTitle='25. Echinoderms, Chordates and the First Vertebrates';
export const earlyVertebratesChapterDescription='Ambulacrarians, chordate characters, the vertebrate tree and the fin-to-limb transition.';
const source=new URL('../editorial-drafts/evolution/25-early-vertebrates/',import.meta.url);
const prefix='/assets/study/unit09/chapter25/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'chordate-plan':['chordate-plan.svg',1070,570,'Lancelet-like chordate with the dorsal nerve cord above the notochord, pharyngeal slits at the front and a tail beyond the anus.','A schematic shows chordate features at positions that can be compared across lineages. This is not a photograph and is not drawn to scale.'],
 'chordate-branches':['chordate-branches.svg',1060,568,'A branching diagram groups tunicates with vertebrates and places tetrapods within the lobe-finned branch.','The ends of the branches represent groups, not successive ancestors. Branch lengths do not indicate time.'],
};
const photos={
 'photo-tube-feet':['tube-feet','Numerous soft tube feet on the underside of a sea star, around its central mouth and along the arm grooves.','A close view of the underside of *Coscinasterias muricata*. The projecting tube feet are visible; the internal water vascular canals are not. [Julian Finn, Museums Victoria](https://collections.museumsvictoria.com.au/species/8743), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Display copies are resized; the enlargement is unchanged.'],
 'photo-acorn':['acorn-worm','A preserved acorn worm with a conspicuous front proboscis, short collar, and curved trunk behind it.','An acorn worm specimen from the Zoology Institute collection of Freie Universität Berlin. Look for the short collar immediately behind the front proboscis. [Necrophorus, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Eichelwurm.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-lancelet':['lancelet-head','A lancelet head photomicrograph with lettered structures, including the oral cirri and the front of the notochord.','In this existing photo extract, A marks the buccal cirri, E the notochord extending in front of the nerve cord, F the nerve cord, and I a pharyngeal bar. [Jon Houseman; extract by Chiswick Chap, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Front_end_of_a_lancelet_showing_buccal_cirri_and_gills.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized; the enlargement preserves the published extract.'],
 'photo-tiktaalik':['tiktaalik-display','Tiktaalik museum display viewed from above, with a broad flattened skull visible at the left.','The Field Museum display shows the broad skull. The fin joints discussed in the text are documented in the cited anatomical study; not all of them are visible in this view. [Matt Mechtley, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tiktaalik_Field_Museum.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid early-vertebrates chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-early-vertebrates-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Lancelets','The adult retains a notochord along its body.','Sister lineage to the group containing tunicates and vertebrates.'],
 ['Tunicates','Many sea squirts show notochord and tail clearly as larvae.','Closest living relatives of vertebrates.'],
 ['Vertebrates','A cranium and development involving neural crest cells help characterize them.','Includes jawless cyclostomes and jawed vertebrates.'],
];
function comparison(){
 return '<div class="u09-early-vertebrates-table"><table><caption>Comparing living chordate groups</caption><thead><tr><th scope="col">Group</th><th scope="col">Structural clue</th><th scope="col">Relationship</th></tr></thead><tbody>'+
 groups.map(([name,plan,clue])=>'<tr><th scope="row">'+inline(name)+'</th><td>'+inline(plan)+'</td><td>'+inline(clue)+'</td></tr>').join('')+'</tbody></table></div>';
}
function illustration(name,num){
 if(figures[name]){
  const [f,w,h,alt,caption]=figures[name],url=prefix+f;
  return figure(url,url,w,h,alt,caption,num);
 }
 const [id,alt,caption]=photos[name],m=media[id];
 const attrs=' srcset="'+escape(m.small)+' 480w, '+escape(m.large)+' 900w" sizes="(max-width: 720px) 90vw, 690px"';
 return figure(m.small,m.original,m.width,m.height,alt,caption,num,attrs);
}
export function unit09EarlyVertebratesChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='early-vertebrates-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (25\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='25.'+n)throw Error('Invalid early-vertebrates section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{chordate-comparison}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed early vertebrate table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed early vertebrate list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==6)throw Error('A early-vertebrates figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-early-vertebrates="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'g2/">Previous: Protostomes</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Tetrapods and Amniotes</a>':'')+'</nav></article>';
}
export const unit09EarlyVertebratesAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
