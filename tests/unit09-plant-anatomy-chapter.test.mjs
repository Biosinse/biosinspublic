import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09PlantAnatomyChapter,unit09PlantAnatomyAssets} from '../components/unit09-plant-anatomy-chapter.mjs';
const hub='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09PlantAnatomyChapter(hub);
test('plant anatomy reader covers six sections in sequence',()=>{
 assert.deepEqual([...html.matchAll(/id="plant-anatomy-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 for (const word of ['Casparian strip','pericycle','palisade','Kranz','cork cambium','adventitious root']) assert.ok(html.includes(word),word);
 assert.doesNotMatch(html,/\{\{|Working draft|—|--/);
});
test('plant anatomy provides five enlargeable, sourced figures',()=>{
 assert.equal((html.match(/Open full-size image</g)||[]).length,5);
 assert.equal((html.match(/640w, /g)||[]).length,3);
 for(const credit of ['Jon Houseman','Berkshire Community College Bioscience Image Library','CC BY-SA 4.0','CC0']) assert.ok(html.includes(credit),credit);
 const figures=unit09PlantAnatomyAssets();
 assert.equal(figures.length,2);
 for(const f of figures){
  assert.equal((f.bytes.toString().match(/BioSins\.com/g)||[]).length,20);
  assert.match(f.bytes.toString(),/opacity="\.10"/);
 }
});
test('modified organs comparison uses a native accessible table',()=>{
 assert.match(html,/<caption>Recognizing modified plant organs<\/caption>/);
 for(const name of ['Storage root','Stem tuber','Bulb','Leaf-derived tendril']) assert.ok(html.includes('<th scope="row">'+name+'</th>'));
});
test('plant anatomy route and study navigation are reciprocal',()=>{
 const p=makePages(),index=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'f4/'),ch=p.find(x=>x.path===hub+'f5/');
 assert.equal(p.filter(x=>x.path===hub+'f5/').length,1);
 assert.ok(index.content.includes(hub+'f5/'));
 assert.ok(prior.content.includes(hub+'f5/'));
 assert.ok(ch.content.includes(hub+'f4/'));
});

test('Plant organ identification uses native comparisons and stepwise evidence',()=>{
 const part=html.match(/<section[^>]+id="plant-anatomy-1"[\s\S]+?<\/section>/)[0];
 assert.equal([...part.matchAll(/<table>/g)].length,2);
 assert.match(part,/<ol class="u09a1-teaching-list">/);
 assert.match(part,/<strong>axillary bud<\/strong>/);
 assert.match(part,/<td>Stem tuber<\/td><td>Storage root<\/td>/);
});

test('Plant anatomy sections 22.2 to 22.6 teach developmental origin, transport, growth and convergence',()=>{
 const part=n=>html.match(new RegExp('<section[^>]+id="plant-anatomy-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [2,3,4,5,6]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol class="u09a1-teaching-list">/);}
 assert.match(part(2),/<strong>adventitious root<\/strong>[\s\S]+data-plant-anatomy-figure="1"/);
 assert.match(part(3),/<ol type="a" class="u09a1-teaching-list">[\s\S]+<strong>Casparian strip<\/strong>[\s\S]+data-plant-anatomy-figure="2"[\s\S]+data-plant-anatomy-figure="3"/);
 assert.match(part(4),/<th scope="row">Vascular cambium<\/th><td>Secondary xylem<\/td><td>Secondary phloem<\/td>/);
 assert.match(part(4),/data-plant-anatomy-figure="4"/);
 assert.match(part(5),/data-plant-anatomy-figure="5"[\s\S]+<strong>Kranz anatomy<\/strong>/);
 assert.match(part(6),/<caption>Recognizing modified plant organs[\s\S]+<strong>Convergent evolution<\/strong>/);
 for(const url of ['https://pubmed.ncbi.nlm.nih.gov/22665765/','https://www.nature.com/articles/s41586-018-0837-0','https://pmc.ncbi.nlm.nih.gov/articles/PMC6679360/'])assert.ok(html.includes(url));
});
