import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const coevolutionChapterTitle='7. Coevolution and Evolutionary Arms Races';
export const coevolutionChapterDescription='Reciprocal selection, mutualism, antagonistic feedback, and why interacting lineages can evolve differently across a landscape.';
const dir=new URL('../editorial-drafts/evolution/07-coevolution/',import.meta.url);
const prefix='/assets/study/unit09/chapter07/';
const original=[
 ['crossbills-and-reciprocal-selection.svg','Pine cone structure can change selection on bird bills; crossbill feeding may change selection on the pine cones.','Look for effects on reproduction and inherited traits in both directions.'],
 ['yucca-benefit-and-cost.svg','A yucca moth visit can give the plant pollen and provide food for the moth’s larvae, which can consume some seeds.','Pollination and seed use are separate outcomes and help explain why the interests of the two partners do not align completely.'],
 ['geographic-mosaic-of-interaction.svg','Three conceptual patches show strong and weak reciprocity and changed costs, with potential exchange of inherited alleles.','Local conditions change the interaction, and successful reproduction after movement can connect the populations.'],
 ['escalation-versus-fluctuation.svg','Schematic increasing traits are contrasted with alternating relative success across generations.','The lines illustrate possible patterns; they are not measured trajectories.'],
 ['mimicry-and-warning-signals.svg','In Batesian mimicry a readily eaten mimic shares an avoided model’s pattern; in Müllerian mimicry two avoided species share a warning signal.','The predator’s experience helps explain whether sharing a signal mostly helps one species or can help both.'],
];
const photos=[
 ['crossbill-fws-b','bc115062f760aecac975308a5385d957776b8104b87092c96e14130477fb8dfd',3416,2558,
  'Red crossbill in side profile with crossed mandible tips visible.',
  'Red crossbill. The crossed bill tips are visible. <a href="https://www.fws.gov/media/red-crossbill-3">Dave Menke / U.S. Fish and Wildlife Service</a>, public domain.'],
 ['lodgepole-usgs','d8718a6d944f6e768fde6ff1d68481e204087d6933050b8b90c9e3cab180420b',3456,2592,
  'Closed lodgepole pine cone with overlapping scales between pine needles.',
  'Closed lodgepole pine cone. The scales cover the seed-bearing regions inside. <a href="https://www.usgs.gov/media/images/closed-lodgepole-pinecone">Robert Klinger / U.S. Geological Survey</a>, public domain.'],
 ['yucca-moth-wiegersma','15f54d1f721f2f1041aded796664893cd1a9e5cb2e344a0f43508a965ca7033d',2048,1365,
  'Small pale adult yucca moth resting on a textured surface.',
  'Adult yucca moth (*Tegeticula yuccasella*) at rest, not shown pollinating. <a href="https://commons.wikimedia.org/wiki/File:Tegeticula_yuccasella_140102004.jpg">Quinten Wiegersma</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.'],
];
const responsive={
 "crossbill-fws-b-1440.webp": "https://media.biosins.com/media/v1/f4569e86cbd448b1d726a2605011ddd2e7bb0127ce367f857e48a00aac0b35d2/assets/study/unit09/chapter07/crossbill-fws-b-1440.webp",
 "crossbill-fws-b-800.webp": "https://media.biosins.com/media/v1/a8d51f78868d0c063599b39b0158e1ae0b28b9629388c3a5c3372c92950d0690/assets/study/unit09/chapter07/crossbill-fws-b-800.webp",
 "lodgepole-usgs-1440.webp": "https://media.biosins.com/media/v1/06508860748a96f95899cd9b3570287a18a6480327322cc545d68d5754a2d1aa/assets/study/unit09/chapter07/lodgepole-usgs-1440.webp",
 "lodgepole-usgs-800.webp": "https://media.biosins.com/media/v1/d27ea331f4278332c91e41eb5779cfc8bc070325698b385f66ad885e8cb6fd4a/assets/study/unit09/chapter07/lodgepole-usgs-800.webp",
 "yucca-moth-wiegersma-1440.webp": "https://media.biosins.com/media/v1/060800d3541b16ce592158f10d4f7b84045b6f209c0544abd5ddcac4fc94fbac/assets/study/unit09/chapter07/yucca-moth-wiegersma-1440.webp",
 "yucca-moth-wiegersma-800.webp": "https://media.biosins.com/media/v1/4dbffc822e5d7b4057db136ac9ee78fad5326f1adb5af7942486f9862bd0b658/assets/study/unit09/chapter07/yucca-moth-wiegersma-800.webp"
};
function inline(s){
 const t=/<a href="(https:\/\/[^"\s]+)">([^<>]+)<\/a>|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
 let out='',at=0;
 for(const m of s.matchAll(t)){
  out+=escape(s.slice(at,m.index));
  if(m[1]){
   const u=new URL(m[1]);if(u.username||u.password)throw Error('Invalid coevolution source');
   out+='<a href="'+escape(u.href)+'">'+escape(m[2])+'</a>';
  }else if(m[3])out+='<strong>'+escape(m[3])+'</strong>';
  else out+='<em>'+escape(m[4])+'</em>';
  at=m.index+m[0].length;
 }
 return out+escape(s.slice(at));
}
function figure(src,master,w,h,alt,cap,n,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-coevolution-figure="'+n+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'
 +inline(cap)+' <a class="u09-origin-enlarge" aria-label="Open full-size image '+n+'" href="'+escape(master)+'">Open full-size image</a></figcaption></figure>';
}
function draw(i,n){
 const [name,alt,cap]=original[i],url=prefix+name;
 return figure(url,url,960,620,alt,cap,n);
}
function photo(i,n){
 const [name,sha,w,h,alt,cap]=photos[i],master='https://media.biosins.com/media/v1/'+sha+prefix+name+'.jpg';
 const small=responsive[name+'-800.webp'],large=responsive[name+'-1440.webp'];
 const attr=small&&large?' srcset="'+escape(small)+' 800w, '+escape(large)+' 1440w" sizes="(max-width: 720px) 90vw, '+(i===2?'720px':'470px')+'"':'';
 return figure(small||master,master,w,h,alt,cap+(small?' Resized display; full-size source unchanged.':''),n,attr);
}
const place=new Map([[3,[2,1]],[4,[2,2]],[5,[2,3]],[6,[2,4]]]);
export function unit09CoevolutionChapter(study,next){
 let figureNumber=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='coevolution-'+n;
  const [,number,title,body]=readFileSync(new URL('0'+n+'.md',dir),'utf8').trim().match(/^# (7\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(number!=='7.'+n)throw Error('Invalid Chapter 7 sequence');
  let p=0,placed=false;
  const html=body.trim().split(/\n\s*\n/).map(s=>{
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
   if(n===1){
    if(s==='{{figure}}'){
     if(placed)throw Error('Duplicate coevolution figure marker');
     placed=true;
     return draw(0,++figureNumber);
    }
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed coevolution table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed coevolution list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
    return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
   }
   const destination=place.get(n);
   p++;let extra='';
   if(n===2&&p===1)extra+='<div class="u09-coevolution-pair" role="group" aria-label="Compare crossbill and lodgepole cone">'+photo(0,++figureNumber)+photo(1,++figureNumber)+'</div>';
   if(destination?.[0]===p)extra+=draw(destination[1],++figureNumber);
   if(n===3&&p===2)extra+=photo(2,++figureNumber);
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>'+extra;
  }).join('\n');
  if(n===1&&!placed)throw Error('Missing introductory coevolution figure');
  return {id,number,title,html};
 });
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-coevolution="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.number+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.number+' '+escape(s.title)+'</h2>'+s.html+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'a6/">Previous: Adaptive Radiation and Convergence</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Human Evolution</a>':'')+'</nav></article>';
}
export const unit09CoevolutionAssets=()=>original.map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,dir))}));
