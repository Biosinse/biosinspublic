// Production-only delivery optimization. Source artwork and scientific plates stay untouched.
import sharp from 'sharp';
import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../dist');
const out=path.join(root,'media-optimized');
await mkdir(out,{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex');
const eligible=/^assets\/(?:home-artwork-|biosins-|artwork-)[a-z0-9-]+\.(?:png|webp|jpg|jpeg)$/i;
const remote=/^https:\/\/media\.biosins\.com\/media\/v1\/([a-f0-9]{64})\/(assets\/[a-z0-9./_-]+)$/i;
const hero='/assets/home-artwork-01-option-3.webp';
const fullSizeOnly=new Set(['/assets/home-artwork-02-dna-aquatic.png','/assets/home-artwork-03-appointment-order.webp']);
async function walk(dir){const result=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory()){if(!['assets','media-optimized','data','js'].includes(e.name))result.push(...await walk(p));}else if(/\.(html|css)$/.test(e.name))result.push(p);}return result;}
const files=await walk(root),sources=new Set(),cssSources=new Set();
for(const f of files){const text=await readFile(f,'utf8');const urls= f.endsWith('.css')?[...text.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g)].map(m=>m[1]):[...text.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)].map(m=>m[1]);
 for(const url of urls){const m=remote.exec(url);if(!eligible.test(m?m[2]:url.slice(1))||(!m&&!url.startsWith('/assets/')))continue;sources.add(url);if(f.endsWith('.css'))cssSources.add(url);}
}
const report={version:1,qualityPolicy:'Decoded RGB PSNR >= 40 dB on white and black; exact decoded alpha; at least 15% full-size byte savings. Original retained if any condition fails.',images:[],skipped:[]};
async function load(url){const m=remote.exec(url);const name=m?m[2]:url.slice(1);let data;
 try{data=await readFile(path.join(root,name));}catch(e){if(e.code!=='ENOENT'||!m)throw e;}
 if(m&&(!data||hash(data)!==m[1])){
  const res=await fetch(url,{signal:AbortSignal.timeout(15000),redirect:'error'});
  if(!res.ok)throw Error('Public original unavailable: '+res.status);
  data=Buffer.from(await res.arrayBuffer());
 }
 if(m&&hash(data)!==m[1])throw Error('Public original SHA-256 mismatch');
 return {data,name};
}
async function pixels(b){return sharp(b).toColourspace('srgb').ensureAlpha().raw().toBuffer({resolveWithObject:true});}
async function compare(ref,encoded){
 const p=await pixels(encoded),a=ref.data,b=p.data;if(ref.info.width!==p.info.width||ref.info.height!==p.info.height||a.length!==b.length)return {psnr:0,alpha:false};
 let dark=0,light=0,alpha=true;
 for(let i=0;i<a.length;i+=4){if(a[i+3]!==b[i+3])alpha=false;const aa=a[i+3]/255,ba=b[i+3]/255;for(let j=0;j<3;j++){const x=a[i+j]*aa-b[i+j]*ba;dark+=x*x;const y=x+255*(ba-aa);light+=y*y;}}
 const mse=Math.max(dark,light)/(a.length/4*3);return {psnr:mse?10*Math.log10(65025/mse):99,alpha};
}
async function encode(input,format,maxBytes){
 const ref=await pixels(input);
 const settings=format==='webp'?[90,95,98,99]:[65,75,85,95];
 for(const quality of settings){
  const pipe=sharp(input).toColourspace('srgb');
  const data=await (format==='webp'?pipe.webp({quality,alphaQuality:100,smartSubsample:true,effort:5}):pipe.avif({quality,chromaSubsampling:'4:4:4',effort:4})).toBuffer();
  if(data.length>maxBytes)continue;
  const q=await compare(ref,data);if(!q.alpha||q.psnr<40)continue;
  const url='/media-optimized/'+hash(data)+'.'+format;await writeFile(path.join(root,url.slice(1)),data);
  return {url,bytes:data.length,width:ref.info.width,height:ref.info.height,psnr:Math.round(q.psnr*100)/100,alphaExact:q.alpha,format,quality};
 }
 return null;
}
const mappings=new Map();
for(const source of sources){
 try{
  const {data}=await load(source);const meta=await sharp(data).metadata();
  if(!meta.width||!meta.height||meta.pages>1||data.length<130*1024){report.skipped.push({source,reason:'Already small or unsupported'});continue;}
  // Preserve intrinsic dimensions. Only the responsive hero gets alternative display widths.
  const primary=await encode(data,'webp',Math.floor(data.length*.85));
  if(!primary){report.skipped.push({source,reason:'No full-size variant meets both quality and size gates'});continue;}
  const entry={source,originalBytes:data.length,originalSha256:hash(data),primary,webp:[primary],avif:[]};
  if(source===hero&&!cssSources.has(source)&&!fullSizeOnly.has(source)){
   for(const width of [960,1280]){if(width>=meta.width)continue;const ref=await sharp(data).resize({width,withoutEnlargement:true}).png().toBuffer();const v=await encode(ref,'webp',primary.bytes*.85);if(v)entry.webp.push(v);}
   for(const width of [...new Set(entry.webp.map(v=>v.width))]){
    const ref=width===meta.width?data:await sharp(data).resize({width,withoutEnlargement:true}).png().toBuffer();
    const webp=entry.webp.find(v=>v.width===width);
    const v=await encode(ref,'avif',webp.bytes*.9);if(v)entry.avif.push(v);
   }
   // Only advertise AVIF when the complete responsive size set passes.
   if(entry.avif.length!==entry.webp.length)entry.avif=[];
  }
  entry.webp.sort((a,b)=>a.width-b.width);entry.avif.sort((a,b)=>a.width-b.width);
  mappings.set(source,entry);report.images.push(entry);
 }catch(error){report.skipped.push({source,reason:String(error.message||error)});}
}
const sizes='(max-width: 580px) 780px, 100vw';
const srcset=variants=>variants.map(v=>v.url+' '+v.width+'w').join(', ');
function attrs(tag,name,value){return new RegExp('\\s'+name+'="[^"]*"','i').test(tag)?tag.replace(new RegExp('\\s'+name+'="[^"]*"','i'),' '+name+'="'+value+'"'):tag.replace(/\s*\/?>$/,' '+name+'="'+value+'">');}
for(const f of files){
 const original=await readFile(f,'utf8');let changed=original;
 if(f.endsWith('.css')){
  changed=changed.replace(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g,(all,url)=>mappings.has(url)?'url("'+mappings.get(url).primary.url+'")':all);
  if(f.replaceAll('\\','/').endsWith('/home-studio.css'))changed+='\n/* Keep the approved full-bleed hero layout with AVIF fallback. */\n.studio-hero-art>picture{display:contents}\n';
 }else{
  changed=changed.replace(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/gi,(tag,source)=>{
   const e=mappings.get(source);if(!e)return tag;
   // Do not modify download/enlarge links or any scientific illustration.
   let img=attrs(tag,'src',e.primary.url);
   if(!/\swidth=/.test(img))img=attrs(img,'width',e.primary.width);
   if(!/\sheight=/.test(img))img=attrs(img,'height',e.primary.height);
   img=attrs(img,'decoding','async');
   if(source===hero){
    img=attrs(img,'loading','eager');img=attrs(img,'fetchpriority','high');
    if(e.webp.length>1){img=attrs(img,'srcset',srcset(e.webp));img=attrs(img,'sizes',sizes);}
    if(e.avif.length)return '<picture><source type="image/avif" srcset="'+srcset(e.avif)+'" sizes="'+sizes+'">'+img+'</picture>';
   }
   return img;
  });
  if(mappings.has(hero)){
   const e=mappings.get(hero);
   const preloadTag=e.avif.length
    ?'<link rel="preload" as="image" type="image/avif" imagesrcset="'+srcset(e.avif)+'" imagesizes="'+sizes+'" fetchpriority="high">'
    :(e.webp.length>1?'<link rel="preload" as="image" type="image/webp" imagesrcset="'+srcset(e.webp)+'" imagesizes="'+sizes+'" fetchpriority="high">':'<link rel="preload" as="image" href="'+e.primary.url+'" fetchpriority="high">');
   changed=changed.replace('<link rel="preload" as="image" href="'+hero+'" fetchpriority="high">',preloadTag);
  }
 }
 if(changed!==original)await writeFile(f,changed);
}
report.homepage=report.images.filter(e=>e.source.startsWith('/assets/home-artwork-')).map(e=>({source:e.source,before:e.originalBytes,after:e.primary.bytes}));
const h=report.homepage.reduce((s,e)=>({before:s.before+e.before,after:s.after+e.after}),{before:0,after:0});
report.homepageOptimizedSubset=h;report.optimizedFullSizeBytes=report.images.reduce((s,e)=>s+e.primary.bytes,0);report.originalFullSizeBytes=report.images.reduce((s,e)=>s+e.originalBytes,0);
await writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify({optimized:report.images.length,skipped:report.skipped.length,homepage:report.homepage,originalBytes:report.originalFullSizeBytes,optimizedBytes:report.optimizedFullSizeBytes},null,2));
// Deployment must not silently claim success while the major homepage images are unchanged.
for(const required of [hero,'/assets/home-artwork-02-dna-aquatic.png'])if(!mappings.has(required))throw Error('Homepage quality/size gate did not pass: '+required+'; see report.json');
