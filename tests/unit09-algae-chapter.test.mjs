import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09AlgaeChapter,unit09AlgaeAssets} from '../components/unit09-algae-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const page=unit09AlgaeChapter(hub);
test('Algae reader covers six mapped sections with four accessible figures',()=>{
 assert.deepEqual([...page.matchAll(/id="algae-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for(const p of [/<figure /g,/<img /g,/aria-label="Open full-size image \d+"/g])assert.equal([...page.matchAll(p)].length,4);
 assert.equal([...page.matchAll(/srcset=/g)].length,3);
 for(const value of ['Picturepest','Robert Schwemmer','Berezovska','CC BY 2.0','CC BY-SA 4.0','auxospore','isomorphic','fucoxanthin','mixotrophy'])assert.ok(page.toLowerCase().includes(value.toLowerCase()),value);
 assert.doesNotMatch(page,/Internal source|\{\{|Working draft|—|--/);
});
test('Native algae table compares characteristic structural traits',()=>{
 assert.match(page,/<caption>Four algal groups and the features that help distinguish them<\/caption>/);
 const original=page.match(/<div class="u09-algae-table">([\s\S]+?)<\/div>/)[1];
 assert.equal([...original.matchAll(/<th scope="row">/g)].length,4);
 assert.equal([...original.matchAll(/<th scope="col">/g)].length,2);
});
test('The original kelp life cycle figure is accessible and watermarked on its bottom layer',()=>{
 const assets=unit09AlgaeAssets();assert.equal(assets.length,1);
 const {path,bytes}=assets[0], svg=bytes.toString('utf8');
 const marks=svg.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]+?)<\/g>/);
 assert.equal([...marks[1].matchAll(/>BioSins\.com<\/text>/g)].length,15);
 assert.match(svg,/<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/);
 for(const label of ['Meiosis','Fertilization','Sporophyte','Gametophytes','Schematic'])assert.ok(svg.includes(label));
 assert.ok(page.includes('/'+path));
});
test('Study D1 is indexable and links reciprocally with Chapter 12',()=>{
 const p=makePages(),h=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'c3/'),cur=p.find(x=>x.path===hub+'d1/');
 assert.equal(p.filter(x=>x.path===hub+'d1/').length,1);
 assert.ok(h.content.includes(hub+'d1/'));assert.ok(prior.content.includes(hub+'d1/'));assert.ok(cur.content.includes(hub+'c3/'));
 assert.equal(cur.indexable,true);assert.notEqual(cur.libraryHidden,true);
});

test('Algae 13.1 to 13.5 preserve scientific distinctions in semantic blocks',()=>{
 const section=n=>page.match(new RegExp('<section[^>]+id="algae-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.match(section(1),/<ol type="a"[^>]*>[\s\S]*<strong>Primary endosymbiosis:<\/strong>[\s\S]*<strong>Secondary endosymbiosis:<\/strong>/);
 assert.match(section(2),/<strong>isomorphic alternation<\/strong>/);
 assert.match(section(3),/<ol[^>]*>[\s\S]*<strong>sporophyte<\/strong>/);
 assert.match(section(3),/<th scope="row">Diploid-dominant cycle, as in <em>Fucus<\/em><\/th>/);
 assert.match(section(4),/<strong>auxospore<\/strong>/);
 assert.match(section(5),/<strong>phototaxis<\/strong>/);
});
