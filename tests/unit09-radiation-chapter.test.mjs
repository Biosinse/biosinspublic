import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09RadiationChapter,unit09RadiationAssets} from '../components/unit09-radiation-chapter.mjs';
const study='/exams/csir-net/life-sciences/unit-09/study/';
const h=unit09RadiationChapter(study);
test('six independent chapter sections with photographs separated from conceptual diagrams',()=>{
 assert.deepEqual([...h.matchAll(/<section [^>]+id="radiation-(\d+)"/g)].map(x=>+x[1]),[1,2,3,4,5,6]);
 assert.equal((h.match(/<figure /g)||[]).length,9);
 assert.equal((h.match(/Open full-size image \d+"/g)||[]).length,9);
 assert.equal((h.match(/srcset=/g)||[]).length,4);
 assert.match(h,/aria-label="Compare silversword growth forms"/);
 assert.match(h,/aria-label="Compare streamlined animal bodies"/);
 for(const t of ['Paul Krushelnycky','Forest and Kim Starr','Mark Conlin','Wayne Hoggard','public domain','licenses/by/3.0/','893w'])assert.ok(h.includes(t),t);
 assert.doesNotMatch(h,/editorial-drafts|Working draft|Editorial map|Source plan|—|--/);
});
test('five original teaching figures include accessible descriptions and background watermark',()=>{
 const a=unit09RadiationAssets();assert.equal(a.length,5);
 for(const {path,bytes} of a){
   const svg=bytes.toString('utf-8'),m=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
   assert.equal((m?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,path);
   assert.match(svg,/<title[^>]*>[^<]+<\/title><desc[^>]*>[^<]+<\/desc>/);
   assert.ok(h.includes('/'+path));
 }
});
test('Chapter 6 is indexable with reciprocal navigation to Extinction and Recovery',()=>{
 const p=makePages(),hub=p.find(x=>x.path===study),prev=p.find(x=>x.path===study+'a5/'),chapter=p.find(x=>x.path===study+'a6/');
 assert.equal(p.filter(x=>x.path===study+'a6/').length,1);
 assert.ok(hub.content.includes(study+'a6/'));assert.ok(prev.content.includes(study+'a6/'));
 assert.ok(chapter.content.includes(study+'a5/'));assert.equal(chapter.indexable,true);
 assert.notEqual(chapter.libraryHidden,true);
});

test('Radiation 6.1 and 6.2 distinguish ecological mechanisms using semantic structures',()=>{
 const doc=unit09RadiationChapter('/exams/csir-net/life-sciences/unit-09/study/');
 const part=n=>doc.match(new RegExp('<section[^>]+id="radiation-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [evidence,opportunity]=[1,2].map(part);
 assert.match(evidence,/<strong>Adaptive radiation<\/strong>/);
 assert.match(evidence,/<ol class="u09a1-teaching-list">[\s\S]+data-radiation-figure="1"[\s\S]+<table>/);
 assert.match(opportunity,/<ol type="a" class="u09a1-teaching-list">/);
 assert.match(opportunity,/<strong>Ecological character displacement<\/strong>/);
 assert.match(opportunity,/data-radiation-figure="2"[\s\S]+https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/16840700\//);
 assert.doesNotMatch(evidence+opportunity,/\{\{|\*\*/);
});

test('Radiation 6.3 to 6.6 use textbook structures and preserve planned media placement',()=>{
 const doc=unit09RadiationChapter('/exams/csir-net/life-sciences/unit-09/study/');
 const part=n=>doc.match(new RegExp('<section[^>]+id="radiation-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [plants,lizards,anatomy,physiology]=[3,4,5,6].map(part);
 for(const s of [plants,lizards,anatomy,physiology]){
  assert.match(s,/<strong>/);
  assert.match(s,/<table>/);
  assert.doesNotMatch(s,/\{\{|\*\*/);
 }
 assert.match(plants,/Compare silversword growth forms[\s\S]+data-radiation-figure="3"[\s\S]+data-radiation-figure="4"/);
 assert.match(lizards,/<\/table><\/div>\s*<figure[^>]+data-radiation-figure="5"/);
 assert.match(anatomy,/Compare streamlined animal bodies[\s\S]+data-radiation-figure="6"[\s\S]+data-radiation-figure="7"[\s\S]+data-radiation-figure="8"/);
 assert.match(physiology,/<ol class="u09a1-teaching-list">[\s\S]+data-radiation-figure="9"/);
});
