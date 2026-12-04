import {recordLearning,questionBookmarks,toggleQuestion,renderTopics,bindPresets,updatePresets} from './learning-history.mjs';
import {appendStem,appendOptionFigure} from './paper-question-dom.mjs';
import {filterRecords,selectRecords,gradeRecord,scoreRecords} from './csir-pyp-practice-model.mjs';

const REVIEW_PAGE_SIZE=12;

const el=(tag,text,className)=>{
 const node=document.createElement(tag);
 if(text!=null)node.textContent=text;
 if(className)node.className=className;
 return node;
};
const plural=(n,word)=>n+' '+word+(n===1?'':'s');
const marks=n=>new Intl.NumberFormat(undefined,{maximumFractionDigits:3}).format(n);
const optionLetter=n=>String.fromCharCode(64+n);
const unitLabel=u=>u&&('Unit '+u.id.slice(1)+' · '+u.label);
const sourceEntry=entry=>/^(set|shift)-[a-z0-9]+$/i.test(entry||'')?
 entry.charAt(0).toUpperCase()+entry.slice(1).replace(/-([a-z0-9]+)$/i,(_,id)=>' '+id.toUpperCase()):'';
const safeLink=(href,label,reader=false)=>{
 if(typeof href!=='string'||!href)return null;
 try{
  const u=new URL(href,location.origin);
  if((reader&&u.origin!==location.origin)||(!reader&&u.origin!==location.origin&&u.protocol!=='https:'))return null;
  const a=el('a',label);
  a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';
  a.setAttribute('aria-label',label+' (opens in a new tab)');
  return a;
 }catch{return null;}
};

