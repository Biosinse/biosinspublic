import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';
const route='/exams/english-practice/';
test('Kaala Kitab is published with the full source bank and executable scripts',async()=>{
  const source=await readFile('apps/kaala-kitab/index.html','utf8');
  const html=await readFile('dist'+route+'index.html','utf8');
  assert.equal(html,source.replace('<nav id="mainnav">','<nav id="mainnav"><a href="/exams/">BioSins Exams</a>'));
  const bank=JSON.parse(html.match(/<script id="embedded-bank" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(bank.leaves.length,40);
  assert.equal(bank.leaves.reduce((n,l)=>n+l.rows.length,0),20389);
  assert.equal(new Set(bank.leaves.map(l=>l.id)).size,40);
  for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(match[1]);
  for(const page of ['dist/index.html','dist/exams/index.html'])assert.ok((await readFile(page,'utf8')).includes('href="'+route+'"'));
  assert.ok((await readFile('dist/sitemap.xml','utf8')).includes(route));
});
