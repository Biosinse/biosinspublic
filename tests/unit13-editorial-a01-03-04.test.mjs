import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit13RestrictionNomenclature} from '../components/unit13-restriction-nomenclature.mjs';
import {unit13RecognitionPalindromes} from '../components/unit13-recognition-palindromes.mjs';

const nomenclature=unit13RestrictionNomenclature(),recognition=unit13RecognitionPalindromes();
test('Unit 13 nomenclature retains source, enzyme class and role distinctions',()=>{
 for(const word of ['EcoRI','EcoRII','HindIII','EcoP15I','M.EcoRI','R.EcoRI','Nt.BspQI','Nb.BsmI','REBASE','Isoschizomers','25','27'])assert.ok(nomenclature.includes(word),word);
 assert.match(nomenclature,/<caption>Cognate protein and gene identifiers<\/caption>/);
 assert.match(nomenclature,/<ol><li>Use the first letter/);
 assert.equal((nomenclature.match(/<figure /g)||[]).length,5);
 assert.deepEqual([...nomenclature.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:17},(_,i)=>i+1));
});
test('Recognition lesson distinguishes exact and degenerate symmetry and sequence probability',()=>{
 for(const word of ['AAGC','GCTT','CCAGG','CCTGG','GTYRAC','AAC(N₆)GTGC','4⁻ⁿ','L − k + 1','inclusion–exclusion','0.000324','3A4K'])assert.ok(recognition.includes(word),word);
 assert.match(recognition,/<caption>Orientation and probability of recognition motifs<\/caption>/);
 assert.match(recognition,/<strong>exact DNA palindrome<\/strong>/);
 assert.equal((recognition.match(/<figure /g)||[]).length,4);
 assert.deepEqual([...recognition.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:18},(_,i)=>i+1));
});
test('Both original lesson routes and concept navigation remain intact',()=>{
 const pages=makePages(),prefix='/exams/csir-net/life-sciences/unit-13/study/a/01/';
 for(const [n,next] of [['03','04'],['04','05']]){
  const page=pages.find(p=>p.path===prefix+n+'/');
  assert.ok(page,n);
  assert.ok(page.content.includes(prefix+next+'/'));
  assert.match(page.content,/aria-label="Concept navigation"/);
 }
});
