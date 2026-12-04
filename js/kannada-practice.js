const root=document.querySelector('[data-kp-studio]');
if(root){
 const get=s=>root.querySelector(s),builder=get('[data-kp-builder]'),f=builder.elements,session=get('[data-kp-session]'),results=get('[data-kp-results]');
 const key='biosins.kannada.practice.v1',historyKey=key+'.history',load=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??fallback;}catch{return fallback;}},store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}};
 const clearSaved=()=>{try{localStorage.removeItem(key);}catch{}};
 const text=(tag,value)=>{const el=document.createElement(tag);el.textContent=value;return el;};
 let data,lookup,active=null,timer=null,pending=null,last=null,deadline=0;
 const setView=(view)=>{builder.hidden=view!=='builder';session.hidden=view!=='session';results.hidden=view!=='results';get('[data-kp-history]').hidden=view==='session'||!load(historyKey,[]).length;};
 const eligible=()=>data.records.filter(q=>(f.source.value==='all'||q.source===f.source.value)&&(!f.topic.value||q.topic===f.topic.value)&&(!f.exam.value||q.source==='original'||q.exam===f.exam.value));
 const status=()=>{const n=eligible().length;f.count.max=String(n||1);if(Number(f.count.value)>n&&n)f.count.value=String(n);get('[data-kp-start]').disabled=!n||!f.count.validity.valid;get('[data-kp-max]').disabled=!n;get('[data-kp-status]').textContent=n?n+' eligible questions available.':f.source.value==='pyq'?'No verified PYQs are available for this selection yet. Choose original questions or another available scope.':'No matching questions.';};
 const savedState=()=>{const s=load(key,null);return s&&Array.isArray(s.ids)&&s.ids.length&&new Set(s.ids).size===s.ids.length&&s.ids.every(id=>lookup.has(id))&&Array.isArray(s.answers)&&s.answers.length===s.ids.length&&s.answers.every(a=>a===null||Number.isInteger(a)&&a>=0&&a<4)&&Number.isInteger(s.index)&&s.index>=0&&s.index<s.ids.length&&['timed','untimed'].includes(s.mode)&&Number.isFinite(s.remaining)&&s.remaining>=0?s:null;};
 const updateResume=()=>{get('[data-kp-resume]').hidden=!savedState();};
 const stopClock=()=>{if(timer!==null){clearInterval(timer);timer=null;}};
 const save=()=>{if(active){if(active.mode==='timed')active.remaining=Math.max(0,deadline-Date.now());return store(key,active);}return false;};
 const updateClock=()=>{if(!active||active.mode!=='timed')return;const remaining=Math.max(0,deadline-Date.now()),s=Math.ceil(remaining/1000);get('[data-kp-clock]').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(!remaining)finish();};
 const confirmAction=(message,action)=>{pending=action;get('[data-kp-confirm-text]').textContent=message;get('[data-kp-confirm]').hidden=false;};
 const closeConfirm=()=>{pending=null;get('[data-kp-confirm]').hidden=true;};
 const render=()=>{const q=lookup.get(active.ids[active.index]),i=active.index,n=active.ids.length;
  get('[data-kp-progress]').textContent='Question '+(i+1)+' / '+n;
  const meter=get('[data-kp-meter]');meter.max=n;meter.value=active.answers.filter(a=>a!==null).length;
  const topic=data.topics.find(t=>t.slug===q.topic);get('[data-kp-origin]').textContent=topic.title+' · '+(q.source==='pyq'?(data.exams.find(e=>e.slug===q.exam)?.title||q.exam)+' · '+q.year+' · PYQ':'Original practice');
  const passage=get('[data-kp-passage]'),body=get('[data-kp-passage-body]');passage.hidden=!q.passage;body.replaceChildren();if(q.passage){body.append(text('h4',q.passage.title));for(const p of q.passage.body.split('\n\n'))body.append(text('p',p));passage.open=true;}
  get('[data-kp-question]').textContent=q.q;
  const options=get('[data-kp-options]');options.replaceChildren();q.options.forEach((o,j)=>{const label=document.createElement('label');label.className='kp-option';const input=document.createElement('input');input.type='radio';input.name='kp-answer';input.value=String(j);input.checked=active.answers[i]===j;input.addEventListener('change',()=>{active.answers[i]=j;save();updateNav();meter.value=active.answers.filter(a=>a!==null).length;});label.append(input,text('span',String.fromCharCode(65+j)+'. '+o));options.append(label);});
  get('[data-kp-prev]').disabled=i===0;get('[data-kp-next]').disabled=i===n-1;get('[data-kp-clear]').disabled=active.answers[i]===null;updateNav();
 };
 const updateNav=()=>{const nav=get('[data-kp-nav]');nav.replaceChildren();active.ids.forEach((id,i)=>{const b=text('button',String(i+1));b.type='button';b.className=active.answers[i]===null?'':'kp-answered';if(i===active.index)b.setAttribute('aria-current','step');b.setAttribute('aria-label','Question '+(i+1)+(active.answers[i]===null?', unanswered':', answered'));b.addEventListener('click',()=>jump(i));nav.append(b);});get('[data-kp-clear]').disabled=active.answers[active.index]===null;};
 const jump=i=>{if(i<0||i>=active.ids.length)return;active.index=i;closeConfirm();render();save();get('[data-kp-question]').focus();};
 const start=s=>{stopClock();active=s;last=null;closeConfirm();setView('session');get('[data-kp-clock]').hidden=s.mode!=='timed';if(s.mode==='timed'){deadline=Date.now()+s.remaining;}render();save();get('[data-kp-question]').focus();if(s.mode==='timed'){timer=setInterval(updateClock,250);updateClock();}};
 const create=(ids,mode,exam='')=>({ids,answers:ids.map(()=>null),index:0,mode,exam,remaining:mode==='timed'?ids.length*60000:0});
 const showHistory=()=>{const rows=load(historyKey,[]),list=get('[data-kp-history-list]');list.replaceChildren();for(const r of rows)list.append(text('li',r.date+' · '+r.correct+'/'+r.total+' correct · '+r.wrong+' wrong · '+r.skipped+' skipped'));get('[data-kp-history]').hidden=!rows.length||!session.hidden;};
 function finish(){if(!active)return;stopClock();closeConfirm();last=active;active=null;clearSaved();const n=last.ids.length;let correct=0,wrong=0,skipped=0;const review=get('[data-kp-review]');review.replaceChildren();last.ids.forEach((id,i)=>{const q=lookup.get(id),a=last.answers[i];if(a===null)skipped++;else if(a===q.a)correct++;else wrong++;
  const card=document.createElement('article');card.className='kp-review-card';card.append(text('h4',(i+1)+'. '+q.q),text('p',a===null?'Skipped':a===q.a?'Correct':'Incorrect'),text('p','Your answer: '+(a===null?'—':q.options[a])),text('p','Correct answer: '+q.options[q.a]),text('p',q.why));if(q.english)card.append(text('p',q.english));if(q.passage){const d=document.createElement('details');d.append(text('summary','Read passage'),text('p',q.passage.body));card.append(d);}if(q.source==='pyq')card.append(text('p',q.exam+' · '+q.year));review.append(card);
 });get('[data-kp-score]').textContent=correct+' / '+n+' correct · '+wrong+' wrong · '+skipped+' skipped · '+Math.round(correct/n*100)+'% accuracy (all questions)';get('[data-kp-retry]').hidden=correct===n;store(historyKey,[{date:new Date().toLocaleDateString(),correct,wrong,skipped,total:n},...load(historyKey,[])].slice(0,20));setView('results');showHistory();updateResume();get('[data-kp-result-title]').focus();}
 const reset=()=>{stopClock();active=null;closeConfirm();setView('builder');status();updateResume();showHistory();};
 const begin=()=>{const pool=eligible(),count=Number(f.count.value);if(!Number.isInteger(count)||count<1||count>pool.length){status();return;}const ids=pool.map(q=>q.id);if(f.order.value==='shuffle')for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}start(create(ids.slice(0,count),f.mode.value,f.exam.value));};
 async function init(){try{const response=await fetch('/data/kannada-practice-bank.json');if(!response.ok)throw Error('load');data=await response.json();lookup=new Map(data.records.map(q=>[q.id,q]));if(!data.records.length||lookup.size!==data.records.length)throw Error('empty or duplicate bank');
 const initial=new URLSearchParams(location.search);if(data.topics.some(t=>t.slug===initial.get('topic')))f.topic.value=initial.get('topic');if(data.exams.some(e=>e.slug===initial.get('exam')))f.exam.value=initial.get('exam');
 for(const el of builder.querySelectorAll('[disabled]'))el.disabled=false;for(const name of ['source','exam','topic','count'])f[name].addEventListener(name==='count'?'input':'change',status);
 get('[data-kp-max]').onclick=()=>{f.count.value=String(eligible().length);status();};for(const b of root.querySelectorAll('[data-kp-preset]'))b.onclick=()=>{f.count.value=String(Math.min(Number(b.dataset.kpPreset),eligible().length)||1);status();};
 builder.addEventListener('submit',e=>{e.preventDefault();if(savedState()){if(!window.confirm('Replace the saved test with a new one?'))return;}begin();});
 get('[data-kp-resume]').onclick=()=>{const s=savedState();if(s)start(s);else updateResume();};
 get('[data-kp-prev]').onclick=()=>jump(active.index-1);get('[data-kp-next]').onclick=()=>jump(active.index+1);
 get('[data-kp-clear]').onclick=()=>{active.answers[active.index]=null;render();save();};
 get('[data-kp-pause]').onclick=()=>{if(save())reset();else get('[data-kp-progress]').textContent='Could not save this test on this device.';};
 get('[data-kp-discard]').onclick=()=>confirmAction('Discard this test without saving?',()=>{clearSaved();reset();});
 get('[data-kp-finish]').onclick=()=>confirmAction('Submit your test? Unanswered questions will be marked skipped.',finish);
 get('[data-kp-confirm-yes]').onclick=()=>{const action=pending;closeConfirm();action?.();};get('[data-kp-confirm-no]').onclick=closeConfirm;
 get('[data-kp-restart]').onclick=reset;get('[data-kp-retry]').onclick=()=>{const ids=last.ids.filter((id,i)=>last.answers[i]!==lookup.get(id).a);if(ids.length)start(create(ids,last.mode,last.exam));};
 window.addEventListener('pagehide',save);status();updateResume();showHistory();
 }catch{get('[data-kp-status]').textContent='Could not load the question bank. Reload the page to try again.';}}
 init();
}
