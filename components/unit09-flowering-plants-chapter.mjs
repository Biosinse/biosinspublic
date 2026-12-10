import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const floweringPlantsChapterTitle='21. Flowering Plants: Flowers, Seeds and Fruits';
export const floweringPlantsChapterDescription='Flower structure, angiosperm lineages, pollination, double fertilization and the development of seeds and fruits.';
const source=new URL('../editorial-drafts/evolution/21-flowering-plants/',import.meta.url);
const prefix='/assets/study/unit09/chapter21/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'double-fertilization':['double-fertilization.svg',990,554,'A pollen tube reaches an ovule and delivers two sperm cells. One fertilizes the egg; the other fuses with the central cell.','A common angiosperm pattern. The egg fusion forms a diploid zygote. The central-cell fusion usually forms the triploid primary endosperm nucleus. This schematic is not to scale.'],
};
const photos={
 'photo-lily':['lily-flower','A pink lily with dark anthers around a tall central style topped with a stigma.','The pollen-bearing anthers surround the long central style and its stigma. Individual ovules are not visible in this external view. [Paulhaberstroh, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Macro_of_Lily_Stamens%2C_Anthems%2C_and_Pistil.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-anther':['lily-anther','A lily anther in cross-section showing four sacs with dark-stained pollen grains.','Cutting across a lily anther reveals four pollen sacs around the central tissue. The stated magnification of the source is not a screen scale. [John Alan Elson, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:LilliumAnthercs40x1.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-strawberry':['strawberry-achene','Greenish achenes seated in dimples on the red surface of a strawberry.','Each small achene is a dry fruit that encloses a seed. The red tissue beneath the achenes is the enlarged receptacle. [Rich Caulton, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Strawberry_surface_close_up_macro.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Display copies are resized; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid flowering-plant chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-flowering-plants-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Simple','One ovary in one flower.','Cherry'],
 ['Aggregate','Separate ovaries in one flower contribute separate fruit units.','Raspberry'],
 ['Multiple','Ovaries and associated parts from different flowers of an inflorescence contribute to the mature structure.','Pineapple'],
 ['Accessory','Tissue outside the ovary makes a substantial contribution. This can overlap with another category.','Strawberry, which is also aggregate'],
];
function comparison(){
 return '<div class="u09-flowering-plants-table"><table><caption>How familiar fruits develop</caption><thead><tr><th scope="col">Type</th><th scope="col">Tissue or floral origin</th><th scope="col">Example</th></tr></thead><tbody>'+
 groups.map(([name,origin,example])=>'<tr><th scope="row">'+inline(name)+'</th><td>'+inline(origin)+'</td><td>'+inline(example)+'</td></tr>').join('')+'</tbody></table></div>';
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
export function unit09FloweringPlantsChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='flowering-plants-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (21\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='21.'+n)throw Error('Invalid flowering-plant section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{fruit-development-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed flowering plant table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed flowering plant list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A flowering-plant figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-flowering-plants="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'f3/">Previous: Seed Plants and Gymnosperms</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Plant Bodies</a>':'')+'</nav></article>';
}
export const unit09FloweringPlantsAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
