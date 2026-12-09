import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const protozoaChapterTitle='14. Protozoa and the Microbial Food Web';
export const protozoaChapterDescription='Ciliates, amoeboid cells, foraminifera, flagellates and the movement of carbon through microbial food webs.';
const source=new URL('../editorial-drafts/evolution/14-protozoa-food-web/',import.meta.url);
const prefix='/assets/study/unit09/chapter14/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'food-loop':['microbial-loop.svg',1120,630,'Dissolved organic matter supplies bacteria, which are eaten by small protists that can be eaten by larger grazers. Some material returns to the water.','The arrows show one path through a food web, not rates of transfer. Organic carbon is also used in respiration, and nutrients are recycled.'],
};
const photos={
 'photo-paramecium':['paramecium','Light micrograph of Paramecium cells; the large foreground cell has a fine margin of cilia.','Several *Paramecium caudatum* cells, with fine cilia most apparent along the edge of the cell in front. This image does not distinguish the two kinds of nucleus. [MTadey, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Param%C3%A9cium_caud%C3%A1tum.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Resized for display; the enlargement is unchanged.'],
 'photo-amoeba':['amoeba-proteus','One Amoeba proteus cell has numerous broad projections pointing in different directions.','The broad cytoplasmic projections are pseudopodia, not separate cells. [SmallRex, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Amoeba_proteus_with_many_pseudopodia.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-elphidium':['elphidium','Scanning electron micrograph of a coiled Elphidium test with rounded chambers and fine pores.','The test of an *Elphidium* species has multiple chambers, visible as rounded segments. The image shows the test, not the living extensions. [Hannes Grobe, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Foram-elphidium_hg.jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Resized for display; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid protozoa chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-protozoa-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Paramecium','Coordinated cilia drive swimming and direct food toward the oral groove.'],
 ['Amoeba proteus','Broad pseudopodia extend from one cell and take part in movement and feeding.'],
 ['Foraminifera','Thin, branching cytoplasmic strands form a network that can capture particles.'],
 ['Choanoflagellates','A beating flagellum drives water toward a particle-capturing collar.'],
];
function comparison(){
 return '<div class="u09-protozoa-table"><table><caption>Four ways protists move or bring food within reach</caption><thead><tr><th scope="col">Representative</th><th scope="col">Structure and role</th></tr></thead><tbody>'+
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
export function unit09ProtozoaChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='protozoa-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (14\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='14.'+n)throw Error('Invalid protozoa section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{protist-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed protozoa table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed protozoa list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A microbial protozoa figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-protozoa="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'d1/">Previous: Algae and Photosynthetic Protists</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Slime Molds and Water Molds</a>':'')+'</nav></article>';
}
export const unit09ProtozoaAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
