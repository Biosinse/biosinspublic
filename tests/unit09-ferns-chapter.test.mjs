import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09FernsChapter,unit09FernsAssets} from '../components/unit09-ferns-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09FernsChapter(hub);
test('Fern reader covers six mapped sections with four accessible figures',()=>{
 assert.deepEqual([...page.matchAll(/id="ferns-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,4);
 assert.equal([...page.matchAll(/srcset=/g)].length,3);
 for(const value of ['Widia Prihastuti','Petritap','Curtis Clark','CC BY-SA 4.0','CC BY-SA 3.0','circinate','annulus','prothallus','heterospory'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native fern table compares spore types and fates',()=>{
 assert.match(page,/<caption>One spore type or two: comparing homospory and heterospory<\/caption>/);
 const table=page.match(/<caption>One spore type or two:[\s\S]*?<\/table>/)[0];
 assert.equal([...table.matchAll(/<th scope="row">/g)].length,2);
 assert.equal([...table.matchAll(/<th scope="col">/g)].length,3);
});
test('The original diagram has descriptions and a faint background watermark layer',()=>{
 const assets=unit09FernsAssets();assert.equal(assets.length,1);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8');
  const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(page.includes('/'+path));
 }
});
test('Study F2 is indexable and links reciprocally with Chapter 18',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'f1/'),cur=p.find(x=>x.path===hub+'f2/');
 assert.equal(p.filter(x=>x.path===hub+'f2/').length,1);
 assert.ok(h.content.includes(hub+'f2/'));assert.ok(prior.content.includes(hub+'f2/'));assert.ok(cur.content.includes(hub+'f1/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Fern sections 19.1 to 19.4 have textbook comparisons, mechanisms and original visual sequence',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="ferns-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [1,2,3,4]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol class="u09a1-teaching-list">/);}
 assert.match(part(1),/<strong>Vascular differentiation<\/strong>/);
 assert.match(part(2),/<strong>circinate vernation<\/strong>[\s\S]+data-ferns-figure="1"[\s\S]+data-ferns-figure="2"/);
 assert.match(part(3),/<strong>annulus<\/strong>[\s\S]+Cavitation[\s\S]+data-ferns-figure="3"/);
 assert.match(part(4),/<strong>prothallus<\/strong>[\s\S]+data-ferns-figure="4"[\s\S]+48 chromosomes/);
 assert.ok(part(3).includes('https://pubmed.ncbi.nlm.nih.gov/22422975/'));
});

test('Fern sections 19.5 and 19.6 distinguish spore types and phylogenetic lineages',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="ferns-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.match(part(5),/<caption>One spore type or two:/);
 assert.match(part(5),/<strong>heterospory<\/strong>/);
 assert.match(part(5),/<ol class="u09a1-teaching-list">/);
 assert.match(part(6),/<th scope="row">Lycophytes<\/th>/);
 assert.match(part(6),/<ol type="a"/);
 assert.match(part(6),/<strong>paraphyletic<\/strong>/);
 for(const [n,url] of [[5,'https://doi.org/10.1111/j.1095-8339.2008.00806.x'],[6,'https://doi.org/10.1111/jse.12229']])assert.ok(part(n).includes(url));
});
