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
