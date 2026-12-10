import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09ProtostomesChapter,unit09ProtostomesAssets} from '../components/unit09-protostomes-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09ProtostomesChapter(hub);
test('protostome reader covers six sections in sequence',()=>{
 assert.deepEqual([...html.matchAll(/id="protostomes-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for (const word of ['Spiralia','Ecdysozoa','Pancrustacea','Velvet worms','trochophore','tagmosis']) assert.ok(html.includes(word),word);
 assert.doesNotMatch(html,/\{\{|Working draft|—|--/);
});
test('protostome provides six enlargeable, sourced figures',()=>{
 assert.equal((html.match(/Open full-size image</g)||[]).length,6);
 assert.equal((html.match(/480w, /g)||[]).length,4);
 for(const credit of ['Alexander Semenov','Jerry Kirkhart','Palica','RataDeBambu','CC BY-SA 3.0']) assert.ok(html.includes(credit),credit);
 const figures=unit09ProtostomesAssets();
 assert.equal(figures.length,2);
 for(const f of figures){
  assert.equal((f.bytes.toString().match(/BioSins\.com/g)||[]).length,20);
  assert.match(f.bytes.toString(),/opacity="\.10"/);
 }
});
test('protostome comparison uses a native accessible table',()=>{
 assert.match(html,/<caption>Comparing representative protostomes<\/caption>/);
 for(const name of ['Annelids','Molluscs','Nematodes','Arthropods']) assert.ok(html.includes('<th scope="row">'+name+'</th>'));
});
test('protostome route and study navigation are reciprocal',()=>{
 const p=makePages(),index=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'g1/'),ch=p.find(x=>x.path===hub+'g2/');
 assert.equal(p.filter(x=>x.path===hub+'g2/').length,1);
 assert.ok(index.content.includes(hub+'g2/'));
 assert.ok(prior.content.includes(hub+'g2/'));
 assert.ok(ch.content.includes(hub+'g1/'));
});

test('Protostome sections 24.1 to 24.4 distinguish phylogeny, spiralian feeding and body plans',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="protostomes-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [1,2,3,4]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol(?: type="a")? class="u09a1-teaching-list">/);}
 assert.match(part(1),/data-protostomes-figure="1"[\s\S]+<strong>Ecdysozoa<\/strong>[\s\S]+<caption>Comparing representative protostomes/);
 assert.match(part(2),/<strong>Protonephridia<\/strong>/);
 assert.match(part(3),/<strong>Metamerism<\/strong>[\s\S]+data-protostomes-figure="2"/);
 assert.match(part(4),/<strong>Torsion<\/strong>[\s\S]+data-protostomes-figure="3"/);
 for(const url of ['https://pubmed.ncbi.nlm.nih.gov/9168109/','https://pubmed.ncbi.nlm.nih.gov/30639106/','https://pubmed.ncbi.nlm.nih.gov/21368831/','https://pmc.ncbi.nlm.nih.gov/articles/PMC6952402/'])assert.ok(html.includes(url));
});

test('Sections 24.5 and 24.6 distinguish ecdysozoan molting and arthropod tagmata',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="protostomes-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.match(part(5),/<strong>ecdysis<\/strong>[\s\S]+data-protostomes-figure="4"/);
 assert.match(part(5),/<ol class="u09a1-teaching-list">/);
 assert.match(part(6),/<strong>Tagmosis<\/strong>[\s\S]+data-protostomes-figure="5"[\s\S]+data-protostomes-figure="6"[\s\S]+<strong>Pancrustacea<\/strong>/);
 assert.match(part(6),/<ol type="a"/);
 assert.ok(part(6).includes('https://pubmed.ncbi.nlm.nih.gov/20147900/'));
});
