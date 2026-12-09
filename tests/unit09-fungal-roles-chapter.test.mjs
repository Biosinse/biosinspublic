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
 const table=page.match(/<caption>Comparing four ecological relationships[^<]*<\/caption>[\s\S]*?<\/table>/)[0];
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

test('Wood-decay comparison distinguishes chemical patterns from fungal taxa',()=>{
 assert.match(page,/<th scope="row"><strong>White rot<\/strong><\/th>/);
 assert.match(page,/<th scope="row"><strong>Brown rot<\/strong><\/th>[\s\S]*altered lignin/);
});

test('Fungal roles 17.2 to 17.6 distinguish interfaces, effects, and levels of description',()=>{
 const section=n=>page.match(new RegExp('<section[^>]+id="fungal-roles-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.match(section(2),/<th scope="row">Typical ectomycorrhiza<\/th>[\s\S]*Hartig net/);
 assert.match(section(3),/<ol[^>]*>[\s\S]*Fleming[\s\S]*Florey, Chain/);
 assert.match(section(4),/<strong>causation<\/strong>[\s\S]*<ul/);
 assert.match(section(5),/<strong>presence and disease<\/strong>/);
 assert.match(section(6),/<ol type="a"[^>]*>[\s\S]*<strong>Growth form:<\/strong>/);
});
