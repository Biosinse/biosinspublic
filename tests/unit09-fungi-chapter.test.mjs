import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09FungiChapter,unit09FungiAssets} from '../components/unit09-fungi-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09FungiChapter(hub);
test('Fungi reader covers six mapped sections with five accessible figures',()=>{
 assert.deepEqual([...page.matchAll(/id="fungi-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,5);
 assert.equal([...page.matchAll(/srcset=/g)].length,3);
 for(const value of ['Ganesh Mohan T','Msturmel','Dave Croker','CC BY-SA 4.0','CC BY-SA 3.0','dikaryon','karyogamy','Glomeromycotina','basidium'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native fungi table compares characteristic structural traits',()=>{
 assert.match(page,/<caption>Major fungal lineages and the features associated with them<\/caption>/);
 const table=page.match(/<caption>[^<]+<\/caption>[\s\S]*?<\/table>/)[0];
 assert.equal([...table.matchAll(/<th scope="row">/g)].length,5);
 assert.equal([...table.matchAll(/<th scope="col">/g)].length,2);
});
test('Both original diagrams have descriptions and a faint background watermark layer',()=>{
 const assets=unit09FungiAssets();assert.equal(assets.length,2);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8');
  const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(page.includes('/'+path));
 }
});
test('Study E1 is indexable and links reciprocally with Chapter 15',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'d3/'),cur=p.find(x=>x.path===hub+'e1/');
 assert.equal(p.filter(x=>x.path===hub+'e1/').length,1);
 assert.ok(h.content.includes(hub+'e1/'));assert.ok(prior.content.includes(hub+'e1/'));assert.ok(cur.content.includes(hub+'d3/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Fungal compartment and nucleus distinctions are represented independently',()=>{
 assert.match(page,/<th scope="row"><strong>Coenocytic<\/strong><\/th>/);
 assert.match(page,/<strong>dikaryon<\/strong> \(n \+ n\)[\s\S]*diploid nucleus \(2n\)/);
});

test('Fungal 16.3 to 16.6 distinguish motility, nutrient exchange, and spore position',()=>{
 assert.match(page,/<th scope="row">Typical chytrid zoospore<\/th>/);
 assert.match(page,/<ol[^>]*>[\s\S]*<strong>arbuscule<\/strong>[\s\S]*separate cytoplasms/);
 assert.match(page,/<strong>ascus<\/strong>[\s\S]*<strong>basidium<\/strong>[\s\S]*<strong>Dikarya<\/strong>/);
});
