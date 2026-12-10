import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const bryophytesChapterTitle='18. Early Land Plants and Bryophytes';
export const bryophytesChapterDescription='Shared land plant traits, alternation of generations, and the structures of mosses, liverworts and hornworts.';
const source=new URL('../editorial-drafts/evolution/18-early-land-plants-bryophytes/',import.meta.url);
const prefix='/assets/study/unit09/chapter18/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'moss-alternation':['moss-alternation.svg',1090,645,'A moss alternates between a haploid gametophyte and a diploid attached sporophyte. Fertilization and meiosis change chromosome set number.','Follow the two changes in chromosome sets: fertilization produces the diploid zygote, and meiosis produces haploid spores. The sporophyte stays attached to the gametophyte.'],
};
const photos={
 'photo-moss':['moss-funaria','Slender stalks topped by curved capsules rise above leafy moss shoots.','The elevated stalks and capsules of *Funaria hygrometrica* belong to the sporophyte generation; the leafy shoots at their bases are gametophytes. The embedded foot is not visible. [Sam Droege and USGS Bee Inventory and Monitoring Lab, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sporophytes_of_the_moss_Funaria_hygrometrica_-_USGS_Bee_Inventory_and_Monitoring_Laboratory.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Resized for display; the enlargement is unchanged.'],
 'photo-liverwort':['liverwort-cups','Flattened green Marchantia thalli bear numerous round cup-like structures.','Gemma cups on the flat gametophyte of *Marchantia polymorpha*. The cup holds vegetative propagules; the cup is not itself a gemma. [Rosser1954, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Marchantia_polymorpha_thallus_and_gemmae_cups%2C_Stewarton%2C_Ayrshire.JPG), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies resized under the same licence; the enlargement is unchanged.'],
 'photo-hornwort':['hornwort-section','A stained section shows narrow columns of tissue in an Anthoceros sporophyte.','A section of an *Anthoceros* sporophyte, with the original scale of 0.1 mm. The image does not show the overall shape of the horn or locate the basal growth region. [Jon Houseman, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Anthoceros_sporophyte.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid bryophyte chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-bryophytes-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Mosses','Many have leafy gametophyte shoots. A typical sporophyte has a foot, seta and capsule.'],
 ['Liverworts','Gametophytes may be leafy or thallose. Some thallose forms have gemma cups; true stomata are absent.'],
 ['Hornworts','The gametophyte is thallose. An elongated sporophyte typically grows from a dividing region near its base.'],
];
function comparison(){
 return '<div class="u09-bryophytes-table"><table><caption>Comparing mosses, liverworts and hornworts</caption><thead><tr><th scope="col">Group</th><th scope="col">Characteristic structures</th></tr></thead><tbody>'+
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
export function unit09BryophytesChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='bryophytes-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (18\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='18.'+n)throw Error('Invalid bryophyte section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{bryophyte-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed bryophyte table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed bryophyte list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A bryophyte figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-bryophytes="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'e2/">Previous: Fungi in Ecosystems, Food and Health</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Ferns and Seedless Vascular Plants</a>':'')+'</nav></article>';
}
export const unit09BryophytesAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
