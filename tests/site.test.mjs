import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';
import {searchCatalog,sanitiseLearning,frapValues} from '../js/model.mjs';
import {catalog} from '../data/catalog.mjs';
const root=new URL('../dist/',import.meta.url);
async function allFiles(directory){const entries=await readdir(directory,{withFileTypes:true});return (await Promise.all(entries.map(async e=>e.isDirectory()?allFiles(new URL(e.name+'/',directory)):[new URL(e.name,directory)]))).flat();}
test('intent and depth filters never leak results between pillars',()=>{
 assert.deepEqual(searchCatalog(catalog,{query:'FRAP',mode:'academics'}).map(i=>i.id),['membrane-academic']);
 assert.deepEqual(searchCatalog(catalog,{query:'membrane',mode:'exams',scope:'upessc'}).map(i=>i.id),['membrane-exam']);
 assert.equal(searchCatalog(catalog,{query:'membrane',mode:'academics',scope:'foundation'}).length,0);
 assert.equal(searchCatalog(catalog,{query:'no-such-topic',mode:'explore'}).length,0);
});
test('mobile fraction uses the post-bleach baseline, with bounded values',()=>{
 const result=frapValues(70,3);assert.equal(result.plateau,76);assert.equal((result.plateau-result.after)/(result.before-result.after),.7);
 assert.equal(frapValues(100,3).plateau,100);assert.equal(frapValues(20,3).plateau,36);assert.equal(frapValues(-100,3).plateau,20);
});
test('untrusted saved data cannot add arbitrary concept IDs or duplicate progress',()=>{
 const value=sanitiseLearning({bookmarks:['cell-membrane','<script>','cell-membrane'],completed:'yes',recent:'https://attacker.invalid'});
 assert.deepEqual(value,{version:1,bookmarks:['cell-membrane'],completed:[],recent:null});
});
test('all generated pages have working local links, assets and fragment targets',async()=>{
 const files=await allFiles(root);const html=new Map();
 for(const f of files)if(f.pathname.endsWith('.html'))html.set(f.pathname,await readFile(f,'utf8'));
 assert.ok(html.size>=20);
 const failures=[];
 for(const [filename,content] of html){
  // The standalone mock player uses hash routes and dynamic print markup.
  // Its dedicated test validates the complete app, source bank and navigation.
  if(filename.endsWith('/exams/english-practice/index.html'))continue;
  assert.match(content,/<html lang="en">/);assert.match(content,/<meta name="viewport"/);assert.match(content,/<main id="main"/);
  assert.equal((content.match(/<h1[\s>]/g)||[]).length,1,filename+' must have one H1');
  for(const m of content.matchAll(/(?:href|src)="([^"]+)"/g)){
   const raw=m[1];if(!raw.startsWith('/')&&!raw.startsWith('#'))continue;
   const url=new URL(raw,'https://test.invalid'+filename.split('/dist')[1]);
   let target=path.join(root.pathname,decodeURIComponent(url.pathname));
   if(url.pathname.endsWith('/'))target=path.join(target,'index.html');
   try{await stat(target);}catch{failures.push(filename+' → '+raw);continue;}
   if(url.hash&&target.endsWith('.html')){const dest=html.get(target)||await readFile(target,'utf8');if(!dest.includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'))failures.push(filename+' → missing anchor '+raw);}
  }
 }
 assert.deepEqual(failures,[]);
});
test('homepage links to four focused priorities and shared general resources',async()=>{
 const h=await readFile(new URL('index.html',root),'utf8');
 for(const route of ['/exams/csir-net/life-sciences/','/exams/general/','/explore/'])assert.ok(h.includes('href="'+route+'"'),route);
 for(const route of ['/subjects/general-kannada/','/exams/general/study/'])assert.ok(!h.includes('href="'+route+'"'),route);
 const languages=await readFile(new URL('exams/general/study/languages/index.html',root),'utf8');
 assert.ok(languages.includes('href="/subjects/general-kannada/"'));
 const study=await readFile(new URL('exams/general/study/index.html',root),'utf8');
 assert.ok(study.includes('href="/exams/general/study/languages/"'));
 const general=await readFile(new URL('exams/general/index.html',root),'utf8');
 for(const route of ['/exams/general/central/ssc/','/exams/general/state/','/exams/general/study/'])assert.ok(general.includes('href="'+route+'"'),route);
 assert.doesNotMatch(general,/href="\/exams\/general\/central\/(banking|railways|upsc)\//);
 const awareness=await readFile(new URL('exams/general/study/general-awareness/index.html',root),'utf8');
 assert.match(awareness,/href="\/subjects\/state-gk\/"/);
});

test('sitemap contains active readable routes and excludes local recovery',async()=>{
 const sitemap=await readFile(new URL('sitemap.xml',root),'utf8');
 const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]));
 assert.ok(urls.some(u=>u.pathname.startsWith('/exams/csir-net/')));
 for(const u of urls){assert.doesNotMatch(u.pathname,/^\/(academics|account|saved)\//);assert.doesNotMatch(u.pathname,/^\/exams\/(gate-|neet|cuet|upessc)/);const html=await readFile(new URL('.'+u.pathname+'index.html',root),'utf8');assert.match(html,/<meta name="robots" content="index, follow">/);}
 const saved=await readFile(new URL('saved/index.html',root),'utf8');assert.match(saved,/<meta name="robots" content="noindex, follow">/);
});
