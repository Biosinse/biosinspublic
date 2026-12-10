import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const gymnospermsChapterTitle='20. Seed Plants and Gymnosperms';
export const gymnospermsChapterDescription='Ovules, pollen, seeds and the form and reproduction of conifers, cycads, Ginkgo and gnetophytes.';
const source=new URL('../editorial-drafts/evolution/20-seed-plants-gymnosperms/',import.meta.url);
const prefix='/assets/study/unit09/chapter20/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'pine-seed-tissues':['pine-seed-tissues.svg',1080,580,'A typical pine seed has a diploid seed coat, haploid nutritive tissue and a diploid embryo.','The three parts come from different stages of the life cycle. The diagram is schematic and does not show the exact proportions within a particular seed.'],
};
const photos={
 'photo-ginkgo':['ginkgo-seeds','Ginkgo seeds with fleshy orange outer portions.','The fleshy covering surrounds a *Ginkgo biloba* seed. It is not the wall of a fruit formed from an ovary. [Laitr Keiows, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Seeds_of_Ginkgo_biloba.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-pine':['pine-cones','A pine twig with short orange pollen cones and a green ovulate cone.','Pollen cones and an ovulate cone on a twig of *Pinus contorta*. The picture compares the visible cones; individual ovules are not resolved. [Menchi, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pine_cones%2C_male_and_female.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-cycas':['cycas-seeds','Several green seeds are borne near the edges of pale leaflike structures on a Cycas plant.','Nearly mature seeds on the megasporophylls of *Cycas media*. These visible structures are neither flower petals nor a fruit. [Tanetahi, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cycas_media_megasporophylls.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid gymnosperm chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-gymnosperms-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Conifers','Many bear compact ovulate cones; pollen cones produce pollen.'],
 ['Cycads','Some have leaflike ovule-bearing structures. Motile sperm are retained in examples such as Cycas.'],
 ['Ginkgo','Fan-shaped leaves and seeds with a fleshy outer portion. Sperm are motile.'],
 ['Gnetophytes','The group includes Ephedra, Gnetum and Welwitschia, with very different growth forms.'],
];
function comparison(){
 return '<div class="u09-gymnosperms-table"><table><caption>Four living gymnosperm lineages</caption><thead><tr><th scope="col">Group</th><th scope="col">Features of representative plants</th></tr></thead><tbody>'+
 groups.map(([a,b])=>'<tr><th scope="row">'+inline(a)+'</th><td>'+inline(b)+'</td></tr>').join('')+'</tbody></table></div>';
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
export function unit09GymnospermsChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='gymnosperms-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (20\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='20.'+n)throw Error('Invalid gymnosperm section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{gymnosperm-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed gymnosperm table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed gymnosperm list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A gymnosperm figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-gymnosperms="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'f2/">Previous: Ferns and Seedless Vascular Plants</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Flowering Plants</a>':'')+'</nav></article>';
}
export const unit09GymnospermsAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
