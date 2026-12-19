import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit13T4DnaPolymerase} from '../components/unit13-t4-dna-polymerase.mjs';
import {unit13ThermostablePolymerases} from '../components/unit13-thermostable-polymerases.mjs';
const t4=unit13T4DnaPolymerase(),thermal=unit13ThermostablePolymerases();
test('13A.01.11 retains T4-specific evidence, proofreading and end-processing calculations',()=>{
 for(const term of ['gp43','gene 43','family B','3′→5′','5′→3′','17702757','8262948','100 − 2 + 6 = 104','RB69','Klenow'])assert.ok(t4.includes(term),term);
 assert.match(t4,/<caption>T4 DNA polymerase and end geometry<\/caption>/);
 assert.match(t4,/<ol><li>A complementary dNTP/);
 assert.equal((t4.match(/<figure /g)||[]).length,2);
 assert.equal((t4.match(/<details>/g)||[]).length,8);
 assert.deepEqual([...t4.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
});
test('13A.01.12 separates thermostability, fidelity, hot-start and amplification calculations',()=>{
 for(const term of ['Thermus aquaticus','Pyrococcus furiosus','Taq','Pfu','Processivity','Hot-start activity','56.68704','0.995%','N₀(1 + E)ⁿ','3′→5′'])assert.ok(thermal.includes(term),term);
 assert.match(thermal,/<caption>Polymerase properties and their definitions<\/caption>/);
 assert.match(thermal,/<caption>Experimental measurements of polymerase properties<\/caption>/);
 assert.match(thermal,/<ol><li>Denaturation:/);
 assert.equal((thermal.match(/<figure /g)||[]).length,2);
 assert.equal((thermal.match(/<details>/g)||[]).length,8);
 assert.deepEqual([...thermal.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
});
test('Both revised lessons retain existing routes and concept navigation',()=>{
 const pages=makePages(),prefix='/exams/csir-net/life-sciences/unit-13/study/a/01/';
 for(const [n,next] of [['11','12'],['12','13']]){
  const page=pages.find(p=>p.path===prefix+n+'/');
  assert.ok(page,n);
  assert.ok(page.content.includes(prefix+next+'/'));
  assert.match(page.content,/aria-label="Concept navigation"/);
 }
});
