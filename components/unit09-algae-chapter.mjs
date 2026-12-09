import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const algaeChapterTitle='13. Algae and Photosynthetic Protists';
export const algaeChapterDescription='Green, red and brown algae, diatoms, flagellated algae, life cycles and aquatic ecology.';
const source=new URL('../editorial-drafts/evolution/13-algae-photosynthetic-protists/',import.meta.url);
const prefix='/assets/study/unit09/chapter13/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'kelp-cycle':['kelp-two-generations.svg',1000,610,'Meiosis yields haploid spores; these grow into gametophytes, which make gametes. Fusion yields the diploid zygote.','The large sporophyte and microscopic gametophytes differ in form and scale. This schematic follows kelp and does not represent every brown alga.'],
};
const photos={
 'photo-volvox':['volvox','Microscope image of a Volvox spheroid with two green daughter spheroids inside. Scale bar: 50 micrometres.','The two green spheres are daughter spheroids inside a parent *Volvox aureus*. [Picturepest, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Volvox_aureus_-_160x_-_Crosssection_-_daughter_colonies_%2814811155248%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Resized for display; the enlargement is unchanged.'],
 'photo-kelp':['kelp-noaa','Sunlight reaches the golden brown blades in a giant kelp forest.','Giant kelp at Cojo Anchorage, California. The blades are visible in the water column; the holdfast is not shown. [Robert Schwemmer, NOAA](https://sanctuaries.noaa.gov/news/press/chumash-heritage/), public domain.'],
 'photo-diatoms':['diatoms-berezovska','Scanning electron micrograph of diatom valves with elongated and curved outlines and rows of pores.','Diatom valves under a scanning electron microscope. The image shows the patterned silica walls, not the living cells. [Berezovska, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diatom_algae_%28Bacillariophyta%29.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid algae chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-algae-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Green algae','Chlorophylls a and b are characteristic. Forms include flagellated cells, filaments and sheets.'],
 ['Red algae','Phycobilins contribute to light capture in many species. Flagellated stages are absent.'],
 ['Brown algae','Fucoxanthin is characteristic of many forms. The lineage includes kelps; their plastids trace back through a red alga.'],
 ['Diatoms','A silica frustule is characteristic. Most are unicellular, and some form chains.'],
];
function comparison(){
 return '<div class="u09-algae-table"><table><caption>Four algal groups and the features that help distinguish them</caption><thead><tr><th scope="col">Group</th><th scope="col">Characteristic features</th></tr></thead><tbody>'+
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
export function unit09AlgaeChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='algae-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (13\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='13.'+n)throw Error('Invalid algae section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{algal-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed algae table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed algae list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A microbial algae figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-algae="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'c3/">Previous: Microbes in Food, Industry and Health</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Protozoa and the Microbial Food Web</a>':'')+'</nav></article>';
}
export const unit09AlgaeAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
