import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';
const route='/exams/english-practice/';
test('Kaala Kitab is published with the full source bank and executable scripts',async()=>{
  const source=await readFile('apps/kaala-kitab/index.html','utf8');
  const html=await readFile('dist'+route+'index.html','utf8');
  const canonical=html.match(/<link rel="canonical" href="([^"]+)">/)[1];
  assert.equal(new URL(canonical).pathname,route);
  assert.equal(html,source.replace('<nav id="mainnav">','<nav id="mainnav"><a href="/exams/">BioSins Exams</a>').replace('<main>','<main id="main">').replace('</head>','<meta name="robots" content="index, follow"><link rel="canonical" href="'+canonical+'"></head>'));
  assert.match(html,/<main id="main">/);
  assert.match(html,/<meta name="viewport"/);
  assert.match(html,/<html lang="en" data-theme=/);
  assert.ok(html.includes('href="/exams/"'));
  const bank=JSON.parse(html.match(/<script id="embedded-bank" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(bank.leaves.length,40);
  assert.equal(bank.leaves.reduce((n,l)=>n+l.rows.length,0),20389);
  assert.equal(new Set(bank.leaves.map(l=>l.id)).size,40);
  for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(match[1]);
  for(const page of ['dist/index.html','dist/exams/index.html'])assert.ok((await readFile(page,'utf8')).includes('href="'+route+'"'));
  assert.ok((await readFile('dist/sitemap.xml','utf8')).includes(route));
});

test('A1 serials 301–500 generate 200 unique, valid four-option questions',async()=>{
  const html=await readFile('apps/kaala-kitab/index.html','utf8');
  const bank=html.match(/<script id="embedded-bank" type="application\/json">([\s\S]*?)<\/script>/)[1];
  const logic=html.match(/<script>([\s\S]*?)<\/script>/)[1].split('const LS_KEYS=')[0];
  const run=new Function('document',logic+
    "state.perLeaf.A1={from:301,to:500,minFreq:null,exam:'ALL',panel:'ALL',set:'ALL'};state.countMode='all';return {pool:combinedPool(),built:buildQuestions()};");
  const {pool,built}=run({getElementById:()=>({textContent:bank})});
  assert.equal(pool.total,200);
  assert.equal(built.questions.length,200);
  assert.deepEqual(built.questions.map(q=>Number(q.serial)).sort((a,b)=>a-b),Array.from({length:200},(_,i)=>i+301));
  for(const q of built.questions){
    assert.equal(q.type,'mcq');
    assert.equal(q.options.length,4);
    assert.equal(new Set(q.options.map(s=>s.trim().toLowerCase())).size,4);
    assert.equal(q.options[q.correctIndex],q.answerText);
    assert.match(q.prompt,/^Select the most appropriate one-word substitution for the given phrase\.\n/);
    assert.doesNotMatch(q.prompt,/\bina\b/);
  }
  const bySerial=new Map(built.questions.map(q=>[Number(q.serial),q]));
  for(const [n,word] of [[362,'Cortege'],[414,'Deponent'],[444,'Disaster'],[445,'Discus'],[446,'Disenfranchisement'],[447,'Disgraceful']])assert.equal(bySerial.get(n).answerText,word);
  assert.match(bySerial.get(362).prompt,/A funeral procession\.$/);
  assert.match(html,/<html lang="en" data-theme="biosins">/);
  assert.doesNotMatch(html,/Green = answered/);
});
