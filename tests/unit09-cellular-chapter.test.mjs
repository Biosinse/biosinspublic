import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09CellularChapter,unit09CellularAssets} from '../components/unit09-cellular-chapter.mjs';
const route='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09CellularChapter(route);
test('fresh Chapter 2 has six ordered sections and preserves ten semantic legacy destinations',()=>{
 const sections=[...html.matchAll(/<section [^>]*id="cellular-(\d+)"[^>]*>([\s\S]+?)<\/section>/g)];
 assert.deepEqual(sections.map(m=>Number(m[1])),[1,2,3,4,5,6]);
 assert.deepEqual(sections.map(m=>Array.from(m[2].matchAll(/id="a2-(\d+)"/g),x=>+x[1])),[[2],[3],[1,4,5,10],[6,9],[7,8],[]]);
 for(const m of sections)assert.match(m[2],/<figure /);
 assert.doesNotMatch(html,/editorial-drafts|Editorial map|coverage-register|Earlier draft notes|—|--/);
 assert.match(html,/<em>Paulinella chromatophora<\/em>/);
});
test('each original has the embedded bottom-layer watermark; the museum original remains unmodified',()=>{
 const owned=unit09CellularAssets();
 assert.equal(owned.length,7);
 for(const a of owned){
   const s=a.bytes.toString('utf-8');
   const brand=s.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]*?)<\/g>/);
   assert.equal((brand?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,a.path);
   assert.match(s,/<title[^>]*>[^<]+<\/title><desc[^>]*>[^<]+<\/desc>/);
   assert.ok(html.includes('/'+a.path));
 }
 assert.equal([...html.matchAll(/<figure /g)].length,8);
 assert.equal([...html.matchAll(/aria-label="Open full-size image /g)].length,8);
 assert.match(html,/srcset="https:\/\/media\.biosins\.com[^"]+-960\.webp 960w, https:\/\/media\.biosins\.com[^"]+-1600\.webp 1600w"/);
 assert.match(html,/href="https:\/\/media\.biosins\.com[^"]+\.jpg"/);
 assert.match(html,/<a href="https:\/\/wellcomecollection\.org\/works\/kr5ermzp">Mike Kayser, Wellcome Collection<\/a>/);
});
test('both study chapters are indexed and link to each other on their stable routes',()=>{
 const p=makePages(), hub=p.find(x=>x.path===route), a1=p.find(x=>x.path===route+'a1/'), a2=p.find(x=>x.path===route+'a2/');
 assert.ok(hub.content.includes(route+'a1/') && hub.content.includes(route+'a2/'));
 assert.ok(a1.content.includes(route+'a2/') && a2.content.includes(route+'a1/'));
 assert.equal(a2.indexable,true); assert.notEqual(a2.libraryHidden,true);
 assert.equal(p.filter(x=>x.path===route+'a2/').length,1);
});

test('reconstructed sections render semantic emphasis, classification and ordered mechanisms',()=>{
 assert.match(html,/<strong>Autotroph<\/strong>/);
 assert.match(html,/<strong>manganese-calcium oxygen-evolving complex<\/strong>/);
 assert.match(html,/<strong>single-cell bottleneck<\/strong>/);
 assert.doesNotMatch(html,/<strong>Photosynthesis<\/strong>/);
 assert.equal((html.match(/<table>/g)||[]).length,12);
 assert.equal((html.match(/<ol type="a" class="u09a1-teaching-list">/g)||[]).length,5);
 assert.equal((html.match(/<ol class="u09a1-teaching-list">/g)||[]).length,5);
 assert.doesNotMatch(html,/\{\{figure-|\*\*/);
});
