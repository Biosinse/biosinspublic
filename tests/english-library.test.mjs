import test from 'node:test';
import assert from 'node:assert/strict';
import {makeEnglishLibraryPages,englishRoot,mbookPath} from '../components/english-library.mjs';
import {englishChapters,englishQuestions,englishWords} from '../data/english-library.mjs';
import {readFileSync} from 'node:fs';
test('English landing links to populated study, revision, word bank and practice pages',()=>{
 const pages=makeEnglishLibraryPages(), paths=new Set(pages.map(p=>p.path));
 assert.equal(paths.size,pages.length);
 const landing=pages.find(p=>p.path===englishRoot);
 for(const page of pages.filter(p=>p!==landing)) assert.ok(landing.content.includes('href="'+page.path+'"'));
 assert.equal(englishChapters.reduce((n,c)=>n+c.chapters.length,0),24);
 assert.ok(englishWords.every(w=>w.length===6));
 assert.ok(englishQuestions.every(q=>q[2].length===4&&Number.isInteger(q[3])&&q[3]>=0&&q[3]<4&&q[4]));
 assert.equal(englishQuestions.length,62);
 for(const topic of ['Synonyms','Antonyms','Idioms and phrases','One-word substitutions','Spellings'])assert.equal(englishQuestions.filter(q=>q[0]===topic).length,10);
 assert.equal(new Set(englishQuestions.map(q=>q[1].toLowerCase())).size,62);
 assert.ok(englishQuestions.every(q=>new Set(q[2].map(x=>x.toLowerCase())).size===4));
 assert.ok(paths.has(mbookPath));
});
test('Mbook builds from the original vocabulary application without removing its legacy route',()=>{
 const source=readFileSync(new URL('../scripts/build.mjs',import.meta.url),'utf8');
 assert.ok(source.includes("path.join(out,'exams/english-practice')"));
 assert.ok(source.includes("path.join(out,'exams/general/study/english/mbook')"));
 assert.ok(source.includes("const mbookPage=mockPage"));
});
