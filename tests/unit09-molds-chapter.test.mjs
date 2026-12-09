import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09MoldsChapter,unit09MoldsAssets} from '../components/unit09-molds-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09MoldsChapter(hub);
test('Molds reader covers six mapped sections with four accessible figures',()=>{
 assert.deepEqual([...page.matchAll(/id="molds-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,4);
 assert.equal([...page.matchAll(/srcset=/g)].length,3);
 for(const value of ['frankenstoen','Bruno in Columbus','TheAlphaWolf','CC BY 2.5','CC BY-SA 3.0','multinucleate','cyclic AMP','zoospore','oospore'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native molds table compares characteristic structural traits',()=>{
 assert.match(page,/<caption>Feeding structures in three mold-like protist groups<\/caption>/);
 const table=page.match(/<caption>Feeding structures[\s\S]*?<\/table>/)[0];
 assert.equal([...table.matchAll(/<th scope="row">/g)].length,3);
 assert.equal([...table.matchAll(/<th scope="col">/g)].length,2);
});
test('The original opposite-direction figure is accessible and watermarked on its bottom layer',()=>{
 const assets=unit09MoldsAssets();assert.equal(assets.length,1);
 const {path,bytes}=assets[0], svg=bytes.toString('utf8');
 const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
 assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15);
 assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
 for(const label of ['Cyclic AMP','relayed outward','crawl toward the centre','directions only'])assert.ok(svg.includes(label));
 assert.ok(page.includes('/'+path));
});
test('Study D3 is indexable and links reciprocally with Chapter 14',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'d2/'),cur=p.find(x=>x.path===hub+'d3/');
 assert.equal(p.filter(x=>x.path===hub+'d3/').length,1);
 assert.ok(h.content.includes(hub+'d3/'));assert.ok(prior.content.includes(hub+'d3/'));assert.ok(cur.content.includes(hub+'d2/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Molds 15.1 to 15.3 distinguish lineages and modes of development',()=>{
 const section=n=>page.match(new RegExp('<section[^>]+id="molds-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.match(section(1),/<th scope="row">Water molds or <strong>oomycetes<\/strong><\/th>/);
 assert.match(section(2),/<ol[^>]*>[\s\S]*without cytokinesis[\s\S]*<strong>sclerotium<\/strong>/);
 assert.match(section(3),/<strong>aggregation<\/strong>[\s\S]*<ol[^>]*>[\s\S]*cells themselves move inward/);
});

test('Water mold stages and feeding evidence use distinct semantic blocks',()=>{
 assert.match(page,/<strong>Zoospore<\/strong>[\s\S]*<strong>Oospore<\/strong>/);
 assert.match(page,/<ol type="a"[^>]*>[\s\S]*absor[bp][\s\S]*decomposers/);
});
