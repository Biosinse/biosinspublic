import {recordLearning,questionBookmarks,toggleQuestion,renderTopics,bindPresets,updatePresets} from './learning-history.mjs';

import {filteredQuestions,chooseQuestions,scoreSession} from './biology-practice-model.mjs';
const root=document.querySelector('[data-biology-practice]');
if(root){
 const config=JSON.parse(root.dataset.config), q=s=>root.querySelector('[data-'+s+']');
 const unit=q('unit'),section=q('section'),subunit=q('subunit'),count=q('count'),mode=q('mode'),start=q('start');
 const builder=q('builder'),session=q('session'),results=q('results'),history=q('history');
 let pool=[],questions=[],answers={},index=0,deadline=0,timer=0,active=false,lastScore=null,elapsedStart=0;
 const historyKey='biosins-biology-practice-v1:'+config.key;
 const draftKey=historyKey+':draft:'+location.pathname;
 let elapsed=0,retryRows=[];
 const practicePath=location.pathname,bookmarkButton=q('bookmark-question');
 function showBookmark(){const saved=questionBookmarks(localStorage,practicePath).some(r=>r.id===questions[index]?.id);bookmarkButton.setAttribute('aria-pressed',String(saved));bookmarkButton.textContent=saved?'Difficult question saved':'Save difficult question';}
 bookmarkButton.addEventListener('click',()=>{const r=questions[index];if(r&&toggleQuestion(localStorage,{path:practicePath,id:r.id,title:r.stem}))showBookmark();});
 bindPresets(root,count);
 function readDraft(){try{return JSON.parse(localStorage.getItem(draftKey)||'null');}catch{return null;}}
 function draft(){const d=readDraft();if(!Array.isArray(d?.ids)||!d.ids.length||new Set(d.ids).size!==d.ids.length)return null;const rows=new Map(config.questions.map(q=>[q.id,q]));const restored=d.ids.map(id=>rows.get(id));return restored.every(Boolean)?{d,restored}:null;}
 function bookmarkedRecords(){const ids=new Set(questionBookmarks(localStorage,practicePath).map(r=>r.id));return config.questions.filter(r=>ids.has(r.id));}
 function showDraft(){q('resume').hidden=!draft();q('practise-bookmarks').hidden=!bookmarkedRecords().length;}
 function saveDraft(){if(!active||!questions.length)return false;try{localStorage.setItem(draftKey,JSON.stringify({ids:questions.map(q=>q.id),answers,index,mode:mode.value,deadline,remaining:Math.max(0,deadline-Date.now()),elapsed:elapsed+Math.max(0,Date.now()-elapsedStart)}));return true;}catch{return false;}}
 function clearDraft(){try{localStorage.removeItem(draftKey);}catch{}q('resume').hidden=true;}
 function selectOptions(el,items,all,keep=''){
  el.replaceChildren(new Option(all,''));
  for(const item of items)el.add(new Option(item.title,item.id));
  el.value=items.some(i=>i.id===keep)?keep:'';
  el.disabled=items.length===0;
 }
 function refreshFilters(resetSection=false,resetSubunit=false){
  const u=config.units.find(u=>u.id===unit.value);
  selectOptions(section,u?.sections||[],'All sections',resetSection?'':section.value);
  const s=u?.sections.find(s=>s.id===section.value);
  selectOptions(subunit,s?.subunits||[],'All subunits',resetSubunit?'':subunit.value);
  pool=filteredQuestions(config,{unit:unit.value,section:section.value,subunit:subunit.value});
  count.max=String(pool.length||1);count.disabled=!pool.length;
  let n=Number(count.value);if(!Number.isInteger(n)||n<1)n=1;if(pool.length)n=Math.min(n,pool.length);
  count.value=String(n);
  q('availability').textContent=pool.length?pool.length+' original practice question'+(pool.length===1?'':'s')+' available for this selection.':'No reviewed questions loaded for this selection yet. Try all units or return later after new questions are published.';
  start.disabled=!pool.length;updatePresets(root,count,pool.length);
 }
 function visible(el,on){el.hidden=!on;}
 function scroll(el){el.scrollIntoView({block:'start',behavior:'instant'});}
 function renderHistory(){
  let items=[];try{items=JSON.parse(localStorage.getItem(historyKey)||'[]');if(!Array.isArray(items))items=[];}catch{}
  q('history-items').replaceChildren();
  for(const entry of items.slice(0,5)){const p=document.createElement('p');p.textContent=new Date(entry.date).toLocaleString()+' · '+entry.correct+'/'+entry.total+' correct · '+entry.accuracy+'% accuracy';q('history-items').append(p);}
  visible(history,items.length>0&&!active);
 }
 function record(score){try{const old=JSON.parse(localStorage.getItem(historyKey)||'[]');const prior=Array.isArray(old)?old:[];localStorage.setItem(historyKey,JSON.stringify([{...score,date:Date.now()},...prior].slice(0,12)));}catch{}}
 function clearClock(){if(timer)clearInterval(timer);timer=0;}
 function tick(){const seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));q('clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');if(seconds===0&&active)finish();}
 function renderQuestion(){
  const question=questions[index];const u=config.units.find(u=>u.id===question.unit);
  const s=u.sections.find(s=>s.id===question.section);
  const n=s?.subunits.find(n=>n.id===question.subunit);
  q('progress').textContent='Question '+(index+1)+' of '+questions.length+' · '+Object.keys(answers).length+' answered';
  q('question-tag').textContent=[u.title,s?.title,n?.title].filter(Boolean).join(' / ');
  q('question').textContent=question.stem;q('options').replaceChildren();
  question.options.forEach((option,i)=>{
   const btn=document.createElement('button');btn.type='button';btn.className='practice-option';btn.textContent=String.fromCharCode(65+i)+'. '+option;
   btn.setAttribute('aria-pressed',String(answers[question.id]===i));
   btn.addEventListener('click',()=>{if(answers[question.id]===i)delete answers[question.id];else answers[question.id]=i;renderQuestion();q('options').children[i].focus();});
   q('options').append(btn);
  });
  q('prev').disabled=index===0;q('next').disabled=index===questions.length-1;saveDraft();showBookmark();
 }
 function finish(){
  if(!active)return;active=false;clearClock();clearDraft();lastScore=scoreSession(questions,answers);
  record(lastScore);const rows=questions.map(r=>({topic:config.units.find(u=>u.id===r.unit)?.title||'General',outcome:answers[r.id]===undefined?'skipped':answers[r.id]===r.answer?'correct':'wrong'}));retryRows=questions.filter(r=>answers[r.id]!==r.answer);q('retry-mistakes').hidden=!retryRows.length;renderTopics(q('topic-summary'),rows);recordLearning(localStorage,{id:'biology:'+crypto.randomUUID(),path:practicePath,title:config.title+' · Practice',date:Date.now(),...lastScore,rows});visible(session,false);visible(results,true);
  q('score').textContent=lastScore.correct+'/'+lastScore.total+' correct · '+lastScore.wrong+' incorrect · '+lastScore.skipped+' skipped · '+lastScore.accuracy+'% accuracy · '+Math.max(1,Math.round((elapsed+Date.now()-elapsedStart)/1000))+' seconds';
  q('review').replaceChildren();visible(q('review'),false);q('review-toggle').textContent='Review answers';
  for(const question of questions){const item=document.createElement('article');item.className='practice-review-item';const h=document.createElement('h3');h.textContent=question.stem;const answer=document.createElement('p');const selected=answers[question.id];answer.textContent='Your answer: '+(selected===undefined?'Skipped':question.options[selected])+' · Correct: '+question.options[question.answer];const explanation=document.createElement('p');explanation.textContent=question.explanation;item.append(h,answer,explanation);q('review').append(item);}
  renderHistory();scroll(results);
 }
 function reset(){clearClock();clearDraft();active=false;questions=[];answers={};index=0;visible(results,false);visible(session,false);visible(builder,true);renderHistory();refreshFilters();showDraft();scroll(builder);}
 selectOptions(unit,config.units,'All units',root.dataset.selectedUnit);
 refreshFilters();renderHistory();showDraft();
 unit.addEventListener('change',()=>refreshFilters(true,true));section.addEventListener('change',()=>refreshFilters(false,true));subunit.addEventListener('change',()=>refreshFilters());
 count.addEventListener('input',()=>{const n=Number(count.value);start.disabled=!Number.isInteger(n)||n<1||n>pool.length;updatePresets(root,count,pool.length);});
 builder.addEventListener('submit',e=>{
  e.preventDefault();if(active)return;if(draft()&&!window.confirm('Replace your unfinished practice session?'))return;
  try{questions=chooseQuestions(pool,count.value);}catch{return;}
  answers={};index=0;active=true;elapsed=0;elapsedStart=Date.now();visible(builder,false);visible(results,false);visible(history,false);visible(session,true);
  const timed=mode.value!=='untimed';visible(q('clock'),timed);
  if(timed){deadline=Date.now()+questions.length*60000;tick();timer=setInterval(tick,250);}
  renderQuestion();scroll(session);
 });
 q('prev').addEventListener('click',()=>{if(index>0){index--;renderQuestion();}});
 q('next').addEventListener('click',()=>{if(index<questions.length-1){index++;renderQuestion();}});
 q('submit').addEventListener('click',finish);
 q('pause').addEventListener('click',()=>{if(!saveDraft()){window.alert('This browser could not save your session. Keep this page open.');return;}clearClock();active=false;visible(session,false);visible(builder,true);showDraft();q('save-status').textContent='Practice saved on this device.';q('resume').focus();});
 q('resume').addEventListener('click',()=>{const saved=draft();if(!saved)return;const {d,restored}=saved;questions=restored;index=Number.isInteger(d.index)?Math.max(0,Math.min(d.index,questions.length-1)):0;answers={};for(const question of questions){const choice=d.answers?.[question.id];if(Number.isInteger(choice)&&choice>=0&&choice<question.options.length)answers[question.id]=choice;}mode.value=['untimed','timed','flexible'].includes(d.mode)?d.mode:'untimed';elapsed=Number.isFinite(d.elapsed)?Math.max(0,d.elapsed):0;elapsedStart=Date.now();deadline=mode.value==='flexible'?Date.now()+Math.max(0,Number(d.remaining)||0):Number(d.deadline)||0;active=true;visible(builder,false);visible(results,false);visible(history,false);visible(session,true);visible(q('clock'),mode.value!=='untimed');renderQuestion();if(mode.value!=='untimed'){tick();if(active)timer=setInterval(tick,250);}if(active)scroll(session);});
 q('exit').addEventListener('click',()=>{if(confirm('Exit this session without saving a result?'))reset();});
 q('restart').addEventListener('click',reset);
 q('practise-bookmarks').addEventListener('click',()=>{const rows=bookmarkedRecords();if(!rows.length||draft()&&!window.confirm('Replace your unfinished practice session?'))return;questions=rows;answers={};index=0;mode.value='untimed';elapsed=0;elapsedStart=Date.now();deadline=0;active=true;visible(builder,false);visible(results,false);visible(history,false);visible(session,true);visible(q('clock'),false);renderQuestion();scroll(session);});
 q('retry-mistakes').addEventListener('click',()=>{if(!retryRows.length)return;questions=retryRows.slice();answers={};index=0;mode.value='untimed';elapsed=0;elapsedStart=Date.now();deadline=0;active=true;visible(builder,false);visible(results,false);visible(history,false);visible(session,true);visible(q('clock'),false);renderQuestion();scroll(session);});
 q('review-toggle').addEventListener('click',()=>{const show=q('review').hidden;visible(q('review'),show);q('review-toggle').textContent=show?'Hide answers':'Review answers';});
 window.addEventListener('pagehide',()=>{saveDraft();clearClock();});
 window.addEventListener('pageshow',event=>{if(event.persisted&&active&&mode.value!=='untimed'){clearClock();tick();if(active)timer=setInterval(tick,250);}});
}
