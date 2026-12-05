import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {alarReferenceManifest as manifest,alarReferencePath} from '../components/alar-reference.mjs';
import {makePages} from '../components/pages.mjs';
import {kannadaRoot} from '../components/shared-subjects.mjs';
const data=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url),'utf8'));
test('the attributed Alar extract has 4047 distinct headwords and the recorded source senses',()=>{
 const records=manifest.parts.flatMap(part=>{const shard=data(part.path);assert.equal(shard.records.length,part.headwords);assert.deepEqual(shard.attribution,manifest.attribution);return shard.records;});
 assert.equal(records.length,4047);assert.equal(new Set(records.map(r=>r.word)).size,4047);
 assert.equal(records.reduce((n,r)=>n+r.senses.length,0),18831);
 assert.equal(records.reduce((n,r)=>n+r.omitted,0),294);
 assert.equal(manifest.attribution.author,'V. Krishna');assert.equal(manifest.attribution.license,'ODbL-1.0');
 assert.ok(readFileSync(new URL('../data/alar-reference/LICENSE.txt',import.meta.url),'utf8').includes('Open Database License'));
 for(const r of records){assert.equal(r.word,r.word.normalize('NFC'));assert.match(r.word,/^[\u0C80-\u0CFF]+$/u);assert.ok(r.senses.length);assert.ok(r.senses.every(s=>s.meaning.trim()&&s.type.trim()&&Number.isInteger(s.id)&&r.sourceEntryIds.includes(s.entryId)));assert.equal(new Set(r.senses.map(s=>s.id)).size,r.senses.length);}
 assert.ok(records.find(r=>r.word==='ಮತ್ತು').senses.some(s=>s.type==='conjunction'&&/\band\b/.test(s.meaning)));
 assert.ok(records.find(r=>r.word==='ಒಂದು').senses.some(s=>/\bone\b/.test(s.meaning)));
});
test('dictionary is independent of the original banks and the landing page links to it',()=>{
 const pages=makePages(),dictionary=pages.find(p=>p.path===alarReferencePath),landing=pages.find(p=>p.path===kannadaRoot);
 assert.ok(dictionary);assert.ok(landing.content.includes(alarReferencePath));
 assert.ok(dictionary.scripts.includes('/js/alar-reference.js'));assert.match(dictionary.content,/V\. Krishna/);assert.match(dictionary.content,/ODbL-1\.0/);
 assert.match(dictionary.content,/not a list of verified exam questions or BioSins-authored Kannada explanations/);
 const originalRows=pages.filter(p=>p.path.startsWith(kannadaRoot+'reference/')).reduce((n,p)=>n+(p.content.match(/<tr data-kg-bank-row>/g)||[]).length,0);
 assert.equal(originalRows,953);assert.equal(originalRows+manifest.stats.headwords,5000);
});

test('editorial Kannada notes preserve exact source-sense links',()=>{
 const source=manifest.parts.flatMap(p=>data(p.path).records),byWord=new Map(source.map(r=>[r.word,r]));const editorial=data('data/alar-reference/editorial-01.json').records;assert.equal(editorial.length,1894);assert.equal(new Set(editorial.map(r=>r.word.normalize('NFC'))).size,1894);for(const r of editorial){assert.ok(byWord.get(r.word)?.senses.some(s=>s.id===r.senseId),r.word);assert.match(r.meaning,/[\u0C80-\u0CFF]/);assert.match(r.example,/[\u0C80-\u0CFF]/);assert.ok(r.meaning.trim().length>8&&r.example.trim().length>8,r.word);}
 const page=makePages().find(p=>p.path===alarReferencePath);assert.ok(page.content.includes('1,894</strong><span>Headwords with Kannada study notes'));
});
