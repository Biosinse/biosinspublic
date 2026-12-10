import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const fungalRolesChapterTitle='17. Fungi in Ecosystems, Food and Health';
export const fungalRolesChapterDescription='Wood decay, lichens and mycorrhizas, food and medicine, and fungi in plant and human health.';
const source=new URL('../editorial-drafts/evolution/17-fungal-ecology-health/',import.meta.url);
const prefix='/assets/study/unit09/chapter17/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const figures={
 'fungal-relationships':['fungal-relationships.svg',1110,595,'Three panels distinguish dead organic material, resource exchange with a living root, and harm to a living plant.','The panels compare ecological relationships with plants. They do not show stages of a life cycle or identify a specific disease.'],
};
const photos={
 'photo-brown':['brown-rot','A decomposing oak branch has a network of cracks forming block-shaped remnants.','The cubical cracking is characteristic of this example of brown rot; it does not establish the fungal species. [Rosser1954, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brown_Rot_cubicular_decay%2C_Quercus_robur%2C_Chapeltoun.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-white':['white-rot','An opened piece of oak shows pale fibrous regions of decaying wood.','Pale fibrous regions on a piece of oak described by the photographer as white rot. The photo does not measure the wood chemistry. [Auró, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:White_rot_on_oak.JPG), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
 'photo-lichen':['lichen','A broad-lobed Xanthoria lichen bears numerous round, cup-like structures.','The flattened lobes form the lichen body; the small cups are fungal fruiting structures called apothecia. The photosynthetic cells are not resolved. [Jose-Javier-A, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Xanthoria_parietina-02.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Display copies are resized under the same licence; the enlargement is unchanged.'],
};
function italics(t){return escape(t).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');}
function inline(t){
 const pattern=/\[([^\]\n]+)\]\(((?:https:\/\/|\/exams\/)[^)\s]+)\)/g;
 let start=0,html='';
 for(const m of t.matchAll(pattern)){
  const u=new URL(m[2],'https://www.biosins.com');
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid fungal roles chapter citation');
  html+=italics(t.slice(start,m.index))+'<a href="'+escape(m[2].startsWith('/')?u.pathname:u.href)+'">'+italics(m[1])+'</a>';
  start=m.index+m[0].length;
 }
 return html+italics(t.slice(start));
}
function figure(src,master,w,h,alt,cap,num,attrs=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-fungal-roles-figure="'+num+'"><img src="'+escape(src)+'"'+attrs+' width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(cap)+' <a class="u09-origin-enlarge" href="'+escape(master)+'" aria-label="Open full-size image '+num+'">Open full-size image</a></figcaption></figure>';
}
const groups=[
 ['Decomposition','The fungus obtains nutrients from material that is already dead.'],
 ['Mycorrhiza','A living root and fungus can exchange different resources across an interface.'],
 ['Lichen','A photosynthetic partner and a fungus form a recognizable body together.'],
 ['Disease','A living host is harmed; finding a fungus alone does not demonstrate causation.'],
];
function comparison(){
 return '<div class="u09-fungal-roles-table"><table><caption>Comparing four ecological relationships involving fungi</caption><thead><tr><th scope="col">Relationship</th><th scope="col">What supplies resources or changes</th></tr></thead><tbody>'+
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
export function unit09FungalRolesChapter(study,next){
 let f=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='fungal-roles-'+n;
  const [,num,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (17\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(num!=='17.'+n)throw Error('Invalid fungal roles section order');
  const content=body.trim().split(/\n\s*\n/).map(s=>{
   if(s==='{{fungal-role-table}}')return comparison();
   const marker=s.match(/^\{\{([a-z-]+)\}\}$/);
   if(marker) return illustration(marker[1],++f);
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed fungal roles table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed fungal roles list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
  }).join('\n');
  return {id,num,title,content};
 });
 if(f!==4)throw Error('A fungal roles figure placement was omitted');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-fungal-roles="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.num+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.num+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'e1/">Previous: Fungal Form and Diversity</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Early Land Plants and Bryophytes</a>':'')+'</nav></article>';
}
export const unit09FungalRolesAssets=()=>Object.values(figures).map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
