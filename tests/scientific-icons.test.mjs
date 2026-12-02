import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {examSymbol,paperSymbol,scientificSymbol,scientificIcon,papers} from '../components/scientific-icons.mjs';
import {examDirectory} from '../data/exam-directory.mjs';
import {readFileSync} from 'node:fs';
const pages=new Map(makePages().map(p=>[p.path,p]));
test('subject icons are meaningful and visually distinct',()=>{
 const expected={'botany':'plant','zoology':'animal','microbiology':'microbe','biochemistry':'molecule','pg-bioinformatics':'data','environment':'ecology','pharmacy':'medicine'};
 for(const [slug,icon] of Object.entries(expected))assert.equal(paperSymbol(slug,slug),icon);
 assert.equal(scientificSymbol('Cell communication and cell signaling'),'signal');
 assert.equal(scientificSymbol('Genetics and inheritance'),'genome');
 assert.equal(scientificSymbol('Animal physiology'),'pulse');
 assert.ok(new Set(examDirectory.map(e=>examSymbol(e.slug))).size>=12);
 for(const e of examDirectory){
  const symbol=examSymbol(e.slug);assert.match(scientificIcon(symbol),new RegExp('data-science-icon="'+symbol+'"'));
 }
});
test('exam, subject and unit cards render science icons rather than generic books',()=>{
 const neet=pages.get('/exams/neet-ug/').content;
 assert.match(neet,/data-science-icon="plant"/);
 assert.match(neet,/data-science-icon="animal"/);
 assert.doesNotMatch(neet,/data-science-icon="book"/);
 const gate=pages.get('/exams/gate-xl/').content;
 for(const symbol of ['plant','animal','microbe','molecule','chem','foodtech'])assert.match(gate,new RegExp('data-science-icon="'+symbol+'"'));
 assert.match(pages.get('/exams/gate-xl/zoology/').content,/data-science-icon="pulse"/);
 const css=readFileSync(new URL('../css/exam-directory.css',import.meta.url),'utf8');
 assert.match(css,/\.directory-card h3\{font:700/);
});

test('every paper is explicitly mapped and different papers in each exam use distinct icons',()=>{
 for(const exam of examDirectory){
  const symbols=exam.papers.map(p=>{assert.ok(Object.hasOwn(papers,p.slug),exam.slug+'/'+p.slug);const symbol=paperSymbol(p.slug,p.name);assert.match(scientificIcon(symbol),new RegExp('data-science-icon="'+symbol+'"'));return symbol;});
  assert.equal(new Set(symbols).size,symbols.length,exam.slug+' has repeated paper icons');
 }
});
