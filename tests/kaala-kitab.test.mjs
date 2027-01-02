import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';
const script=await readFile('apps/kaala-kitab/practice.js','utf8');
const route='/exams/english-practice/';
const mbook='/exams/general/study/english/mbook/';
test('Kaala Kitab is published with the full source bank and executable scripts',async()=>{
  const source=await readFile('apps/kaala-kitab/index.html','utf8');
  const html=await readFile('dist'+route+'index.html','utf8');
  const canonical=html.match(/<link rel="canonical" href="([^"]+)">/)[1];
  assert.equal(new URL(canonical).pathname,route);
  assert.ok(source.includes('{{BANK}}'));
  assert.equal(await readFile('dist'+route+'practice.js','utf8'),script);
  assert.equal(await readFile('dist'+route+'practice.css','utf8'),await readFile('apps/kaala-kitab/practice.css','utf8'));
  assert.ok(html.includes('src="./practice.js"'));
  new Script(script);
  assert.match(html,/<main id="main">/);
  assert.match(html,/<meta name="viewport"/);
  assert.match(html,/<html lang="en" data-theme=/);
  assert.ok(html.includes('href="/exams/"'));
  const bankRaw=await readFile('dist/data/english-bank.json','utf8');
  const bank=JSON.parse(bankRaw);
  const srcMatch=html.match(/<script id="embedded-bank" type="application\/json" data-bank-src="([^"]+)"><\/script>/);
  assert.ok(srcMatch&&srcMatch[1].startsWith('/data/english-bank.json?v='));
  assert.ok(Buffer.byteLength(html)<50*1024,'HTML should not inline the full multi-MB bank');
  const original=JSON.parse(await readFile('apps/kaala-kitab/editorial/source-bank.json','utf8'));
  assert.equal(original.leaves.length,40);
  assert.equal(original.leaves.reduce((n,l)=>n+l.rows.length,0),20389);
  assert.deepEqual(bank.leaves.slice(0,original.leaves.length),original.leaves);
  const additional=bank.leaves.find(l=>l.id==='A5-ADDITIONAL');
  assert.ok(additional);
  assert.equal(additional.rows.length,6);
  assert.equal(bank.leaves.length,41);
  assert.equal(bank.leaves.reduce((n,l)=>n+l.rows.length,0),20395);
  assert.equal(new Set(bank.leaves.map(l=>l.id)).size,bank.leaves.length);
  for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(match[1]);
  const english=await readFile('dist/exams/general/study/english/index.html','utf8');
  assert.ok(english.includes('href="'+mbook+'"'));
  const mbookHtml=await readFile('dist'+mbook+'index.html','utf8');
  assert.match(mbookHtml,/<title>BioSins \| Mbook<\/title>/);
  const canonicalMbook=mbookHtml.match(/<link rel="canonical" href="([^"]+)">/)[1];
  assert.equal(new URL(canonicalMbook).pathname,mbook);
  const mbookSrcMatch=mbookHtml.match(/<script id="embedded-bank" type="application\/json" data-bank-src="([^"]+)"><\/script>/);
  assert.ok(mbookSrcMatch&&mbookSrcMatch[1]===srcMatch[1]);
  assert.ok(Buffer.byteLength(mbookHtml)<50*1024,'Mbook HTML should not inline the full multi-MB bank');
  const mbookBank=bank;
  assert.deepEqual(mbookBank,bank);
  assert.equal(await readFile('dist'+mbook+'practice.js','utf8'),script);
  assert.equal(await readFile('dist'+mbook+'practice.css','utf8'),await readFile('dist'+route+'practice.css','utf8'));
  for(const page of ['dist/exams/general/subjects/aptitude-and-languages/index.html','dist/exams/general/practice/mock-tests/index.html'])assert.ok((await readFile(page,'utf8')).includes('href="'+route+'"'));
  assert.ok((await readFile('dist/sitemap.xml','utf8')).includes(route));
});

