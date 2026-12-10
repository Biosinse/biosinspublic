import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09EarlyVertebratesChapter,unit09EarlyVertebratesAssets} from '../components/unit09-early-vertebrates-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09EarlyVertebratesChapter(hub);
test('early vertebrates reader covers six sections in sequence',()=>{
 assert.deepEqual([...html.matchAll(/id="early-vertebrates-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for (const word of ['Ambulacraria','notochord','Cyclostomata','echinoderms','lungfishes','Tiktaalik']) assert.ok(html.includes(word),word);
 assert.doesNotMatch(html,/\{\{|Working draft|—|--/);
});
test('early vertebrates reader provides six enlargeable, sourced figures',()=>{
 assert.equal((html.match(/Open full-size image</g)||[]).length,6);
 assert.equal((html.match(/480w, /g)||[]).length,4);
 for(const credit of ['Julian Finn','Necrophorus','Jon Houseman','Matt Mechtley','CC BY-SA 3.0']) assert.ok(html.includes(credit),credit);
 const figures=unit09EarlyVertebratesAssets();
 assert.equal(figures.length,2);
 for(const f of figures){
  assert.equal((f.bytes.toString().match(/BioSins\.com/g)||[]).length,20);
  assert.match(f.bytes.toString(),/opacity="\.10"/);
 }
});
test('chordate comparison uses a native accessible table',()=>{
 assert.match(html,/<caption>Comparing living chordate groups<\/caption>/);
 for(const name of ['Lancelets','Tunicates','Vertebrates']) assert.ok(html.includes('<th scope="row">'+name+'</th>'));
});
test('early vertebrates route and study navigation are reciprocal',()=>{
 const p=makePages(),index=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'g2/'),ch=p.find(x=>x.path===hub+'g3/');
 assert.equal(p.filter(x=>x.path===hub+'g3/').length,1);
 assert.ok(index.content.includes(hub+'g3/'));
 assert.ok(prior.content.includes(hub+'g3/'));
 assert.ok(ch.content.includes(hub+'g2/'));
});

test('Sections 25.1 to 25.3 distinguish development, echinoderm hydraulics and hemichordate anatomy',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="early-vertebrates-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [1,2,3]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol(?: type="a")? class="u09a1-teaching-list">/);}
 assert.match(part(1),/<strong>Ambulacraria<\/strong>/);
 assert.match(part(2),/data-early-vertebrates-figure="1"[\s\S]+<strong>water vascular system<\/strong>/);
 assert.match(part(3),/data-early-vertebrates-figure="2"[\s\S]+<strong>stomochord<\/strong>/);
 for(const url of ['https://pubmed.ncbi.nlm.nih.gov/33741592/','https://pubmed.ncbi.nlm.nih.gov/41528874/'])assert.ok(html.includes(url));
});

test('Sections 25.4 to 25.6 preserve chordate figures and distinguish vertebrate relationships and fin evolution',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="early-vertebrates-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [4,5,6]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol(?: type="a")? class="u09a1-teaching-list">/);}
 assert.match(part(4),/data-early-vertebrates-figure="3"[\s\S]+<strong>Olfactores<\/strong>[\s\S]+data-early-vertebrates-figure="4"/);
 assert.match(part(5),/<strong>Cyclostomata<\/strong>[\s\S]+data-early-vertebrates-figure="5"[\s\S]+<caption>Comparing living chordate groups/);
 assert.match(part(6),/data-early-vertebrates-figure="6"[\s\S]+<strong>fin-to-limb transition<\/strong>/);
 for(const url of ['https://doi.org/10.1038/nature04336','https://pmc.ncbi.nlm.nih.gov/articles/PMC2984222/','https://doi.org/10.1038/nature04637','https://pubmed.ncbi.nlm.nih.gov/33461212/'])assert.ok(html.includes(url));
});
