import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {makeSharedSubjectPages,renderStateText,kannadaRoot,stateGkRoot,apRoot,legacyKannada} from '../components/shared-subjects.mjs';
import {andhraSections,andhraPhotos} from '../data/state-gk-andhra-pradesh.mjs';
import {states,kannadaChapters} from '../data/general-exams.mjs';
import {grammarChapters} from '../data/kannada-grammar.mjs';
test('shared subject routes are registered and all 36 regional cards have destinations',()=>{
 const pages=makeSharedSubjectPages(),all=makePages(),paths=new Set(all.map(p=>p.path));assert.equal(paths.size,all.length);
 for(const p of pages){assert.ok(paths.has(p.path));for(const [,href] of p.content.matchAll(/href="(\/[^"#]*)"/g)){assert.ok(paths.has(href),href);}}
 assert.equal(states.length,36);
 for(const s of states)assert.ok(paths.has(stateGkRoot+s.slug+'/'));
 const kn=pages.find(p=>p.path===kannadaRoot);for(const c of kannadaChapters)assert.ok(kn.content.includes(legacyKannada+c.slug+'/'));
 const exam=all.find(p=>p.path===legacyKannada.replace(/kannada\/$/,''));assert.ok(exam.content.includes('href="'+kannadaRoot+'"'));
});
test('Kannada notes link to standalone banks without embedding the full bank',()=>{
 const all=makePages();
 for(const c of grammarChapters.filter(c=>c.bank?.groups?.length)){
  const route=kannadaRoot+'reference/'+c.slug+'/';const note=all.find(p=>p.path===legacyKannada+c.slug+'/');const bank=all.find(p=>p.path===route);
  assert.ok(note.content.includes('href="'+route+'"'));assert.doesNotMatch(note.content,/data-kg-bank-row/);
  assert.equal((bank.content.match(/<tr data-kg-bank-row>/g)||[]).length,c.bank.groups.reduce((n,g)=>n+g.rows.length,0));
 }
});
test('Andhra Pradesh keeps all 30 source sections, tables and credited photos',()=>{
 assert.deepEqual(andhraSections.map(s=>s.number),Array.from({length:30},(_,i)=>i+1));assert.ok(andhraSections.every(s=>s.lines.length>100));
 const pages=makeSharedSubjectPages();
 for(const s of andhraSections){const p=pages.find(p=>p.path===apRoot+String(s.number).padStart(2,'0')+'/');assert.ok(p);assert.ok(p.content.includes('All sections'));assert.doesNotMatch(p.content,/<iframe|<embed/);}
 assert.equal(andhraPhotos.length,10);assert.equal(andhraPhotos.filter(p=>p.section===2).length,4);for(const photo of andhraPhotos){assert.match(photo.image,/^https:\/\/upload\.wikimedia\.org\//);assert.match(photo.source,/^https:\/\/commons\.wikimedia\.org\//);assert.match(photo.licenseUrl,/^https:\/\/creativecommons\.org\/licenses\//);assert.ok(photo.author);}
 const sample=renderStateText('  Particular          Information\n\n  Capital             Amaravati\n\n  Population          4.96 crore\n                      Census 2011\n\n Example paragraph.');assert.match(sample,/<table>/);assert.match(sample,/<td>Amaravati<\/td>/);assert.match(sample,/4\.96 crore Census 2011/);
});
