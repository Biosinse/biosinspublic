// The route is wired only after the complete Chapter 3 editorial and media audit.
import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';

export const mechanismsChapterTitle='3. Mechanisms of Evolution';
export const mechanismsChapterDescription='Natural selection, genetic drift, gene flow and mutation, with worked population-genetics examples.';
const dir=new URL('../editorial-drafts/evolution/03-mechanisms-of-evolution/',import.meta.url);
const prefix='/assets/study/unit09/chapter03/';
const photo='https://media.biosins.com/media/v1/49137255dc99de2424401578cf6926e3451ff4bca068a436fc520f6957a2929c'+prefix+'florida-panther-fws.jpg';
const thumbs=[
 'https://media.biosins.com/media/v1/c2dbf9c3f40ef96d47828d0871132b2427a04cfd24db06950814d494a5dad06d'+prefix+'florida-panther-fws-960.webp',
 'https://media.biosins.com/media/v1/9dc6eb914ffdea226a23494e48c44aedfd56d470c115ed04887a31ca5547d08c'+prefix+'florida-panther-fws-1600.webp'
];
const visuals=[
 ['gametes-and-genotypes.svg','The four possible gamete pairs yield genotype probabilities 0.36 AA, 0.48 Aa and 0.16 aa.','The heterozygote probability combines the two ways to draw one of each allele. The values are expectations, not a sample of real offspring.'],
 ['selection-fitness-patterns.svg','Conceptual trait-versus-fitness curves favouring one end, the middle, or both ends of the trait range.','The curves describe fitness at each trait value. They do not show how many individuals have those trait values.'],
 ['genetic-drift-simulations.svg','Five simulated frequency trajectories for 25 diploid individuals and five for 250, from the same start over 25 generations.','In this neutral-sampling illustration the smaller populations show wider fluctuations. These are simulated trajectories, not data from fruit flies or another natural population.'],
 ['gene-flow-weighted-mixing.svg','A weighted contribution from two gene pools changes the local A frequency from 0.20 to 0.26.','The incoming source supplies 10% of the allele copies in the resulting pool, not necessarily 10% of the individuals observed.'],
 ['opposing-mutation-rates.svg','Two arrows distinguish a fraction u of A copies changing to a from a fraction v of a copies changing to A.','Subtract copies of A lost to forward mutation and add the copies gained through reverse mutation.'],
 [photo,'A Florida panther resting among plants and leaves.','Florida panther. This documentary photograph illustrates the population discussed, not a particular animal’s ancestry. <a href="https://www.fws.gov/media/fl-panther">Larry Richardson / U.S. Fish and Wildlife Service</a>, public domain. Reduced-size display; full-size source is unmodified.'],
];
function readInline(s){
 const tokens=/<a href="(https:\/\/[^"\s]+)">([^<>]+)<\/a>|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
 let at=0,out='';
 for(const m of s.matchAll(tokens)){
   out+=escape(s.slice(at,m.index));
   if(m[1]){
     const url=new URL(m[1]); if(url.username||url.password)throw Error('Rejected reference URL');
     out+='<a href="'+escape(url.href)+'">'+escape(m[2])+'</a>';
   }else if(m[3])out+='<strong>'+escape(m[3])+'</strong>';
   else out+='<em>'+escape(m[4])+'</em>';
   at=m.index+m[0].length;
 }
 return out+escape(s.slice(at));
}
function fig(index){
 const [asset,alt,caption]=visuals[index];
 const isPhoto=asset===photo,src=escape(isPhoto?photo:prefix+asset),w=isPhoto?3372:960,h=isPhoto?2102:620;
 const display=isPhoto?escape(thumbs[0]):src;
 const response=isPhoto?' srcset="'+escape(thumbs[0])+' 960w, '+escape(thumbs[1])+' 1600w" sizes="(max-width: 750px) 90vw, 740px"':'';
 return '<figure class="u09a1-figure u09-origin-figure" data-mechanisms-figure="'+(index+1)+'"><img src="'+display+'"'+response+' width="'+w+'" height="'+h+'" alt="'+escape(alt)+'" loading="lazy" decoding="async"><figcaption>'
  +readInline(caption)+' <a class="u09-origin-enlarge" href="'+src+'" aria-label="Open full-size image '+(index+1)+'">Open full-size image</a></figcaption></figure>';
}
function counts(){
 return '<div class="u09a1-table"><table><caption>Two example samples of 100 diploid individuals</caption><thead><tr><th scope="col">Sample</th><th scope="col">AA</th><th scope="col">Aa</th><th scope="col">aa</th><th scope="col">A copies</th><th scope="col">A frequency</th></tr></thead><tbody>'
  +'<tr><th scope="row">First</th><td>50</td><td>20</td><td>30</td><td>120 / 200</td><td>0.60</td></tr><tr><th scope="row">Second</th><td>36</td><td>48</td><td>16</td><td>120 / 200</td><td>0.60</td></tr></tbody></table></div>';
}
const figureAfter=[4,4,2,2,4,4];
export function unit09MechanismsChapter(study,nextChapter){
 const sections=visuals.map((_,i)=>{
  const n=i+1,id='mechanisms-'+n;
  const raw=readFileSync(new URL('0'+n+'.md',dir),'utf8').trim();
  const [,number,title,body]=raw.match(/^# (3\.\d+) (.+)\n([\s\S]+)$/)||[];
  if(number!=='3.'+n)throw Error('Incorrect Chapter 3 section order');
  let paragraphs=0, placedFigure=false, placedCounts=false;
  const content=body.trim().split(/\n\s*\n/).map(s=>{
    if(/^#{2,3} /.test(s))return '<h3>'+readInline(s.replace(/^#+ /,''))+'</h3>';
    if(n<=5){
      if(s==='{{figure}}'){if(placedFigure)throw Error('Repeated mechanisms figure');placedFigure=true;return fig(i);}
      if(s==='{{counts}}'){if(n!==1||placedCounts)throw Error('Invalid count-table placement');placedCounts=true;return counts();}
      if(s.startsWith('|')){
        const [header,separator,...rows]=s.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
        if(!separator||separator.length!==header.length||!separator.every(x=>/^:?-+:?$/.test(x))||!rows.length||!rows.every(x=>x.length===header.length))throw Error('Malformed mechanisms table');
        return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+readInline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,j)=>j===0?'<th scope="row">'+readInline(x)+'</th>':'<td>'+readInline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      }
      if(/^(?:- |\d+\. |[a-z]\. )/.test(s)){
        const letters=/^[a-z]\. /.test(s),ordered=letters||/^\d+\. /.test(s),tag=ordered?'ol':'ul',marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
        const lines=s.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed mechanisms list');
        return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+readInline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
      }
      return '<p>'+readInline(s.replaceAll('\n',' '))+'</p>';
    }
    paragraphs++;
    return '<p>'+readInline(s.replaceAll('\n',' '))+'</p>'+(paragraphs===figureAfter[i]?fig(i):'');
  }).join('\n');
  if(n<=5&&(!placedFigure||(n===1&&!placedCounts)))throw Error('Missing mechanisms illustration or example table');
  return {n,id,title,number,content};
 });
 return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-mechanisms="1"><nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
  +sections.map(s=>'<li><a href="#'+s.id+'"><span class="u09-origin-number">'+s.number+'</span> '+escape(s.title)+'</a></li>').join('')
  +'</ol></nav>'+sections.map(s=>'<section class="u09a1-section" id="'+s.id+'" aria-labelledby="'+s.id+'-title"><h2 id="'+s.id+'-title">'+s.number+' '+escape(s.title)+'</h2>'+s.content+'</section>').join('')
  +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'a2/">Previous: Cellular Evolution and Multicellularity</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(nextChapter?'<a href="'+escape(nextChapter)+'">Next: Speciation</a>':'')+'</nav></article>';
}
export const unit09MechanismsAssets=()=>visuals.slice(0,5).map(([file])=>({path:prefix.slice(1)+file,bytes:readFileSync(new URL('figures/'+file,dir))}));
