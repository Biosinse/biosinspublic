import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09TaxonomyChapter,unit09TaxonomyAssets} from '../components/unit09-taxonomy-chapter.mjs';
const study='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09TaxonomyChapter(study);
test('taxonomy textbook covers independent naming codes and six complete sections with original and documented media',()=>{
 assert.deepEqual([...html.matchAll(/<section [^>]+id="taxonomy-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 assert.equal((html.match(/<figure /g)||[]).length,6);
 assert.equal((html.match(/<img /g)||[]).length,6);
 assert.equal((html.match(/Open full-size image \d+"/g)||[]).length,6);
 assert.equal((html.match(/srcset=/g)||[]).length,1);
 for(const item of ['Madrid Code','2025 Revision','International Code of Zoological Nomenclature','P00084074','MNHN vascular plant collection','Phil Hastings','95–96% ANI','The joining values are distances, not ages.','CBOL Plant Working Group']) {
  assert.ok(html.includes(item),item);
 }
 assert.equal((html.match(/creativecommons.org\/licenses\/by\/4.0/g)||[]).length,2);
 assert.doesNotMatch(html,/\{\{character-matrix\}\}|Working draft|Editorial note|\/agent_notes\/|—|--/);
});
test('rendered native character matrix independently reproduces Jaccard and equal-OTU mean distance',()=>{
 const rows=[...html.matchAll(/<tr><th scope="row">([ABCD])<\/th>((?:<td>[01]<\/td>){6})<\/tr>/g)].map(m=>[m[1],[...m[2].matchAll(/<td>([01])<\/td>/g)].map(x=>+x[1])]);
 assert.equal(rows.length,4);
 const v=Object.fromEntries(rows);
 const j=(x,y)=>{let inBoth=0,inAny=0; for(let i=0;i<x.length;i++){inBoth+=Number(x[i]&&y[i]);inAny+=Number(x[i]||y[i]);}return inBoth/inAny;};
 assert.equal(j(v.A,v.B),3/4);assert.equal(j(v.C,v.D),2/3);
 const between=[j(v.A,v.C),j(v.A,v.D),j(v.B,v.C),j(v.B,v.D)].map(x=>1-x);
 assert.ok(Math.abs(between.reduce((a,b)=>a+b,0)/4-23/24)<1e-10);
 assert.match(html,/<caption>Six presence or absence scores \(synthetic example\)<\/caption>/);
 assert.equal((html.match(/aria-label="Character [1-6]:/g)||[]).length,6);
});
test('four original vector diagrams have exact faint ownership marks and descriptions',()=>{
 const assets=unit09TaxonomyAssets();assert.equal(assets.length,4);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8'), marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal((marks?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,path);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(html.includes('/'+path));
 }
});
test('official B reader has its own stable indexable route and reciprocal chapter links',()=>{
 const p=makePages(), hub=p.find(x=>x.path===study), prev=p.find(x=>x.path===study+'a8/'), cur=p.find(x=>x.path===study+'b1/');
 assert.equal(p.filter(x=>x.path===study+'b1/').length,1);
 assert.ok(hub.content.includes(study+'b1/'));assert.ok(prev.content.includes(study+'b1/'));
 assert.ok(cur.content.includes(study+'a8/'));assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Taxonomy 9.1 to 9.4 preserve comparative evidence and the original visual ordering',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="taxonomy-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [ranks,species,types,key]=[1,2,3,4].map(part);
 for(const s of [ranks,species,types,key]){
  assert.match(s,/<strong>/);
  assert.match(s,/<table>/);
  assert.doesNotMatch(s,/\{\{|\*\*/);
 }
 assert.match(ranks,/<ol type="a" class="u09a1-teaching-list">[\s\S]+data-taxonomy-figure="1"/);
 assert.match(species,/href="\/exams\/csir-net\/life-sciences\/unit-09\/study\/a4\//);
 assert.match(types,/P00084074[\s\S]+data-taxonomy-figure="2"/);
 assert.match(key,/<ol class="u09a1-teaching-list">[\s\S]+data-taxonomy-figure="3"[\s\S]+data-taxonomy-figure="4"/);
});

test('Taxonomy 9.5 and 9.6 keep the audited numerical matrix, clustering steps and tree distinctions',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="taxonomy-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [numbers,trees]=[5,6].map(part);
 assert.match(numbers,/<caption>Six presence or absence scores/);
 assert.match(numbers,/<strong>Jaccard similarity<\/strong>/);
 assert.match(numbers,/<ol class="u09a1-teaching-list">[\s\S]+23\/24[\s\S]+data-taxonomy-figure="5"/);
 assert.match(trees,/<strong>outgroup<\/strong>/);
 assert.match(trees,/<table>[\s\S]+data-taxonomy-figure="6"/);
 assert.doesNotMatch(numbers+trees,/\{\{|\*\*/);
});
