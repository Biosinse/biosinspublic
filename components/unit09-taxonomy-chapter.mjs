import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const taxonomyChapterTitle='9. Principles and Methods of Taxonomy';
export const taxonomyChapterDescription='Species concepts, scientific names, diagnostic evidence and quantitative classification for plants, animals and microorganisms.';
const source=new URL('../editorial-drafts/evolution/09-taxonomy/',import.meta.url);
const prefix='/assets/study/unit09/chapter09/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const diagrams=[
 ['ranks-and-taxa.svg',1040,492,'Rank and named taxon are shown separately for Arabidopsis thaliana, its genus, family and order.','A named group has a rank. The successive rows identify four increasingly inclusive groups that contain *Arabidopsis thaliana*.'],
 ['leaf-identification-key.svg',1040,492,'An illustrated key separates a leaf divided into leaflets from undivided leaves; undivided leaves are separated by whether the margin is regularly toothed.','A key identifies specimens in its reference set. Its branching order is determined by convenient observations, not by shared ancestry.'],
 ['phenogram-worked-otus.svg',1040,511,'The phenogram joins A and B at 1/4, C and D at 1/3, and the two pairs at 23/24 on a Jaccard distance axis.','The joining distances come from the synthetic character table above. They tell us how the entries resemble one another under the chosen metric, not when their lineages diverged.'],
 ['taxonomy-clade-sets.svg',1060,463,'The same branching four-tip tree illustrates a complete clade, a grouping that omits some descendants and two independent tips grouped without their common ancestor.','All three panels show the same branching history. What changes is the selection of lineages: one complete clade, an ancestor with some descendants left out, or branches selected without their common ancestor.'],
];
const documentary=[
 ['cynara','Complete herbarium sheet of the Cynara cyrenaica holotype. The preserved plant and flower heads, scale, red type label, collector label and Paris herbarium barcode are visible.',
 'Holotype of *Cynara cyrenaica*, MNHN-P-P00084074. The red type label links the specimen to the scientific name. The scale and labels document the image and the material. [MNHN vascular plant collection, Paris, VD, Mellon project](https://science.mnhn.fr/institution/mnhn/collection/p/item/p00084074), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Resized for display; the full sheet is unchanged.'],
 ['seadragon','Three lateral radiographs show the bony shapes of leafy, common and ruby seadragons, in that order, with a one-centimetre scale in each panel.',
 'Radiographs of (a) leafy seadragon, (b) common seadragon and (c) the named ruby seadragon holotype. Bars are 1 cm. Look at the shaped trunk rings and directions of the enlarged dorsal projections. [Stiller, Wilson and Rouse, figure 3](https://doi.org/10.1098/rsos.140458); radiographs by Phil Hastings, Scripps Institution of Oceanography. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).'],
];
const matrix=[[1,1,1,0,0,1],[1,1,1,0,0,0],[0,0,0,1,1,1],[0,0,0,1,1,0]];
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid Taxonomy citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-taxonomy-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
function vector(i,num){const [file,w,h,alt,cap]=diagrams[i],url=prefix+file;return figure(url,url,w,h,alt,cap,num);}
function photo(i,num){
 const [name,alt,cap]=documentary[i],m=media[name],src=m.small??m.url;
 const attrs=m.small?' srcset="'+escape(m.small)+' 640w, '+escape(m.large)+' 1280w" sizes="(max-width: 720px) 90vw, 660px"':'';
 return figure(src,m.url,m.width,m.height,alt,cap,num,attrs);
}
function characterTable(){
 const labels=['Distinct leaf stalk','Hair on upper surface','Rounded leaf base','Toothed margin','Paired stipules','Lobed blade'];
 return '<div class="u09-taxonomy-table"><table><caption>Six presence or absence scores (synthetic example)</caption><thead><tr><th scope="col">OTU</th>'+
 labels.map((x,i)=>'<th scope="col" aria-label="Character '+(i+1)+': '+x+'">'+(i+1)+'</th>').join('')+
 '</tr></thead><tbody>'+matrix.map((r,i)=>'<tr><th scope="row">'+String.fromCharCode(65+i)+'</th>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+
 '</tbody></table><p class="u09-taxonomy-key">'+labels.map((x,i)=>(i+1)+': '+x.toLowerCase()).join('; ')+'.</p></div>';
}
export function unit09TaxonomyChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='taxonomy-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (9\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='9.'+n)throw Error('Invalid Taxonomy sequence');
  let p=0; const placed=new Set();
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
   if(s==='{{character-matrix}}')return characterTable();
   if(n<=4){
    if(['{{rank-figure}}','{{type-specimen}}','{{key-figure}}','{{seadragons}}'].includes(s)){
     if(placed.has(s))throw Error('Duplicate taxonomy figure marker');
     placed.add(s);
     if(n===1&&s==='{{rank-figure}}')return vector(0,++f);
     if(n===3&&s==='{{type-specimen}}')return photo(0,++f);
     if(n===4&&s==='{{key-figure}}')return vector(1,++f);
     if(n===4&&s==='{{seadragons}}')return photo(1,++f);
     throw Error('Unexpected taxonomy figure marker');
    }
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed Taxonomy table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed Taxonomy list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }

    return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
   }
   p++; let extra='';
   if(n===5&&p===6)extra=vector(2,++f);
   if(n===6&&p===3)extra=vector(3,++f);
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>'+extra;
  }).join('\n');
  if(n<=4&&placed.size!==[1,0,1,2][i])throw Error('Missing taxonomy figure marker');
  return {id,num,title,content};
 });
 if(f!==6)throw Error('A Taxonomy figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-taxonomy="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'a8/">Previous: Human Evolution</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Bacteria and Archaea</a>':'')+'</nav></article>';
}
export const unit09TaxonomyAssets=()=>diagrams.map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
