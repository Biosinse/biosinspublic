import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09ExtinctionChapter,unit09ExtinctionAssets} from '../components/unit09-extinction-chapter.mjs';
const study='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09ExtinctionChapter(study);
test('Extinction chapter has six sections, a native reference table, and seven illustrations',()=>{
 assert.deepEqual([...html.matchAll(/<section [^>]+id="extinction-(\d+)"/g)].map(x=>+x[1]),[1,2,3,4,5,6]);
 assert.equal((html.match(/<figure /g)||[]).length,7);
 assert.equal((html.match(/Open enlarged image \d+"/g)||[]).length,7);
 assert.equal((html.match(/srcset=/g)||[]).length,2);
 assert.match(html,/<caption>Reference intervals for the five major extinction crises<\/caption>/);
 assert.match(html,/International Chronostratigraphic Chart/);
 assert.match(html,/NASA\/JPL, PIA03379/);
 assert.match(html,/Biandh \(Bernd Hettwig\)/);
 assert.match(html,/href="https:[^"]+chicxulub-relief-3200\.webp"/);
 assert.match(html,/class="u09-extinction-master" href="https:[^"]+chicxulub-relief\.jpg"/);
 assert.doesNotMatch(html,/Working draft|Editorial note|Editorial map|editorial-drafts|—|--/);
});
test('all five original extinction visuals include a description and exactly 15 low-opacity marks',()=>{
 const assets=unit09ExtinctionAssets();
 assert.equal(assets.length,5);
 for(const {path,bytes} of assets){
  const s=bytes.toString('utf-8'),m=s.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.match(s,/<title[^>]*>[^<]+<\/title><desc[^>]*>[^<]+<\/desc>/);
  assert.equal((m?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,path);
  assert.ok(html.includes('/'+path));
 }
});
test('Extinction uses one indexable Study route and reciprocal Speciation navigation',()=>{
 const p=makePages(), hub=p.find(x=>x.path===study),prev=p.find(x=>x.path===study+'a4/'), cur=p.find(x=>x.path===study+'a5/');
 assert.equal(p.filter(x=>x.path===study+'a5/').length,1);
 assert.ok(hub.content.includes(study+'a5/'));
 assert.ok(prev.content.includes(study+'a5/')&&cur.content.includes(study+'a4/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Extinction 5.1 to 5.3 render semantic textbook structures beside their own illustrations',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="extinction-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [sampling,early,permian]=[1,2,3].map(part);
 for(const [i,s] of [sampling,early,permian].entries()){
  assert.match(s,/<table>/);
  assert.match(s,/<ol class="u09a1-teaching-list">/);
  assert.match(s,new RegExp('data-extinction-figure="'+(i+1)+'"'));
  assert.doesNotMatch(s,/\{\{|\*\*/);
 }
 assert.match(sampling,/<strong>Signor–Lipps effect<\/strong>/);
 assert.match(early,/<caption>Reference intervals for the five major extinction crises<\/caption>/);
 assert.match(permian,/<strong>sill<\/strong>/);
});

test('Extinction 5.4 to 5.6 uses native steps and comparisons with stable evidence figures',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="extinction-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [camp,impact,recovery]=[4,5,6].map(part);
 assert.match(camp,/<strong>Central Atlantic Magmatic Province \(CAMP\)<\/strong>/);
 assert.match(camp,/<\/ol>\s*<figure[^>]*data-extinction-figure="4"/);
 assert.match(impact,/<table>[\s\S]+data-extinction-figure="5"[\s\S]+data-extinction-figure="6"[\s\S]+<ol class="u09a1-teaching-list">/);
 assert.match(recovery,/<table>[\s\S]+data-extinction-figure="7"[\s\S]+<ul class="u09a1-teaching-list">/);
 assert.doesNotMatch(camp+impact+recovery,/\{\{|\*\*/);
});
