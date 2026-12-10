import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09TetrapodsAmniotesChapter,unit09TetrapodsAmniotesAssets} from '../components/unit09-tetrapods-amniotes-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09TetrapodsAmniotesChapter(hub);
test('tetrapods and amniotes reader covers six sections in sequence',()=>{
 assert.deepEqual([...html.matchAll(/id="tetrapods-amniotes-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for (const word of ['Acanthostega','amniotes','the amnion','crocodilians','Archaeopteryx','monotremes']) assert.ok(html.includes(word),word);
 assert.doesNotMatch(html,/\{\{|Working draft|—|--/);
});
test('tetrapods and amniotes reader provides five enlargeable, sourced figures',()=>{
 assert.equal((html.match(/Open full-size image</g)||[]).length,5);
 assert.equal((html.match(/480w, /g)||[]).length,3);
 for(const credit of ['Uajith','Mike Dickison','benjamint444','CC BY-SA 3.0','CC0']) assert.ok(html.includes(credit),credit);
 const figures=unit09TetrapodsAmniotesAssets();
 assert.equal(figures.length,2);
 for(const f of figures){
  assert.equal((f.bytes.toString().match(/BioSins\.com/g)||[]).length,20);
  assert.match(f.bytes.toString(),/opacity="\.10"/);
 }
});
test('mammal comparison uses a native accessible table',()=>{
 assert.match(html,/<caption>Comparing the three living mammal branches<\/caption>/);
 for(const name of ['Monotremes','Marsupials','Placental mammals']) assert.ok(html.includes('<th scope="row">'+name+'</th>'));
});
test('tetrapods and amniotes route and study navigation are reciprocal',()=>{
 const p=makePages(),index=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'g3/'),ch=p.find(x=>x.path===hub+'g4/');
 assert.equal(p.filter(x=>x.path===hub+'g4/').length,1);
 assert.ok(index.content.includes(hub+'g4/'));
 assert.ok(prior.content.includes(hub+'g4/'));
 assert.ok(ch.content.includes(hub+'g3/'));
});

test('the Unit 09 Study index links all 26 chapter routes, with no terminal placeholder',()=>{
 const p=makePages(),index=p.find(x=>x.path===hub);
 const routes=[...index.content.matchAll(/href="([^"]+\/study\/[a-g]\d+\/)"/g)].map(m=>m[1]);
 assert.equal(new Set(routes).size,26);
 const chapter=p.find(x=>x.path===hub+'g4/');
 assert.ok(chapter.content.includes('All Unit 09 chapters'));
 assert.doesNotMatch(chapter.content,/href="[^"]+\/study\/g5\//);
});

test('Sections 26.1 and 26.2 distinguish crown and stem tetrapods and amphibian development',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="tetrapods-amniotes-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [1,2]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol(?: type="a")? class="u09a1-teaching-list">/);}
 assert.match(part(1),/<th scope="row">Crown Tetrapoda<\/th>/);
 assert.match(part(1),/<strong>Mosaic evolution<\/strong>/);
 assert.match(part(2),/data-tetrapods-amniotes-figure="1"[\s\S]+<strong>Paedomorphosis<\/strong>/);
 for(const url of ['https://pmc.ncbi.nlm.nih.gov/articles/PMC6485594/','https://pmc.ncbi.nlm.nih.gov/articles/PMC7823230/'])assert.ok(html.includes(url));
});

test('Final four sections distinguish amniotic membranes, sauropsid ancestry, flight and mammal reproduction',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="tetrapods-amniotes-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [3,4,5,6]){
  assert.match(part(n),/<table>/);
  assert.match(part(n),/<strong>[^<]+<\/strong>/);
  assert.match(part(n),/<ol(?: type="a")? class="u09a1-teaching-list">/);
 }
 assert.match(part(3),/<strong>extraembryonic membranes<\/strong>[\s\S]+data-tetrapods-amniotes-figure="2"/);
 for(const name of ['Amnion','Chorion','Yolk sac','Allantois'])assert.ok(part(3).includes('<th scope="row">'+name+'</th>'));
 assert.match(part(4),/data-tetrapods-amniotes-figure="3"[\s\S]+<strong>paraphyletic group<\/strong>/);
 assert.match(part(5),/data-tetrapods-amniotes-figure="4"[\s\S]+<strong>convergent evolution<\/strong>/);
 assert.match(part(6),/data-tetrapods-amniotes-figure="5"[\s\S]+<caption>Comparing the three living mammal branches[\s\S]+Marsupials possess placentas/);
 for(const url of ['https://pmc.ncbi.nlm.nih.gov/articles/PMC3440978/','https://www.nature.com/articles/35065589','https://pmc.ncbi.nlm.nih.gov/articles/PMC8081666/','https://pmc.ncbi.nlm.nih.gov/articles/PMC5595433/'])assert.ok(html.includes(url));
});

test('Final Unit 09 release retains all 26 ordered study pages, their chapter sections and reciprocal navigation',()=>{
 const pages=makePages();
 const routes=['a1','a2','a3','a4','a5','a6','a7','a8','b1','c1','c2','c3','d1','d2','d3','e1','e2','f1','f2','f3','f4','f5','g1','g2','g3','g4'].map(x=>hub+x+'/');
 const index=pages.find(p=>p.path===hub);
 assert.ok(index);
 for(const [i,route] of routes.entries()){
  const matching=pages.filter(p=>p.path===route);
  assert.equal(matching.length,1,route);
  const page=matching[0];
  assert.ok(index.content.includes('href="'+route+'"'),route+' index link');
  assert.notEqual(page.indexable,false,route+' indexability');
  assert.notEqual(page.libraryHidden,true,route+' library visibility');
  const sections=[...page.content.matchAll(/<section class="u09a1-section" id="([^"]+)"/g)];
  assert.ok(sections.length>=6,route+' substantive section count');
  assert.equal(new Set(sections.map(x=>x[1])).size,sections.length,route+' unique section IDs');
  assert.ok(page.content.includes('aria-label="Chapter contents"'),route+' contents');
  for(const [,id] of sections)assert.ok(page.content.includes('href="#'+id+'"'),route+' section navigation '+id);
  if(i>0)assert.ok(page.content.includes('href="'+routes[i-1]+'"'),route+' previous chapter');
  if(i<routes.length-1)assert.ok(page.content.includes('href="'+routes[i+1]+'"'),route+' next chapter');
  assert.doesNotMatch(page.content,/\{\{[a-z-]+\}\}/,route+' unrendered figure marker');
 }
});
