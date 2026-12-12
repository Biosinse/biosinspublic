import test from 'node:test';
import assert from 'node:assert/strict';
import {validateKarnatakaPaper} from '../data/karnataka-past-papers.mjs';
import {attendPaper,makePaperPages} from '../components/past-paper.mjs';
import {choose,summarise} from '../js/past-paper-model.mjs';
const fixture=()=>({id:'test-fixture',exam:'KEA',year:2026,subject:'General Knowledge',session:'Test fixture',date:'1 January 2026',shift:'Fixture',duration:90,maxMarks:2,source:'Synthetic QA fixture, not an examination paper',sourcePermission:'Original QA fixture',keySource:'https://example.org/',parts:[{id:'1',name:'General Knowledge',count:2,limit:2,positive:1,negative:.25}],questions:[1,2].map(n=>({n,id:'q'+n,part:'1',stem:'Synthetic question '+n,options:['a','b','c','d'],optionText:['A','B','C','D']})),answerKey:{q1:['a'],q2:['a']},answerKeyType:'biosins-independent'});
test('shared mock uses Karnataka paper rules',()=>{const p=validateKarnatakaPaper(fixture());const root='/test/';const html=attendPaper(p,root);assert.match(html,/90 minutes/);assert.doesNotMatch(html,/180 minutes/);assert.match(html,/General Knowledge/);assert.equal(makePaperPages(p,root,[]).length,2);const a={};choose(p,a,p.questions[0],0);choose(p,a,p.questions[1],1);assert.equal(summarise(p,a).score,.75);});
test('rejects incomplete question data, missing permission and bad answer keys',()=>{let p=fixture();p.questions.pop();assert.throws(()=>validateKarnatakaPaper(p));p=fixture();delete p.sourcePermission;assert.throws(()=>validateKarnatakaPaper(p));p=fixture();p.answerKey.q2=['x'];assert.throws(()=>validateKarnatakaPaper(p));});
test('2023 C3 Communication paper preserves booklet structure and remains unscored',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kea-sda-2023-10-29-communication-c3');
 assert.ok(p);assert.equal(p.duration,120);assert.equal(p.questions.length,100);
 assert.deepEqual(p.parts.map(part=>part.count),[35,35,30]);
 assert.equal(p.answerKey,null);
 assert.deepEqual(p.questions.filter(q=>q.stemUnderline).map(q=>q.n),[48,54,65]);
 const [reader,mock]=makePaperPages(p,'/test/',[]);
 const pages=[reader,mock];assert.ok(pages.some(page=>page.content.includes('<u>cut-throat</u>')));
 assert.ok(pages.some(page=>page.content.includes('currently unscored')));
});
