import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const microbialRolesChapterTitle='12. Microbes in Food, Industry and Health';
export const microbialRolesChapterDescription='Fermentation, useful microbial products, soil fertility, waste treatment, and the evidence that links microbes to disease.';
const source=new URL('../editorial-drafts/evolution/12-microbes-food-health/',import.meta.url);
const prefix='/assets/study/unit09/chapter12/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'treatment':['organic-matter-in-treatment.svg',1040,420,'A comparison of where carbon goes in aerobic treatment and anaerobic digestion.','These examples follow carbon through two types of biological treatment. No output by itself demonstrates purity, safety or a net environmental benefit.'],
 'detection':['detection-colonisation-disease.svg',1040,420,'Three separate boxes distinguish detecting a signal, colonisation at a site and evidence of harm from infection.','The boxes describe different kinds of evidence. They are not steps that always follow one another.'],
};
const photos={
 'yogurt-photo':['yogurt','Phase-contrast micrograph showing differently shaped bacteria in a yoghurt sample.','Bacteria in a yoghurt sample, seen with negative phase-contrast microscopy. An image such as this can show shapes but cannot identify the species by itself. [Josef Reischig archive, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Eubacteria_%28263_09%29_Yoghurt_bacteria.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'soy-photo':['soy','An uprooted soybean plant, with rounded nodules visible on the roots.','The rounded swellings are nodules on a soybean root. The photograph shows where the nodules occur, not how much nitrogen was fixed. [Maggilautaro, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nodulaci%C3%B3n_en_Soja.JPG), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Resized for display; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid microbial roles chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-roles-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const products=[
 ['Fermented food','The microbial reaction changes the food, such as acids changing milk texture.'],
 ['Enzyme','A microbial protein accelerates a reaction, such as breakdown of starch.'],
 ['Microbial compound','The substance made by a microbe is useful in its own right, such as citric acid.'],
];
function useTable(){
 return '<div class="u09-roles-table"><table><caption>Three ways microbial activity creates a useful product</caption><thead><tr><th scope="col">Example</th><th scope="col">What is useful</th></tr></thead><tbody>'+
 products.map(([a,b])=>'<tr><th scope="row">'+inline(a)+'</th><td>'+inline(b)+'</td></tr>').join('')+'</tbody></table></div>';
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
export function unit09MicrobialRolesChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='roles-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (12\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='12.'+n)throw Error('Invalid Microbial roles section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{use-table}}')return useTable();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed microbial roles table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed microbial roles list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A microbial roles figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-roles="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'c2/">Previous: Viruses and the Biosphere</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Algae and Photosynthetic Protists</a>':'')+'</nav></article>';
}
export const unit09MicrobialRolesAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
