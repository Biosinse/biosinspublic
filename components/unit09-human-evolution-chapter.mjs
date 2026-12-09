import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const humanEvolutionChapterTitle='8. Human Evolution';
export const humanEvolutionChapterDescription='What fossils, footsteps, archaeological sites and genomes tell us about the branching history of humans.';
const source=new URL('../editorial-drafts/evolution/08-human-evolution/',import.meta.url);
const prefix='/assets/study/unit09/chapter08/';
const media=JSON.parse(readFileSync(new URL('responsive-media.json',source),'utf8'));
const diagrams=[
 ['living-hominoid-relationships.svg',1040,530,'Cladogram of living apes. The genus Pan, including chimpanzees and bonobos, is more closely related to humans than any other living genus.','The tips are living groups. The shared ancestor marked in orange is not a modern chimpanzee or bonobo. Read the order of the branch points, not the lengths of the branches.'],
 ['hominins-around-two-million-years.svg',1040,478,'A dated Malapa fossil occurrence and the Drimolen fossil-bearing interval overlap near two million years ago. The labels identify three groups with distinct specimens.','The timeline compares selected finds around two million years ago. The Malapa estimate is based on [dating associated deposits](https://pubmed.ncbi.nlm.nih.gov/21903808/). The two horizontal bars use the same Drimolen deposit age interval; they are not measured lifespans.'],
 ['denisova-eleven-parentage.svg',1040,460,'A Neanderthal mother and a Denisovan father had one child, Denisova 11, whose nuclear DNA records both parents.','DNA from one bone fragment identifies both biological parents of Denisova 11. Evidence of one family establishes that the populations interbred, not how common interbreeding was.'],
 ['estimating-early-sapiens-ages.svg',1040,455,'An age estimated from artifacts in the Jebel Irhoud fossil deposits is compared with the age of younger volcanic ash overlying the Omo Kibish fossil layer.','At Jebel Irhoud, dated artifacts provide an estimate for the fossil-bearing context. At Omo Kibish, ash above the fossil layer provides a minimum age. Schematic layers are not to scale.'],
];
const documentary=[
 ['laetoli-site-s','Field photograph of Laetoli Site S showing four consecutive impressions from the same trackway in the exposed sediment.',
 'Four consecutive tracks across the southern part of the Site S trackway. Natural fractures and other marks run through the same surface. [Masao and colleagues, eLife, figure 7](https://doi.org/10.7554/eLife.19568.012), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).'],
 ['laetoli-l8-depth','Elevation model of the Laetoli L8 trackway, with close-ups of four tracks, elevation colours and millimetre scale.',
 'The same impressions in an elevation model made from photographs. Blue marks lower surfaces; the close-up contour lines are spaced at 2 mm in height. This is measured topography, not a reconstruction of the person who left the prints. [Masao and colleagues, eLife, figure 4](https://doi.org/10.7554/eLife.19568.009), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).'],
 ['taung-cast-descouens','Side view of the Taung Child cast with the face, teeth and dark natural endocast represented.',
  'Cast of the Taung Child, the juvenile specimen used to name *Australopithecus africanus*. The darker area behind the face represents the natural cast of the interior of the braincase. [Didier Descouens, Ditsong museum exhibit](https://commons.wikimedia.org/wiki/File:Australopithecus_africanus_-_Cast_of_taung_child.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).'],
 ['boisei-casts-durova','Museum display of Paranthropus boisei casts showing broad cheekbones, skull crest and broad chewing teeth.',
  'Casts of a *Paranthropus boisei* cranium and a separately discovered lower jaw. The broad cheek region and large chewing teeth are visible. They show adaptations for processing food, not which foods were eaten most often. [Durova, museum exhibit photograph](https://commons.wikimedia.org/wiki/File:Paranthropus_boisei_skull.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).'],
 ['dmanisi-skull-kober','Frontal view in the National Museum of Georgia display of Dmanisi cranium D4500 and mandible D2600.',
  'The labelled D4500 cranium and D2600 lower jaw, together called Skull 5 in the Dmanisi sample. [Kober, National Museum of Georgia display photograph](https://commons.wikimedia.org/wiki/File:Dmanisi_hominin_skull_D4500_and_mandible_D2600._National_Museum_of_Georgia.jpg), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).'],
];
function italics(text){
 return escape(text).replace(/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g,(_,strong,em)=>strong?'<strong>'+strong+'</strong>':'<em>'+em+'</em>');
}
function inline(text){
 const pattern=/\[([^\]\n]+)\]\((https:\/\/[^)\s]+)\)/g;
 let at=0,html='';
 for(const m of text.matchAll(pattern)){
  const u=new URL(m[2]);
  if(u.username||u.password)throw Error('Improper Human Evolution citation URL');
  html+=italics(text.slice(at,m.index))+'<a href="'+escape(u.href)+'">'+italics(m[1])+'</a>';
  at=m.index+m[0].length;
 }
 return html+italics(text.slice(at));
}
function figure(src,master,width,height,alt,caption,no,attributes=''){
 return '<figure class="u09a1-figure u09-origin-figure" data-human-evolution-figure="'+no+'"><img src="'+escape(src)+'"'+attributes+' width="'+width+'" height="'+height+'" loading="lazy" decoding="async" alt="'+escape(alt)+'"><figcaption>'+inline(caption)
 + ' <a class="u09-origin-enlarge" aria-label="Open full-size image '+no+'" href="'+escape(master)+'">Open full-size image</a></figcaption></figure>';
}
function draw(i,number){
 const [name,w,h,alt,cap]=diagrams[i],url=prefix+name;
 return figure(url,url,w,h,alt,cap,number);
}
function photo(i,number,paired=false){
 const [name,alt,cap]=documentary[i],{small,large,url,width,height}=media[name];
 const sizes=paired?'(max-width: 700px) 90vw, 480px':'(max-width: 700px) 90vw, 760px';
 return figure(small,url,width,height,alt,cap+' Display image resized; original available at full size.',number,' srcset="'+escape(small)+' 640w, '+escape(large)+' 1280w" sizes="'+sizes+'"');
}
function pair(label,a,b){
 return '<div class="u09-human-pair" role="group" aria-label="'+escape(label)+'">'+a+b+'</div>';
}
export function unit09HumanEvolutionChapter(study,next){
 let fig=0;
 const sections=Array.from({length:6},(_,i)=>{
  const n=i+1,id='human-evolution-'+n;
  const [,number,title,body]=readFileSync(new URL('0'+n+'.md',source),'utf8').trim().match(/^# (8\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(number!=='8.'+n)throw Error('Invalid Human Evolution section order');
  let p=0,placed=false;
  const html=body.trim().split(/\n\s*\n/).map(s=>{
   if(/^#{2,3} /.test(s))return '<h3>'+inline(s.replace(/^#+ /,''))+'</h3>';
   if(n<=5){
    if(s==='{{figure}}'){
     if(placed)throw Error('Duplicate Human Evolution figure marker');
     placed=true;
     if(n===1)return draw(0,++fig);
     if(n===2)return pair('Compare the Laetoli field photograph and measured elevation',photo(0,++fig,true),photo(1,++fig,true));
     if(n===3)return pair('Compare two australopith museum casts',photo(2,++fig,true),photo(3,++fig,true))+draw(1,++fig);
     if(n===4)return photo(4,++fig);
     return draw(2,++fig);
    }
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed Human Evolution table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed Human Evolution list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
    return '<p>'+inline(s.replaceAll('\n',' '))+'</p>';
   }
   p++;
   const extra=n===6&&p===2?draw(3,++fig):'';
   return '<p>'+inline(s.replaceAll('\n',' '))+'</p>'+extra;
  }).join('\n');
  if(n<=5&&!placed)throw Error('Missing Human Evolution figure marker');
  return {id,number,title,html};
 });
 if(fig!==9)throw Error('A Human Evolution figure placement is missing');
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-human-evolution="1">'
 +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
 +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.number+'</span> '+escape(s.title)+'</a></li>').join('')
 +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.number+' '+escape(s.title)+'</h2>'+s.html+'</section>').join('')
 +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'a7/">Previous: Coevolution and Evolutionary Arms Races</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(next?'<a href="'+escape(next)+'">Next: Principles and Methods of Taxonomy</a>':'')+'</nav></article>';
}
export const unit09HumanEvolutionAssets=()=>diagrams.map(([name])=>({path:prefix.slice(1)+name,bytes:readFileSync(new URL('figures/'+name,source))}));
