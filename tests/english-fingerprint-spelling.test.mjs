import test from 'node:test';
import assert from 'node:assert/strict';
import {spellingBank} from '../data/english-spelling-bank.mjs';
import {fingerprintSpellingBank} from '../data/english-fingerprint-spelling-bank.mjs';
import {makeEnglishLibraryPages,englishRoot} from '../components/english-library.mjs';
test('Book 02 spelling entries extend Book 01 without duplicate words',()=>{
 const all=[...spellingBank,...fingerprintSpellingBank];
 assert.equal(fingerprintSpellingBank.length,1857);
 assert.equal(all.length,2207);
 assert.equal(new Set(all.map(r=>r.word.toLowerCase())).size,all.length);
 assert.ok(fingerprintSpellingBank.every(r=>/^[a-z]+(?:-[a-z]+)*$/i.test(r.word)));
 const invalid=['canfident','chauffer','mlignant','tabacco','varacious'];
 assert.ok(!all.some(r=>invalid.includes(r.word.toLowerCase())));
 const page=makeEnglishLibraryPages().find(p=>p.path===englishRoot+'spelling-bank/');
 assert.ok(page.content.includes('2'+'207 English spellings'));
 for(const row of fingerprintSpellingBank) assert.ok(page.content.includes('<strong>'+row.word+'</strong>'));
});