test('A1 serials 301–500 generate every non-quarantined source row with valid four-option questions',async()=>{
  const html=await readFile('dist'+route+'index.html','utf8');
  const bank=await readFile('dist/data/english-bank.json','utf8');
  const logic=script.split('const LS_KEYS=')[0];
  const run=new Function('document',logic+
    "state.perLeaf.A1={from:301,to:500,minFreq:null,exam:'ALL',panel:'ALL',set:'ALL'};state.countMode='all';return {pool:combinedPool(),built:buildQuestions()};");
  const {pool,built}=run({getElementById:()=>({textContent:bank})});
  const reviewed=JSON.parse(bank).reviews?.A1??{};
  const expected=Array.from({length:200},(_,i)=>i+301).filter(n=>!reviewed[n]?.quarantine);
  assert.equal(pool.total,expected.length);
  assert.equal(built.questions.length,expected.length);
  assert.deepEqual(built.questions.map(q=>Number(q.serial)).sort((a,b)=>a-b),expected);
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
  assert.match(bySerial.get(362).prompt,/funeral|burial|cremation/i);
  assert.match(html,/<html lang="en" data-theme="biosins">/);
  assert.doesNotMatch(html,/Green = answered/);
});

test('fresh tests, resume, submission and retries have independent attempt lifecycles',async()=>{
  const html=await readFile('dist'+route+'index.html','utf8');
  const bank=await readFile('dist/data/english-bank.json','utf8');
  const logic=script.split("window.addEventListener('hashchange', route);")[0];
  const storage=new Map(), location={hash:'#/builder'}, alerts=[];
  let decision=true, id=0;
  const doc={getElementById:()=>({textContent:bank}),addEventListener(){},visibilityState:'visible'};
  const win={addEventListener(){}}, ls={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  const run=new Function('document','window','location','localStorage','crypto','confirm','alert','setTimeout','clearTimeout','setInterval','clearInterval',logic+
    '\nreturn {state,startTest,retryAttempt,loadInProgress,saveInProgress,resumeSavedTest,submitAttempt,loadAttempts};'.replace('\n','\n'));
  const a=run(doc,win,location,ls,{randomUUID:()=>String(++id)},()=>decision,m=>alerts.push(m),()=>0,()=>{},()=>0,()=>{});
  a.state.countMode='preset-10';a.state.count=10;
  a.state.perLeaf.A1={from:301,to:500,minFreq:null,exam:'ALL',panel:'ALL',set:'ALL'};
  await Promise.all([a.startTest(false),a.startTest(false)]);
  const old=a.state.current;
  assert.equal(old.questions.length,10);assert.equal(id,1);
  old.answers[old.questions[0].qid].selected=0;old.currentIndex=1;
  await a.saveInProgress(old);
  location.hash='#/builder';a.state.current=null;
  a.state.selected=new Set(['B1']);
  decision=false;await a.startTest(false);
  assert.equal((await a.loadInProgress()).id,old.id);
  assert.equal(location.hash,'#/builder');
  await a.resumeSavedTest();
  assert.equal(a.state.current.id,old.id);
  assert.equal(a.state.current.currentIndex,1);
  assert.equal(a.state.current.answers[old.questions[0].qid].selected,0);
  location.hash='#/builder';a.state.current=null;
  decision=true;await a.startTest(false);
  const fresh=a.state.current;
  assert.notEqual(fresh.id,old.id);
  assert.ok(fresh.questions.every(q=>q.leafId==='B1'));
  assert.equal(fresh.questions.length,10);assert.equal(fresh.durationSec,200);
  assert.equal(fresh.currentIndex,0);
  assert.ok(Object.values(fresh.answers).every(x=>x.selected===null&&!x.marked&&!x.visited));
  assert.equal((await a.loadInProgress()).id,fresh.id);
  location.hash='#/builder';a.state.current=null;
  await a.resumeSavedTest();assert.equal(a.state.current.id,fresh.id);
  await Promise.all([a.submitAttempt(),a.submitAttempt()]);
  assert.equal(await a.loadInProgress(),null);
  assert.equal(location.hash,'#/results/'+fresh.id);
  assert.equal((await a.loadAttempts()).filter(x=>x.id===fresh.id).length,1);
  location.hash='#/builder';await a.startTest(false);
  const other=a.state.current;
  location.hash='#/results/'+fresh.id;decision=false;
  await a.retryAttempt(fresh,'skipped');
  assert.equal((await a.loadInProgress()).id,other.id);
  decision=true;await a.retryAttempt(fresh,'skipped');
  assert.equal(a.state.current.retryOf,fresh.id);
  assert.notEqual(a.state.current.id,other.id);
  assert.ok((await a.loadAttempts()).some(x=>x.id===fresh.id));
  assert.deepEqual(alerts,[]);
});

test('every reviewed row produces its authored choices, explanation and exact source locator',async()=>{
  const html=await readFile('dist'+route+'index.html','utf8');
  const json=await readFile('dist/data/english-bank.json','utf8');
  const engine=new Function('document',script.split('const LS_KEYS=')[0]+';return {state,buildQuestions,filteredPool,rowEligible,locator};')({
    getElementById:()=>({textContent:json})
  });
  engine.state.countMode='all';
  engine.state.order='source';
  for(const [id,records] of Object.entries(engine.state.bank.reviews)){
    engine.state.selected=new Set([id]);
    const leaf=engine.state.bank.leaves.find(l=>l.id===id);
    engine.state.mode=leaf.kind.startsWith('practice') || leaf.kind==='delhi' ? 'original' : 'drills';
    const scope=new Set(engine.filteredPool(leaf,engine.state.mode).map(row=>row[0]));
    const questions=engine.buildQuestions().questions;
    const byPosition=new Map(questions.map(q=>[q.pos,q]));
    for(const [position,review] of Object.entries(records)){
      const row=leaf.rows[Number(position)-1];
      let q=byPosition.get(Number(position));
      if(review.quarantine){assert.equal(q,undefined);assert.ok(!scope.has(row[0]));continue;}
      assert.ok(scope.has(row[0]) && engine.rowEligible(leaf,row),id+':'+position+' missing source position');
      if(review.original){
        // Isolate the source position when an identical printed question was deduplicated.
        if(!q){
          engine.state.perLeaf[id]={from:row[0],to:row[0]};
          q=engine.buildQuestions().questions[0];
          delete engine.state.perLeaf[id];
        }
        assert.equal(q.pos,row[0]);
        assert.equal(q.loc,engine.locator(leaf,row));
        assert.deepEqual(q.options,review.options ?? row[6]);
        assert.equal(q.correctIndex,row[7]);
        assert.equal(q.explanation,review.explanation);
        assert.ok(q.prompt.includes(review.stem ?? row[5]));
        continue;
      }
      if(!q){
        // Identical authored questions may be deduplicated in a full-scope mock.
        // All source rows must remain individually eligible and retain their provenance.
        q=questions.find(candidate=>candidate.answerText===review.answer&&candidate.prompt.endsWith(review.stem));
        assert.ok(q,id+':'+position+' missing identical representative');
        assert.ok(review.reusedFrom || records[q.pos]?.reusedFrom,id+':'+position+' unexpected authored duplicate');
      }else{assert.equal(q.loc,engine.locator(leaf,row));}
      assert.ok(q,id+':'+position);
      assert.equal(q.origin,'authored-practice');
      assert.equal(q.options[q.correctIndex],review.answer);
      assert.deepEqual(new Set(q.options),new Set([review.answer,...review.distractors]));
      assert.equal(q.explanation,review.explanation);
      assert.ok(q.prompt.endsWith(review.stem));
    }
  }
  engine.state.mode='drills';
  engine.state.selected=new Set(['A1']);
  engine.state.perLeaf.A1={from:60,to:60};
  assert.equal(engine.buildQuestions().questions[0].answerText,'Ambidextrous');
  engine.state.studiedOnly=true;
  assert.equal(engine.buildQuestions().questions[0].type,'recall');
  for(const bounds of [{from:-1,to:5},{from:4,to:2},{from:0.5,to:6}]){
    engine.state.perLeaf.A1=bounds;
    assert.equal(engine.buildQuestions().total,0);
  }
});

test('editorial checkpoint agrees with the full source and served question engine',async()=>{
  const {execFileSync}=await import('node:child_process');
  execFileSync(process.execPath,['scripts/english-audit.mjs','--check']);
});


test('explicit OWS reuse preserves the destination source serial, exam and locator',async()=>{
  const {compileEnglishBank}=await import('../scripts/english-editorial.mjs');
  const bank=await compileEnglishBank();
  const engine=new Function('document',script.split('const LS_KEYS=')[0]+';return {state,buildQuestions,filteredPool,locator};')({
    getElementById:()=>({textContent:JSON.stringify(bank)})
  });
  engine.state.countMode='all';engine.state.order='source';
  for(const id of ['A2','A3']){
    const leaf=bank.leaves.find(l=>l.id===id);
    const [position,review]=Object.entries(bank.reviews[id]).find(([,v])=>v.reusedFrom);
    const row=leaf.rows[Number(position)-1];
    const [refId,refPosition]=review.reusedFrom.split(':');
    const reference=bank.reviews[refId][refPosition];
    assert.equal(review.answer,reference.answer);
    assert.equal(review.stem,reference.stem);
    assert.deepEqual(review.distractors,reference.distractors);
    assert.equal(review.explanation,reference.explanation);
    engine.state.selected=new Set([id]);engine.state.perLeaf[id]={from:Number(row[1]),to:Number(row[1]),exam:row[2]||'ALL',panel:row[3]||'ALL'};
    const servedLeaf=engine.state.bank.leaves.find(l=>l.id===id);
    assert.ok(engine.filteredPool(servedLeaf,'drills').some(r=>r[0]===row[0]));
    const q=engine.buildQuestions().questions.find(q=>q.pos===row[0]);
    assert.ok(q,id+':'+position);assert.equal(q.leafId,id);assert.equal(q.serial,row[1]);assert.equal(q.exam,row[2]);assert.equal(q.loc,engine.locator(servedLeaf,row));
    assert.equal(q.options[q.correctIndex],review.answer);
    delete engine.state.perLeaf[id];
  }
});


test('alphabet practice uses book entries across topics and intersects their source ranges',async()=>{
  const html=await readFile('dist'+route+'index.html','utf8');
  const json=await readFile('dist/data/english-bank.json','utf8');
  const engine=new Function('document',script.split('const LS_KEYS=')[0]+';return {state,buildQuestions,toggleBookLetter,selectedLetters,letterLabel};')({
    getElementById:()=>({textContent:json})
  });
  const {state,buildQuestions,toggleBookLetter,selectedLetters,letterLabel}=engine;
  state.selected=new Set(['A1','B1']); state.countMode='all'; state.order='source'; toggleBookLetter('A');
  state.perLeaf={A1:{from:1,to:3},B1:{from:1,to:3}};
  const qs=buildQuestions().questions;
  assert.equal(qs.length,6);
  assert.deepEqual(qs.map(q=>q.pos).sort(),[1,1,2,2,3,3]);
  assert.equal(qs.find(q=>q.leafId==='A1').answerText,'Abate');
  assert.equal(qs.find(q=>q.leafId==='B1').target,'A bad hair day');
  toggleBookLetter('Z');
  assert.deepEqual(state.initialLetters,['A','Z']);
  assert.equal(buildQuestions().total,6);
  assert.equal(letterLabel(state),'Letters A, Z');
  toggleBookLetter('A'); assert.equal(buildQuestions().total,0);
  state.selected=new Set(['A1']); state.perLeaf={};
  toggleBookLetter(''); toggleBookLetter('A');
  const a=buildQuestions().total;
  toggleBookLetter('B');
  const ab=buildQuestions().total;
  toggleBookLetter('A');
  const b=buildQuestions().total;
  assert.ok(a>0&&b>0); assert.equal(ab,a+b);
  toggleBookLetter(''); assert.ok(buildQuestions().total>ab);
  assert.deepEqual(selectedLetters({initialLetter:'B'}),['B']);
  assert.equal(letterLabel({initialLetter:'B'}),'Letter B');
  state.initialLetters=['Z'];
  state.selected=new Set(['A4']); state.mode='original'; state.perLeaf.A4={set:'1'};
  assert.equal(buildQuestions().questions.length,10);
});


test('additional substitutions generate six valid questions without changing the legacy source',async()=>{
  const html=await readFile('dist'+mbook+'index.html','utf8');
  const json=await readFile('dist/data/english-bank.json','utf8');
  const engine=new Function('document',script.split('const LS_KEYS=')[0]+';return {state,buildQuestions};')({getElementById:()=>({textContent:json})});
  engine.state.selected=new Set(['A5-ADDITIONAL']);
  engine.state.countMode='all';
  engine.state.order='source';
  const questions=engine.buildQuestions().questions;
  assert.equal(questions.length,6);
  for(const q of questions){assert.equal(q.leafId,'A5-ADDITIONAL');assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(s=>s.trim().toLowerCase())).size,4);assert.equal(q.options[q.correctIndex],q.answerText);}
});
