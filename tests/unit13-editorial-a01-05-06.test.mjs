import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit13StickyBluntEnds} from '../components/unit13-sticky-blunt-ends.mjs';
import {unit13IsoNeoIsocaudomers} from '../components/unit13-iso-neo-isocaudomers.mjs';
const ends=unit13StickyBluntEnds(),pairs=unit13IsoNeoIsocaudomers();
test('13A.01.05 distinguishes strand polarity, terminal chemistry and compatible termini',()=>{
 for(const term of ['5′ overhang','3′ overhang','Blunt','AATT','GTAC','GATC','5′ phosphate','3′ hydroxyl','1X9N','AACG','CGTT'])assert.ok(ends.includes(term),term);
 assert.match(ends,/<caption>End geometry from aligned cleavage coordinates<\/caption>/);
 assert.match(ends,/<caption>DNA end chemistry and junction properties<\/caption>/);
 assert.match(ends,/<ol><li>Locate the cleavage coordinate/);
 assert.equal((ends.match(/<figure /g)||[]).length,3);
 assert.equal((ends.match(/<details>/g)||[]).length,8);
 assert.deepEqual([...ends.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:16},(_,i)=>i+1));
});
test('13A.01.06 distinguishes enzyme pair relationships, methylation and hybrid junctions',()=>{
 for(const term of ['HpaII','MspI','SmaI','XmaI','BamHI','BglII','GGATCT','AGATCC','1YFI','500 bp','700 bp'])assert.ok(pairs.includes(term),term);
 assert.match(pairs,/<caption>Pairwise restriction enzyme relationships<\/caption>/);
 assert.match(pairs,/<caption>Methylation-dependent cleavage at CCGG<\/caption>/);
 assert.match(pairs,/<ol><li>Compare the full recognition specificities/);
 assert.equal((pairs.match(/<figure /g)||[]).length,3);
 assert.equal((pairs.match(/<details>/g)||[]).length,8);
 assert.deepEqual([...pairs.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
});
test('Both revised lessons retain their existing routes and navigation',()=>{
 const pages=makePages(),prefix='/exams/csir-net/life-sciences/unit-13/study/a/01/';
 for(const [n,next] of [['05','06'],['06','07']]){
  const page=pages.find(p=>p.path===prefix+n+'/');
  assert.ok(page,n);
  assert.ok(page.content.includes(prefix+next+'/'));
  assert.match(page.content,/aria-label="Concept navigation"/);
 }
});
