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
