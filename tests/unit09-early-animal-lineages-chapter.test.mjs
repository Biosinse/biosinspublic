import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09EarlyAnimalLineagesChapter,unit09EarlyAnimalLineagesAssets} from '../components/unit09-early-animal-lineages-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09EarlyAnimalLineagesChapter(hub);
test('early animal lineages reader covers six sections in sequence',()=>{
 assert.deepEqual([...html.matchAll(/id="early-animal-lineages-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for (const word of ['choanocyte','pseudocoel','coelom','colloblast','Medusozoa','Hoilungia']) assert.ok(html.includes(word),word);
 assert.doesNotMatch(html,/\{\{|Working draft|—|--/);
});
test('early animal lineages provides five enlargeable, sourced figures',()=>{
 assert.equal((html.match(/Open full-size image</g)||[]).length,5);
 assert.equal((html.match(/480w, /g)||[]).length,3);
 for(const credit of ['Addshore','Bernd Schierwater','Parveson','CC BY 4.0','public domain']) assert.ok(html.includes(credit),credit);
 const figures=unit09EarlyAnimalLineagesAssets();
 assert.equal(figures.length,2);
 for(const f of figures){
  assert.equal((f.bytes.toString().match(/BioSins\.com/g)||[]).length,20);
  assert.match(f.bytes.toString(),/opacity="\.10"/);
 }
});
test('early lineage comparison uses a native accessible table',()=>{
 assert.match(html,/<caption>Recognizing four early animal lineages<\/caption>/);
 for(const name of ['Sponges','Placozoans','Cnidarians','Comb jellies']) assert.ok(html.includes('<th scope="row">'+name+'</th>'));
});
test('early animal lineages route and study navigation are reciprocal',()=>{
 const p=makePages(),index=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'f5/'),ch=p.find(x=>x.path===hub+'g1/');
 assert.equal(p.filter(x=>x.path===hub+'g1/').length,1);
 assert.ok(index.content.includes(hub+'g1/'));
 assert.ok(prior.content.includes(hub+'g1/'));
 assert.ok(ch.content.includes(hub+'f5/'));
});

test('Animal body plans 23.1 through 23.5 use structured comparisons and original figures',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="early-animal-lineages-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [1,2,3,4,5]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol(?: type="a")? class="u09a1-teaching-list">/);}
 assert.match(part(1),/<strong>choanoflagellates<\/strong>/);
 assert.match(part(2),/<strong>Cephalization<\/strong>/);
 assert.match(part(3),/<strong>coelom<\/strong>[\s\S]+data-early-animal-lineages-figure="1"/);
 assert.match(part(4),/data-early-animal-lineages-figure="2"[\s\S]+data-early-animal-lineages-figure="3"/);
 assert.match(part(5),/data-early-animal-lineages-figure="4"[\s\S]+<caption>Recognizing four early animal lineages/);
 for(const url of ['https://pmc.ncbi.nlm.nih.gov/articles/PMC2562698/','https://pubmed.ncbi.nlm.nih.gov/26333190/','https://doi.org/10.3389/fevo.2022.1016357','https://pmc.ncbi.nlm.nih.gov/articles/PMC4605497/'])assert.ok(html.includes(url));
});

test('Section 23.6 compares animal-root hypotheses without treating living lineages as ancestors',()=>{
 const part=html.match(/<section[^>]+id="early-animal-lineages-6"[\s\S]+?<\/section>/)[0];
 assert.match(part,/<th scope="row">Porifera-sister<\/th>/);
 assert.match(part,/<th scope="row">Ctenophora-sister<\/th>/);
 assert.match(part,/<strong>sister group<\/strong>[\s\S]+data-early-animal-lineages-figure="5"/);
 assert.match(part,/<ol type="a"/);
 for(const url of ['https://pubmed.ncbi.nlm.nih.gov/28318975/','https://www.nature.com/articles/s41586-023-05936-6'])assert.ok(part.includes(url));
});
