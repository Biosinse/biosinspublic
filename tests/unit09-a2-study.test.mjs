import test from 'node:test';
import assert from 'node:assert/strict';
import {unit09A2Study} from '../components/unit09-a2-study.mjs';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
const html=unit09A2Study();
test('A2 contains ten groups and no adjacent topic IDs',()=>{
 assert.deepEqual([...html.matchAll(/id="a2-(\d+)"/g)].map(m=>Number(m[1])),Array.from({length:10},(_,i)=>i+1));
 assert.equal((html.match(/class="u09a1-note"/g)||[]).length,10);
 assert.doesNotMatch(html,/id="a[13]-/);
});
test('A2 contains four attributed photographs and six expandable watermarked schematics',()=>{
 assert.equal((html.match(/<img /g)||[]).length,4);
 assert.equal((html.match(/Original source<\/a>/g)||[]).length,4);
 assert.equal((html.match(/Original BioSins schematic/g)||[]).length,6);
 assert.equal((html.match(/<summary>Enlarge illustration<\/summary>/g)||[]).length,6);
 assert.equal((html.match(/opacity="\.10"[^>]*>BioSins\.com<\/text>/g)||[]).length,180);
 for(const m of html.matchAll(/<img ([^>]+)>/g)){
   assert.match(m[1],/width="\d+"/);assert.match(m[1],/height="\d+"/);
   assert.match(m[1],/alt="[^"]+"/);assert.match(m[1],/loading="lazy"/);
 }
});
test('Unit 09 keeps A1 and A2 separate and links both without starting A3',()=>{
 const pages=makeDirectoryPages();
 const root='/exams/csir-net/life-sciences/unit-09/';
 const hub=pages.find(p=>p.path===root+'study/');
 for(const n of [1,2]){
   const path=root+'study/a'+n+'/';
   assert.equal(pages.filter(p=>p.path===path).length,1);
   assert.ok(hub.content.includes(path));
   assert.ok(pages.find(p=>p.path===path).content.includes('id="a'+n+'-10"'));
 }
 assert.ok(pages.some(p=>p.path===root+'quick-revision/'));
 assert.ok(!pages.some(p=>p.path===root+'study/a3/'));
});
