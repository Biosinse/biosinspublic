import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const protostomesChapterTitle='24. Protostomes: Spiralians and Molting Animals';
export const protostomesChapterDescription='Spiralian body plans, Ecdysozoa, molting, segmentation and how the arthropods are related.';
const source=new URL('../editorial-drafts/evolution/24-protostomes/',import.meta.url);
const prefix='/assets/study/unit09/chapter24/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'protostome-branches':['protostome-branches.svg',1030,546,'A branching diagram shows selected members of Spiralia and Ecdysozoa.','The examples show which groups belong to the two major branches. Their order in a list does not indicate internal relationships.'],
 'insect-tagmosis':['insect-tagmosis.svg',1030,550,'A dorsal insect schematic shows the head, the three leg-bearing thoracic segments, and the abdomen.','The three pairs of walking legs attach to the thorax, not the abdomen. This schematic omits wings and small appendages.'],
};
const photos={
 'photo-annelid':['marine-annelid','A marine annelid with a segmented body and visible bristle-bearing lateral appendages.','The repeating lateral structures are parapodia in this marine annelid. [Alexander Semenov, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nereis_pelagica.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Display copies are resized; the enlargement is unchanged.'],
 'photo-chiton':['chiton','A chiton on a rock showing its overlapping dorsal shell plates.','The row of dorsal plates is visible on this chiton. The photograph is not used to identify the species. [Jerry Kirkhart, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Chiton_%283266056734%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Display copies are resized; the enlargement is unchanged.'],
 'photo-velvet':['velvet-worm-single','Side view of a velvet worm crawling on a branch, with short legs under its body.','Look for the short, fleshy limbs of the velvet worm rather than hard articulated legs. [RataDeBambu, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DSC_0108_c.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Display copies are resized; the enlargement is unchanged.'],
 'photo-centipede':['centipede','A centipede viewed from above, showing its paired legs, segmented trunk and long antennae.','Legs repeat along the trunk of this centipede. The long front antennae are not legs. [Palica, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lithobius_forficatus.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid protostomes chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-protostomes-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Annelids','Spiralia','Many have repeated internal units, chaetae or parapodia.'],
 ['Molluscs','Spiralia','A mantle, visceral mass and muscular foot form the typical plan.'],
 ['Nematodes','Ecdysozoa','Unsegmented, molting cuticle; no jointed appendages.'],
 ['Arthropods','Ecdysozoa','Segmented bodies, specialized regions and jointed appendages.'],
];
function comparison(){
 return '<div class="u09-protostomes-table"><table><caption>Comparing representative protostomes</caption><thead><tr><th scope="col">Group</th><th scope="col">Major branch</th><th scope="col">Anatomical clue</th></tr></thead><tbody>'+
 groups.map(([name,plan,clue])=>'<tr><th scope="row">'+inline(name)+'</th><td>'+inline(plan)+'</td><td>'+inline(clue)+'</td></tr>').join('')+'</tbody></table></div>';
}
function illustration(name,num){
 if(figures[name]){
  const [f,w,h,alt,caption]=figures[name],url=prefix+f;
  return figure(url,url,w,h,alt,caption,num);
 }
 const [id,alt,caption]=photos[name],m=media[id];
 const attrs=' srcset="'+escape(m.small)+' 480w, '+escape(m.large)+' 850w" sizes="(max-width: 720px) 90vw, 690px"';
 return figure(m.small,m.original,m.width,m.height,alt,caption,num,attrs);
}
export function unit09ProtostomesChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='protostomes-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (24\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='24.'+n)throw Error('Invalid protostomes section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{protostome-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed protostome table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed protostome list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==6)throw Error('A protostomes figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-protostomes="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'g1/">Previous: Animal Body Plans</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Echinoderms and Chordates</a>':'')+'</nav></article>';
}
export const unit09ProtostomesAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
