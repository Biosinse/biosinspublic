import test from 'node:test';
import assert from 'node:assert/strict';
import {appendAdditionalOws,compileEnglishBank} from '../scripts/english-editorial.mjs';
import {readFile} from 'node:fs/promises';
test('Mbook supplement does not modify old source positions or add duplicate variants',()=>{
 const bank={leaves:[{id:'A1',kind:'ows',rows:[[1,'1','','','','','Amphibians','A group of vertebrates.','','', '',1,''],[2,'2','','','','','Imposter','A pretender.','','','','1','']]}],reviews:{}};
 const before=JSON.stringify(bank.leaves[0]);
 appendAdditionalOws(bank);
 const supplement=bank.leaves.find(leaf=>leaf.id==='A5-ADDITIONAL');
 assert.ok(supplement.rows.every((row,i)=>row[0]===i+1&&row[11]===1&&row[6]&&row[7]));
 assert.ok(!supplement.rows.some(row=>['amphibian','impostor'].includes(row[6])));
 assert.equal(JSON.stringify(bank.leaves[0]),before);
 const count=bank.leaves.length;
 appendAdditionalOws(bank);
 assert.equal(bank.leaves.length,count);
});
test('Compiled Mbook retains original curriculum row identities',async()=>{
 const raw=JSON.parse(await readFile(new URL('../apps/kaala-kitab/editorial/source-bank.json',import.meta.url),'utf8'));
 const compiled=await compileEnglishBank();
 assert.deepEqual(compiled.leaves.slice(0,raw.leaves.length),raw.leaves);
 const extra=compiled.leaves.find(leaf=>leaf.id==='A5-ADDITIONAL');
 assert.ok(extra&&extra.rows.length>0&&extra.rows.length<=7);
 assert.equal(new Set(extra.rows.map(row=>row[6])).size,extra.rows.length);
});
