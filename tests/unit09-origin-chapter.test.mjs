import test from 'node:test';
import assert from 'node:assert/strict';
import {chapterTitle,unit09OriginChapter,unit09ChapterAssets} from '../components/unit09-origin-chapter.mjs';
import {makePages} from '../components/pages.mjs';

test('audited chapter renders all eight text sections, an introduction, 35 images and all legacy anchors',()=>{
 const html=unit09OriginChapter();
 assert.deepEqual([...html.matchAll(/<section class="u09a1-section" id="origin-(\d+)"/g)].map(m=>Number(m[1])),[1,2,3,4,5,6,7,8]);
 assert.deepEqual([...html.matchAll(/id="a1-(\d+)"/g)].map(m=>Number(m[1])).sort((a,b)=>a-b),[1,2,3,4,5,6,7,8,9,10]);
 assert.equal((html.match(/<img /g)||[]).length,35);
 assert.equal((html.match(/class="u09-origin-enlarge"/g)||[]).length,35);
 assert.equal((html.match(/<table>/g)||[]).length,33);
 assert.match(html,/<h2 id="origin-introduction-title">Introduction<\/h2>/);
 assert.ok(html.indexOf('id="origin-introduction"')<html.indexOf('id="origin-1"'));
 assert.match(html,/<h4>a\. Francesco Redi&#39;s experiment \(1668\)<\/h4>/);
 assert.match(html,/<strong>abiogenesis<\/strong>/);
 assert.match(html,/<h2 id="origin-2-title">1\.2 Primitive Earth and the Early Atmosphere<\/h2>/);
 assert.match(html,/<strong>An anoxic atmosphere is not necessarily a strongly reducing atmosphere\.<\/strong>/);
 assert.match(html,/<strong>ribozymes<\/strong>/);
 assert.match(html,/<strong>mutually dependent RNA enzymes<\/strong>/);
 assert.doesNotMatch(html,/<strong>Heredity<\/strong>/);
 assert.match(html,/<strong>biosignature<\/strong>/);
 assert.match(html,/<strong>Serpentinisation<\/strong>/);
 assert.match(html,/<ol type="a" class="u09a1-teaching-list">/);
 assert.match(html,/<strong>Chemical evolution<\/strong>/);
 assert.match(html,/<strong>Coacervates<\/strong>/);
 assert.match(html,/<sub>f<\/sub>/);
 assert.match(html,/<h2 id="origin-3-title">1\.3 Chemical Evolution and the Miller–Urey Experiment<\/h2>/);
 assert.match(html,/<strong>Answer: H₂O\.<\/strong>/);
 assert.doesNotMatch(html,/Distance travelled by solute = 3 cm/);
 assert.match(html,/<h2 id="origin-4-title">1\.4 Formation of Biological Building Blocks and Polymers<\/h2>/);
 assert.match(html,/<strong>proteinoids<\/strong>/);
 assert.match(html,/<strong>depsipeptides<\/strong>/);
 assert.match(html,/original practice questions, not previous-year questions/);
 assert.match(html,/<h2 id="origin-5-title">1\.5 Coacervates, Microspheres and Protocells<\/h2>/);
 assert.match(html,/<strong>Liquid–liquid phase separation \(LLPS\)<\/strong>/);
 assert.doesNotMatch(html,/editorial-drafts|coverage-register|&lt;(?:img|figure|sub)|id="a2-/);
 for(const m of html.matchAll(/<img ([^>]+)>/g))assert.match(m[1],/width="\d+" height="\d+" loading="lazy" decoding="async" alt="[^"]+"/);
 const owned=unit09ChapterAssets();assert.equal(owned.length,28);
 for(const a of owned){
  const s=a.bytes.toString('utf-8');
  const group=s.match(/<g [^>]*opacity="\.10"[^>]*>([\s\S]*?)<\/g>/);
  assert.equal((group?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,a.path);
  assert.match(s,/<title/);
  assert.ok(html.includes('/'+a.path));
 }
});
test('the only current Chapter 1 is reached from the existing Unit 09 Study route',()=>{
 const pages=makePages();
 const root='/exams/csir-net/life-sciences/unit-09/';
 const hub=pages.find(p=>p.path===root+'study/'),a1=pages.find(p=>p.path===root+'study/a1/'),a2=pages.find(p=>p.path===root+'study/a2/');
 assert.ok(hub.content.includes(root+'study/a1/'));
 assert.equal(a1.title,chapterTitle);
 assert.equal(a1.indexable,true);
 assert.equal(a2.indexable,true);
 assert.match(a2.content,/data-unit09-cellular="1"/);
 assert.ok(a1.content.includes(root+'study/a2/'));
 for(const path of ['practice/','previous-year-papers/','quick-revision/'])assert.ok(pages.some(p=>p.path===root+path),path);
});
