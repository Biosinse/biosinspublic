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
test('2021 FDA GK version A exposes one bilingual unscored paper',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-fda-2021-02-28-gk-a');
 assert.ok(p);assert.equal(p.duration,90);assert.equal(p.questions.length,100);
 assert.equal(p.answerKey,null);assert.equal(p.parts[0].negative,0);
 assert.ok(p.questions.every(q=>/\p{Script=Kannada}/u.test(q.stem)&&/[A-Za-z]/.test(q.stem)));
 assert.ok(p.questions.every(q=>q.optionText.length===4&&q.sourcePages.length===2));
 const [reader,mock]=makePaperPages(p,'/test/',[]);
 assert.ok([reader,mock].some(page=>page.content.includes('National Parks and Wildlife Sanctuaries')&&page.content.includes('paper-data-table')));
 assert.ok([reader,mock].some(page=>page.content.includes('currently unscored')));
});
test('2021 FDA Kannada Paper II preserves the supplied language option and original underlines',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-fda-2021-02-28-kannada-a');
 assert.ok(p);assert.equal(p.duration,90);assert.equal(p.questions.length,100);
 assert.equal(p.answerKey,null);assert.equal(p.parts[0].negative,0);
 assert.equal(p.questions.filter(q=>q.stemUnderline).length,15);
 assert.ok(p.questions.every(q=>/\p{Script=Kannada}/u.test(q.stem)&&q.optionText.length===4));
 const [reader,mock]=makePaperPages(p,'/test/',[]);
 assert.ok([reader,mock].some(page=>page.content.includes('<u>ಮೀನಾಮೇಷ</u>')));
 assert.ok([reader,mock].some(page=>page.content.includes('currently unscored')));
});
test('2021 SDA GK Version D is one complete bilingual paper without an imported key',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const papers=karnatakaPapers.filter(p=>p.id==='kpsc-sda-2021-09-19-gk-d');assert.equal(papers.length,1);
 const [p]=papers;assert.equal(p.duration,90);assert.equal(p.date,'19 September 2021');assert.equal(p.questions.length,100);
 assert.equal(p.answerKey,null);assert.equal(p.parts[0].negative,0);
 assert.ok(p.questions.every(q=>/\p{Script=Kannada}/u.test(q.stem)&&/[A-Za-z]/.test(q.stem)&&q.optionText.length===4));
 assert.deepEqual(p.questions.filter(q=>q.stem.includes('|')).map(q=>q.n),[44,46,53,100]);
 assert.deepEqual(p.questions.slice(95).map(q=>q.sourcePages),Array.from({length:5},()=>[24,24]));
 const pages=makePaperPages(p,'/test/',[]);assert.ok(pages.some(page=>page.content.includes('Buddhist Councils')&&page.content.includes('paper-data-table')));
 assert.ok(pages.some(page=>page.content.includes('currently unscored')));
});
test('2021 SDA English Version D includes 100 questions, two passages and exact option order',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-sda-2021-09-19-english-d');
 assert.ok(p);assert.equal(p.duration,90);assert.equal(p.questions.length,100);assert.equal(p.answerKey,null);
 assert.deepEqual(p.questions.filter(q=>q.stemUnderline).map(q=>q.n),Array.from({length:21},(_,i)=>i+6));
 assert.deepEqual(p.questions.filter(q=>q.sourcePages.length===2).map(q=>q.n),[79,80,81,82,83,84,85,86,87]);
 assert.deepEqual(p.questions[56].optionText,['That a refree sees','that a boxer is hurt','he should stop the fight.','No error']);
 assert.deepEqual(p.questions.slice(92).map(q=>q.sourcePages),Array.from({length:8},()=>[23]));
 const pages=makePaperPages(p,'/test/',[]);
 assert.ok(pages.some(page=>page.content.includes('<u>extravagant</u>')));
 assert.ok(pages.some(page=>page.content.includes('currently unscored')));
});
test('2019 FDA Courts GK booklet A preserves 100 questions and both printed languages',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-fda-courts-2019-06-09-gk-a');
 assert.ok(p);assert.equal(p.duration,90);assert.equal(p.date,'9 June 2019');assert.equal(p.answerKey,null);
 assert.equal(p.questions.length,100);assert.ok(p.questions.every(q=>/\p{Script=Kannada}/u.test(q.stem)&&q.optionText.length===4));
 assert.deepEqual(p.questions.filter(q=>q.stem.includes('|')).map(q=>q.n),[21,78]);
 assert.match(p.questions[41].stem,/10% was the increase.*10% ಇಳಿಕೆಯಾಯಿತು/s);
 assert.deepEqual(p.questions[99].sourcePages,[32,31]);
 const pages=makePaperPages(p,'/test/',[]);
 assert.ok(pages.some(page=>page.content.includes('Psychrometer')&&page.content.includes('paper-data-table')));
 assert.ok(pages.some(page=>page.content.includes('currently unscored')));
});
test('2019 SDA Courts Kannada booklet A has 100 original questions and its reading passage',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-sda-courts-2019-06-16-kannada-a');
 assert.ok(p);assert.equal(p.questions.length,100);assert.equal(p.duration,90);assert.equal(p.answerKey,null);
 assert.equal(p.date,'16 June 2019');assert.ok(p.questions.every(q=>/\p{Script=Kannada}/u.test(q.stem)&&q.optionText.length===4));
 assert.deepEqual(p.questions.filter(q=>q.stemUnderline).map(q=>q.n),[38,39,40,41]);
 assert.deepEqual(p.questions.filter(q=>q.sourcePages.length===2).map(q=>q.n),[91,92,93,94]);
 assert.deepEqual(p.questions[99].sourcePages,[25]);
 assert.ok(makePaperPages(p,'/test/',[]).some(page=>page.content.includes('<u>ಚತುಷ್ಪದಿ</u>')));
});
test('2019 SDA Courts English booklet A has 100 questions and both original passages',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-sda-courts-2019-06-16-english-a');
 assert.ok(p);assert.equal(p.questions.length,100);assert.equal(p.duration,90);assert.equal(p.answerKey,null);
 assert.equal(p.date,'16 June 2019');assert.equal(p.parts[0].negative,0);
 assert.deepEqual(p.questions.filter(q=>q.stemUnderline).map(q=>q.n),[1,2,3,4,5,6,7,42,43,44,45,46,47,48,49,50,51,52,53,54,55]);
 assert.deepEqual(p.questions.filter(q=>q.stem.includes('\n\nPassage 1\n\n')).map(q=>q.n),[93,94,95,96,97]);
 assert.deepEqual(p.questions.filter(q=>q.stem.includes('\n\nPassage 2\n\n')).map(q=>q.n),[98,99,100]);
 assert.deepEqual(p.questions[99].sourcePages,[44]);
 assert.ok(makePaperPages(p,'/test/',[]).some(page=>page.content.includes('<u>piece of his mind</u>')));
});
test('2018 FDA Kannada booklet A has 100 original questions, separate from English',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-fda-2018-02-25-kannada-a');
 assert.ok(p);assert.equal(p.questions.length,100);assert.equal(p.duration,90);assert.equal(p.answerKey,null);
 assert.equal(p.date,'25 February 2018');assert.ok(p.questions.every(q=>/\p{Script=Kannada}/u.test(q.stem)&&q.optionText.length===4));
 assert.deepEqual(p.questions.filter(q=>q.stemUnderline).map(q=>q.n),[23,24,25,26,27,33,34,35,36,37,87,88,89,90]);
 assert.ok(p.questions[85].optionText.every(t=>t.split('\n').length===4));
 assert.deepEqual(p.questions[99].sourcePages,[23]);
 assert.ok(makePaperPages(p,'/test/',[]).some(page=>page.content.includes('<u>ಮರಳಿ ಮಣ್ಣಿಗೆ</u>')));
});
test('2018 FDA English preserves paired underlines and both reading passages',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const {underlinedParts}=await import('../js/paper-question-dom.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-fda-2018-02-25-english-a');
 assert.ok(p);assert.equal(p.questions.length,100);assert.equal(p.duration,90);assert.equal(p.answerKey,null);
 assert.equal(p.date,'25 February 2018');assert.deepEqual(p.questions.filter(q=>Array.isArray(q.stemUnderline)).map(q=>q.n),[33,34,35,36]);
 assert.deepEqual(p.questions.filter(q=>q.stem.includes('\n\nPassage 1\n\n')).map(q=>q.n),[91,92,93,94,95]);
 assert.deepEqual(p.questions.filter(q=>q.stem.includes('\n\nPassage 2\n\n')).map(q=>q.n),[96,97,98,99,100]);
 const q=p.questions[35];assert.deepEqual(underlinedParts(q.stem,q.stemUnderline).filter(([,u])=>u).map(([s])=>s),['meaning','bringing commodities from foreign countries']);
 assert.equal(underlinedParts(q.stem,q.stemUnderline).map(([s])=>s).join(''),q.stem);
 assert.ok(makePaperPages(p,'/test/',[]).some(page=>page.content.includes('<u>suitable</u>')&&page.content.includes('<u>arrange</u>')));
});
test('2011 FDA GK-I specimen A preserves all bilingual questions and archive metadata',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-fda-2011-gk-specimen-a');
 assert.ok(p);assert.match(p.subject,/Specimen/);assert.equal(p.date,'2011');
 assert.equal(p.duration,120);assert.equal(p.maxMarks,150);assert.equal(p.parts[0].positive,1.5);assert.equal(p.parts[0].negative,0);assert.equal(p.answerKey,null);
 assert.equal(p.questions.length,100);assert.ok(p.questions.every(q=>/\p{Script=Kannada}/u.test(q.stem)&&q.optionText.length===4));
 assert.deepEqual(p.questions.filter(q=>q.stem.includes('|')).map(q=>q.n),[1,43]);
 assert.deepEqual(p.questions[99].sourcePages,[29,28]);
 const pages=makePaperPages(p,'/test/',[]);
 assert.ok(pages.some(page=>page.content.includes('Scheduled Areas')&&page.content.includes('paper-data-table')));
 assert.ok(pages.some(page=>page.content.includes('currently unscored')));
});
test('2011 FDA English E-I D preserves 100 questions, the reading passage and licence credit',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const {underlinedParts}=await import('../js/paper-question-dom.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-fda-2011-english-d');
 assert.ok(p);assert.equal(p.duration,120);assert.equal(p.date,'2011');assert.equal(p.maxMarks,150);assert.equal(p.answerKey,null);
 assert.equal(p.questions.length,100);assert.ok(p.questions.every(q=>q.optionText.length===4));
 assert.deepEqual(p.questions.filter(q=>q.sourcePages.length===2).map(q=>q.n),[21,22,23,24,25]);
 assert.deepEqual(p.questions.filter(q=>Array.isArray(q.stemUnderline)).map(q=>q.n),[85,86,87,88,89,90]);
 assert.deepEqual(p.questions.filter(q=>typeof q.stemUnderline==='string').map(q=>q.n),[91,92,93,94,95]);
 assert.deepEqual(p.questions.slice(95).map(q=>q.sourcePages),[[17],[17],[17],[17],[17]]);
 const q=p.questions[84];assert.deepEqual(underlinedParts(q.stem,q.stemUnderline).filter(([,u])=>u).map(([s])=>s),q.optionText);
 const pages=makePaperPages(p,'/test/',[]);
 const view=pages.find(page=>page.path.endsWith('/view/'));
 assert.equal((view.content.match(/class="paper-text-credit"/g)||[]).length,5);
 assert.ok(view.content.includes('oldid=421207907')&&view.content.includes('CC BY-SA 4.0'));
 assert.ok(!view.content.includes('class="paper-provenance"'));
 assert.ok(pages.some(page=>page.content.includes('<u>forbearance</u>')));
});
test('2011 FDA Kannada K-I specimen E preserves all original questions and grouped Kannada cues',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const {underlinedParts}=await import('../js/paper-question-dom.mjs');
 const p=karnatakaPapers.find(p=>p.id==='kpsc-fda-2011-kannada-specimen-e');
 assert.ok(p);assert.match(p.subject,/Specimen/);assert.equal(p.duration,120);assert.equal(p.date,'2011');assert.equal(p.maxMarks,150);assert.equal(p.answerKey,null);
 assert.equal(p.questions.length,100);assert.ok(p.questions.every(q=>/\p{Script=Kannada}/u.test(q.stem)&&q.optionText.length===4));
 assert.deepEqual(p.questions.filter(q=>q.sourcePages.length===2).map(q=>q.n),[89,90,91,92,93]);
 assert.deepEqual(p.questions.filter(q=>Array.isArray(q.stemUnderline)).map(q=>q.n),[68,69,70,71,72,73,74,75,76,77,78,79]);
 assert.deepEqual(p.questions.slice(93).map(q=>q.sourcePages),Array.from({length:7},()=>[19]));
 const q=p.questions[74];assert.deepEqual(underlinedParts(q.stem,q.stemUnderline).filter(([,u])=>u).map(([s])=>s),['ಗಾನಯೋಗಿ','ಎಂಬ','ಅವರಿಗೆ','ಬಿರುದು ಇದೆ']);
 assert.ok(makePaperPages(p,'/test/',[]).some(page=>page.content.includes('<u>ಮೆಡಲ್</u>')&&page.content.includes('ಕೀರ್ತಿವರ್ಮನು')));
});

test('FDA/SDA paper landing and reader omit generic source boxes, preserving other exam provenance',async()=>{
 const {karnatakaPapers}=await import('../data/karnataka-past-papers.mjs');
 const {paperYearPanel}=await import('../components/past-paper.mjs');
 for(const p of karnatakaPapers){
  assert.ok(!paperYearPanel(p,'/test/').includes('paper-provenance'));
  assert.ok(!makePaperPages(p,'/test/',[]).find(page=>page.path.endsWith('/view/')).content.includes('paper-provenance'));
 }
 const control={...karnatakaPapers[0],examFamily:'csir-net'};
 assert.ok(paperYearPanel(control,'/test/').includes('paper-provenance'));
});
