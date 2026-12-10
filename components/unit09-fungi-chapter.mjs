import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const fungiChapterTitle='16. Fungal Form and Diversity';
export const fungiChapterDescription='Hyphae, nuclei and life cycles, the major fungal lineages, and arbuscular partnerships.';
const source=new URL('../editorial-drafts/evolution/16-fungal-form-diversity/',import.meta.url);
const prefix='/assets/study/unit09/chapter16/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'spore-cells':['ascus-and-basidium.svg',1080,590,'Spores develop inside a sac-like ascus and externally on projections of a club-shaped basidium.','Two common arrangements of sexual spores. The numbers drawn are examples, not a universal rule.'],
 'arbuscule-exchange':['arbuscule-exchange.svg',1050,640,'A plant-derived membrane follows the outline of fungal branches inside a root cell. Below, two arrows show typical exchange directions.','The fungus and plant remain separated by an interface. Their nutrient transfers are not shown to scale.'],
};
const photos={
 'photo-yeast':['yeast-live','Light micrograph of oval baker’s yeast cells, some with smaller buds attached.','Several *Saccharomyces cerevisiae* cells have small buds attached. [Ganesh Mohan T, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Yeast_01.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-arbuscule':['arbuscules','A flax root micrograph shows stained fungal structures within cortical cells.','Flax root cortical cells containing stained arbuscular mycorrhizal structures. The membrane interface and nutrient movement are not measured by this image. [Msturmel, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arbuscular_mycorrhiza_microscope.jpg), public domain.'],
 'photo-gills':['mushroom-gills','A close photograph of the thin, closely spaced gills of a mushroom.','The gills increase the area available for spore-bearing tissue. Individual basidia are not visible at this scale. [Dave Croker, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mushroom_close-up.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid fungi chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-fungi-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Chytrids','In many species, motile spores have a single posterior flagellum.'],
 ['Historical zygomycetes','An old grouping based partly on sexual structures; genome evidence separates multiple lineages.'],
 ['Glomeromycetes','Many form branched exchange structures in plant roots.'],
 ['Ascomycetes','Sexual spores develop inside an ascus.'],
 ['Basidiomycetes','Sexual spores usually develop externally on a basidium.'],
];
function comparison(){
 return '<div class="u09-fungi-table"><table><caption>Major fungal lineages and the features associated with them</caption><thead><tr><th scope="col">Group or historical term</th><th scope="col">Characteristic feature or status</th></tr></thead><tbody>'+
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
export function unit09FungiChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='fungi-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (16\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='16.'+n)throw Error('Invalid fungi section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{fungal-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed fungi table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed fungi list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==5)throw Error('A fungi figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-fungi="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'d3/">Previous: Slime Molds and Water Molds</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Fungi in Ecosystems, Food and Health</a>':'')+'</nav></article>';
}
export const unit09FungiAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
