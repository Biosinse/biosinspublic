// Read only the six checked prose files and an explicit set of figures.
import {readFileSync} from 'node:fs';
import {escape} from './ui.mjs';
import {biosinemaWithinUs} from './biosinema.mjs';

export const cellularChapterTitle = '2. Cellular Evolution and Multicellularity';
export const cellularChapterDescription = 'Early metabolism, the origin of organelles and the independent evolution of multicellular life.';
const directory = new URL('../editorial-drafts/evolution/02-cellular-evolution/', import.meta.url);
const assetRoot = '/assets/study/unit09/chapter02/';
const originals = [
  'metabolic-inputs.svg','photosynthesis-electron-route.svg','oxygen-source-sink.svg',
  'eukaryotic-ancestry.svg','mitochondrial-gradient.svg','plastid-nucleomorph.svg','multicellularity-routes.svg',
];
const photoHash = 'b0d7d5f14331aac2648cf8f951e168c160f6b8095bf351f5c64fe11ac599f925';
const photo = 'https://media.biosins.com/media/v1/' + photoHash + assetRoot + 'mike-kayser-wellcome-tem.jpg';
const thumbs=[
  'https://media.biosins.com/media/v1/b94ace003e01a4c4f5ab5b9e32b6be99cc95ade193bb1652d93e9fe8c064a67c'+assetRoot+'mike-kayser-wellcome-tem-960.webp',
  'https://media.biosins.com/media/v1/87e2092b8efafd08a90dce99d9beb11e6ed188b77a00d43840d4985ebf059bbf'+assetRoot+'mike-kayser-wellcome-tem-1600.webp'
];
const figures = new Map([
  [1,[['metabolic-inputs.svg',960,620,'Three independently classified inputs: biomass carbon, usable energy and electron source.','Carbon, energy and electrons describe different jobs. A cyanobacterial cell combines inorganic carbon, light energy and electrons drawn from water.']]],
  [2,[['photosynthesis-electron-route.svg',960,620,'Water donates electrons to photosystem II; the carrier chain transfers them to photosystem I, and then they reduce NADP⁺.','Two light-driven steps support electron transfer from water to NADP⁺. Proton movement contributes to ATP production by a different protein, ATP synthase.'],['oxygen-source-sink.svg',960,620,'Oxygen production and sinks with three geological landmarks between roughly 2.4 and 2.22 billion years ago.','Local oxygen production, atmospheric change and persistent oxygenation do not represent a single date.']]],
  [3,[['eukaryotic-ancestry.svg',960,620,'Archaeal relatives of information-processing genes and bacterial ancestry of mitochondria converge in the ancestry of eukaryotes.','The two signals help reconstruct where eukaryotic features came from, not the order in which each feature was acquired.']]],
  [4,[[photo,3534,2832,'Transmission electron micrograph of a mitochondrion with visible internal cristae, beside other cellular membranes.','A mitochondrion and neighbouring membranes in a frozen section. The close-set membranes within the mitochondrion are cristae. <a href="https://wellcomecollection.org/works/kr5ermzp">Mike Kayser, Wellcome Collection</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Reduced-size display; full-size image unmodified.'],['mitochondrial-gradient.svg',960,620,'Protons move from matrix to intermembrane space during electron transport and return through ATP synthase.','The respiratory chain builds the gradient; ATP synthase allows protons to return and makes ATP on the matrix side.']]],
  [5,[['plastid-nucleomorph.svg',960,620,'A two-membrane primary plastid compared with a four-membrane cryptophyte example, with the nucleomorph outside the inner pair.','The nucleomorph survives in the space outside the primary plastid envelope. This example does not establish a universal membrane count.']]],
  [6,[['multicellularity-routes.svg',960,620,'Clonal development by division and adhesion compared with aggregation of previously separate cells.','In clonal development cells remain attached following division; in aggregation separate cells come together.']]],
]);

