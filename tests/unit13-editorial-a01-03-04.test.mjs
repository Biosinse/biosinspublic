import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit13RestrictionNomenclature} from '../components/unit13-restriction-nomenclature.mjs';
import {unit13RecognitionPalindromes} from '../components/unit13-recognition-palindromes.mjs';

const nomenclature=unit13RestrictionNomenclature(),recognition=unit13RecognitionPalindromes();
test('Unit 13 nomenclature retains source, enzyme class and role distinctions',()=>{
 for(const word of ['EcoRI','EcoRII','HindIII','EcoP15I','M.EcoRI','R.EcoRI','Nt.BspQI','Nb.BsmI','REBASE','Isoschizomers','25','27'])assert.ok(nomenclature.includes(word),word);
 assert.match(nomenclature,/<caption>Cognate protein and gene identifiers<\/caption>/);
 assert.match(nomenclature,/<ol><li><strong>Genus:<\/strong>/);
 assert.equal((nomenclature.match(/<figure /g)||[]).length,7);
 assert.deepEqual([...nomenclature.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:17},(_,i)=>i+1));
});
test('Recognition lesson distinguishes exact and degenerate symmetry and sequence probability',()=>{
 for(const word of ['AAGC','GCTT','CCAGG','CCTGG','GTYRAC','AAC(N₆)GTGC','4⁻ⁿ','L − k + 1','inclusion–exclusion','0.000324','3A4K'])assert.ok(recognition.includes(word),word);
 assert.match(recognition,/<caption>Orientation and probability of recognition motifs<\/caption>/);
 assert.match(recognition,/<strong>exact DNA palindrome<\/strong>/);
 assert.equal((recognition.match(/<figure /g)||[]).length,8);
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

test('Expanded nomenclature distinguishes regulatory and putative proteins from activity records',()=>{
 for(const term of ['C.PvuII','I-SceI','PI-SceI','F-SceI','25/27','Problem D','Sequence homology'])assert.ok(nomenclature.includes(term),term);
 assert.equal((nomenclature.match(/<details>/g)||[]).length,9);
 assert.match(nomenclature,/data-u13-rebuild-figure="name-record"/);
 assert.match(nomenclature,/data-u13-rebuild-figure="name-nick"/);
 assert.match(nomenclature,/1ERI/);
});
test('Expanded sequence lesson covers exact, degenerate, bipartite and overlapping motif families',()=>{
 for(const term of ['GTCAAC','GTTGAC','GTCGAC','GTTAAC','7/16','700 coordinates','13 positions','7 specified','3′ TGCA overhang','65,536'])assert.ok(recognition.includes(term),term);
 assert.equal((recognition.match(/<details>/g)||[]).length,8);
 for(const id of ['motif-symmetry','motif-degeneracy','motif-bipartite','motif-windows'])assert.ok(recognition.includes('data-u13-rebuild-figure="'+id+'"'),id);
 assert.match(recognition,/3A4K/);
});
test('Six new illustrations have accessible labels, explicit schematic captions and unique IDs',()=>{
 const figures=[...(nomenclature+recognition).matchAll(/<figure class="u13-diagram" data-u13-rebuild-figure="([^"]+)">([\s\S]*?)<\/figure>/g)];
 assert.equal(figures.length,6);
 assert.equal(new Set(figures.map(m=>m[1])).size,6);
 for(const [,id,html] of figures){
  assert.match(html,/<svg[^>]*role="img" aria-label="[^"]+"/,id);
  assert.match(html,/BioSins\.com/,id);
  assert.match(html,/Original BioSins schematic/,id);
  assert.doesNotMatch(html,/undefined|NaN/,id);
 }
 assert.doesNotMatch(nomenclature+recognition,/@@[a-zA-Z]+@@/);
});
