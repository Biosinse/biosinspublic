import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit13RestrictionStudy} from '../components/unit13-restriction-study.mjs';
import {unit13RestrictionClassification} from '../components/unit13-restriction-classification.mjs';

const rm=unit13RestrictionStudy(),types=unit13RestrictionClassification();
test('First textbook rebuild extends molecular foundations, host-controlled evidence and quantitative reasoning',()=>{
 for(const term of ['base flipping','Efficiency of plating (EOP)','10,000','0.01 or 1%','postsegregational killing','244.14','50%','Hemimethylated DNA','Type IV','DpnI','DpnII'])assert.ok(rm.includes(term),term);
 for(const id of ['rm-base-flip','rm-host-history','rm-system-loss'])assert.ok(rm.includes('data-u13-rebuild-figure="'+id+'"'),id);
 assert.match(rm,/<ol><li>Recognition:/);
 assert.match(rm,/<th scope="row">Restriction/);
 assert.ok(rm.includes('https://commons.wikimedia.org/wiki/File:T4_phage_EM.jpg'));
 assert.ok(rm.includes('https://www.rcsb.org/structure/1ERI'));
 assert.doesNotMatch(rm,/@@[a-zA-Z]+@@/);
});
test('Second textbook rebuild distinguishes molecular classes, subtype overlap, cofactors and cleavage geometry',()=>{
 for(const term of ['R₂M₂S','AAC(N₆)GTGC','25/27','Mod₂Res','Type IIM','BfiI','McrB','McrC','GTP','16,384','8,192','Cas12','Cas13'])assert.ok(types.includes(term),term);
 for(const id of ['re-cut-positions','re-type-i','re-type-ii-ends','re-type-iii','re-type-iv'])assert.ok(types.includes('data-u13-rebuild-figure="'+id+'"'),id);
 assert.deepEqual([...types.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:16},(_,i)=>i+1));
 assert.equal((types.match(/<details>/g)||[]).length,10);
 assert.match(types,/1eri-assembly-1\.jpeg/);
 assert.match(types,/4zcf-assembly-1\.jpeg/);
 assert.doesNotMatch(types,/@@[a-zA-Z]+@@/);
});
test('All eight added diagrams are accessible, explicitly schematic and branded',()=>{
 const diagrams=[...(rm+types).matchAll(/<figure class="u13-diagram" data-u13-rebuild-figure="([^"]+)">([\s\S]*?)<\/figure>/g)];
 assert.equal(diagrams.length,8);
 assert.equal(new Set(diagrams.map(m=>m[1])).size,8);
 for(const [,id,body] of diagrams){
  assert.match(body,/<svg[^>]*role="img" aria-label="[^"]+"/,id);
  assert.match(body,/BioSins\.com/,id);
  assert.match(body,/Original BioSins schematic/,id);
  assert.doesNotMatch(body,/undefined|NaN/,id);
 }
});
test('Existing routes and navigation are preserved without expanding the scope to a third lesson',()=>{
 const pages=makePages(),root='/exams/csir-net/life-sciences/unit-13/study/a/01/';
 for(const [n,next] of [['01','02'],['02','03']]){
  const page=pages.find(p=>p.path===root+n+'/');
  assert.ok(page,n);
  assert.ok(page.content.includes(root+next+'/'));
  assert.match(page.content,/aria-label="Concept navigation"/);
 }
});
