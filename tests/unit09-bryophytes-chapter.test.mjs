import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09BryophytesChapter,unit09BryophytesAssets} from '../components/unit09-bryophytes-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09BryophytesChapter(hub);
test('Bryophyte reader covers six mapped sections with four accessible figures',()=>{
 assert.deepEqual([...page.matchAll(/id="bryophytes-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,4);
 assert.equal([...page.matchAll(/srcset=/g)].length,3);
 for(const value of ['Rosser1954','Sam Droege','Jon Houseman','CC BY-SA 4.0','CC BY 2.0','protonema','gametophyte','antheridia','archegonia'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native bryophyte table compares lineage-specific features',()=>{
 assert.match(page,/<caption>Comparing mosses, liverworts and hornworts<\/caption>/);
 const table=page.match(/<caption>Comparing mosses[\s\S]*?<\/table>/)[0];
 assert.equal([...table.matchAll(/<th scope="row">/g)].length,3);
 assert.equal([...table.matchAll(/<th scope="col">/g)].length,2);
});
test('The original diagram has descriptions and a faint background watermark layer',()=>{
 const assets=unit09BryophytesAssets();assert.equal(assets.length,1);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8');
  const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(page.includes('/'+path));
 }
});
test('Study F1 is indexable and links reciprocally with Chapter 17',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'e2/'),cur=p.find(x=>x.path===hub+'f1/');
 assert.equal(p.filter(x=>x.path===hub+'f1/').length,1);
 assert.ok(h.content.includes(hub+'f1/'));assert.ok(prior.content.includes(hub+'f1/'));assert.ok(cur.content.includes(hub+'e2/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Bryophyte sections 18.1 to 18.5 use structured comparisons, developmental steps and preserved artwork',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="bryophytes-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [1,2,3,4,5]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol class="u09a1-teaching-list">/);}
 assert.match(part(1),/<strong>embryophytes<\/strong>/);
 assert.match(part(2),/data-bryophytes-figure="1"[\s\S]+n = 8/);
 assert.match(part(3),/<strong>protonema<\/strong>[\s\S]+data-bryophytes-figure="2"/);
 assert.match(part(4),/data-bryophytes-figure="3"[\s\S]+<strong>basal meristem<\/strong>[\s\S]+data-bryophytes-figure="4"/);
 assert.match(part(5),/<strong>poikilohydric<\/strong>/);
 assert.match(part(5),/35 units per year/);
 for(const url of ['https://doi.org/10.1038/s41559-022-01885-x','https://doi.org/10.1038/s41477-020-0618-2'])assert.ok(page.includes(url));
});

test('Section 18.6 distinguishes gemma, meiotic spore, egg and zygote by origin and ploidy',()=>{
 const part=page.match(/<section[^>]+id="bryophytes-6"[\s\S]+?<\/section>/)[0];
 assert.match(part,/<caption>Comparing mosses/);
 assert.match(part,/<th scope="row">Gemma<\/th>/);
 assert.match(part,/<th scope="row">Meiotic spore<\/th>/);
 assert.match(part,/<strong>vegetative propagule<\/strong>/);
 assert.match(part,/<ol type="a"/);
 assert.match(part,/24 chromosomes/);
});
