import test from 'node:test';
import assert from 'node:assert/strict';
import {spellingBank} from '../data/english-spelling-bank.mjs';
import {makeEnglishLibraryPages,englishRoot} from '../components/english-library.mjs';
test('uploaded spelling collection contains 350 unique words',()=>{
 assert.equal(spellingBank.length,350);
 assert.equal(new Set(spellingBank.map(r=>r.word.toLowerCase())).size,350);
 assert.ok(spellingBank.every(r=>/^[a-z]+$/i.test(r.word)));
 assert.ok(spellingBank.find(r=>r.word==='diarrhoea').variant.includes('diarrhea'));
 const pages=makeEnglishLibraryPages(), landing=pages.find(p=>p.path===englishRoot), bank=pages.find(p=>p.path===englishRoot+'spelling-bank/');
 assert.ok(bank);
 assert.ok(landing.content.includes('href="'+bank.path+'"'));
 for(const row of spellingBank) assert.ok(bank.content.includes('<strong>'+row.word+'</strong>'));
});