function inline(line){
  const tokens=/<a href="(https:\/\/[^"\s]+)">([^<>]+)<\/a>|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
  let out='', last=0;
  for (const m of line.matchAll(tokens)){
    out += escape(line.slice(last,m.index));
    if(m[1]){
      const url=new URL(m[1]);
      if(url.username||url.password) throw Error('Invalid source URL in cellular chapter');
      out += '<a href="'+escape(url.href)+'">'+escape(m[2])+'</a>';
    } else if(m[3]) out += '<strong>'+escape(m[3])+'</strong>';
    else out += '<em>'+escape(m[4])+'</em>';
    last=m.index+m[0].length;
  }
  return out+escape(line.slice(last));
}
function figure([file,w,h,alt,caption],index){
  if (!originals.includes(file) && file!==photo) throw Error('Unregistered figure');
  const src=escape(file===photo?photo:assetRoot+file);
  const display=file===photo?escape(thumbs[0]):src;
  const responsive=file===photo?' srcset="'+escape(thumbs[0])+' 960w, '+escape(thumbs[1])+' 1600w" sizes="(max-width: 750px) 90vw, 740px"':'';
  return '<figure class="u09a1-figure u09-origin-figure" data-cellular-figure="'+index+'"><img src="'+display+'"'+responsive+' width="'+w+'" height="'+h+'" alt="'+escape(alt)+'" loading="lazy" decoding="async">'
    +'<figcaption>'+inline(caption)+' <a class="u09-origin-enlarge" href="'+src+'" aria-label="Open full-size image '+index+'">Open full-size image</a></figcaption></figure>';
}
const legacyAnchors = [[2],[3],[1,4,5,10],[6,9],[7,8],[]];
function readContent(){
  let visual=0;
  return Array.from({length:6},(_,index)=>{
    const n=index+1,id='cellular-'+n;
    const md=readFileSync(new URL('0'+n+'.md',directory),'utf8').trim();
    const [,num,title,body]=md.match(/^# (2\.\d+) (.+)\n([\s\S]+)$/)||[];
    if(num!=='2.'+n) throw Error('Out-of-order cellular chapter section');
    const placed=new Set();
    const html=body.trim().split(/\n\s*\n/).map(block=>{
      if (/^#{2,3} /.test(block)) return '<h3>'+inline(block.replace(/^#+ /,''))+'</h3>';
        const marker=block.match(/^\{\{figure-(\d+)\}\}$/);
        if(marker){const f=figures.get(n)[Number(marker[1])-1];if(!f||placed.has(marker[1]))throw Error('Unknown or repeated cellular figure marker');placed.add(marker[1]);return figure(f,++visual);}
        if(block.startsWith('|')){
          const [header,separator,...rows]=block.split('\n').map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
          if(!separator.every(x=>/^:?-+:?$/.test(x))||!rows.every(x=>x.length===header.length))throw Error('Malformed cellular table');
          return '<div class="u09a1-table"><table><thead><tr>'+header.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,i)=>i===0?'<th scope="row">'+inline(x)+'</th>':'<td>'+inline(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
        }
        if(/^(?:- |\d+\. |[a-z]\. )/.test(block)){
          const letters=/^[a-z]\. /.test(block), ordered=letters||/^\d+\. /.test(block), tag=ordered?'ol':'ul', marker=letters?/^[a-z]\. /:ordered?/^\d+\. /:/^- /;
          const lines=block.split('\n');if(!lines.every(l=>marker.test(l)))throw Error('Malformed cellular list');
          return '<'+tag+(letters?' type="a"':'')+' class="u09a1-teaching-list">'+lines.map(l=>'<li>'+inline(l.replace(marker,''))+'</li>').join('')+'</'+tag+'>';
        }
        return '<p>'+inline(block.replaceAll('\n',' '))+'</p>';

    }).join('\n');
    if(placed.size!==figures.get(n).length)throw Error('Missing cellular figure');
    return {id,title,num,html,aliases:legacyAnchors[index]};
  });
}
export const unit09CellularAssets=()=>originals.map(file=>({path:assetRoot.slice(1)+file,bytes:readFileSync(new URL('figures/'+file,directory))}));
export function unit09CellularChapter(study,nextChapter){
  const content=readContent();
  return '<article class="u09a1-reader u09-textbook u09-origin" data-unit09-cellular="1">'
    +'<nav class="u09-origin-contents" aria-label="Chapter contents"><h2>Chapter contents</h2><ol>'
    +content.map(({title,id,num})=>'<li><a href="#'+id+'"><span class="u09-origin-number">'+num+'</span> '+escape(title)+'</a></li>').join('')
    +'</ol></nav>'
    +content.map(({title,id,num,html,aliases})=>'<section class="u09a1-section" id="'+id+'" aria-labelledby="'+id+'-title">'+aliases.map(n=>'<span class="u09-legacy-anchor" id="a2-'+n+'" aria-hidden="true"></span>').join('')+'<h2 id="'+id+'-title">'+num+' '+escape(title)+'</h2>'+html+(id==='cellular-4'?'<p><a class="text-link" href="'+biosinemaWithinUs+'">Watch on BioSinema: Within Us — The origin of mitochondria (3 min)</a></p>':'')+'</section>').join('')
    +'<nav class="study-pager" aria-label="Chapter navigation"><a href="'+escape(study)+'a1/">Previous: Origin of Life</a><a href="'+escape(study)+'">All Unit 09 chapters</a>'+(nextChapter?'<a href="'+escape(nextChapter)+'">Next: Mechanisms of Evolution</a>':'')+'</nav></article>';
}
