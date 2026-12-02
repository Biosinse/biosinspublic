
import {counts,choose,summarise,sanitise} from './past-paper-model.mjs';
const get=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??fallback;}catch{return fallback;}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
const btn=(label,action)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',action);return b;};
const show=(el,on)=>{if(el)el.hidden=!on;};
// Render transcribed questions with textContent, never untrusted HTML.
function appendOptionFigure(el,item,i){const f=item.optionFigures?.[i];if(!f)return;const img=document.createElement('img');img.src=f.image;img.width=f.width;img.height=f.height;img.alt=f.figureAlt;img.loading='lazy';img.className='paper-option-figure';el.append(img);}
function nativeFigure(item){
 const figure=document.createElement('figure');figure.className='paper-question-art';
 const img=document.createElement('img');img.src=item.image;img.width=item.width;img.height=item.height;img.alt=item.figureAlt;img.loading='lazy';img.decoding='async';figure.append(img);return figure;
}
const isTable=block=>block.split('\n').length>1&&block.split('\n').every(line=>line.trim().startsWith('|')&&line.trim().endsWith('|'));
function appendStem(root,item){
 const blocks=item.stem.split(/\n\s*\n/),embedded=blocks.includes('[[figure]]'),structured=embedded||blocks.some(isTable);
 const stem=document.createElement(structured?'div':'p');stem.className='paper-stem'+(structured?' paper-structured-stem':'');
 if(!structured)stem.textContent=item.stem;
 else for(const block of blocks){
  if(block==='[[figure]]'){if(item.image)stem.append(nativeFigure(item));continue;}
  if(!isTable(block)){const p=document.createElement('p');p.textContent=block;stem.append(p);continue;}
  const wrap=document.createElement('div');wrap.className='paper-table-scroll';wrap.tabIndex=0;const table=document.createElement('table');table.className='paper-data-table';const head=table.createTHead(),body=table.createTBody();
  block.split('\n').forEach((line,i)=>{const row=(i===0?head:body).insertRow();for(const value of line.trim().slice(1,-1).split('|')){const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='col';cell.textContent=value.trim();row.append(cell);}});
  wrap.append(table);stem.append(wrap);
 }
 root.append(stem);if(item.image&&!embedded)root.append(nativeFigure(item));
}
function questionBody(item,withOptions=true){
 const root=document.createElement('div');root.className=item.stem?'paper-native':'paper-question-art';
 if(item.stem)appendStem(root,item);
 else if(item.image)root.append(nativeFigure(item));
 if(item.stem&&withOptions&&!item.withheld){const ol=document.createElement('ol');ol.className='paper-native-options';for(const [i,option] of item.optionText.entries()){const li=document.createElement('li');li.textContent=option;appendOptionFigure(li,item,i);ol.append(li);}root.append(ol);}
 return root;
}
function setupReading(root,key){
 let prefs=get(key,{zoom:0,contrast:false,focus:false});
 const zooms=['100%','125%','150%','175%','200%'];
 if(!Number.isInteger(prefs.zoom)||prefs.zoom<0||prefs.zoom>4)prefs.zoom=0;
 function render(){
  root.style.setProperty('--paper-zoom',zooms[prefs.zoom]);root.classList.toggle('paper-contrast',!!prefs.contrast);root.classList.toggle('paper-focus',!!prefs.focus);
  for(const b of root.querySelectorAll('[data-contrast]'))b.setAttribute('aria-pressed',String(!!prefs.contrast));
  for(const b of root.querySelectorAll('[data-focus]'))b.setAttribute('aria-pressed',String(!!prefs.focus));
  for(const b of root.querySelectorAll('[data-zoom-in]'))b.disabled=prefs.zoom===4;
  for(const b of root.querySelectorAll('[data-zoom-out]'))b.disabled=prefs.zoom===0;
  put(key,prefs);
 }
 const bind=(attr,fn)=>root.querySelectorAll('[data-'+attr+']').forEach(b=>b.addEventListener('click',()=>{fn();render();}));
 bind('zoom-in',()=>prefs.zoom=Math.min(4,prefs.zoom+1));bind('zoom-out',()=>prefs.zoom=Math.max(0,prefs.zoom-1));bind('contrast',()=>prefs.contrast=!prefs.contrast);bind('focus',()=>prefs.focus=!prefs.focus);bind('reset-reading',()=>prefs={zoom:0,contrast:false,focus:false});render();
}
const reader=document.querySelector('[data-paper-reader]');
if(reader){
 const key='biosins-paper-bookmarks:'+reader.dataset.paperId;
 let stored=get(key,[]), saved=new Set(Array.isArray(stored)?stored.map(Number):[]), only=false;
 const articles=[...reader.querySelectorAll('[data-question-number]')], status=reader.querySelector('[data-reading-status]');
 setupReading(reader,'biosins-paper-reader-preferences');
 function update(){
  for(const article of articles){const n=Number(article.dataset.questionNumber);show(article,!only||saved.has(n));const b=article.querySelector('[data-bookmark]');b.setAttribute('aria-pressed',String(saved.has(n)));b.textContent=saved.has(n)?'Saved':'Save';}
  for(const section of reader.querySelectorAll('.paper-part'))show(section,!only||!!section.querySelector('.paper-question:not([hidden])'));
  const toggle=reader.querySelector('[data-bookmarks-only]');toggle.setAttribute('aria-pressed',String(only));status.textContent=only?(saved.size+' saved questions'):(articles.length+' questions · '+saved.size+' saved');
 }
 reader.querySelectorAll('[data-bookmark]').forEach(b=>b.addEventListener('click',()=>{const n=Number(b.dataset.bookmark);if(saved.has(n))saved.delete(n);else saved.add(n);put(key,[...saved]);update();}));
 reader.querySelector('[data-bookmarks-only]').addEventListener('click',()=>{only=!only;update();});
 reader.querySelector('[data-jump]').addEventListener('change',e=>{only=false;update();document.getElementById('question-'+e.target.value)?.scrollIntoView({block:'start'});});
 for(const a of reader.querySelectorAll('.paper-parts a'))a.addEventListener('click',()=>{if(only){only=false;update();}});
 update();
}
const exam=document.querySelector('[data-paper-exam]');
if(exam){
 const p=JSON.parse(exam.dataset.paper), key='biosins-paper-attempt:'+p.id, q=s=>exam.querySelector('[data-'+s+']');
 let state=sanitise(p,get(key,null)), active=false, interval=0;
 const save=()=>put(key,state);
 setupReading(exam,'biosins-paper-mock-preferences');
 function clock(){
  if(!active)return;
  const seconds=Math.max(0,Math.ceil((state.deadline-Date.now())/1000));q('clock').textContent=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(x=>String(x).padStart(2,'0')).join(':');
  if(seconds===0)finish();
 }
 function stop(){if(interval)clearInterval(interval);interval=0;}
 function palette(){
  const count=counts(p,state.answers);q('progress').textContent='Question '+(state.index+1)+' / '+p.questions.length;
  q('counts').textContent=p.parts.map(x=>'Part '+x.id+' '+count[x.id]+'/'+x.limit).join(' · ');
  q('palette').replaceChildren();
  for(const part of p.parts){const h=document.createElement('h4');h.textContent='Part '+part.id+' · '+count[part.id]+'/'+part.limit;q('palette').append(h);const group=document.createElement('div');group.className='paper-number-grid';
   for(const item of p.questions.filter(x=>x.part===part.id)){const b=btn(String(item.n),()=>{state.index=item.n-1;save();render();});const answered=!!state.answers[item.id],flagged=state.flags.includes(item.id);b.className='paper-number'+(answered?' answered':'')+(flagged?' flagged':'')+(state.index===item.n-1?' current':'');b.setAttribute('aria-label','Question '+item.n+(item.withheld?', withheld':answered?', answered':', unanswered')+(flagged?', marked for review':''));if(state.index===item.n-1)b.setAttribute('aria-current','true');group.append(b);}q('palette').append(group);}
 }
 function render(){
  const item=p.questions[state.index],part=p.parts.find(x=>x.id===item.part);q('question-title').textContent='Question '+item.n+' · Part '+item.part;q('question-marks').textContent=item.withheld?'Withheld · not scored':'+'+part.positive+' / −'+part.negative;
  q('question-body').replaceChildren(questionBody(item,false));
  show(q('options'),!item.withheld);q('clear').disabled=Boolean(item.withheld);q('flag').disabled=Boolean(item.withheld);
  q('options').classList.toggle('paper-options-native',Boolean(item.stem));
  for(const b of exam.querySelectorAll('[data-option]')){const i=Number(b.dataset.option);b.disabled=Boolean(item.withheld);b.textContent=item.stem&&!item.withheld?(i+1)+'. '+item.optionText[i]:'Option '+(i+1);appendOptionFigure(b,item,i);}
  for(const b of exam.querySelectorAll('[data-option]'))b.setAttribute('aria-pressed',String(!item.withheld&&state.answers[item.id]===item.options[Number(b.dataset.option)]));
  const marked=state.flags.includes(item.id);q('flag').setAttribute('aria-pressed',String(marked));q('flag').textContent=marked?'Marked for review':'Mark for review';
  q('message').textContent='';q('prev').disabled=state.index===0;q('next').textContent=item.withheld?'Next':state.index===p.questions.length-1?'Save answer':'Save & next';
  for(const b of exam.querySelectorAll('[data-part]'))b.setAttribute('aria-pressed',String(b.dataset.part===item.part));palette();
 }
 function begin(fresh){
  if(fresh){if(state&&!state.submitted&&!confirm('Start a new attempt and replace the saved attempt?'))return;const now=Date.now();state={id:p.id,started:now,deadline:now+p.duration*60000,index:0,answers:{},flags:[],submitted:false,finished:null};}
  if(!state||state.submitted)return;active=true;show(q('intro'),false);show(q('results'),false);show(q('active'),true);save();render();stop();clock();if(active)interval=setInterval(clock,500);
 }
 function finish(){
  if(!state||state.submitted)return;active=false;stop();state.submitted=true;state.finished=Date.now();save();result();
 }
 function result(){
  const s=summarise(p,state.answers);show(q('active'),false);show(q('intro'),false);show(q('results'),true);show(q('review-list'),false);q('review-list').replaceChildren();
  q('result-summary').textContent=s.attempted+' answered · '+s.skipped+' unanswered'+(s.withheld?' · '+s.withheld+' withheld':'')+' · '+Math.round((Math.min(state.finished||Date.now(),state.deadline)-state.started)/60000)+' minutes used'+(s.score===null?' · Official score unavailable: answer key pending.':' · '+(p.answerKeyType==='biosins-independent'?'BioSins estimated score: ':'')+s.score+' / '+p.maxMarks+' marks · '+s.correct+' correct · '+s.wrong+' incorrect · '+s.excluded+' excluded attempts');
  q('result-parts').replaceChildren();for(const part of s.parts){const line=document.createElement('p');line.textContent='Part '+part.id+': '+part.attempted+' / '+part.limit+' permitted attempts'+(s.score===null?'':' · '+part.score+' marks · '+part.correct+' correct · '+part.wrong+' incorrect · '+part.excluded+' excluded');q('result-parts').append(line);}
  q('results').scrollIntoView({block:'start'});
 }
 q('start').addEventListener('click',()=>begin(true));q('resume').addEventListener('click',()=>begin(false));
 for(const b of exam.querySelectorAll('[data-option]'))b.addEventListener('click',()=>{if(!active)return;const item=p.questions[state.index];if(item.withheld)return;if(!choose(p,state.answers,item,Number(b.dataset.option))){q('message').textContent='Attempt limit reached in this part. Clear another answer before choosing this one.';return;}save();render();});
 q('clear').addEventListener('click',()=>{delete state.answers[p.questions[state.index].id];save();render();});
 q('flag').addEventListener('click',()=>{const item=p.questions[state.index];if(item.withheld)return;const id=item.id;state.flags=state.flags.includes(id)?state.flags.filter(x=>x!==id):[...state.flags,id];save();render();});
 q('prev').addEventListener('click',()=>{state.index=Math.max(0,state.index-1);save();render();});
 q('next').addEventListener('click',()=>{if(state.index<p.questions.length-1)state.index++;save();render();});
 for(const b of exam.querySelectorAll('[data-part]'))b.addEventListener('click',()=>{state.index=p.questions.findIndex(x=>x.part===b.dataset.part);save();render();});
 q('submit').addEventListener('click',()=>{if(confirm('Submit this examination? Your answers will be locked.'))finish();});
 q('exit').addEventListener('click',()=>{active=false;stop();save();show(q('active'),false);show(q('intro'),true);show(q('resume'),true);});
 q('new').addEventListener('click',()=>{show(q('results'),false);show(q('intro'),true);show(q('resume'),false);});
 q('review-attempt').addEventListener('click',()=>{const list=q('review-list');if(!list.hidden){show(list,false);return;}if(!list.children.length){for(const item of p.questions){const a=document.createElement('article');a.className='paper-question';const h=document.createElement('h3');h.textContent='Question '+item.n+' · '+(item.withheld?'Withheld':state.answers[item.id]?'Option '+(item.options.indexOf(state.answers[item.id])+1):'Unanswered');a.append(h,questionBody(item));if(p.answerKey&&!item.withheld){const line=document.createElement('p');line.textContent=p.answerKey[item.id]==='excluded'?'Excluded from estimated score':p.answerKey[item.id]==='dropped'?'Dropped question':(p.answerKeyType==='biosins-independent'?'BioSins option: ':'Correct option: ')+p.answerKey[item.id].map(x=>item.options.indexOf(x)+1).join(' / ');a.append(line);if(p.answerNotes?.[item.id]){const note=document.createElement('p');note.textContent=p.answerNotes[item.id];a.append(note);}}if(item.explanation){const explanation=document.createElement('p');explanation.className='paper-stem';explanation.textContent=item.explanation;a.append(explanation);}list.append(a);}}show(list,true);});
 window.addEventListener('pagehide',()=>{if(active)save();stop();});window.addEventListener('pageshow',e=>{if(e.persisted&&active){stop();clock();if(active)interval=setInterval(clock,500);}});
 if(state?.submitted)result();else if(state){if(state.deadline<=Date.now()){finish();}else show(q('resume'),true);}
}
