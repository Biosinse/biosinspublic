// Isolated preview for Chapter 4; the Study hub imports only fully validated releases.
import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const speciationChapterTitle='4. Speciation';
export const speciationChapterDescription='Reproductive barriers, geographical modes of divergence, hybrid zones and speciation through chromosome changes.';
const dir=new URL('../editorial-drafts/evolution/04-speciation/',import.meta.url);
const prefix='/assets/study/unit09/chapter04/';
const originals=[
 ['barriers-along-reproduction.svg','Diagram separating barriers before a zygote forms from reduced hybrid viability, fertility or descendants after fertilisation.','The stage at which exchange is reduced determines whether the barrier is prezygotic or postzygotic.'],
 ['dobzhansky-muller-interaction.svg','The ancestral alleles a and b separate into A with b in one lineage and a with B in another. Their hybrid inherits A and B.','A harmful interaction can appear only when the two derived variants meet. The capital letters do not specify dominance.'],
 ['geographic-settings-speciation.svg','Four schematic distributions: separate ranges, a small peripheral isolate, adjacent ranges and overlapping ranges.','These settings describe geographical opportunities for gene exchange, not inevitable outcomes.'],
 ['illustrative-hybrid-zone-clines.svg','A narrow trait-frequency curve and a wider ancestry curve change across the same contact zone.','These two curves are schematic, not measurements of crow hybrid zones.'],
 ['polyploidy-and-chromosome-sets.svg','Two sets crossed with four yields three sets in offspring; doubling the AB hybrid from AA and BB can produce AABB.','The letters stand for whole sets. Regular pairing can improve fertility, but does not guarantee that the new lineage persists.'],
];
const photos=[
 ['carrion-crow','d6f71ecb482f4a00488c77235eaef4d21b4c52a1ce07036072ca9f9a8be64210',5563,3546,'Carrion crow with dark body, head and wings, standing on leaf litter.','Carrion crow, *Corvus corone*. <a href="https://commons.wikimedia.org/wiki/File:Carrion_Crow_Corvus_corone,_Amsterdam_4690.jpg">ImagePerson</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.'],
 ['hooded-crow','4e73579b3dfde727b16cf240971fd955a2e3540f1f7dc73414c9fb66e074768e',2036,1942,'Hooded crow showing a lighter grey-brown body and dark head and wings.','Hooded crow, *Corvus cornix*. <a href="https://commons.wikimedia.org/wiki/File:Hooded_Crow_-_Corvus_cornix.jpg">John Haslam</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.'],
];

const derivatives={
 "carrion-crow-1440.webp": "https://media.biosins.com/media/v1/e368bc01b4e8b7f800031f5918ee5719afa8deeea98d471898987f3cf282c5eb/assets/study/unit09/chapter04/carrion-crow-1440.webp",
 "carrion-crow-800.webp": "https://media.biosins.com/media/v1/cb2ab00db96bfa6276c55890ec803b753033e05e52dcf80cf99c75fbef6980ff/assets/study/unit09/chapter04/carrion-crow-800.webp",
 "hooded-crow-1440.webp": "https://media.biosins.com/media/v1/7aec908be8cf7ba06f6ebe01879b8f017f6388ece2283b682548bcae2b61b554/assets/study/unit09/chapter04/hooded-crow-1440.webp",
 "hooded-crow-800.webp": "https://media.biosins.com/media/v1/f27ab973186e7e89e416e3fcc1f998f5b6251417b2b565f37fdba8afc376b434/assets/study/unit09/chapter04/hooded-crow-800.webp"
};

function inline(s){
 const t=/<a href="(https:\/\/[^"\s]+)">([^<>]+)<\/a>|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
 let out='',at=0;
 for(const m of s.matchAll(t)){
  out+=escape(s.slice(at,m.index));
  if(m[1]){
   const u=new URL(m[1]);if(u.username||u.password)throw Error('Invalid speciation source');
   out+='<a href="'+escape(u.href)+'">'+escape(m[2])+'</a>';
  }else if(m[3])out+='<strong>'+escape(m[3])+'</strong>';
  else out+='<em>'+escape(m[4])+'</em>';
  at=m.index+m[0].length;
 }
 return out+escape(s.slice(at));
}
function figure(src,alt,caption,w,h,no,srcset='',display=src){
 return '<figure class="u09a1-figure u09-origin-figure" data-speciation-figure="'+no+'"><img src="'+escape(display)+'"'+srcset+' width="'+w+'" height="'+h+'" alt="'+escape(alt)+'" loading="lazy" decoding="async"><figcaption>'
  +inline(caption)+' <a class="u09-origin-enlarge" href="'+escape(src)+'" aria-label="Open full-size image '+no+'">Open full-size image</a></figcaption></figure>';
}
function photo(p,index){
 const [name,sha,w,h,alt,caption]=p;
 const master='https://media.biosins.com/media/v1/'+sha+prefix+name+'.jpg';
 const small=derivatives[name+'-800.webp'],large=derivatives[name+'-1440.webp'];
 if(!small||!large)throw Error('Missing verified responsive photos');
 const srcset=' srcset="'+escape(small)+' 800w, '+escape(large)+' 1440w" sizes="(max-width: 720px) 90vw, 470px"';
 return figure(master,alt,caption+' Reduced-size display; full-size source is unmodified.',w,h,index,srcset,small);
}
const after=new Map([[2,2],[3,2],[4,4],[5,2],[6,3]]);
const slot=new Map([[2,0],[3,1],[4,2],[5,3],[6,4]]);
export function unit09SpeciationChapter(study,nextChapter){
 let image=0;
 const parts=Array.from({length:6},(_,i)=>{
  const n=i+1,id='speciation-'+n;
  const raw=readFileSync(new URL('0'+n+'.md',dir),'utf8').trim();
  const [,number,title,body]=raw.match(/^# (4\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(number!=='4.'+n)throw Error('Out-of-order speciation section');
  let p=0,placed=false;
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
   if(n<=4){
     if(s==='{{figure}}'){
       if(n===1||placed)throw Error('Unexpected speciation figure marker');
       placed=true;
       const [asset,alt,caption]=originals[slot.get(n)];
       return figure(prefix+asset,alt,caption,960,620,++image);
     }
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed speciation table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed speciation list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
     return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
   }
   p++;
   let extra='';
   if(after.get(n)===p){
     const [asset,alt,caption]=originals[slot.get(n)];
     extra=figure(prefix+asset,alt,caption,960,620,++image);
   }
   if(n===5&&p===3){
     extra+='<div class="u09-speciation-pair" role="group" aria-label="Compare crow plumage">'
      +photos.map(item=>photo(item,++image)).join('')+'</div>';
   }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>'+extra;
  }).join('\n');
  if(n>=2&&n<=4&&!placed)throw Error('Missing speciation figure');
  return {id,number,title,content};
 });
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-speciation="1">'
  +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
  +parts.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.number+'</span> '+escape(s.title)+'</a></li>').join('')
  +'</ol></nav>'+parts.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.number+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
  +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'a3/">Previous: Mechanisms of Evolution</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(nextChapter?'<a href="'+escape(nextChapter)+'">Next: Extinction and Recovery</a>':'')+'</nav></article>';
}
export const unit09SpeciationAssets=()=>originals.map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,dir))}));
