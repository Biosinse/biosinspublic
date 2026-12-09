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

test('speciation sections 4.1 through 4.4 use native textbook structures',()=>{
 for(let n=1;n<=4;n++){
  const s=html.match(new RegExp('<section [^>]*id="speciation-'+n+'"[\\s\\S]*?</section>'))?.[0];
  assert.ok(s);
  assert.match(s,/<strong>[^<]+<\/strong>/);
  assert.match(s,/<(?:ol|ul)[^>]*class="u09a1-teaching-list"/);
  assert.match(s,/<table>/);
  assert.equal((s.match(/<figure /g)||[]).length,n===1?0:1);
  assert.doesNotMatch(s,/\{\{figure\}\}|\*\*/);
 }
 for(const url of ['https://pubmed.ncbi.nlm.nih.gov/2046543/','https://pubmed.ncbi.nlm.nih.gov/17124320/','https://zenodo.org/records/1428440','https://www.nature.com/articles/336061a0','https://pnas.org/doi/full/10.1073/pnas.1730757100'])assert.ok(html.includes(url),url);
});

test('hybrid zones and polyploidy have semantic comparisons, steps and stable figure placement',()=>{
 const doc=unit09SpeciationChapter(study);
 const part=n=>doc.match(new RegExp('<section[^>]+id="speciation-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const contact=part(5), poly=part(6);
 assert.match(contact,/<strong>Secondary contact<\/strong>/);
 assert.match(contact,/<strong>Reinforcement<\/strong>/);
 assert.equal((contact.match(/<table>/g)||[]).length,2);
 assert.match(contact,/<\/table><\/div>\s*<figure[^>]*data-speciation-figure="4"/);
 assert.match(contact,/aria-label="Compare crow plumage"[\s\S]+carrion-crow\.jpg[\s\S]+hooded-crow\.jpg/);
 assert.match(contact,/<ol class="u09a1-teaching-list">/);
 assert.match(poly,/<strong>Polyploidy<\/strong>/);
 assert.equal((poly.match(/<ol class="u09a1-teaching-list">/g)||[]).length,2);
 assert.match(poly,/<\/ol>\s*<figure[^>]*data-speciation-figure="7"/);
 assert.doesNotMatch(contact+poly,/\{\{|\*\*/);
});
