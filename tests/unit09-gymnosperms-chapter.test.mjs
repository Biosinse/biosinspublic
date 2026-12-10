import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09GymnospermsChapter,unit09GymnospermsAssets} from '../components/unit09-gymnosperms-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09GymnospermsChapter(hub);
test('Gymnosperm reader covers six mapped sections with four accessible figures',()=>{
 assert.deepEqual([...page.matchAll(/id="gymnosperms-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,4);
 assert.equal([...page.matchAll(/srcset=/g)].length,3);
 for(const value of ['Laitr Keiows','Menchi','Tanetahi','CC BY-SA 4.0','CC BY-SA 3.0','micropyle','integuments','pollen','Gnetum'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native gymnosperm table compares living lineages',()=>{
 assert.match(page,/<caption>Four living gymnosperm lineages<\/caption>/);
 const table=page.match(/<caption>Four living gymnosperm lineages[\s\S]*?<\/table>/)[0];
 assert.equal([...table.matchAll(/<th scope="row">/g)].length,4);
 assert.equal([...table.matchAll(/<th scope="col">/g)].length,2);
});
test('The original diagram has descriptions and a faint background watermark layer',()=>{
 const assets=unit09GymnospermsAssets();assert.equal(assets.length,1);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8');
  const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(page.includes('/'+path));
 }
});
test('Study F3 is indexable and links reciprocally with Chapter 19',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'f2/'),cur=p.find(x=>x.path===hub+'f3/');
 assert.equal(p.filter(x=>x.path===hub+'f3/').length,1);
 assert.ok(h.content.includes(hub+'f3/'));assert.ok(prior.content.includes(hub+'f3/'));assert.ok(cur.content.includes(hub+'f2/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Gymnosperm sections 20.1 to 20.3 preserve visual sequence and teach seed habit and tissue ploidy',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="gymnosperms-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [1,2,3]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol(?: type="a")? class="u09a1-teaching-list">/);}
 assert.match(part(1),/<th scope="row">Integuments<\/th>/);
 assert.match(part(2),/data-gymnosperms-figure="1"[\s\S]+<caption>Four living gymnosperm lineages/);
 assert.match(part(3),/data-gymnosperms-figure="2"[\s\S]+<th scope="row">Nutritive tissue<\/th><td>Female gametophyte<\/td><td>n<\/td>/);
 assert.match(part(3),/data-gymnosperms-figure="3"[\s\S]+2n = 24/);
 assert.ok(part(2).includes('https://doi.org/10.1038/s41477-022-01129-7'));
});

test('Gymnosperm sections 20.4 to 20.6 distinguish sperm delivery, conducting tissues and reproductive origins',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="gymnosperms-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [4,5,6]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol(?: type="a")? class="u09a1-teaching-list">/);}
 assert.match(part(4),/<strong>Zooidogamy<\/strong>[\s\S]+data-gymnosperms-figure="4"/);
 assert.match(part(5),/<th scope="col">Vessel elements<\/th>/);
 assert.match(part(6),/<strong>Double fertilization<\/strong>/);
 for(const [n,url] of [[4,'https://pmc.ncbi.nlm.nih.gov/articles/PMC12849711/'],[6,'https://pmc.ncbi.nlm.nih.gov/articles/PMC161055/']])assert.ok(part(n).includes(url));
});
