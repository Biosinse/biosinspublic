import {batch02Banks} from '../data/kannada-mega-batch02.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {extraKannadaBanks} from '../data/kannada-mega-banks.mjs';
import {makePages} from '../components/pages.mjs';
import {kannadaRoot,legacyKannada} from '../components/shared-subjects.mjs';
test('first mega-bank batch publishes 1800 distinct nonempty reference entries',()=>{
 const expected={'difficult-words':713,'verb-roots':536,'paired-words':256,'spoken-written':295};
 const pages=makePages(),byPath=new Map(pages.map(p=>[p.path,p]));
 const rows=extraKannadaBanks.flatMap(bank=>bank.groups.flatMap(g=>g.rows));
 assert.equal(rows.length,1800);assert.equal(new Set(rows.map(r=>r[0])).size,1800);
 for(const bank of extraKannadaBanks){
  const entries=bank.groups.flatMap(g=>g.rows);
  assert.equal(entries.length,expected[bank.slug]);assert.ok(entries.every(r=>r.length===4&&r.every(x=>x.trim())));
  const page=byPath.get(kannadaRoot+'reference/'+bank.slug+'/');assert.ok(page);
  assert.equal((page.content.match(/<tr data-kg-bank-row>/g)||[]).length,expected[bank.slug]);
  assert.match(page.content,/data-kg-bank-search/);
  assert.ok(!page.content.includes('<h2>ಆಕರಗಳು</h2>'));
  assert.ok(!page.content.includes('https://alar.ink/'));
  assert.ok(byPath.get(kannadaRoot).content.includes(page.path));
 }
 for(const [lesson,slug] of [['verbs','verb-roots'],['indeclinables','paired-words'],['spelling','spoken-written'],['synonyms','difficult-words'],['comprehension','difficult-words']]){
  assert.ok(byPath.get(legacyKannada+lesson+'/').content.includes(kannadaRoot+'reference/'+slug+'/'));
 }
});

test('all published Kannada banks have a separate, populated English column',()=>{
 const pages=makePages().filter(p=>p.path.startsWith(kannadaRoot+'reference/'));
 assert.equal(pages.length,13);
 let count=0;
 for(const p of pages){
  const rows=[...p.content.matchAll(/<tr data-kg-bank-row>([\s\S]*?)<\/tr>/g)];
  assert.ok(rows.length,p.path);
  assert.ok(!p.content.includes('<h2>ಆಕರಗಳು</h2>'),p.path);
  assert.match(p.content,/class="kg-english kg-bank-translation" lang="en">English (meaning|reference notes)<\/th>/);
  for(const row of rows){
   assert.match(row[1],/<td class="kg-english kg-bank-translation" lang="en" data-kg-bank-english>[^<\s][^<]*<\/td>/,p.path);
  }
  count+=rows.length;
 }
 assert.equal(count,4653);
});

test('expanded historical banks preserve 24 lesson pairs and include 293 additional forms',()=>{
 const expected={'tadbhava-tatsama':188,'old-kannada':129};const pages=makePages();
 for(const bank of batch02Banks){const rows=bank.groups.flatMap(g=>g.rows);assert.equal(rows.length,expected[bank.slug]);assert.equal(new Set(rows.map(r=>r[0])).size,rows.length);assert.ok(rows.every(r=>r.length===5&&r.every(x=>x.trim())));const page=pages.find(p=>p.path===kannadaRoot+'reference/'+bank.slug+'/');assert.ok(page);assert.equal((page.content.match(/<tr data-kg-bank-row>/g)||[]).length,rows.length);assert.ok(pages.find(p=>p.path===legacyKannada+'tadbhava-tatsama/').content.includes(page.path));}
});


test('strict audit preserves independent tadbhava equations and verb glosses',()=>{
 const pages=makePages(), tad=pages.find(p=>p.path===legacyKannada+'tadbhava-tatsama/'), verbs=pages.find(p=>p.path===legacyKannada+'verbs/');
 assert.ok(tad);assert.ok(verbs);
 for(const pair of ['ಚಂದ್ರ → ಚಂದಿರ','ವರ್ಷ → ವರುಷ','ರಾಕ್ಷಸ → ರಕ್ಕಸ','ಆಶ್ಚರ್ಯ → ಅಚ್ಚರಿ']){
  assert.ok(tad.content.includes('aria-label="'+pair+'"'),pair);
 }
 assert.ok(!tad.content.includes('aria-label="ಚಂದ್ರ → ಚಂದಿರ ವರ್ಷ → ವರುಷ"'));
 assert.ok(!tad.content.includes('aria-label="ರಾಕ್ಷಸ → ರಕ್ಕಸ ಆಶ್ಚರ್ಯ → ಅಚ್ಚರಿ"'));
 assert.ok(verbs.content.includes('ಬರೆದ ಪಠ್ಯವನ್ನು ಗ್ರಹಿಸುವುದು ಅಥವಾ ಅಧ್ಯಯನ ಮಾಡುವುದು'));
});
