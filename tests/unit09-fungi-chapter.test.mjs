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
 const table=page.match(/<caption>Major fungal lineages[\s\S]*?<\/table>/)[0];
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

test('Fungal form and nuclear organization render textbook comparisons and reproductive steps',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="fungi-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.match(part(1),/<table>[\s\S]+data-fungi-figure="1"[\s\S]+<ol class="u09a1-teaching-list">/);
 assert.match(part(1),/<strong>osmotrophy<\/strong>/);
 assert.equal([...part(2).matchAll(/<table>/g)].length,2);
 assert.match(part(2),/<strong>Plasmogamy:<\/strong>[\s\S]+<strong>Karyogamy:<\/strong>/);
 assert.match(part(2),/n \+ n/);
 assert.match(part(2),/one diploid nucleus contains 16 chromosomes/);
});

test('Fungal diversity 16.3 to 16.6 uses comparisons, developmental sequences and evidence',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="fungi-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [3,4,5,6]){assert.match(part(n),/<table>/);assert.match(part(n),/<ol class="u09a1-teaching-list">/);assert.match(part(n),/<strong>[^<]+<\/strong>/);}
 assert.match(part(4),/data-fungi-figure="2"[\s\S]+data-fungi-figure="3"/);
 assert.match(part(5),/data-fungi-figure="4"[\s\S]+data-fungi-figure="5"/);
 assert.match(part(5),/eight haploid nuclei/);
 assert.match(part(6),/<caption>Major fungal lineages/);
 for(const url of ['https://doi.org/10.3852/16-042','https://pubmed.ncbi.nlm.nih.gov/21836016/','https://pmc.ncbi.nlm.nih.gov/articles/PMC8347878/'])assert.ok(page.includes(url));
});
