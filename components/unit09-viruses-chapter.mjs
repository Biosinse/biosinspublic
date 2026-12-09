import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const virusesChapterTitle='11. Viruses and the Biosphere';
export const virusesChapterDescription='How virions carry genetic information, how viruses depend on cells, and how viral activity changes ecosystems.';
const source=new URL('../editorial-drafts/evolution/11-viruses-biosphere/',import.meta.url);
const prefix='/assets/study/unit09/chapter11/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'virion-structures':['virion-structures.svg',1040,455,'Two schematic particles with genetic material surrounded by a protein coat. The particle at right also has a lipid envelope.','Both particles have a capsid around the genome in this schematic. The envelope is an additional outer layer, and the shape and scale are illustrative.'],
 'carbon-fates':['plankton-carbon-fates.svg',1040,468,'Carbon released from plankton cells can enter microbial biomass, be respired to carbon dioxide, or move deeper in sinking particles.','Carbon released from cells can be processed in several ways at once. Equal arrow widths do not mean equal rates.'],
};
const photos={
 'phage-photo':['phage','Shadowed transmission electron micrograph showing two bacteriophage T4 particles with broad heads and narrower tails.','Two bacteriophage T4 particles in a shadowed transmission electron micrograph. The published image does not include a scale bar. [AFADadcADSasd, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bacteriophage.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The enlargement is the unchanged original.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid viruses chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-viruses-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['I','Double-stranded DNA'],
 ['II','Single-stranded DNA'],
 ['III','Double-stranded RNA'],
 ['IV','Positive-sense single-stranded RNA'],
 ['V','Negative-sense single-stranded RNA'],
 ['VI','Single-stranded RNA with a DNA intermediate'],
 ['VII','Double-stranded DNA with an RNA intermediate'],
];
function genomeTable(){
 return '<div class="u09-viruses-table"><table><caption>Seven genome-to-message groups</caption><thead><tr><th scope="col">Group</th><th scope="col">Genome or distinguishing intermediate</th></tr></thead><tbody>'+
 groups.map(([a,b])=>'<tr><th scope="row">'+inline(a)+'</th><td>'+inline(b)+'</td></tr>').join('')+'</tbody></table></div>';
}
function illustration(name,num){
 if(figures[name]){
  const [f,w,h,alt,caption]=figures[name],url=prefix+f;
  return figure(url,url,w,h,alt,caption,num);
 }
 const [id,alt,caption]=photos[name],m=media[id];
 const attrs=' srcset="'+escape(m.small)+' 480w, '+escape(m.original)+' 900w" sizes="(max-width: 720px) 90vw, 690px"';
 return figure(m.small,m.original,m.width,m.height,alt,caption,num,attrs);
}
export function unit09VirusesChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='viruses-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (11\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='11.'+n)throw Error('Invalid Viruses and the Biosphere section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{genome-table}}')return genomeTable();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed viruses table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed viruses list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==3)throw Error('A Viruses and the Biosphere figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-viruses="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'c1/">Previous: Bacteria and Archaea</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Microbes in Food, Industry and Health</a>':'')+'</nav></article>';
}
export const unit09VirusesAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
