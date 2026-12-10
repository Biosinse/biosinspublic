import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const fernsChapterTitle='19. Ferns and Seedless Vascular Plants';
export const fernsChapterDescription='Fern structure and generation changes, sori and spore release, and the relationship of ferns, horsetails and lycophytes.';
const source=new URL('../editorial-drafts/evolution/19-ferns-seedless-vascular/',import.meta.url);
const prefix='/assets/study/unit09/chapter19/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'sorus-scale':['fern-sorus-scale.svg',1110,600,'A fern leaflet bears sori, each sorus contains sporangia, and individual spores form inside a sporangium.','The panels show three different scales. The band in the enlarged sporangium represents the annulus, one kind of opening mechanism in ferns.'],
};
const photos={
 'photo-fern-coil':['fern-coil','The tip of a young fern frond forms a tight green coil.','A young *Adiantum* frond shows circinate vernation. The coil opens as the frond grows. [Widia Prihastuti, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Circinate_vernation_of_Adiantum_sp.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The display copy is resized under the same licence; the enlargement is unchanged.'],
 'photo-fern-sori':['fern-sori','Rows of rounded orange sori are visible on the underside of a fern frond.','Sori on the underside of a frond of *Polypodium vulgare*. Each patch contains sporangia and is not an individual spore. [Petritap, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fern-frond-sori.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The display copy is resized under the same licence; the enlargement is unchanged.'],
 'photo-fern-gametophyte':['fern-gametophyte','Light micrograph of a young green fern gametophyte with thin root-like rhizoids.','The young gametophyte has a small green body and thin rhizoids, not true roots. The image does not identify individual gamete-producing structures. [Curtis Clark, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fern_young_gametophyte.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The display copy is resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid fern chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-ferns-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Homospory','One spore type','A gametophyte develops from that spore. The kind and timing of gamete production can vary.'],
 ['Heterospory','Microspores and megaspores','Microspores form male gametophytes; megaspores form female gametophytes.'],
];
function comparison(){
 return '<div class="u09-ferns-table"><table><caption>One spore type or two: comparing homospory and heterospory</caption><thead><tr><th scope="col">Pattern</th><th scope="col">Spore types</th><th scope="col">What they become</th></tr></thead><tbody>'+
 groups.map(([a,b,c])=>'<tr><th scope="row">'+inline(a)+'</th><td>'+inline(b)+'</td><td>'+inline(c)+'</td></tr>').join('')+'</tbody></table></div>';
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
export function unit09FernsChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='ferns-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (19\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='19.'+n)throw Error('Invalid fern section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{spore-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed fern table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed fern list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A fern figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-ferns="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'f1/">Previous: Early Land Plants and Bryophytes</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Seed Plants and Gymnosperms</a>':'')+'</nav></article>';
}
export const unit09FernsAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
