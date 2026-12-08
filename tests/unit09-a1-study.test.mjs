import test from 'node:test';
import assert from 'node:assert/strict';
import {unit09A1Study} from '../components/unit09-a1-study.mjs';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
import {readFileSync} from 'node:fs';

const html=unit09A1Study();
test('A1 covers exactly ten distinct sequential study groups',()=>{
 assert.deepEqual([...html.matchAll(/id="a1-(\d+)"/g)].map(m=>Number(m[1])),Array.from({length:10},(_,i)=>i+1));
 assert.equal((html.match(/class="u09a1-note"/g)||[]).length,5);
 assert.deepEqual([...html.matchAll(/<h2>1\.(\d+) /g)].map(m=>Number(m[1])),Array.from({length:10},(_,i)=>i+1));
 assert.doesNotMatch(html,/A1\.\d+|—|--|Exam focus:/);
 assert.ok((html.match(/<ol class="u09a1-teaching-list">/g)||[]).length>=4);
 assert.ok((html.match(/<ul class="u09a1-teaching-list">/g)||[]).length>=5);
 assert.ok((html.replace(/<[^>]*>/g,' ').match(/\S+/g)||[]).length>3000);
 assert.doesNotMatch(html,/id="a2-/);
});
test('A1 uses six attributed source images and fifteen original SVG figures',()=>{
 assert.equal((html.match(/<img /g)||[]).length,6);
 assert.equal((html.match(/Original source<\/a>/g)||[]).length,6);
 assert.equal((html.match(/Original BioSins scientific schematic/g)||[]).length,15);
 assert.equal((html.match(/<summary>Enlarge illustration<\/summary>/g)||[]).length,15);
 assert.equal((html.match(/opacity="\.10"[^>]*>BioSins\.com<\/text>/g)||[]).length,450);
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
 assert.match(matches[0].content,/id="a1-10"/);
 assert.match(matches[0].content,/data-unit09-origin="1"/);
 assert.equal((matches[0].content.match(/<section class="u09a1-section" id="origin-[1-8]"/g)||[]).length,8);
 assert.ok(matches[0].styles.includes('/css/unit09-a1-study.css'));
 assert.ok(pages.find(p=>p.path===root+'study/').content.includes(route));
 assert.ok(pages.some(p=>p.path===root+'quick-revision/'));
 assert.doesNotMatch(matches[0].content,/id="a2-/);
});

test('Study landing page introduces evolution before the audited chapter; audited chapters are available',()=>{
 const pages=makeDirectoryPages();
 const root='/exams/csir-net/life-sciences/unit-09/study/';
 const hub=pages.find(p=>p.path===root);
 assert.ok(hub.content.indexOf('Introduction to Evolution')>=0);
 assert.ok(hub.content.indexOf('Introduction to Evolution')<hub.content.indexOf(root+'a1/'));
 assert.ok(hub.styles.includes('/css/unit09-textbook.css'));
 assert.match(hub.content,/Heritable variation/);
 assert.match(hub.content,/Genetic drift/);
 assert.match(hub.content,/10% to 50%/);
 assert.doesNotMatch(hub.content.match(/<article class="u09a1-reader u09-textbook u09-introduction"[\s\S]*?<\/article>/)[0],/—|--/);
 assert.ok(hub.content.includes(root+'a2/'));
 assert.match(pages.find(p=>p.path===root+'a3/').content,/data-unit09-mechanisms="1"/);
 const chapter=pages.find(p=>p.path===root+'a1/');
 assert.ok(chapter.styles.includes('/css/unit09-textbook.css'));
 const miller=html.slice(html.indexOf('id="a1-5"'),html.indexOf('id="a1-6"'));
 assert.match(miller,/<h3>Experimental procedure<\/h3><ol/);
 assert.equal((miller.match(/<ol class="u09a1-teaching-list">.*?<\/ol>/g)||[]).length,1);
});

test('Each textbook section has a scientific illustration and new visual concepts stay in their sections',()=>{
 const sections=[...html.matchAll(/<section class="u09a1-section" id="a1-(\d+)">([\s\S]*?)<\/section>/g)];
 assert.equal(sections.length,10);
 for(const s of sections)assert.match(s[2],/<figure class="u09a1-figure">/,'Missing figure in section '+s[1]);
 for(const [n,label] of [[1,'Essential properties of a living cell'],[3,'Redi’s three meat-container comparisons'],[5,'Paper chromatography of reaction products'],[6,'Components of an RNA nucleotide'],[7,'Repeated wet and dry conditions'],[8,'A bilayer places hydrophobic regions'],[9,'RNA template and complementary sequence'],[10,'Heritable differences can change']])assert.ok(sections[n-1][2].includes(label),label);
});
