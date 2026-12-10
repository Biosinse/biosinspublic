import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const earlyAnimalLineagesChapterTitle='23. Animal Body Plans and Early Branches';
export const earlyAnimalLineagesChapterDescription='Animal ancestry, body plans and cavities, sponges, placozoans, cnidarians and comb jellies.';
const source=new URL('../editorial-drafts/evolution/23-early-animal-lineages/',import.meta.url);
const prefix='/assets/study/unit09/chapter23/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'body-cavity':['body-cavity.svg',1040,560,'Three idealized cross-sections contrast no body cavity, a pseudocoel and a true coelom.','The gut lumen is inside the digestive tract. A body cavity is outside it; the completeness of a mesodermal lining distinguishes the examples. These are not stages in a sequence.'],
 'animal-roots':['animal-roots.svg',1010,536,'Two alternative trees place either sponges or comb jellies as sister to all other living animals.','The labels are groups living today, not ancestors. The relationships within the grouped tips are omitted and branch lengths do not represent dates.'],
};
const photos={
 'photo-sponge':['tube-sponge','A group of yellow tubes attached to rock, with large dark openings at the tube tips.','The large openings of these yellow tube sponges are oscula, through which water leaves. The photograph does not resolve the internal feeding cells. [Addshore, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Aplysina_fistularis_270856690.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Display copies are resized; the enlargement is unchanged.'],
 'photo-placozoan':['placozoan','A microscope image of one flat, irregular placozoan with a granular surface.','A specimen of *Trichoplax adhaerens*, about half a millimetre across according to the original figure. The outline and surface can be seen, but this view does not identify all its cell types. [Bernd Schierwater, Eitel and colleagues, Figure 1](https://doi.org/10.1371/journal.pone.0057131), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Display copies are resized; the enlargement is unchanged.'],
 'photo-comb-jelly':['comb-jelly','Transparent comb jelly with bright rows of comb plates on a blue background.','The visible bright lines include rows of locomotory comb plates in *Mnemiopsis leidyi*. The image does not distinguish reflected light from light produced by the animal. [Parveson, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mnemiopsis_leidyi.jpg), released into the public domain by the photographer. The enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid early-animal-lineages chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-early-animal-lineages-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Sponges','Water moves through a canal system.','Collar-bearing choanocytes in feeding spaces.'],
 ['Placozoans','A thin, flat body glides over a surface.','Coordinated feeding without a conventional gut.'],
 ['Cnidarians','Polyps, medusae or both in a life cycle.','Cnidocytes, including capsules that can discharge a thread.'],
 ['Comb jellies','Most swim using comb rows.','Rows of ciliary plates; adhesive prey-catching cells in many species.'],
];
function comparison(){
 return '<div class="u09-early-animal-lineages-table"><table><caption>Recognizing four early animal lineages</caption><thead><tr><th scope="col">Group</th><th scope="col">Organization or movement</th><th scope="col">Distinguishing feature</th></tr></thead><tbody>'+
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
export function unit09EarlyAnimalLineagesChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='early-animal-lineages-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (23\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='23.'+n)throw Error('Invalid early-animal-lineages section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{early-animals-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed animal lineage table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed animal lineage list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==5)throw Error('A early-animal-lineages figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-early-animal-lineages="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'f5/">Previous: Plant Bodies</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Protostomes</a>':'')+'</nav></article>';
}
export const unit09EarlyAnimalLineagesAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
