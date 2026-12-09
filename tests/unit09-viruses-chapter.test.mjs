import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09VirusesChapter,unit09VirusesAssets} from '../components/unit09-viruses-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09VirusesChapter(hub);
test('Viruses chapter has six sections, two concept diagrams, and one credited enlargement',()=>{
 assert.deepEqual([...page.matchAll(/id="viruses-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,3);
 assert.match(page,/srcset="https:\/\/media\.biosins\.com\/[^"]+ 480w, https:\/\/media\.biosins\.com\/[^"]+ 900w"/);
 for(const value of ['bacteriophage T4','CC BY 4.0','AFADadcADSasd','assembl','Bacteriophage.jpg','viroid','prion','Bergh and colleagues','Laber and colleagues','The enlargement is the unchanged original'])assert.ok(page.includes(value),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Conceptual comparison uses the seven groups and proper table semantics',()=>{
 const groups=page.match(/<div class="u09-viruses-table">([\s\S]*?)<\/div>/)?.[1]||'';
 assert.match(groups,/<caption>Seven genome-to-message groups<\/caption>/);
 assert.equal([...groups.matchAll(/<th scope="row">/g)].length,7);
 assert.equal([...groups.matchAll(/<th scope="col">/g)].length,2);
 assert.match(groups,/Single-stranded RNA with a DNA intermediate/);
 assert.match(groups,/Double-stranded DNA with an RNA intermediate/);
});
test('Two original vector assets include descriptions and 15 marks each',()=>{
 const assets=unit09VirusesAssets();assert.equal(assets.length,2);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8'),marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15,path);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(page.includes('/'+path));
 }
});
test('Study index and Bacteria and Archaea point to the unique, search-visible C2 route',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'c1/'),cur=p.find(x=>x.path===hub+'c2/');
 assert.equal(p.filter(x=>x.path===hub+'c2/').length,1);
 assert.ok(h.content.includes(hub+'c2/'));assert.ok(prior.content.includes(hub+'c2/'));assert.ok(cur.content.includes(hub+'c1/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Viruses 11.1 and 11.2 retain native structural comparisons and contextual emphasis',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="viruses-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [structure,groups]=[1,2].map(part);
 assert.match(structure,/<strong>virion<\/strong>/);
 assert.match(structure,/<table>[\s\S]+data-viruses-figure="1"[\s\S]+<ol type="a"[\s\S]+data-viruses-figure="2"/);
 assert.match(groups,/<strong>Baltimore classification<\/strong>[\s\S]+<caption>Seven genome-to-message groups/);
 assert.doesNotMatch(structure+groups,/\{\{|\*\*/);
});

test('Viruses 11.3 to 11.6 distinguish ecological inference from counts and appearance',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="viruses-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [cycles,carbon,agents,impact]=[3,4,5,6].map(part);
 for(const s of [cycles,carbon,agents,impact]){
  assert.match(s,/<strong>/);
  assert.match(s,/<table>/);
  assert.doesNotMatch(s,/\{\{|\*\*/);
 }
 assert.match(cycles,/<ol type="a" class="u09a1-teaching-list">/);
 assert.match(carbon,/<\/table><\/div>\s*<figure[^>]+data-viruses-figure="3"/);
 assert.match(agents,/<strong>Prion<\/strong>/);
 assert.match(impact,/<ol class="u09a1-teaching-list">/);
});
