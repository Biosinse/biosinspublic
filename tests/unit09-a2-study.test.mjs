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
test('Unit 09 publishes only the new chapter and preserves the unlisted A2 bookmark',()=>{
 const pages=makeDirectoryPages();
 const root='/exams/csir-net/life-sciences/unit-09/';
 const a1=root+'study/a1/',a2=root+'study/a2/';
 const hub=pages.find(p=>p.path===root+'study/'),wait=pages.find(p=>p.path===a2);
 assert.equal(pages.filter(p=>p.path===a2).length,1);
 assert.ok(hub.content.includes(a1));
 assert.ok(!hub.content.includes(a2));
 assert.match(wait.content,/Earlier draft notes are not part/);
 assert.doesNotMatch(wait.content,/id="a2-\d+"/);
 assert.equal(wait.indexable,false);
 assert.equal(wait.libraryHidden,true);
 assert.ok(pages.some(p=>p.path===root+'quick-revision/'));
 assert.ok(!pages.some(p=>p.path===root+'study/a3/'));
});
