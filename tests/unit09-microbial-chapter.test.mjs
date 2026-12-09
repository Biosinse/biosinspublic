import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09MicrobialChapter,unit09MicrobialAssets} from '../components/unit09-microbial-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09MicrobialChapter(hub);
test('Microbial reader has six complete sections and five relevant illustrated figures',()=>{
 assert.deepEqual([...html.matchAll(/id="microbial-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const pat of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...html.matchAll(pat)].length,5);
 assert.equal([...html.matchAll(/srcset=/g)].length,2);
 for(const text of ['cyanobacteria','anammoxosome','pseudomurein','archaellum','Nitrogenase','Denitrification','methanotroph','CC0 1.0','Creative Commons Attribution','Berkshire Community College']){
  if(text==='lossless')assert.match(html,/pixel-identical PNG/);
  else assert.ok(html.includes(text),text);
 }
 assert.match(html,/Heterocyst_in_Anaboena_%2834993459942%29.jpg/);
 assert.doesNotMatch(html,/Internal source|\{\{|Working draft|—|--/);
});
test('Native nutrition table separates the three inputs and has real row and column headers',()=>{
 const nutrition=html.match(/<div class="u09-microbial-table">([\s\S]*?)<\/div>/)?.[1]||'';
 assert.match(nutrition,/<caption>Energy, electron and carbon sources in three examples<\/caption>/);
 assert.equal([...nutrition.matchAll(/<th scope="row">/g)].length,3);
 assert.equal([...nutrition.matchAll(/<th scope="col">/g)].length,2);
 assert.match(nutrition,/Water supplies electrons/);
 assert.match(nutrition,/Oxidation of ammonia supplies energy and electrons/);
});
test('Original figures have accessible titles and 15 bottom-layer marks each',()=>{
 const assets=unit09MicrobialAssets();
 assert.equal(assets.length,3);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8');
  const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15,path);
  assert.match(svg,/<title[^>]*>[^<]+<\/title><desc[^>]*>[^<]+<\/desc>/);
  assert.ok(html.includes('/'+path));
 }
});
test('Chapter C1 has one searchable route and links reciprocally with the hub and Taxonomy',()=>{
 const p=makePages(), h=p.find(x=>x.path===hub), prior=p.find(x=>x.path===hub+'b1/'),cur=p.find(x=>x.path===hub+'c1/');
 assert.equal(p.filter(x=>x.path===hub+'c1/').length,1);
 assert.ok(h.content.includes(hub+'c1/'));assert.ok(prior.content.includes(hub+'c1/'));assert.ok(cur.content.includes(hub+'b1/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Microbial 10.1 to 10.3 preserve the morphology evidence and use semantic comparisons',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="microbial-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [domains,form,nutrition]=[1,2,3].map(part);
 for(const s of [domains,form,nutrition]){
  assert.match(s,/<strong>/);
  assert.match(s,/<table>/);
  assert.doesNotMatch(s,/\{\{|\*\*/);
 }
 assert.match(domains,/<\/table><\/div>\s*<figure[^>]+data-microbial-figure="1"/);
 assert.match(form,/data-microbial-figure="2"[\s\S]+<strong>gas vesicles<\/strong>/);
 assert.match(nutrition,/<caption>Energy, electron and carbon sources[\s\S]+<ol class="u09a1-teaching-list">/);
});

test('Microbial 10.4 to 10.6 retain ecosystem evidence and process comparisons',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="microbial-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [diversity,archaea,cycles]=[4,5,6].map(part);
 assert.match(diversity,/<ol class="u09a1-teaching-list">[\s\S]+data-microbial-figure="3"[\s\S]+data-microbial-figure="4"/);
 assert.match(archaea,/<table>[\s\S]+methanotrophs/);
 assert.match(cycles,/<table>[\s\S]+data-microbial-figure="5"/);
 assert.doesNotMatch(diversity+archaea+cycles,/\{\{|\*\*/);
});
