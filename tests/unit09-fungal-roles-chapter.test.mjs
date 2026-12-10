import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09FungalRolesChapter,unit09FungalRolesAssets} from '../components/unit09-fungal-roles-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09FungalRolesChapter(hub);
test('Fungal roles reader covers six mapped sections with four accessible figures',()=>{
 assert.deepEqual([...page.matchAll(/id="fungal-roles-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,4);
 assert.equal([...page.matchAll(/srcset=/g)].length,3);
 for(const value of ['Rosser1954','Auró','Jose-Javier-A','CC BY-SA 4.0','Decomposition','Mycorrhiza','Fleming','Dermatophytes'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native fungi table compares characteristic structural traits',()=>{
 assert.match(page,/<caption>Comparing four ecological relationships involving fungi<\/caption>/);
 const table=page.match(/<caption>Comparing four ecological relationships[\s\S]*?<\/table>/)[0];
 assert.equal([...table.matchAll(/<th scope="row">/g)].length,4);
 assert.equal([...table.matchAll(/<th scope="col">/g)].length,2);
});
test('The original diagram has descriptions and a faint background watermark layer',()=>{
 const assets=unit09FungalRolesAssets();assert.equal(assets.length,1);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8');
  const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(page.includes('/'+path));
 }
});
test('Study E2 is indexable and links reciprocally with Chapter 16',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'e1/'),cur=p.find(x=>x.path===hub+'e2/');
 assert.equal(p.filter(x=>x.path===hub+'e2/').length,1);
 assert.ok(h.content.includes(hub+'e2/'));assert.ok(prior.content.includes(hub+'e2/'));assert.ok(cur.content.includes(hub+'e1/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Wood decay uses native comparison tables, ordered carbon fate and unchanged photos',()=>{
 const part=page.match(/<section[^>]+id="fungal-roles-1"[\s\S]+?<\/section>/)[0];
 assert.equal([...part.matchAll(/<table>/g)].length,2);
 assert.match(part,/<th scope="row">Lignin<\/th>/);
 assert.match(part,/data-fungal-roles-figure="1"[\s\S]+data-fungal-roles-figure="2"[\s\S]+<ol class="u09a1-teaching-list">/);
 assert.match(part,/<strong>Decomposition<\/strong>/);
 assert.match(part,/18 units are respired/);
 assert.match(part,/https:\/\/pmc.ncbi.nlm.nih.gov\/articles\/PMC4103376\//);
});

test('Fungal roles 17.2 to 17.6 distinguish structures, pathways, disease and biological evidence',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="fungal-roles-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [2,3,4,5,6]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<(?:ol|ul)[^>]*class="u09a1-teaching-list">/);}
 assert.match(part(2),/<strong>Hartig net<\/strong>[\s\S]+data-fungal-roles-figure="3"/);
 assert.match(part(2),/<ol type="a"/);
 assert.match(part(3),/two ethanol molecules and two carbon dioxide molecules/);
 assert.match(part(3),/<strong>β-lactam antibiotic<\/strong>/);
 assert.match(part(4),/<strong>Biotrophs<\/strong>[\s\S]+data-fungal-roles-figure="4"/);
 assert.match(part(5),/<th scope="row">Cell-wall β-1,3-glucan synthesis<\/th>/);
 assert.match(part(6),/<caption>Comparing four ecological relationships/);
 assert.match(part(6),/<strong>Convergence<\/strong>/);
 for(const url of ['https://www.nobelprize.org/uploads/2018/06/fleming-lecture.pdf','https://www.who.int/publications/i/item/9789240060241'])assert.ok(page.includes(url));
});
