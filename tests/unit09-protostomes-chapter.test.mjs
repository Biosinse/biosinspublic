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