export function setupCsirPractice(root){
 const q=name=>root.querySelector('[data-'+name+']');
 const unit=q('unit'),section=q('section'),subsection=q('subsection'),part=q('part'),count=q('count'),order=q('order');
 const builder=q('builder'),session=q('session'),results=q('results'),confirm=q('confirm');
 const historyKey='biosins-csir-pyp-practice:v1:'+location.pathname.replace(/\/?$/,'/')+':'+(root.dataset.initialUnit||'all');
 const draftKey=historyKey+':draft';
 const practicePath=location.pathname;
 let retryRows=[];
 const bookmarkButton=q('bookmark-question');
 function showBookmark(){const saved=questionBookmarks(localStorage,practicePath).some(r=>r.id===selected[index]?.id);bookmarkButton.setAttribute('aria-pressed',String(saved));bookmarkButton.textContent=saved?'Difficult question saved':'Save difficult question';}
 bookmarkButton.addEventListener('click',()=>{const r=selected[index];if(r&&toggleQuestion(localStorage,{path:practicePath,id:r.id,title:r.question.stem}))showBookmark();});
 bindPresets(root,count);
 let bank, pool=[], selected=[], answers=new Map(), index=0, reviewPage=0, countEdited=false, confirmedAction=null, returnFocus=null;

 function readDraft(){try{return JSON.parse(localStorage.getItem(draftKey)||'null');}catch{return null;}}
 function saveDraft(){if(!selected.length)return false;try{localStorage.setItem(draftKey,JSON.stringify({ids:selected.map(r=>r.id),answers:[...answers],index,part:part.value}));return true;}catch{return false;}}
 function clearDraft(){try{localStorage.removeItem(draftKey);}catch{}q('resume').hidden=true;}
 function draftRecords(){const d=readDraft();if(!bank||!Array.isArray(d?.ids)||!d.ids.length||new Set(d.ids).size!==d.ids.length)return null;const rows=new Map(filterRecords(bank.records).map(r=>[r.id,r]));const restored=d.ids.map(id=>rows.get(id));return restored.every(Boolean)?{d,restored}:null;}
 function bookmarkedRecords(){if(!bank)return [];const ids=new Set(questionBookmarks(localStorage,practicePath).map(r=>r.id));return filterRecords(bank.records).filter(r=>ids.has(r.id));}
 function showDraft(){q('resume').hidden=!draftRecords();q('practise-bookmarks').hidden=!bookmarkedRecords().length;}
 function setOptions(select,rows,all,keep=select.value,label=row=>row.label){
  select.replaceChildren(new Option(all,''));
  for(const row of rows)select.add(new Option(label(row),row.id));
  select.value=rows.some(row=>row.id===keep)?keep:'';
  select.disabled=rows.length===0;
 }
 function validateCount(){
  const max=pool.length, n=count.valueAsNumber;
  const valid=max>0&&Number.isInteger(n)&&n>=1&&n<=max;updatePresets(root,count,max);
  count.disabled=max===0;count.max=String(max||1);
  q('start').disabled=!valid;q('use-max').hidden=valid||max===0;
  count.setAttribute('aria-invalid',String(max>0&&!valid));
  count.setAttribute('aria-describedby','csir-pace-availability');
  q('availability').id='csir-pace-availability';
  if(!pool.length){
    q('availability').textContent='No reviewed, officially keyed questions match these filters. Try both parts or broaden the syllabus scope.';
  }else{
    q('availability').textContent=plural(pool.length,'unique reviewed question')+' available.'+
      (valid?'':' Enter a whole number from 1 to '+max+'.');
  }
 }
 function refresh(){
  const u=bank.taxonomy.find(item=>item.id===unit.value);
  setOptions(section,u?.sections||[],'All sections');
  const s=u?.sections.find(item=>item.id===section.value);
  setOptions(subsection,s?.subsections||[],'All subsections');
  pool=filterRecords(bank.records,{unit:unit.value,section:section.value,subsection:subsection.value,part:part.value});
  if(!countEdited)count.value=String(Math.min(10,pool.length)||1);
  validateCount();
 }
 function readHistory(){
  try{
   const rows=JSON.parse(localStorage.getItem(historyKey)||'[]');
   return Array.isArray(rows)?rows.filter(row=>row&&Number.isFinite(row.date)&&
     [row.marks,row.maxMarks,row.total,row.accuracy].every(Number.isFinite)&&['both','B','C'].includes(row.part)): [];
  }catch{return [];}
 }
 function writeHistory(score){
  try{
   const row={...score,date:Date.now(),part:part.value};
   localStorage.setItem(historyKey,JSON.stringify([row,...readHistory()].slice(0,8)));
  }catch{}
 }
 function renderHistory(){
  const items=readHistory();
  q('history-items').replaceChildren();
  for(const row of items){
   const label=row.part==='both'?'Parts B and C':'Part '+row.part;
   q('history-items').append(el('li',new Date(row.date).toLocaleDateString()+' · '+label+' · '+
     plural(row.total,'question')+' · '+marks(row.marks)+' / '+marks(row.maxMarks)+' marks'));
  }
  q('history').hidden=!items.length||!session.hidden;
 }
 function renderCoverage(){
  const c=bank.coverage||{}, node=q('coverage');
  const held=c.untagged;
  node.textContent=plural(filterRecords(bank.records).length,'unique question')+
   ' currently available. Only questions with reviewed syllabus tags and an official answer key are included.'+
   (Number.isInteger(held)&&held>0?' '+plural(held,'candidate')+' still need syllabus tags.':'');
  node.hidden=false;
  const syllabus=q('syllabus'), source=safeLink(bank.syllabus?.url,'Official syllabus');
  if(source){
   syllabus.replaceChildren(el('span',' · '),source,el('span',' · Subsections are BioSins study topics'));
   syllabus.hidden=false;
  }
 }
 async function load(){
  q('retry').hidden=true;
  q('availability').textContent='Loading reviewed questions…';
  try{
   const response=await fetch(root.dataset.bank,{headers:{Accept:'application/json'}});
   if(!response.ok)throw Error('Practice bank unavailable');
   const data=await response.json();
   if(!Array.isArray(data.taxonomy)||!Array.isArray(data.records))throw Error('Invalid practice bank');
   bank=data;
   setOptions(unit,bank.taxonomy,'All units',root.dataset.initialUnit,unitLabel);
   part.disabled=order.disabled=false;
   renderCoverage();refresh();showDraft();
  }catch{
   q('availability').textContent='The reviewed question bank could not load. Try again or open a full previous-year paper.';
   q('retry').hidden=false;
  }
 }
 function classification(record){
  const {unitId,sectionId,subsectionId}=record.primary;
  const u=bank.taxonomy.find(item=>item.id===unitId);
  const s=u?.sections.find(item=>item.id===sectionId);
  const n=s?.subsections.find(item=>item.id===subsectionId);
  return ['Part '+record.part,unitLabel(u),s?.label,n?.label].filter(Boolean).join(' · ');
 }
 function originLinks(target,record,{review=false}={}){
  target.replaceChildren(el('strong',record.origins.length===1?'Source: ':'Sources: '));
  for(const [i,origin] of record.origins.entries()){
   if(i)target.append(el('span',' · '));
   const sessionLabel=origin.session||[origin.year,origin.cycle].filter(Boolean).join(' ');
   const variant=sourceEntry(origin.entry);
   const label=[sessionLabel,variant&&!sessionLabel.toLowerCase().includes(variant.toLowerCase())?variant:'',
    'Q'+origin.questionNumber].filter(Boolean).join(' · ');
   target.append(safeLink(origin.readerUrl,label,true)||el('span',label));
   if(review&&origin.keyUrl){
    const key=safeLink(origin.keyUrl,'Official answer key');
    if(key)target.append(el('span',' ('),key,el('span',')'));
   }
  }
 }
 function updateAnswerProgress(){
  q('answer-count').textContent=answers.size+' of '+selected.length+' answered';
  q('progress-meter').max=selected.length;
  q('progress-meter').value=answers.size;
  q('clear').disabled=!answers.has(selected[index].id);saveDraft();
 }
 function renderQuestion({focus=false}={}){
  const record=selected[index],question=record.question;
  q('progress').textContent='Question '+(index+1)+' of '+selected.length;
  q('question-tag').textContent=classification(record);
  q('question').replaceChildren();
  appendStem(q('question'),question);
  q('options').replaceChildren();
  question.optionText.forEach((word,i)=>{
   const label=el('label',null,'csir-pace-option'), radio=el('input'), choice=el('span',optionLetter(i+1)+'. '+word);
   radio.type='radio';radio.name='csir-pace-choice';radio.value=String(i+1);radio.checked=answers.get(record.id)===i+1;
   radio.addEventListener('change',()=>{answers.set(record.id,i+1);updateAnswerProgress();});
   if(question.optionFigures?.[i]){
    const caption=question.optionFigures[i].figureAlt;
    if(caption)radio.setAttribute('aria-label',optionLetter(i+1)+'. '+[word,caption].filter(Boolean).join(' '));
   }
   appendOptionFigure(choice,question,i);label.append(radio,choice);q('options').append(label);
  });
  originLinks(q('origins'),record);
  q('prev').disabled=index===0;q('next').disabled=index===selected.length-1;
  updateAnswerProgress();showBookmark();
  if(focus)q('progress').focus();
 }
 function closeConfirm({focus=true}={}){
  confirm.hidden=true;confirmedAction=null;
  if(focus)returnFocus?.focus();
  returnFocus=null;
 }
 function ask(message,action,button,label){
  confirmedAction=action;returnFocus=button;q('confirm-text').textContent=message;
  q('confirm-yes').textContent=label;confirm.hidden=false;q('confirm-no').focus();
 }
 function finish(){
  const score=scoreRecords(selected,answers);
  writeHistory(score);clearDraft();
  const rows=selected.map(r=>({topic:unitLabel(bank.taxonomy.find(u=>u.id===r.primary?.unitId))||'Unclassified',outcome:gradeRecord(r,answers.get(r.id)).outcome}));
  retryRows=selected.filter(r=>gradeRecord(r,answers.get(r.id)).outcome!=='correct');q('retry-mistakes').hidden=!retryRows.length;renderTopics(q('topic-summary'),rows);
  recordLearning(localStorage,{id:'csir:'+crypto.randomUUID(),path:practicePath,title:'CSIR NET · PYP practice',date:Date.now(),...score,rows});
  q('score').replaceChildren(
   el('p',marks(score.marks)+' / '+marks(score.maxMarks)+' marks','csir-pace-score'),
   el('p',[plural(score.correct,'correct answer'),plural(score.wrong,'incorrect answer'),score.skipped+' skipped',score.accuracy+'% accuracy on attempted questions'].join(' · '))
  );
  reviewPage=0;q('review-items').replaceChildren();
  q('review').hidden=true;q('show-review').setAttribute('aria-expanded','false');q('show-review').textContent='Review answers';
  session.hidden=true;results.hidden=false;renderHistory();q('results-title').focus();
 }
 function renderReview({focus=false}={}){
  const first=reviewPage*REVIEW_PAGE_SIZE,last=Math.min(first+REVIEW_PAGE_SIZE,selected.length);
  q('review-items').replaceChildren();
  q('review-status').textContent=(first+1===last?'Answer '+last:'Answers '+(first+1)+'–'+last)+' of '+selected.length;
  q('review-navigation').hidden=selected.length<=REVIEW_PAGE_SIZE;
  q('review-prev').disabled=first===0;q('review-next').disabled=last===selected.length;
  for(let i=first;i<last;i++){
   const record=selected[i];
   const question=record.question,answer=answers.get(record.id),grade=gradeRecord(record,answer);
   const item=el('article',null,'csir-pace-review-item'),title=el('h3','Question '+(i+1)+' · '+grade.outcome+' · '+marks(grade.marks)+' marks');
   const stem=el('div',null,'paper-native');appendStem(stem,question);
   const list=el('ol',null,'paper-native-options');list.type='A';
   for(const [j,word] of question.optionText.entries()){
    const accepted=record.grading.acceptedChoices.includes(j+1), chosen=answer===j+1;
    const li=el('li',word);
    if(accepted||chosen)li.append(el('strong',' ('+[accepted?'official answer':null,chosen?'your answer':null].filter(Boolean).join(', ')+')'));
    appendOptionFigure(li,question,j);list.append(li);
   }
   const sources=el('p',null,'csir-pace-origins');originLinks(sources,record,{review:true});
   item.append(title,el('p',classification(record),'csir-pace-meta'),stem,list,sources);
   q('review-items').append(item);
  }
  if(focus)q('review-status').focus();
 }
 function reset(){
  clearDraft();selected=[];answers=new Map();index=0;closeConfirm({focus:false});session.hidden=true;results.hidden=true;builder.hidden=false;refresh();renderHistory();showDraft();unit.focus();
 }
 for(const select of [unit,section,subsection,part])select.addEventListener('change',refresh);
 count.addEventListener('input',()=>{countEdited=true;validateCount();});
 q('use-max').addEventListener('click',()=>{countEdited=true;count.value=String(pool.length);validateCount();count.focus();});
 q('retry').addEventListener('click',load);
 q('practise-bookmarks').addEventListener('click',()=>{const rows=bookmarkedRecords();if(!rows.length||draftRecords()&&!window.confirm('Replace your unfinished practice session?'))return;selected=rows;answers=new Map();index=0;part.value='both';builder.hidden=true;results.hidden=true;session.hidden=false;renderHistory();renderQuestion({focus:true});});
 builder.addEventListener('submit',event=>{
  event.preventDefault();
  if(!bank||q('start').disabled)return;
  if(draftRecords()&&!window.confirm('Replace your unfinished practice session?'))return;
  try{selected=selectRecords(pool,count.value,order.value);}catch{return;}
  index=0;answers=new Map();builder.hidden=true;session.hidden=false;renderHistory();renderQuestion({focus:true});
 });
 q('prev').addEventListener('click',()=>{if(index===0)return;closeConfirm({focus:false});index--;renderQuestion({focus:true});});
 q('next').addEventListener('click',()=>{if(index+1>=selected.length)return;closeConfirm({focus:false});index++;renderQuestion({focus:true});});
 q('clear').addEventListener('click',()=>{
  answers.delete(selected[index].id);
  const radio=q('options').querySelector('input:checked');if(radio){radio.checked=false;radio.focus();}
  updateAnswerProgress();
 });
 q('confirm-yes').addEventListener('click',()=>{const action=confirmedAction;closeConfirm({focus:false});action?.();});
 q('confirm-no').addEventListener('click',()=>closeConfirm());
 q('pause').addEventListener('click',()=>{if(!saveDraft()){window.alert('This browser could not save your session. Keep this page open to continue.');return;}closeConfirm({focus:false});session.hidden=true;builder.hidden=false;showDraft();q('save-status').textContent='Practice saved on this device.';renderHistory();q('resume').focus();});
 q('resume').addEventListener('click',()=>{const saved=draftRecords();if(!saved)return;const {d,restored}=saved;selected=restored;index=Number.isInteger(d.index)?Math.max(0,Math.min(d.index,selected.length-1)):0;const ids=new Set(selected.map(r=>r.id));answers=new Map((Array.isArray(d.answers)?d.answers:[]).filter(a=>Array.isArray(a)&&ids.has(a[0])&&Number.isInteger(a[1])&&a[1]>=1&&a[1]<=4));part.value=['B','C','both'].includes(d.part)?d.part:'both';builder.hidden=true;results.hidden=true;session.hidden=false;renderHistory();renderQuestion({focus:true});});
 q('exit').addEventListener('click',()=>answers.size?ask('Exit and discard your answers?',reset,q('exit'),'Discard answers'):reset());
 q('finish').addEventListener('click',()=>{
  const skipped=selected.length-answers.size;
  if(skipped)ask(plural(skipped,'question')+' unanswered. Finish now?',finish,q('finish'),'Finish and score');
  else{closeConfirm({focus:false});finish();}
 });
 q('restart').addEventListener('click',reset);
 q('retry-mistakes').addEventListener('click',()=>{if(!retryRows.length)return;selected=retryRows.slice();answers=new Map();index=0;results.hidden=true;builder.hidden=true;session.hidden=false;renderHistory();renderQuestion({focus:true});});
 q('review-prev').addEventListener('click',()=>{if(reviewPage>0){reviewPage--;renderReview({focus:true});}});
 q('review-next').addEventListener('click',()=>{if((reviewPage+1)*REVIEW_PAGE_SIZE<selected.length){reviewPage++;renderReview({focus:true});}});
 q('show-review').addEventListener('click',()=>{
  const show=q('review').hidden;
  if(show)renderReview();
  q('review').hidden=!show;q('show-review').setAttribute('aria-expanded',String(show));
  q('show-review').textContent=show?'Hide answers':'Review answers';
 });
 renderHistory();load();
}

if(typeof document!=='undefined'){
 const panel=document.querySelector('[data-csir-pace]');
 if(panel)setupCsirPractice(panel);
}
