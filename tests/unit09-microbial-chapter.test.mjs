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
 assert.match(html,/<caption>Energy, electron and carbon sources in three examples<\/caption>/);
 assert.equal([...html.matchAll(/<th scope="row">/g)].length,3);
 assert.equal([...html.matchAll(/<th scope="col">/g)].length,2);
 assert.match(html,/Water supplies electrons/);
 assert.match(html,/Oxidation of ammonia supplies energy and electrons/);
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
