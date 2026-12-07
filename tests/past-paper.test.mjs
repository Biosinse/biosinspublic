import {nativeQuestion,attendPaper} from '../components/past-paper.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {csir2026,validatePaper,paperAssets,originalPaper,csir2025Sources} from '../data/past-papers.mjs';
import {choose,counts,summarise,sanitise} from '../js/past-paper-model.mjs';
const p=csir2026,base='/exams/csir-net/life-sciences/previous-year-papers/2026/';
test('original paper contains every question and artwork with stable option IDs',()=>{
 assert.equal(validatePaper(p),true);
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);
 assert.deepEqual(p.parts.map(x=>x.limit),[15,35,25]);
 assert.equal(p.questions.length,145);
 assert.equal(p.questions[0].id,'458908856');
 assert.deepEqual(p.questions[0].options,['4589083421','4589083422','4589083423','4589083424']);
 const a=paperAssets().filter(x=>x.path.startsWith('/assets/papers/csir-2026/'));assert.equal(a.length,14);
 assert.equal(new Set(a.map(x=>x.path)).size,14);
 for(const x of a){assert.match(x.path,/figure-.*\.png$/);assert.deepEqual([...x.bytes.subarray(0,8)],[137,80,78,71,13,10,26,10]);assert.ok(x.bytes.readUInt32BE(16)>0);assert.ok(x.bytes.readUInt32BE(20)>0);}
 assert.equal(p.questions.filter(q=>q.image).length,10);
 assert.equal(p.questions[140].optionFigures.length,4);
 for(const q of p.questions){assert.ok(q.stem.trim());assert.equal(q.optionText.length,4);assert.equal(new Set(q.optionText).size,4);assert.ok(q.optionText.every(o=>o.trim()));if(q.image)assert.ok(a.some(x=>x.path===q.image));for(const f of q.optionFigures??[])assert.ok(a.some(x=>x.path===f.image));}
 assert.equal(p.answerKeyType,'biosins-independent');assert.equal(Object.keys(p.answerKey).length,145);assert.equal(Object.values(p.answerKey).filter(x=>x==='excluded').length,5);
});
test('native year card and paper views are available, with no PDF embedding or personal response data',()=>{
 const map=new Map(makePages().map(x=>[x.path,x]));
 const year=map.get(base),reader=map.get(base+'view/'),mock=map.get(base+'attend/');
 assert.match(year.content,/Attend Mock/);assert.match(year.content,/View Paper/);
 assert.match(map.get(base.replace('2026/','by-year/')).content,/Original paper available/);
 assert.equal((reader.content.match(/data-question-number="/g)||[]).length,145);
 assert.equal((reader.content.match(/<img /g)||[]).length,14);
 assert.equal((reader.content.match(/class="paper-stem"/g)||[]).length,145);
 assert.doesNotMatch(reader.content,/csir-2026\/\d{3}\.jpg/);
 for(const page of [year,reader,mock]){assert.doesNotMatch(page.content,/<(?:iframe|embed|object)\b|\.pdf["']|Chosen Option|Application No/i);}
 assert.match(mock.content,/data-paper-exam/);assert.match(mock.content,/independently solved BioSins key/);assert.equal((reader.content.match(/class="paper-solution"/g)||[]).length,145);
 assert.ok(mock.scripts.includes('/js/past-paper.js'));
 assert.match(reader.content,/data-zoom-in/);assert.match(reader.content,/data-bookmarks-only/);
});
test('mock enforces all three attempt limits and allows clearing and changing answers',()=>{
 const answers={};
 for(const part of p.parts){const qs=p.questions.filter(q=>q.part===part.id);
  for(const q of qs.slice(0,part.limit))assert.equal(choose(p,answers,q,0),true);
  assert.equal(choose(p,answers,qs[part.limit],0),false);
  assert.equal(choose(p,answers,qs[0],1),true);
  delete answers[qs[0].id];assert.equal(choose(p,answers,qs[part.limit],2),true);
 }
 assert.deepEqual(counts(p,answers),{A:15,B:35,C:25});
 const s=summarise(p,answers);assert.equal(s.attempted,75);assert.equal(s.skipped,70);assert.ok(Number.isFinite(s.score));assert.equal(s.correct+s.wrong+s.excluded,75);
});
test('invalid local attempts are rejected and valid answers retained without personal data',()=>{
 assert.equal(sanitise(p,{id:'wrong'}),null);
 const q=p.questions[0];const state=sanitise(p,{id:p.id,started:10,deadline:1000,index:0,answers:{[q.id]:q.options[1],fake:'bad'},flags:[q.id,'fake']});
 assert.deepEqual(state.answers,{[q.id]:q.options[1]});assert.deepEqual(state.flags,[q.id]);
});

test('CSIR archive keeps cycles, shifts and legacy paper routes distinct',()=>{
 const pages=makePages(), map=new Map(pages.map(x=>[x.path,x]));
 const root=base.replace('2026/',''), canonical=base+'june/shift-1/';
 for(const route of [canonical,canonical+'view/',canonical+'attend/',base+'view/',base+'attend/',base+'december/shift-2/',root+'2024/december/shift-1/',root+'2024/december/shift-2/',root+'2023/december-2022-june-2023/shift-1/',root+'2023/december-2022-june-2023/shift-2/',root+'2019/december/2019-12-27-assam-meghalaya/',root+'2011/june/paper/']) assert.ok(map.has(route),route);
 assert.match(map.get(root+'2022/').content,/2023\/december-2022-june-2023\//);
 assert.match(map.get(base+'december/shift-2/').content,/Upcoming examination/);
 assert.ok(!map.has(base+'december/shift-2/attend/'));
 assert.ok(map.has(root+'2024/december/shift-1/attend/'));
 assert.equal((map.get(canonical+'view/').content.match(/data-question-number="/g)||[]).length,145);
 assert.match(map.get(canonical+'view/').content,/csir-life-sciences-2026-june-shift-1/);
 for(const page of pages.filter(x=>x.path.startsWith(root))) assert.equal(pages.filter(x=>x.path===page.path).length,1,page.path);
});

test('historical booklet variants and regional paper routes are catalogued without playable placeholders',()=>{
 const map=new Map(makePages().map(x=>[x.path,x])), root=base.replace('2026/','');
 for(const y of [2014,2015,2016,2017,2018,2019])for(const cycle of (y===2019?['june']:y===2014?['december']:['june','december']))for(const code of ['a','b','c']){
  const path=root+y+'/'+cycle+'/set-'+code+'/';
  assert.ok(map.has(path),path);
  if((code==='a'&&[2018,2019].includes(y)&&cycle==='june')||y===2018||y===2017||(y===2016)||(y===2015)||(y===2014&&cycle==='december')){
   assert.ok(map.has(path+'attend/'));assert.ok(map.has(path+'view/'));
  }else{
   assert.match(map.get(path).content,/Awaiting original paper import/);assert.ok(!map.has(path+'attend/'));
  }
 }
 assert.ok(map.has(root+'2013/december/guwahati/'));
 assert.ok(map.has(root+'2025/june/shift-1/'));
 assert.ok(map.has(root+'2025/december/shift-1/'));
 assert.match(map.get(base+'december/').title,/Life Sciences and Biotechnology/);
 assert.equal(originalPaper('csir-net','life-sciences',2026,'june','shift-1'),p);
 assert.equal(originalPaper('csir-net','life-sciences',2026,'december','shift-2'),null);
 assert.equal(originalPaper('csir-net','life-sciences',2026,'june','shift-2'),null);
 assert.equal(originalPaper('csir-net','life-sciences',2026,'june'),null);
});

test('2025 sessions have separate source metadata, independent routes and no fake questions',()=>{
 const map=new Map(makePages().map(x=>[x.path,x]));
 assert.deepEqual(csir2025Sources.map(x=>x.cycle),['december','june']);
 for(const meta of csir2025Sources){
  const route=base.replace('2026/','2025/')+meta.cycle+'/shift-1/';
  const imported=originalPaper('csir-net','life-sciences',2025,meta.cycle,'shift-1');
  assert.ok(map.has(route));
  if(imported){assert.equal(imported.questions.length,145);assert.ok(validatePaper(imported));assert.ok(map.has(route+'attend/'));assert.ok(map.has(route+'view/'));for(const q of imported.questions){assert.ok(q.stem?.trim());assert.equal(q.optionText?.length,q.withheld?0:4);assert.ok(q.optionText.every(x=>x.trim()));if(q.image)assert.match(q.image,/\/figure-\d+\.png$/);for(const f of q.optionFigures??[])if(f)assert.match(f.image,/\/figure-\d+-option-\d+\.png$/);}assert.doesNotMatch(map.get(route+'view/').content,/<(?:iframe|embed|object)\b|Original question \d+ including the options/i);}
  else{assert.match(map.get(route).content,/Awaiting original paper import/);assert.ok(!map.has(route+'attend/'));}
 }
 assert.equal(originalPaper('csir-net','life-sciences',2025,'june','shift-2'),null);
});

test('native questions are searchable text with escaped scientific symbols and no screenshot requirement',()=>{
 const q={n:1,id:'test',part:'A',options:['1','2','3','4'],stem:'If x < 2, choose the correct value.\nα + β = 3.',optionText:['1','2','3','4']};
 const html=nativeQuestion(q);
 assert.match(html,/α \+ β = 3/);
 assert.ok(!html.includes('x < 2'));
 assert.equal((html.match(/<li>/g)||[]).length,4);
 assert.doesNotMatch(html,/<img\b/);
 assert.match(attendPaper(p,base),/data-question-body/);
 assert.doesNotMatch(nativeQuestion({...q,stem:'<script>bad()</script>'}),/<script>/);
});

test('independent key credits alternatives, excludes defective questions and applies negative marking',()=>{
 const answers={};
 for(const n of [2,41,45,63,72,80,83,100,109,118]){const q=p.questions[n-1];const key=p.answerKey[q.id];answers[q.id]=key==='excluded'?q.options[0]:key.at(-1);}
 const bad=p.questions[2];answers[bad.id]=bad.options.find(x=>!p.answerKey[bad.id].includes(x));
 const s=summarise(p,answers);
 assert.equal(s.correct,5);assert.equal(s.wrong,1);assert.equal(s.excluded,5);
 assert.equal(s.score,13.5);
});

test('June 2025 release contains all original question IDs, native options and exact source-crop assets',()=>{
 const p=originalPaper('csir-net','life-sciences',2025,'june','shift-1');
 assert.ok(p);assert.ok(validatePaper(p));assert.equal(p.questions.length,145);
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);
 assert.equal(new Set(p.questions.map(q=>q.id)).size,145);
 assert.deepEqual(p.questions.filter(q=>q.withheld).map(q=>q.n),[78, 100]);
 assert.equal(p.questions.reduce((sum,q)=>sum+q.optionText.length,0),572);
 assert.equal(p.questions[144].id,'835594732');assert.match(p.questions[144].optionIdStatus,/original option IDs absent/);
 const assets=paperAssets().filter(x=>x.path.startsWith('/assets/papers/csir-2025-june/'));
 assert.equal(assets.length,29);assert.equal(new Set(assets.map(x=>x.path)).size,29);
 const assetPaths=new Set(assets.map(x=>x.path));
 for(const q of p.questions){assert.ok(q.stem.trim());if(q.withheld){assert.deepEqual(q.optionText,[]);assert.equal(p.answerKey[q.id],'excluded');continue;}assert.equal(q.optionText.length,4);assert.ok(q.optionText.every(o=>o.trim()));if(q.stem.includes('[[figure]]'))assert.ok(q.image);if(q.image)assert.ok(assetPaths.has(q.image));for(const f of q.optionFigures??[])if(f)assert.ok(assetPaths.has(f.image));}
 for(const a of assets){assert.match(a.path,/figure-\d+(?:-option-\d+)?\.png$/);assert.deepEqual([...a.bytes.subarray(0,8)],[137,80,78,71,13,10,26,10]);}
 assert.equal(p.questions[121].optionFigures.length,4);assert.equal(p.questions[142].optionFigures.length,4);
 assert.equal(p.answerKeyType,'official-source-copy');assert.equal(Object.keys(p.answerKey).length,145);
 assert.equal(p.answerKey['835594736'],'dropped');
 for(const [id,indices] of [['835594714',[3,4]],['835594764',[2,3]]]){
  const q=p.questions.find(q=>q.id===id);assert.deepEqual(p.answerKey[id],indices.map(i=>q.options[i-1]));
  for(const i of indices)assert.equal(summarise(p,{[id]:q.options[i-1]}).correct,1);
 }
 const map=new Map(makePages().map(x=>[x.path,x])),root='/exams/csir-net/life-sciences/previous-year-papers/2025/june/shift-1/';
 const page=map.get(root+'view/');assert.ok(page);assert.ok(map.has(root+'attend/'));
 assert.equal((page.content.match(/data-question-number="/g)||[]).length,145);
 assert.equal((page.content.match(/class="paper-native-options"/g)||[]).length,143);
 assert.match(page.content,/paper-data-table/);assert.doesNotMatch(page.content,/\[\[figure\]\]/);
 assert.doesNotMatch(page.content,/<(?:iframe|embed|object)\b|csir-2025-june\/\d{3}\.jpg|Chosen Option|Application No/i);
 assert.equal((page.content.match(/\/assets\/papers\/csir-2025-june\/figure-[^"]+\.png/g)||[]).length,29);
});

test('December 2024 Shift 1 has all 145 original question IDs and verified figure-only assets',()=>{
 const p=originalPaper('csir-net','life-sciences',2024,'december','shift-1');
 assert.ok(p);assert.ok(validatePaper(p));assert.equal(p.questions.length,145);
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);assert.deepEqual(p.parts.map(x=>x.limit),[15,35,25]);
 assert.deepEqual(p.questions.map(q=>Number(q.id)).sort((a,b)=>a-b),Array.from({length:145},(_,i)=>703101+i));
 assert.deepEqual(p.questions.filter(q=>q.withheld).map(q=>q.n),[95, 115, 116]);
 assert.equal(p.questions.reduce((sum,q)=>sum+q.optionText.length,0),568);
 const assets=paperAssets().filter(x=>x.path.startsWith('/assets/papers/csir-2024-december-shift-1/'));
 assert.equal(assets.length,27);assert.equal(new Set(assets.map(x=>x.path)).size,27);
 const assetPaths=new Set(assets.map(x=>x.path));
 for(const q of p.questions){assert.ok(q.stem.trim());if(q.withheld){assert.deepEqual(q.optionText,[]);assert.equal(p.answerKey[q.id],'excluded');continue;}assert.equal(q.optionText.length,4);assert.equal(new Set(q.optionText).size,4);assert.ok(q.optionText.every(o=>o.trim()));assert.match(q.optionIdStatus,/Original option IDs not printed/);assert.doesNotMatch(q.stem+' '+q.optionText.join(' '),/https?:\/\/|Save & Print|Application No|Chosen Option/i);if(q.stem.includes('[[figure]]'))assert.ok(q.image);if(q.image)assert.ok(assetPaths.has(q.image));for(const f of q.optionFigures??[])if(f)assert.ok(assetPaths.has(f.image));}
 for(const a of assets){assert.match(a.path,/figure-\d+(?:-option-\d+)?\.png$/);assert.deepEqual([...a.bytes.subarray(0,8)],[137,80,78,71,13,10,26,10]);}
 assert.equal(p.questions[0].optionFigures.length,4);assert.equal(p.questions[102].optionFigures.length,4);
 assert.equal(p.answerKeyType,'official-source-copy');assert.equal(Object.keys(p.answerKey).length,145);
 const q=p.questions.find(q=>q.id==='703245');assert.deepEqual(p.answerKey[q.id],[q.options[1],q.options[3]]);
 for(const i of [1,3])assert.equal(summarise(p,{[q.id]:q.options[i]}).score,4);
 const map=new Map(makePages().map(x=>[x.path,x])),root='/exams/csir-net/life-sciences/previous-year-papers/2024/december/shift-1/';
 const page=map.get(root+'view/');assert.ok(page);assert.ok(map.has(root+'attend/'));
 assert.equal((page.content.match(/data-question-number="/g)||[]).length,145);
 assert.equal((page.content.match(/class="paper-native-options"/g)||[]).length,142);
 assert.match(page.content,/paper-data-table/);assert.doesNotMatch(page.content,/\[\[figure\]\]/);
 assert.doesNotMatch(page.content,/<(?:iframe|embed|object)\b|csir-2024-december-shift-1\/\d{3}\.jpg|Chosen Option|Application No/i);
 assert.equal((page.content.match(/\/assets\/papers\/csir-2024-december-shift-1\/figure-[^"]+\.png/g)||[]).length,27);
});

test('December 2024 Shift 2 has all native questions, source-only figures, correct scoring and distinct routes',()=>{
 const p=originalPaper('csir-net','life-sciences',2024,'december','shift-2');
 assert.ok(p);assert.ok(validatePaper(p));assert.equal(p.questions.length,145);
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);assert.deepEqual(p.parts.map(x=>x.limit),[15,35,25]);
 assert.deepEqual(p.questions.map(q=>Number(q.id)).sort((a,b)=>a-b),Array.from({length:145},(_,i)=>703501+i));
 assert.deepEqual(p.questions.filter(q=>q.withheld).map(q=>q.n),[119]);
 assert.equal(p.questions.reduce((sum,q)=>sum+q.optionText.length,0),576);
 const assets=paperAssets().filter(x=>x.path.startsWith('/assets/papers/csir-2024-december-shift-2/'));
 assert.equal(assets.length,35);assert.equal(new Set(assets.map(x=>x.path)).size,35);
 const assetPaths=new Set(assets.map(x=>x.path));
 for(const q of p.questions){assert.ok(q.stem.trim());if(q.withheld){assert.deepEqual(q.optionText,[]);assert.equal(p.answerKey[q.id],'excluded');continue;}assert.equal(q.optionText.length,4);assert.equal(new Set(q.optionText).size,4);assert.ok(q.optionText.every(o=>o.trim()));assert.match(q.optionIdStatus,/Original option IDs not printed/);assert.doesNotMatch(q.stem+' '+q.optionText.join(' '),/https?:\/\/|Save & Print|Application No|Chosen Option/i);if(q.stem.includes('[[figure]]'))assert.ok(q.image);if(q.image)assert.ok(assetPaths.has(q.image));for(const f of q.optionFigures??[])if(f)assert.ok(assetPaths.has(f.image));}
 for(const a of assets){assert.match(a.path,/figure-\d+(?:-option-\d+)?\.png$/);assert.deepEqual([...a.bytes.subarray(0,8)],[137,80,78,71,13,10,26,10]);}
 for(const n of [8,90,123])assert.equal(p.questions[n-1].optionFigures.length,4);
 assert.equal(p.answerKeyType,'official-source-copy');assert.equal(Object.keys(p.answerKey).length,145);
 assert.equal(p.answerKey['703549'],'dropped');
 const q=p.questions.find(q=>q.id==='703554');assert.deepEqual(p.answerKey[q.id],[q.options[2],q.options[3]]);
 for(const i of [2,3])assert.equal(summarise(p,{[q.id]:q.options[i]}).correct,1);
 const map=new Map(makePages().map(x=>[x.path,x])),root='/exams/csir-net/life-sciences/previous-year-papers/2024/december/shift-2/';
 const page=map.get(root+'view/');assert.ok(page);assert.ok(map.has(root+'attend/'));
 assert.equal((page.content.match(/data-question-number="/g)||[]).length,145);
 assert.equal((page.content.match(/class="paper-native-options"/g)||[]).length,144);
 assert.match(page.content,/paper-data-table/);assert.doesNotMatch(page.content,/\[\[figure\]\]/);
 assert.doesNotMatch(page.content,/<(?:iframe|embed|object)\b|csir-2024-december-shift-2\/\d{3}\.jpg|Chosen Option|Application No/i);
 assert.equal((page.content.match(/\/assets\/papers\/csir-2024-december-shift-2\/figure-[^"]+\.png/g)||[]).length,35);
});

test('June 2024 Shift 1 has native questions, exact original figures and official final scoring',()=>{
 const p=originalPaper('csir-net','life-sciences',2024,'june','shift-1');
 assert.ok(p);assert.ok(validatePaper(p));assert.equal(p.questions.length,145);
 assert.deepEqual(p.parts.map(x=>x.count),[20,50,75]);assert.deepEqual(p.parts.map(x=>x.limit),[15,35,25]);
 assert.deepEqual(p.questions.map(q=>Number(q.id)).sort((a,b)=>a-b),Array.from({length:145},(_,i)=>703501+i));
 assert.equal(p.questions.reduce((sum,q)=>sum+q.optionText.length,0),580);
 const assets=paperAssets().filter(x=>x.path.startsWith('/assets/papers/csir-2024-june-shift-1/'));
 assert.equal(assets.length,36);assert.equal(new Set(assets.map(x=>x.path)).size,36);
 const paths=new Set(assets.map(x=>x.path));
 for(const q of p.questions){assert.ok(q.stem.trim());assert.equal(q.optionText.length,4);assert.equal(new Set(q.optionText).size,4);assert.ok(q.optionText.every(o=>o.trim()));assert.match(q.optionIdStatus,/Original option IDs not printed/);assert.doesNotMatch(q.stem+' '+q.optionText.join(' '),/https?:\/\/|Save & Print|Application No|Chosen Option/i);if(q.stem.includes('[[figure]]'))assert.ok(q.image);if(q.image)assert.ok(paths.has(q.image));for(const f of q.optionFigures??[])if(f)assert.ok(paths.has(f.image));}
 for(const a of assets){assert.match(a.path,/figure-\d+(?:-option-\d+)?\.png$/);assert.deepEqual([...a.bytes.subarray(0,8)],[137,80,78,71,13,10,26,10]);}
 for(const n of [91,104,127])assert.equal(p.questions[n-1].optionFigures.length,4);
 assert.equal(p.answerKeyType,'official-source-copy');assert.equal(Object.keys(p.answerKey).length,145);
 assert.match(p.keySource,/Notice_20240911185103\.pdf#page=5$/);
 const q=p.questions.find(q=>q.id==='703630');assert.deepEqual(p.answerKey[q.id],[q.options[0],q.options[1]]);
 for(const i of [0,1])assert.equal(summarise(p,{[q.id]:q.options[i]}).correct,1);
 assert.equal(summarise(p,{[q.id]:q.options[2]}).score,-1);
 const perfect={};
 for(const part of p.parts){
  for(const item of p.questions.filter(x=>x.part===part.id).slice(0,part.limit)){
   assert.equal(choose(p,perfect,item,item.options.indexOf(p.answerKey[item.id][0])),true);
  }
 }
 const result=summarise(p,perfect);
 assert.equal(result.attempted,75);assert.equal(result.correct,75);assert.equal(result.score,200);
 const other=originalPaper('csir-net','life-sciences',2024,'december','shift-2');
 assert.notEqual(p.id,other.id);
 assert.equal(sanitise(other,{id:p.id,started:10,deadline:1000,index:0,answers:perfect,flags:[]}),null);
 const map=new Map(makePages().map(x=>[x.path,x])),root='/exams/csir-net/life-sciences/previous-year-papers/2024/june/shift-1/';
 const page=map.get(root+'view/');assert.ok(page);assert.ok(map.has(root+'attend/'));
 assert.equal((page.content.match(/data-question-number="/g)||[]).length,145);
 assert.equal((page.content.match(/class="paper-native-options"/g)||[]).length,145);
 assert.match(page.content,/paper-data-table/);assert.doesNotMatch(page.content,/\[\[figure\]\]/);
 assert.doesNotMatch(page.content,/<(?:iframe|embed|object)\b|csir-2024-june-shift-1\/\d{3}\.jpg|Chosen Option|Application No/i);
 assert.equal((page.content.match(/\/assets\/papers\/csir-2024-june-shift-1\/figure-[^"]+\.png/g)||[]).length,36);
});

test('flexible paper mode retains bounded paused time while strict legacy attempts stay unchanged',()=>{const now=Date.now(),state={id:p.id,started:now,deadline:now+p.duration*60000,index:0,answers:{},flags:[],timingMode:'flexible',pausedRemaining:90000};assert.equal(sanitise(p,state).pausedRemaining,90000);assert.equal(sanitise(p,{...state,pausedRemaining:1e12}).pausedRemaining,p.duration*60000);assert.equal(sanitise(p,{...state,timingMode:'strict'}).timingMode,undefined);});
