import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const tetrapodsAmniotesChapterTitle='26. Tetrapods and Amniotes';
export const tetrapodsAmniotesChapterDescription='Amphibians, amniotic membranes, reptiles, birds and mammal relationships.';
const source=new URL('../editorial-drafts/evolution/26-tetrapods-amniotes/',import.meta.url);
const prefix='/assets/study/unit09/chapter26/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'amniote-membranes':['amniote-membranes.svg',1070,574,'A bird egg section showing the amnion around the embryo, the yolk sac, the outer chorion and an expanding allantois.','The shell is not an embryonic membrane. This simplified bird example is not the arrangement of every amniote.'],
 'amniote-branches':['amniote-branches.svg',1070,584,'The amniote tree separates mammals and sauropsids, with birds nested in the archosaur branch.','The figure shows selected living branches. The lengths of lines do not represent dates, and the groups at the tips are not each other’s ancestors.'],
};
const photos={
 'photo-caecilian':['caecilian-karnataka','A dark, elongate caecilian with a yellow lateral stripe and no external limbs visible in the photographed region.','The head and trunk of *Ichthyophis davidi*, photographed in Karnataka. The limbless body belongs to an amphibian, not a snake or a worm. [Uajith, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ichthyophis_davidi_kuveshi.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-archaeopteryx':['archaeopteryx','The Berlin Archaeopteryx specimen with bones and feather impressions on a flat slab.','The Berlin *Archaeopteryx* illustrates the combination of feather impressions and a long bony tail. [Mike Dickison, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Archaeopteryx_in_Berlin_Museum.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The enlargement is unchanged.'],
 'photo-echidna':['echidna','A short-beaked echidna seen from the front, with the narrow snout and dense brown-and-cream spines visible.','An echidna is an egg-laying mammal. Its spines are modified hairs, whereas the mode of reproduction is not visible in this image. [benjamint444, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Echidna_short_beaked.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid tetrapods-amniotes chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-tetrapods-amniotes-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Monotremes','Lay eggs and provide milk after hatching.','Platypus and echidnas.'],
 ['Marsupials','Give birth, often after a short gestation; considerable development occurs during lactation.','Wallabies, opossums and other marsupials.'],
 ['Placental mammals','Give birth; many support a longer period of development before birth.','Bats, whales, primates and many others.'],
];
function comparison(){
 return '<div class="u09-tetrapods-amniotes-table"><table><caption>Comparing the three living mammal branches</caption><thead><tr><th scope="col">Group</th><th scope="col">Reproductive pattern</th><th scope="col">Examples</th></tr></thead><tbody>'+
 groups.map(([name,plan,clue])=>'<tr><th scope="row">'+inline(name)+'</th><td>'+inline(plan)+'</td><td>'+inline(clue)+'</td></tr>').join('')+'</tbody></table></div>';
}
function illustration(name,num){
 if(figures[name]){
  const [f,w,h,alt,caption]=figures[name],url=prefix+f;
  return figure(url,url,w,h,alt,caption,num);
 }
 const [id,alt,caption]=photos[name],m=media[id];
 const attrs=' srcset="'+escape(m.small)+' 480w, '+escape(m.large)+' 900w" sizes="(max-width: 720px) 90vw, 690px"';
 return figure(m.small,m.original,m.width,m.height,alt,caption,num,attrs);
}
export function unit09TetrapodsAmniotesChapter(study){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='tetrapods-amniotes-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (26\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='26.'+n)throw Error('Invalid tetrapods-amniotes section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{mammal-comparison}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed tetrapod table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed tetrapod list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==5)throw Error('A tetrapods-amniotes figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-tetrapods-amniotes="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'g3/">Previous: Echinoderms and Chordates</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+'</nav></article>';
}
export const unit09TetrapodsAmniotesAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
