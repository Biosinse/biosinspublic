import test from 'node:test';
import assert from 'node:assert/strict';
import {extraKannadaBanks} from '../data/kannada-mega-banks.mjs';
import {makePages} from '../components/pages.mjs';
import {kannadaRoot,legacyKannada} from '../components/shared-subjects.mjs';
test('first mega-bank batch publishes 160 distinct nonempty reference entries',()=>{
 const expected={'difficult-words':50,'verb-roots':40,'paired-words':40,'spoken-written':30};
 const pages=makePages(),byPath=new Map(pages.map(p=>[p.path,p]));
 const rows=extraKannadaBanks.flatMap(bank=>bank.groups.flatMap(g=>g.rows));
 assert.equal(rows.length,160);assert.equal(new Set(rows.map(r=>r[0])).size,160);
 for(const bank of extraKannadaBanks){
  const entries=bank.groups.flatMap(g=>g.rows);
  assert.equal(entries.length,expected[bank.slug]);assert.ok(entries.every(r=>r.length===4&&r.every(x=>x.trim())));
  const page=byPath.get(kannadaRoot+'reference/'+bank.slug+'/');assert.ok(page);
  assert.equal((page.content.match(/<tr data-kg-bank-row>/g)||[]).length,expected[bank.slug]);
  assert.match(page.content,/data-kg-bank-search/);
  assert.ok(page.content.includes('https://alar.ink/'));
  assert.ok(byPath.get(kannadaRoot).content.includes(page.path));
 }
 for(const [lesson,slug] of [['verbs','verb-roots'],['indeclinables','paired-words'],['spelling','spoken-written'],['synonyms','difficult-words'],['comprehension','difficult-words']]){
  assert.ok(byPath.get(legacyKannada+lesson+'/').content.includes(kannadaRoot+'reference/'+slug+'/'));
 }
});
