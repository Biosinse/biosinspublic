import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09SpeciationChapter,unit09SpeciationAssets} from '../components/unit09-speciation-chapter.mjs';
const study='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09SpeciationChapter(study);
test('Speciation chapter keeps six independent sections and a visual comparison of the crows',()=>{
 assert.deepEqual([...html.matchAll(/<section [^>]+id="speciation-(\d+)"/g)].map(x=>+x[1]),[1,2,3,4,5,6]);
 assert.equal((html.match(/<figure /g)||[]).length,7);
 assert.equal((html.match(/Open full-size image \d+"/g)||[]).length,7);
 assert.equal((html.match(/srcset=/g)||[]).length,2);
 assert.match(html,/aria-label="Compare crow plumage"/);
 assert.match(html,/ImagePerson/);assert.match(html,/John Haslam/);
 assert.match(html,/creativecommons\.org\/licenses\/by\/4\.0\//);
 assert.match(html,/creativecommons\.org\/licenses\/by\/2\.0\//);
 assert.match(html,/0\.5 × 0\.4 = 0\.20/);
 assert.match(html,/These two curves are schematic, not measurements/);
 assert.doesNotMatch(html,/Working draft|Source map|editorial-drafts|—|--/);
});
test('the five independent figures carry accessible descriptions and 15 bottom-layer marks',()=>{
 const owned=unit09SpeciationAssets();assert.equal(owned.length,5);
 for(const a of owned){
  const svg=a.bytes.toString('utf-8'),m=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal((m?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,a.path);
  assert.match(svg,/<title[^>]*>[^<]+<\/title><desc[^>]*>[^<]+<\/desc>/);
  assert.ok(html.includes('/'+a.path));
 }
});
test('Speciation is present in Study on its own indexable route and links to Chapter 3',()=>{
 const pages=makePages(), hub=pages.find(x=>x.path===study),prev=pages.find(x=>x.path===study+'a3/'),cur=pages.find(x=>x.path===study+'a4/');
 assert.equal(pages.filter(x=>x.path===study+'a4/').length,1);
 assert.ok(hub.content.includes(study+'a4/'));
 assert.ok(prev.content.includes(study+'a4/'));assert.ok(cur.content.includes(study+'a3/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});
