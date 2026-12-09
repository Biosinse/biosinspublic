import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09MicrobialRolesChapter,unit09MicrobialRolesAssets} from '../components/unit09-microbial-roles-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09MicrobialRolesChapter(hub);
test('Microbial roles reader covers six mapped sections, with four accessible enlargements',()=>{
 assert.deepEqual([...page.matchAll(/id="roles-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,4);
 assert.equal([...page.matchAll(/srcset=/g)].length,2);
 for(const value of ['Codex standard','Josef Reischig','Maggilautaro','CC BY-SA 3.0','CC BY 3.0','Human Microbiome Project','Antimicrobial resistance','mycorrhiza','Anaerobic'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native table has three examples that distinguish transformation, enzyme and compound',()=>{
 const modes=page.match(/<table><caption>Three ways microbial activity creates a useful product<\/caption>[\s\S]*?<\/table>/)?.[0]||'';
 assert.match(modes,/<caption>Three ways microbial activity creates a useful product<\/caption>/);
 assert.equal([...modes.matchAll(/<th scope="row">/g)].length,3);
 assert.equal([...modes.matchAll(/<th scope="col">/g)].length,2);
 for(const value of ['Fermented food','Enzyme','Microbial compound'])assert.ok(modes.includes(value),value);
});
test('Each original comparative diagram is accessible and has 15 faint watermarks',()=>{
 const assets=unit09MicrobialRolesAssets();assert.equal(assets.length,2);
 for(const {path,bytes} of assets){
  const svg=bytes.toString('utf8'),marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
  assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15,path);
  assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
  assert.ok(page.includes('/'+path));
 }
});
test('Study C3 is indexable and linked reciprocally with Viruses and the Biosphere',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'c2/'),cur=p.find(x=>x.path===hub+'c3/');
 assert.equal(p.filter(x=>x.path===hub+'c3/').length,1);
 assert.ok(h.content.includes(hub+'c3/'));assert.ok(prior.content.includes(hub+'c3/'));assert.ok(cur.content.includes(hub+'c2/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Microbial roles 12.1 distinguishes food transformations and preserves the credited original figure',()=>{
 const first=page.match(/<section[^>]+id="roles-1"[\s\S]*?<\/section>/)?.[0]||'';
 assert.match(first,/<strong>Food fermentation<\/strong>/);
 assert.match(first,/<table>[\s\S]+Codex standard[\s\S]+<\/table><\/div>\s*<figure/);
 assert.match(first,/<ul class="u09a1-teaching-list">/);
 assert.doesNotMatch(first,/\{\{|\*\*/);
});

test('Microbial roles 12.2 to 12.6 retain original resources and clarify differences between outcomes',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="roles-'+n+'"[\\s\\S]*?</section>'))?.[0]||'';
 const [medicine,soil,waste,health,prevention]=[2,3,4,5,6].map(part);
 assert.match(medicine,/<caption>Three ways microbial activity[\s\S]+<ol class="u09a1-teaching-list">/);
 for(const s of [soil,waste,health,prevention]) assert.match(s,/<table>/);
 assert.match(soil,/<strong>Mycorrhiza<\/strong>[\s\S]+<figure/);
 assert.match(waste,/<strong>Bioremediation<\/strong>[\s\S]+<figure/);
 assert.match(health,/<strong>Colonisation<\/strong>[\s\S]+<figure/);
 assert.match(prevention,/<strong>Antimicrobial resistance<\/strong>/);
 assert.doesNotMatch(medicine+soil+waste+health+prevention,/\{\{|\*\*/);
});
