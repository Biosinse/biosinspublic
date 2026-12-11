import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit13DnaLigases} from '../components/unit13-dna-ligases.mjs';
import {unit13PolIKlenow} from '../components/unit13-pol-i-klenow.mjs';
const ligase=unit13DnaLigases(),pol=unit13PolIKlenow();
test('13A.01.09 distinguishes ligation substrates, adenylation and donor accounting',()=>{
 for(const term of ['ATP','NAD⁺','PPi','NMN','AppDNA','3′-OH','5′-phosphate','LigA','six ATP'])assert.ok(ligase.includes(term),term);
 assert.match(ligase,/<caption>DNA substrate structures<\/caption>/);
 assert.match(ligase,/<caption>Idealized ligation stoichiometry for n ordered duplex fragments<\/caption>/);
 assert.match(ligase,/<ol><li><strong>Enzyme adenylylation\.<\/strong>/);
 assert.equal((ligase.match(/<figure /g)||[]).length,4);
 assert.equal((ligase.match(/<details>/g)||[]).length,8);
 assert.deepEqual([...ligase.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
});
test('13A.01.10 distinguishes full Pol I, Klenow, exo-minus and end processing',()=>{
 for(const term of ['5′→3′','3′→5′','Pol III','Nick translation','exo-minus','42 and 43','pyrophosphate','Klenow'])assert.ok(pol.includes(term),term);
 assert.match(pol,/<caption>Direction and substrate of Pol I activities<\/caption>/);
 assert.match(pol,/<caption>End processing by standard Klenow<\/caption>/);
 assert.match(pol,/<ol><li>An incoming complementary dNTP/);
 assert.equal((pol.match(/<figure /g)||[]).length,2);
 assert.equal((pol.match(/<details>/g)||[]).length,8);
 assert.deepEqual([...pol.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
});
test('Both revised lessons retain existing routes and concept navigation',()=>{
 const pages=makePages(),prefix='/exams/csir-net/life-sciences/unit-13/study/a/01/';
 for(const [n,next] of [['09','10'],['10','11']]){
  const page=pages.find(p=>p.path===prefix+n+'/');
  assert.ok(page,n);
  assert.ok(page.content.includes(prefix+next+'/'));
  assert.match(page.content,/aria-label="Concept navigation"/);
 }
});
