import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09ProtozoaChapter,unit09ProtozoaAssets} from '../components/unit09-protozoa-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09ProtozoaChapter(hub);
test('Protozoa reader covers six mapped sections with four accessible figures',()=>{
 assert.deepEqual([...page.matchAll(/id="protozoa-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,4);
 assert.equal([...page.matchAll(/srcset=/g)].length,3);
 for(const value of ['MTadey','SmallRex','Hannes Grobe','CC BY 3.0','CC BY-SA 4.0','micronucleus','pseudopodia','flagellum','foraminifera'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native protozoa table compares characteristic structural traits',()=>{
 assert.match(page,/<caption>Four ways protists move or bring food within reach<\/caption>/);
 const table=page.match(/<caption>Four ways protists[\s\S]*?<\/table>/)[0];
 assert.equal([...table.matchAll(/<th scope="row">/g)].length,4);
 assert.equal([...table.matchAll(/<th scope="col">/g)].length,2);
});
test('The original microbial loop figure is accessible and watermarked on its bottom layer',()=>{
 const assets=unit09ProtozoaAssets();assert.equal(assets.length,1);
 const {path,bytes}=assets[0], svg=bytes.toString('utf8');
 const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
 assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15);
 assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
 for(const label of ['Bacteria','Larger grazers','Some material is recycled','Respiration'])assert.ok(svg.includes(label));
 assert.ok(page.includes('/'+path));
});
test('Study D2 is indexable and links reciprocally with Chapter 13',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'d1/'),cur=p.find(x=>x.path===hub+'d2/');
 assert.equal(p.filter(x=>x.path===hub+'d2/').length,1);
 assert.ok(h.content.includes(hub+'d2/'));assert.ok(prior.content.includes(hub+'d2/'));assert.ok(cur.content.includes(hub+'d1/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Protozoa 14.1 to 14.4 compare vacuoles, nuclei, pseudopodia and Rhizaria',()=>{
 const section=n=>page.match(new RegExp('<section[^>]+id="protozoa-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.match(section(1),/<th scope="row">Contractile vacuole<\/th>/);
 assert.match(section(2),/<strong>macronucleus<\/strong>[\s\S]*<strong>micronucleus<\/strong>[\s\S]*<ol/);
 assert.match(section(3),/<ol type="a"/);
 assert.match(section(4),/<th scope="row">Radiolarians<\/th>/);
});

test('Protozoa 14.5 and 14.6 compare trophic roles and sequence microbial carbon transfer',()=>{
 const part=n=>page.match(new RegExp('<section[^>]+id="protozoa-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.match(part(5),/<strong>microbial loop<\/strong>/);
 assert.match(part(5),/<ol class="u09a1-teaching-list">[\s\S]+data-protozoa-figure="4"/);
 assert.match(part(5),/40 × 0.25 = 10 units/);
 assert.match(part(6),/<table>[\s\S]+<ol class="u09a1-teaching-list">[\s\S]+<caption>Four ways protists/);
 for(const url of ['https://doi.org/10.3354/meps010257','https://doi.org/10.1038/s41396-020-0698-z'])assert.ok(page.includes(url));
});
