import test from 'node:test';
import assert from 'node:assert/strict';
import {unit09A1Study} from '../components/unit09-a1-study.mjs';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
import {readFileSync} from 'node:fs';

const html=unit09A1Study();
test('A1 covers exactly ten distinct sequential study groups',()=>{
 assert.deepEqual([...html.matchAll(/id="a1-(\d+)"/g)].map(m=>Number(m[1])),Array.from({length:10},(_,i)=>i+1));
 assert.equal((html.match(/class="u09a1-note"/g)||[]).length,10);
 assert.doesNotMatch(html,/id="a2-/);
});
test('A1 uses six attributed source images and six original SVG figures',()=>{
 assert.equal((html.match(/<img /g)||[]).length,6);
 assert.equal((html.match(/Original source<\/a>/g)||[]).length,6);
 assert.equal((html.match(/Original BioSins scientific schematic/g)||[]).length,6);
 assert.equal((html.match(/<summary>Enlarge illustration<\/summary>/g)||[]).length,6);
 assert.equal((html.match(/opacity="\.10"[^>]*>BioSins\.com<\/text>/g)||[]).length,180);
 for(const m of html.matchAll(/<img ([^>]+)>/g)){
  assert.match(m[1],/width="\d+"/);assert.match(m[1],/height="\d+"/);assert.match(m[1],/alt="[^"]+"/);assert.match(m[1],/loading="lazy"/);
 }
 const css=readFileSync(new URL('../css/unit09-a1-study.css',import.meta.url),'utf8');
 assert.match(css,/object-fit:contain/);assert.doesNotMatch(css,/object-fit:\s*cover/);
});
test('Unit 09 Study links to exactly one A1 reader and retains Unit 09 quick revision',()=>{
 const pages=makeDirectoryPages();
 const root='/exams/csir-net/life-sciences/unit-09/';
 const route=root+'study/a1/';
 const matches=pages.filter(p=>p.path===route);
 assert.equal(matches.length,1);
 assert.ok(matches[0].content.includes('id="a1-10"'));
 assert.ok(matches[0].styles.includes('/css/unit09-a1-study.css'));
 assert.ok(pages.find(p=>p.path===root+'study/').content.includes(route));
 assert.ok(pages.some(p=>p.path===root+'quick-revision/'));
 assert.ok(!pages.some(p=>p.path===root+'study/a2/'));
});
