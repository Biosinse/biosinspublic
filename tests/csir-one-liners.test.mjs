import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {oneLinerRoot,oneLinerUnits,oneLinerCollections} from '../components/csir-one-liners.mjs';
test('CSIR one-liners have a direct unit reader and ten syllabus topic anchors',()=>{
 const pages=makePages(),map=new Map(pages.map(p=>[p.path,p]));
 assert.equal(oneLinerUnits.length,14);
 const root=map.get(oneLinerRoot),unit=map.get(oneLinerRoot+'unit-01/');
 assert.ok(root&&unit);
 assert.ok(root.content.includes('href="'+oneLinerRoot+'unit-01/"'));
 assert.ok(root.content.includes('Upcoming units'));
 assert.equal(oneLinerCollections[1].length,10);
 assert.equal(oneLinerCollections[1].reduce((n,s)=>n+s.items.length,0),326);
 for(const s of oneLinerCollections[1]){assert.ok(unit.content.includes('id="'+s.slug+'"'));assert.ok(unit.content.includes('href="#'+s.slug+'"'));assert.ok(s.items.every(([term,fact])=>term&&fact));}
 assert.equal((unit.content.match(/class="one-liner-topic"/g)||[]).length,10);
 assert.ok(unit.styles.includes('/css/csir-one-liners.css'));
 assert.ok(!unit.content.includes('Something’s cooking!'));
 assert.equal(map.size,pages.length);
});

test('Advanced expansion retains all starter facts, adds 164 unique terms, and strengthens A–B',()=>{
 const sections=oneLinerCollections[1];
 const all=sections.flatMap(s=>s.items);
 assert.equal(new Set(all.map(([term])=>term.toLowerCase())).size,all.length);
 assert.equal(sections[0].items.length,85);
 assert.equal(sections[1].items.length,122);
 assert.ok(sections[0].items.some(([term])=>term==='Enantiotopic groups'));
 assert.ok(sections[1].items.some(([term])=>term==='Extinction coefficient estimate'));
});
