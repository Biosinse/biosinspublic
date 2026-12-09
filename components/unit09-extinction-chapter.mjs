import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const extinctionChapterTitle='5. Extinction and Recovery';
export const extinctionChapterDescription='The five major extinction intervals, geological evidence for their causes, and why ecological recovery varies.';
const dir=new URL('../editorial-drafts/evolution/05-extinction-and-recovery/',import.meta.url);
const prefix='/assets/study/unit09/chapter05/';
const originals=[
 ['last-fossil-sampling.svg','Simulated fossils show three different last observed record levels below one same actual extinction horizon.','The observed last fossil depends in part on whether a lineage is common and how thoroughly the sediments are sampled.'],
 ['five-extinction-boundaries.svg','Five named crises occupy uneven intervals between the Ordovician and Cretaceous, with two points identifying the Late Devonian.','The positions follow age. They refer to representative boundaries, not the beginning, duration or scale of a loss.'],
 ['end-permian-oxygen-margin.svg','Warming can reduce dissolved oxygen available to animals while increasing their body’s oxygen need.','Both changes can reduce the oxygen margin in a warming sea. This is a conceptual mechanism, not a measured geochemical record.'],
 ['dating-a-volcanic-explanation.svg','Three evidence categories connect igneous rock dates, environmental signals and timing of fossil decline.','Similar dates are necessary to test a proposed cause, but timing is stronger evidence when a mechanism also explains the biological pattern.'],
 ['different-recovery-metrics.svg','Three illustrative curves show local abundance, species richness, and ecological roles recovering at different rates.','Recovery measured by numbers, diversity and ecological roles need not be simultaneous. No curves represent measured fossil data.'],
];
const subjects=[
 ['gubbio-boundary','fd2bd10ff0726fbd9dfa2192ab51488ff229132de9dfec805abf3fd6f829e2e6',1872,1836,
  'Rock outcrop near Gubbio, Italy; the source photograph’s arrow indicates the Cretaceous–Paleogene boundary.',
  'Outcrop near Gubbio. The red arrow is part of the source image and points toward the boundary sampled in this section. <a href="https://commons.wikimedia.org/wiki/File:Die_KP-Grenze_Gubbio.jpg">Biandh (Bernd Hettwig)</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.'],
 ['chicxulub-relief','7bc2c509fe3865c0ddc20113c5392bff4f721fa3633b9a3f9e3a3b7465fde490',18001,11438,
  'Radar-derived shaded relief of northern Yucatán. A subtle topographic arc is a surface expression over the buried Chicxulub structure.',
  'Shaded relief made from radar elevation data. The low arc over part of the buried structure is subtle; this is not a photograph of an exposed crater. Colours represent elevation. <a href="https://www.jpl.nasa.gov/images/pia03379-shaded-relief-with-height-as-color-yucatan-peninsula-mexico/">NASA/JPL, PIA03379</a>.'],
];
const resized={
 "chicxulub-relief-1500.webp": "https://media.biosins.com/media/v1/c3f61d8c4c7d7c7de93016ddec4789e4fd8af452d5ff1406ab8727acdc01918a/assets/study/unit09/chapter05/chicxulub-relief-1500.webp",
 "chicxulub-relief-3200.webp": "https://media.biosins.com/media/v1/ee177acfb9aa499002aa9f840e9a706f75fa5776f3491dfe63efa87598800199/assets/study/unit09/chapter05/chicxulub-relief-3200.webp",
 "chicxulub-relief-900.webp": "https://media.biosins.com/media/v1/230291e28c6b7c0b82ba09386297d978a63a86a00c492e6c6d8ee7b6c9b1341b/assets/study/unit09/chapter05/chicxulub-relief-900.webp",
 "gubbio-boundary-1500.webp": "https://media.biosins.com/media/v1/3e6c789de258cf71ceaad5c722d427fad25da3d869e216a279149c3cb65c162e/assets/study/unit09/chapter05/gubbio-boundary-1500.webp",
 "gubbio-boundary-900.webp": "https://media.biosins.com/media/v1/fc01f9b30279181404884c6c7e5e2962ab06cb1d1c618d734c195e8e1e488ffd/assets/study/unit09/chapter05/gubbio-boundary-900.webp"
};
function inline(s){
 const t=/<a href="(https:\/\/[^"\s]+)">([^<>]+)<\/a>|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
 let out='',at=0;
 for(const m of s.matchAll(t)){
  out+=escape(s.slice(at,m.index));
  if(m[1]){
   const u=new URL(m[1]);if(u.username||u.password)throw Error('Invalid extinction source');
   out+='<a href="'+escape(u.href)+'">'+escape(m[2])+'</a>';
  }else if(m[3])out+='<strong>'+escape(m[3])+'</strong>';
  else out+='<em>'+escape(m[4])+'</em>';
  at=m.index+m[0].length;
 }
 return out+escape(s.slice(at));
}
function figure(display,open,alt,cap,w,h,n,srcset='',master=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-extinction-figure="'+n+'"><img src="'+escape(display)+'"'+srcset+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'
 +inline(cap)+' <a class="u09-origin-enlarge" aria-label="Open enlarged image '+n+'" href="'+escape(open)+'">Open enlarged image</a>'
 +(master?' <a class="u09-extinction-master" href="'+escape(master)+'">Original JPEG (about 50 MB)</a>':'')+'</figcaption></figure>';
}
function draw(which,n){
 const [file,alt,cap]=originals[which];const url=prefix+file;
 return figure(url,url,alt,cap,960,620,n);
}
function photo(which,n){
 const [name,sha,w,h,alt,cap]=subjects[which],master='https://media.biosins.com/media/v1/'+sha+prefix+name+'.jpg';
 const small=resized[name+'-900.webp'],large=resized[name+'-1500.webp'],zoom=resized[name+'-3200.webp'];
 const options=small&&large?' srcset="'+escape(small)+' 900w, '+escape(large)+' 1500w" sizes="(max-width: 760px) 90vw, 740px"':'';
 return figure(small||master,zoom||master,alt,cap+(small?' Uncropped resized display.':''),w,h,n,options,zoom?master:'');
}
const timeRows=[
 ['End Ordovician','About 445–443 Ma','Hirnantian stage; changing ice volume, sea level and marine conditions'],
 ['Late Devonian','About 372 and 359 Ma','Reference boundaries near the Kellwasser and Hangenberg crises'],
 ['End Permian','About 251.9 Ma','Permian–Triassic boundary; warming, oxygen stress and magmatism'],
 ['End Triassic','About 201.4 Ma','Triassic–Jurassic boundary; Central Atlantic Magmatic Province'],
 ['End Cretaceous','66 Ma','Cretaceous–Paleogene boundary; direct evidence of the Chicxulub impact']
];
function timeTable(){
 return '<div class="u09a1-table"><table><caption>Reference intervals for the five major extinction crises</caption><thead><tr><th scope="col">Interval</th><th scope="col">Reference age</th><th scope="col">Geological context</th></tr></thead><tbody>'
  +timeRows.map(([name,age,context])=>'<tr><th scope="row">'+escape(name)+'</th><td>'+escape(age)+'</td><td>'+escape(context)+'</td></tr>').join('')+'</tbody></table></div>';
}
const place=new Map([[4,[3,3]],[6,[3,4]]]);
export function unit09ExtinctionChapter(study,nextChapter){
 let figs=0;
 const parts=Array.from({length:6},(_,i)=>{
   const n=i+1,id='extinction-'+n;
   const raw=readFileSync(new URL('0'+n+'.md',dir),'utf8').trim(),[,number,title,body]=raw.match(/^# (5\.\d+) (.+)\n([\s\S]+)$/)||[];
   if(number!=='5.'+n)throw Error('Out-of-order extinction section');
   let para=0,placed=false,tablePlaced=false;
   const content=body.trim().split(/\n\s*\n/).map(s=>{
      if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(n<=3){
       if(s==='{{figure}}'){
        if(placed)throw Error('Duplicate extinction figure marker');
        placed=true;
        return draw(n-1,++figs);
       }
       if(s==='{{reference-table}}'){
        if(n!==2||tablePlaced)throw Error('Unexpected extinction reference table marker');
        tablePlaced=true;
        return timeTable();
       }
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed extinction table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed extinction list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
       return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
      }
      para++;let extra='';
      const placement=place.get(n);
      if(placement?.[0]===para){
        extra+=draw(placement[1],++figs);
      }
      if(n===5&&para===2)extra+=photo(0,++figs);
      if(n===5&&para===3)extra+=photo(1,++figs);
      return '<p>'+inline(s.replaceAll('\n',' '))+'</p>'+extra;
   }).join('\n');
   if(n<=3&&!placed||n===2&&!tablePlaced)throw Error('Missing extinction media or table');
   return {id,number,title,content};
 });
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-extinction="1"><nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +parts.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.number+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+parts.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.number+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'a4/">Previous: Speciation</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(nextChapter?'<a href="'+escape(nextChapter)+'">Next: Adaptive Radiation and Convergence</a>':'')+'</nav></article>';
}
export const unit09ExtinctionAssets=()=>originals.map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,dir))}));
