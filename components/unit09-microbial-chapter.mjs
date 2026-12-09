import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const microbialChapterTitle='10. Bacteria and Archaea';
export const microbialChapterDescription='How bacteria and archaea differ, where they live, and their roles in food webs and elemental cycles.';
const source=new URL('../editorial-drafts/evolution/10-bacteria-archaea/',import.meta.url);
const prefix='/assets/study/unit09/chapter10/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'heterocyst-exchange':['heterocyst-exchange.svg',1040,418,'A schematic of a heterocyst in a filament receiving carbon from vegetative cells and returning fixed nitrogen to them.','In this schematic, vegetative cells support the heterocyst with carbon compounds, while it supplies nitrogen compounds to the filament. The arrows show exchange, not amounts or diffusion distances.'],
 membranes:['membrane-lipid-comparison.svg',1040,580,'Side by side comparison of a typical bacterial ester lipid and an archaeal ether lipid.','A typical bacterial lipid has ester-linked fatty acids. The archaeal example has ether-linked branched isoprenoids and a different glycerol phosphate backbone. These are typical examples, not universal identifications.'],
 nitrogen:['nitrogen-transformations.svg',1040,455,'Arrows show fixation, ammonification, nitrification, denitrification and anammox, which uses ammonium and nitrite.','Organic nitrogen releases ammonium during ammonification. Nitrogen fixation first reduces nitrogen gas to ammonia, represented here in its protonated form, ammonium. Anammox uses both ammonium and nitrite, unlike denitrification.'],
};
const photos={
 'halo-photo':['halo','A phase contrast micrograph of a flat, roughly square archaeal cell. Bright dots mark gas vesicles, and a scale bar is visible.','The photographed *Haloquadratum walsbyi* cell is about 10 micrometres across. The scale bar is 1 micrometre. [Sublimi Saponetti and colleagues, PLOS ONE, figure 1](https://doi.org/10.1371/journal.pone.0018653.g001); [Creative Commons Attribution, as stated by the publisher](https://doi.org/10.1371/journal.pone.0018653). The enlargement is a pixel-identical PNG of the publisher TIFF.'],
 'heterocyst-photo':['heterocyst','A micrograph of several curved cyanobacterial filaments made of chains of cells.','Cyanobacterial filaments identified as *Anabaena* by the source. The cells form chains, with occasional cells differentiated as heterocysts. [Berkshire Community College Bioscience Image Library](https://commons.wikimedia.org/wiki/File:Heterocyst_in_Anaboena_%2834993459942%29.jpg), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The source provides magnification but no scale bar.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid microbial chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-microbial-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const nutrition=[
 ['Oxygenic cyanobacterium','Light supplies energy. Water supplies electrons. Inorganic carbon supplies carbon.'],
 ['Marine ammonia-oxidising archaeon','Oxidation of ammonia supplies energy and electrons. Inorganic carbon supplies carbon.'],
 ['Bacterium decomposing leaf litter','Organic compounds supply energy, electrons and carbon.'],
];
function nutritionTable(){
 return '<div class="u09-microbial-table"><table><caption>Energy, electron and carbon sources in three examples</caption><thead><tr><th scope="col">Organism or role</th><th scope="col">Where the inputs come from</th></tr></thead><tbody>'+
 nutrition.map(([a,b])=>'<tr><th scope="row">'+inline(a)+'</th><td>'+inline(b)+'</td></tr>').join('')+'</tbody></table></div>';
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
export function unit09MicrobialChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='microbial-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (10\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='10.'+n)throw Error('Invalid Bacteria and Archaea section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{nutrition-table}}')return nutritionTable();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed microbial table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed microbial list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==5)throw Error('A Bacteria and Archaea figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-microbial="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'b1/">Previous: Principles and Methods of Taxonomy</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Viruses and the Biosphere</a>':'')+'</nav></article>';
}
export const unit09MicrobialAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
