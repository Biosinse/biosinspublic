import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09CoevolutionChapter,unit09CoevolutionAssets} from '../components/unit09-coevolution-chapter.mjs';
const study='/exams/csir-net/life-sciences/unit-09/study/';
const h=unit09CoevolutionChapter(study);
test('six sections teach feedback, mutualism and warning signals with securely credited images',()=>{
 assert.deepEqual([...h.matchAll(/<section [^>]+id="coevolution-(\d+)"/g)].map(x=>+x[1]),[1,2,3,4,5,6]);
 assert.equal((h.match(/<figure /g)||[]).length,8);
 assert.equal((h.match(/Open full-size image \d+"/g)||[]).length,8);
 assert.equal((h.match(/srcset=/g)||[]).length,3);
 assert.match(h,/aria-label="Compare crossbill and lodgepole cone"/);
 for(const t of ['Dave Menke','Robert Klinger','Quinten Wiegersma','licenses/by/4.0/','not shown pollinating','not measured trajectories'])assert.ok(h.includes(t),t);
 assert.doesNotMatch(h,/editorial-drafts|Working draft|Editorial note|—|--/);
});
test('five original figures have descriptions and 15 subtle bottom-layer marks',()=>{
 const a=unit09CoevolutionAssets();assert.equal(a.length,5);
 for(const {path,bytes} of a){
  const svg=bytes.toString('utf-8'),m=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal((m?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,path);
  assert.match(svg,/<title[^>]*>[^<]+<\/title><desc[^>]*>[^<]+<\/desc>/);
  assert.ok(h.includes('/'+path));
 }
});
test('Chapter 7 is indexable and links to Chapter 6 through stable Study routes',()=>{
 const p=makePages(),hub=p.find(x=>x.path===study),prev=p.find(x=>x.path===study+'a6/'),cur=p.find(x=>x.path===study+'a7/');
 assert.equal(p.filter(x=>x.path===study+'a7/').length,1);
 assert.ok(hub.content.includes(study+'a7/'));assert.ok(prev.content.includes(study+'a7/'));
 assert.ok(cur.content.includes(study+'a6/'));assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Coevolution 7.1 distinguishes reciprocity and keeps the original figure beside the mechanism',()=>{
 const part=h.match(/<section[^>]+id="coevolution-1"[\s\S]*?<\/section>/)?.[0]||'';
 assert.match(part,/<strong>Coevolution<\/strong>/);
 assert.match(part,/<table>[\s\S]+<ol class="u09a1-teaching-list">[\s\S]+<\/ol>\s*<figure[^>]+data-coevolution-figure="1"/);
 assert.match(part,/<ul class="u09a1-teaching-list">/);
 assert.doesNotMatch(part,/\{\{|\*\*/);
});

test('Coevolution 7.2 to 7.6 keep original media while distinguishing ecological mechanisms',()=>{
 const part=n=>h.match(new RegExp('<section[^>]+id="coevolution-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [crossbill,yucca,mosaic,cycle,mimic]=[2,3,4,5,6].map(part);
 for(const s of [crossbill,yucca,mosaic,cycle,mimic]){
  assert.match(s,/<strong>/);
  assert.match(s,/<table>/);
  assert.doesNotMatch(s,/\{\{|\*\*/);
 }
 assert.match(crossbill,/Compare crossbill and lodgepole cone[\s\S]+data-coevolution-figure="2"[\s\S]+data-coevolution-figure="3"/);
 assert.match(yucca,/data-coevolution-figure="4"[\s\S]+data-coevolution-figure="5"/);
 assert.match(mosaic,/<\/table><\/div>\s*<figure[^>]+data-coevolution-figure="6"/);
 assert.match(cycle,/<\/ol>\s*<figure[^>]+data-coevolution-figure="7"/);
 assert.match(mimic,/<\/table><\/div>\s*<figure[^>]+data-coevolution-figure="8"/);
});
