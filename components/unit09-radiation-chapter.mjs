import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const radiationChapterTitle='6. Adaptive Radiation and Convergence';
export const radiationChapterDescription='Ecological diversification, repeated adaptation, and the evidence that separates shared ancestry from convergence.';
const dir=new URL('../editorial-drafts/evolution/06-adaptive-radiation/',import.meta.url);
const prefix='/assets/study/unit09/chapter06/';
const originals=[
 ['branching-and-ecological-roles.svg','Two schematic trees each have three tips. The first has similar ecological roles, while the second has different roles.','The same number of species can reflect different ecological outcomes. Adaptation and pace require additional evidence.'],
 ['competition-and-resource-use.svg','Diagram compares a lineage using two food sizes with two lineages partitioning their use after competition.','The example illustrates one possible change in resource use, not measured food preferences in a finch population.'],
 ['replicated-island-ecomorphs.svg','Two separately branching lineages each evolve forms using narrow or broad perches.','Different forms diverge within each radiation, and some functions recur across islands. These trees are not measured branch lengths or specific island sequences.'],
 ['tail-planes-shark-and-dolphin.svg','A shark’s vertical tail is shown in side view, whereas a dolphin’s horizontal flukes are shown from above.','The tail strokes are different even though both bodies are streamlined. The two diagrams deliberately use different viewing directions.'],
 ['functional-convergence-different-paths.svg','Two bird lineages have different sequence changes but both can have haemoglobin that binds oxygen more readily.','Similar function can arise from different sequence changes. The figure does not show observed binding curves, sequences or magnitude.'],
];
const photos=[
 ['silversword-usgs','17cbf67a5be0aa1f2c0298713634cfc48d3a67539da2bc1977ef08301a5b9e8d',1762,2349,
  'Silvery leaf rosette and erect flower stalk of a Haleakalā silversword in a volcanic landscape.',
  'Haleakalā silversword, *Argyroxiphium sandwicense* subsp. *macrocephalum*, in flower. <a href="https://www.usgs.gov/media/images/haleakala-silversword">Paul Krushelnycky / USGS</a>, public domain.'],
 ['dubautia-starr','896e5b0b380cda805b06c787ac45ad29337e5f2276a059624f15bc778d44babe',2592,1944,
  'A green branching shrub in the lower centre of a rocky Haleakalā landscape.',
  '*Dubautia menziesii*, the branching shrub in the lower centre, photographed at Haleakalā. <a href="https://commons.wikimedia.org/wiki/File:Starr_060929-9248_Dubautia_menziesii.jpg">Forest and Kim Starr</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.'],
 ['dolphin-noaa','622bfb82e72c7a3b4d4557429e898c7e7ffade7437819fef9bdcec8d64712c25',3008,1960,
  'Bottlenose dolphin partly above water with a tapered body and dorsal fin.',
  'Bottlenose dolphin (*Tursiops*). The photo shows the body and dorsal fin, not a clear view of the flukes. <a href="https://commons.wikimedia.org/wiki/File:Tursiops.jpg">Wayne Hoggard / NOAA Fisheries</a>, public domain.'],
 ['mako-conlin','376c879713bae0694ec7627e26b2f0d0aa6f306b184dea4bb39fc195d073d623',893,595,
  'Shortfin mako shark in side view underwater, showing the gills and vertical tail.',
  'Shortfin mako (*Isurus oxyrinchus*), with gill slits and a vertical tail visible. <a href="https://commons.wikimedia.org/wiki/File:Isurus_oxyrinchus_by_mark_conlin.jpg">Mark Conlin / NOAA Southwest Fisheries Science Center</a>, public domain; archived original colour.'],
];
const responsive={
 "dolphin-noaa-1440.webp": "https://media.biosins.com/media/v1/d6da0e883bc2e3d7836a5d6df6750cdda9fc7ae091981dbcd8d278a8ff45d0e9/assets/study/unit09/chapter06/dolphin-noaa-1440.webp",
 "dolphin-noaa-800.webp": "https://media.biosins.com/media/v1/3e22758121c369d7d35fed357af34d8f7ee32b4ef4571ab1ae1ee64997b89257/assets/study/unit09/chapter06/dolphin-noaa-800.webp",
 "dubautia-starr-1440.webp": "https://media.biosins.com/media/v1/bb0e0625a0a105564cf90d53aa0dd4424828e4df1effa48fa9174e478d14dfe4/assets/study/unit09/chapter06/dubautia-starr-1440.webp",
 "dubautia-starr-800.webp": "https://media.biosins.com/media/v1/8f4de0406ecc8dd3fc3c0d93bcdc0af448991119e634a50f9c02b5319d2bb622/assets/study/unit09/chapter06/dubautia-starr-800.webp",
 "mako-conlin-800.webp": "https://media.biosins.com/media/v1/986f123c6e7de6dcd7870bd45824c07b4b94d439b6915be488213d2194414840/assets/study/unit09/chapter06/mako-conlin-800.webp",
 "silversword-usgs-1440.webp": "https://media.biosins.com/media/v1/950de517ace001dd2d3f03485815be9c921cceb6d77844db70002e02f8e88be9/assets/study/unit09/chapter06/silversword-usgs-1440.webp",
 "silversword-usgs-800.webp": "https://media.biosins.com/media/v1/9d00712b8631c7c024d5d4e0c589769e15928e97c87e47005afb7128f2e42c60/assets/study/unit09/chapter06/silversword-usgs-800.webp"
};
function inline(s){
 const t=/<a href="(https:\/\/[^"\s]+)">([^<>]+)<\/a>|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
 let out='',at=0;
 for(const m of s.matchAll(t)){
  out+=escape(s.slice(at,m.index));
  if(m[1]){
   const u=new URL(m[1]);if(u.username||u.password)throw Error('Invalid radiation source');
   out+='<a href="'+escape(u.href)+'">'+escape(m[2])+'</a>';
  }else if(m[3])out+='<strong>'+escape(m[3])+'</strong>';
  else out+='<em>'+escape(m[4])+'</em>';
  at=m.index+m[0].length;
 }
 return out+escape(s.slice(at));
}
function figure(src,open,w,h,alt,cap,n,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-radiation-figure="'+n+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" alt="'+escape(alt)+'" loading="lazy" decoding="async"><figcaption>'
 +inline(cap)+' <a class="u09-origin-enlarge" aria-label="Open full-size image '+n+'" href="'+escape(open)+'">Open full-size image</a></figcaption></figure>';
}
function draw(i,n){
 const [file,alt,cap]=originals[i],href=prefix+file;
 return figure(href,href,960,620,alt,cap,n);
}
function photo(i,n){
 const [name,hash,w,h,alt,cap]=photos[i],master='https://media.biosins.com/media/v1/'+hash+prefix+name+'.jpg';
 const small=responsive[name+'-800.webp'],big=responsive[name+'-1440.webp'];
 const attr=small?' srcset="'+escape(small)+' 800w, '+escape(big||master)+' '+(big?1440:w)+'w" sizes="(max-width: 720px) 90vw, 470px"':'';
 return figure(small||master,master,w,h,alt,cap+(small?' Resized display; full-size source unchanged.':''),n,attr);
}
const placement=new Map([[4,[2,2]],[5,[3,3]],[6,[3,4]]]);
export function unit09RadiationChapter(study,nextChapter){
 let nFig=0;
 const list=Array.from({length:6},(_,i)=>{
  const n=i+1,id='radiation-'+n;
  const raw=readFileSync(new URL('0'+n+'.md',dir),'utf8').trim(),[,number,title,body]=raw.match(/^# (6\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(number!=='6.'+n)throw Error('Invalid chapter sequence');
  let p=0,placed=false;
  const html=body.trim().split(/\n\s*\n/).map(s=>{
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
   if(n<=2){
    if(s==='{{figure}}'){
     if(placed)throw Error('Duplicate radiation figure marker');
     placed=true;
     return draw(n-1,++nFig);
    }
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed radiation table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed radiation list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
    return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
   }
   p++;let extra='';
   if(n===3&&p===2)extra+='<div class="u09-radiation-pair" role="group" aria-label="Compare silversword growth forms">'+photo(0,++nFig)+photo(1,++nFig)+'</div>';
   if(n===5&&p===3)extra+='<div class="u09-radiation-pair" role="group" aria-label="Compare streamlined animal bodies">'+photo(2,++nFig)+photo(3,++nFig)+'</div>';
   const marker=placement.get(n);
   if(marker?.[0]===p)extra+=draw(marker[1],++nFig);
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>'+extra;
  }).join('\n');
  if(n<=2&&!placed)throw Error('Missing radiation figure marker');
  return {id,number,title,html};
 });
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-radiation="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +list.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.number+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+list.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.number+' '+escape(s.title)+'</h2>'+s.html+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'a5/">Previous: Extinction and Recovery</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(nextChapter?'<a href="'+escape(nextChapter)+'">Next: Coevolution and Evolutionary Arms Races</a>':'')+'</nav></article>';
}
export const unit09RadiationAssets=()=>originals.map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,dir))}));
