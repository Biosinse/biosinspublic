import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const moldsChapterTitle='15. Slime Molds and Water Molds';
export const moldsChapterDescription='Plasmodial and cellular slime molds, cell signalling, and how water molds differ from true fungi.';
const source=new URL('../editorial-drafts/evolution/15-slime-water-molds/',import.meta.url);
const prefix='/assets/study/unit09/chapter15/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'signal-directions':['dictyostelium-signal.svg',1120,565,'A cyclic AMP signal is relayed away from the centre while amoebae move toward it.','The green arrow shows the direction of signal relay. The coral arrows show the direction of cell movement. These directions are opposite.'],
};
const photos={
 'photo-physarum':['physarum-fallback','Yellow branching strands spread across wood in a plasmodial slime mold.','The branching feeding body of *Physarum polycephalum* spreads over wood. Its individual nuclei cannot be distinguished in this photograph. [frankenstoen, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Physarum_polycephalum_plasmodium.jpg), [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/). Resized for display; the enlargement is unchanged.'],
 'photo-dicty':['dicty-photo','Two Dictyostelium fruiting bodies with long, thin stalks and rounded heads.','The stalks of *Dictyostelium* fruiting bodies hold spore-bearing heads above the surface. This is not the feeding stage. [Bruno in Columbus, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dictyostelium_Fruiting_Bodies.JPG), public domain.'],
 'photo-water':['water-mold','Thin pale water mold filaments extend from a dead mayfly among underwater plants.','The photograph shows water mold filaments associated with a dead mayfly. It does not identify the oomycete to species or show swimming spores. [TheAlphaWolf, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Water_mold.JPG), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid molds chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-molds-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Plasmodial slime mold','A continuous, multinucleate feeding body can spread over a surface and engulf particles.'],
 ['Cellular slime mold','Separate amoebae feed independently before assembling; their individual cell boundaries persist.'],
 ['Water mold','An oomycete often grows as walled filaments and absorbs dissolved nutrients. It is not a true fungus.'],
];
function comparison(){
 return '<div class="u09-molds-table"><table><caption>Feeding structures in three mold-like protist groups</caption><thead><tr><th scope="col">Group</th><th scope="col">Structure and feeding</th></tr></thead><tbody>'+
 groups.map(([a,b])=>'<tr><th scope="row">'+inline(a)+'</th><td>'+inline(b)+'</td></tr>').join('')+'</tbody></table></div>';
}
function illustration(name,num){
 if(figures[name]){
  const [f,w,h,alt,caption]=figures[name],url=prefix+f;
  return figure(url,url,w,h,alt,caption,num);
 }
 const [id,alt,caption]=photos[name],m=media[id];
 const attrs=' srcset="'+escape(m.small)+' 480w, '+escape(m.large)+' 640w" sizes="(max-width: 720px) 90vw, 690px"';
 return figure(m.small,m.original,m.width,m.height,alt,caption,num,attrs);
}
export function unit09MoldsChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='molds-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (15\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='15.'+n)throw Error('Invalid molds section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{mold-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed molds table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed molds list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A microbial molds figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-molds="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'d2/">Previous: Protozoa and the Microbial Food Web</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Fungal Form and Diversity</a>':'')+'</nav></article>';
}
export const unit09MoldsAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
