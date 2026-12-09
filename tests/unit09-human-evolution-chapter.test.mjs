import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09HumanEvolutionChapter,unit09HumanEvolutionAssets} from '../components/unit09-human-evolution-chapter.mjs';

const study='/exams/csir-net/life-sciences/unit-09/study/';
const h=unit09HumanEvolutionChapter(study);
test('six original Human Evolution sections and nine accessible full-size figures',()=>{
 assert.deepEqual([...h.matchAll(/<section [^>]+id="human-evolution-(\d+)"/g)].map(x=>+x[1]),[1,2,3,4,5,6]);
 assert.equal((h.match(/<figure /g)||[]).length,9);
 assert.equal((h.match(/Open full-size image \d+"/g)||[]).length,9);
 assert.equal((h.match(/srcset=/g)||[]).length,5);
 for(const text of ['Masao and colleagues','Didier Descouens','Durova','Kober','CC BY-SA 4.0','CC BY-SA 3.0','CC BY 4.0','CC0 1.0','not our ancestors','a minimum age','not that it made the artefacts','Neanderthal and the father was Denisovan','not a separate species','strict zero-mixing model']) assert.ok(h.includes(text),text);
 assert.doesNotMatch(h,/Working draft|Editorial note|Editor.*evidence|\/agent_notes\/|—|--|<p>Evidence:/);
 const links=[...h.matchAll(/class="u09-origin-enlarge" [^>]+href="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(links).size,9);
 assert.equal(links.filter(u=>/^https:\/\/media\.biosins\.com\/media\/v1\/[a-f0-9]{64}\/assets\/study\/unit09\/chapter08\/.+\.jpg$/.test(u)).length,5);
});
test('all four vector figures describe their evidence and have 15 quiet bottom-layer watermarks',()=>{
 const a=unit09HumanEvolutionAssets();assert.equal(a.length,4);
 for(const {path,bytes} of a){
  const svg=bytes.toString('utf-8'),m=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal((m?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,path);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(h.includes('/'+path));
 }
});
test('current stable Unit 09 route is available in navigation and search without changing earlier routes',()=>{
 const p=makePages(),hub=p.find(x=>x.path===study),prev=p.find(x=>x.path===study+'a7/'),cur=p.find(x=>x.path===study+'a8/');
 assert.equal(p.filter(x=>x.path===study+'a8/').length,1);
 assert.ok(hub.content.includes(study+'a8/')); assert.ok(prev.content.includes(study+'a8/'));
 assert.ok(cur.content.includes(study+'a7/')); assert.equal(cur.indexable,true); assert.notEqual(cur.libraryHidden,true);
});

test('Human Evolution 8.1 to 8.5 distinguish evidence, limits and dates with native textbook structures',()=>{
 const part=n=>h.match(new RegExp('<section[^>]+id="human-evolution-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const sections=[1,2,3,4,5].map(part);
 for(const s of sections){
  assert.match(s,/<strong>/);
  assert.match(s,/<table>/);
  assert.doesNotMatch(s,/\{\{|\*\*/);
 }
 assert.match(sections[1],/Compare the Laetoli field photograph and measured elevation[\s\S]+data-human-evolution-figure="2"[\s\S]+data-human-evolution-figure="3"/);
 assert.match(sections[2],/Compare two australopith museum casts[\s\S]+data-human-evolution-figure="4"[\s\S]+data-human-evolution-figure="5"[\s\S]+data-human-evolution-figure="6"/);
 assert.match(sections[3],/<ol class="u09a1-teaching-list">[\s\S]+data-human-evolution-figure="7"/);
 assert.match(sections[4],/<strong>Introgression<\/strong>[\s\S]+data-human-evolution-figure="8"/);
});

test('Human Evolution 8.6 distinguishes two dating methods before the original comparison figure',()=>{
 const end=h.match(/<section[^>]+id="human-evolution-6"[\s\S]*?<\/section>/)?.[0]||'';
 assert.match(end,/<strong>Thermoluminescence dating<\/strong>/);
 assert.match(end,/<table>[\s\S]+a minimum age[\s\S]+data-human-evolution-figure="9"/);
 assert.match(end,/strict zero-mixing model/);
 assert.doesNotMatch(end,/\{\{|\*\*/);
});
