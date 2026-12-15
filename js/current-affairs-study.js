const root=document.querySelector('.ca-library');
if(root) init(root);
function init(root){
 const $=(s,p=root)=>p.querySelector(s), $$=(s,p=root)=>Array.from(p.querySelectorAll(s));
 let topics;try{topics=JSON.parse($('[data-ca-manifest]').textContent)}catch{return}
 const byId=new Map(topics.map(t=>[t.id,t])),key='biosins.ca.2026.study.v1';
 const clean=raw=>{const out={learned:{},saved:{},review:{},last:null};if(!raw||typeof raw!=='object')return out;
 for(const id of byId.keys()){if(raw.learned?.[id]===true)out.learned[id]=true;if(raw.saved?.[id]===true)out.saved[id]=true;const r=raw.review?.[id];if(r&&Number.isFinite(r.due)&&r.due>=0&&['again','hard','good'].includes(r.rating))out.review[id]={due:r.due,rating:r.rating};}
 if(byId.has(raw.last))out.last=raw.last;return out;};
 let state;try{state=clean(JSON.parse(localStorage.getItem(key)||'null'))}catch{state=clean(null)}
 const persist=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{const p=$('[data-ca-storage-status]');if(p)p.textContent='Progress is available for this visit only.'}};
 const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el};
 const link=(text,url,cls)=>{const a=make('a',text,cls);a.href=url;return a};
 const button=(text,fn,cls)=>{const b=make('button',text,cls);b.type='button';b.addEventListener('click',fn);return b};
 const norm=s=>String(s).normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[–—]/g,'-');
 const index=new Map(topics.map(t=>[t.id,norm([t.title,t.subject,t.date,...t.facts,t.question,t.answer].join(' '))]));
 const matches=(t,q)=>norm(q).trim().split(/\s+/).every(w=>index.get(t.id).includes(w));
 const due=t=>state.review[t.id]&&state.review[t.id].due<=Date.now();
 function renderButtons(){
  $$('[data-ca-topic]').forEach(el=>{const id=el.dataset.caTopic;$$('[data-ca-action]',el).forEach(b=>{const action=b.dataset.caAction,active=action==='learned'?!!state.learned[id]:!!state.saved[id];b.setAttribute('aria-pressed',String(active));$('span',b).textContent=action==='learned'?(active?'Studied':'Mark studied'):(active?'Saved':'Save');});});
 }
 function renderPersonal(){
  const p=$('[data-ca-personal]');if(!p)return;p.hidden=false;
  const n=Object.keys(state.learned).length; $('[data-ca-progress-label]',p).textContent=n+' of '+topics.length+' studied';$('[data-ca-progress]',p).value=n;
  const next=byId.get(state.last)||topics.find(t=>!state.learned[t.id]);const a=$('[data-ca-continue]',p);if(next){a.href=next.url;a.textContent=state.last?'Continue: '+next.title:'Start: '+next.title}else{a.href=topics[0].url;a.textContent='Revisit notes'}
  const count=topics.filter(due).length;$('[data-ca-due]',p).textContent=count?count+' due for review':'Recall practice';
 }
 function filterNotes(){
  const controls=$('[data-ca-controls]');if(!controls)return;
  const q=$('#ca-notes-filter').value,mode=$('#ca-status-filter').value;
  const notes=$$('[data-ca-note]');let count=0;
  notes.forEach(el=>{const t=byId.get(el.dataset.caNote);if(!t)return;const ok=matches(t,q)&&(mode==='all'||mode==='new'&&!state.learned[t.id]||mode==='learned'&&state.learned[t.id]||mode==='saved'&&state.saved[t.id]);el.hidden=!ok;if(ok)count++});
  $$('.ca-review-group').forEach(g=>{const rows=$$('[data-ca-note]',g);g.hidden=rows.length>0&&rows.every(r=>r.hidden)});
  $('[data-ca-visible]').textContent=count+' / '+notes.length+' topics';
 }
 function renderSaved(){
  const p=$('[data-ca-saved]');if(!p)return;p.replaceChildren();
  const summary=make('div',null,'ca-saved-summary');summary.append(make('strong',Object.keys(state.saved).length+' saved'),make('span',Object.keys(state.learned).length+' studied'),make('span',topics.filter(due).length+' due'));p.append(summary);
  for(const [name,items] of [['Saved topics',topics.filter(t=>state.saved[t.id])],['Due for review',topics.filter(due)],['Studied topics',topics.filter(t=>state.learned[t.id])]]){
   const section=make('section',null,'ca-saved-section');section.append(make('h3',name+' ('+items.length+')'));
   if(!items.length)section.append(make('p','Nothing here yet.'));
   for(const t of items){const row=make('div',null,'ca-saved-row');const text=make('div');text.append(link(t.title,t.url),make('small',t.subject+' · '+t.date));row.append(text);if(name==='Saved topics')row.append(button('Remove',()=>{delete state.saved[t.id];persist();refresh()},'ca-text-button'));section.append(row)}
   p.append(section)
  }
 }
 function refresh(){renderButtons();renderPersonal();filterNotes();renderSaved()}
 root.addEventListener('click',ev=>{const b=ev.target.closest('[data-ca-action]');if(!b)return;const id=b.closest('[data-ca-topic]')?.dataset.caTopic;if(!byId.has(id))return;const type=b.dataset.caAction;if(type!=='learned'&&type!=='save')return;const bucket=type==='learned'?state.learned:state.saved;if(bucket[id])delete bucket[id];else bucket[id]=true;state.last=id;persist();refresh()});
 const article=$('.ca-article[data-ca-note]');if(article&&byId.has(article.dataset.caNote)){state.last=article.dataset.caNote;persist()}
 const controls=$('[data-ca-controls]');if(controls){controls.hidden=false;$('#ca-notes-filter').addEventListener('input',filterNotes);$('#ca-status-filter').addEventListener('change',filterNotes);const b=$('[data-ca-expand]');if(!$('.ca-note-more'))b.hidden=true;else b.addEventListener('click',()=>{const visible=$$('.ca-note-more').filter(d=>!d.closest('[data-ca-note]').hidden);const open=visible.some(d=>!d.open);visible.forEach(d=>d.open=open);b.textContent=open?'Collapse notes':'Expand notes'})}
 const search=$('#ca-find-input');if(search){const panel=$('[data-ca-results]'),clear=$('[data-ca-clear-search]');function renderSearch(){const q=search.value.trim();panel.replaceChildren();panel.hidden=!q;clear.hidden=!q;if(!q)return;const items=topics.filter(t=>matches(t,q));panel.append(make('p',items.length+' matching topics','ca-search-count'));for(const t of items.slice(0,20)){const row=link(t.title,t.url,'ca-search-result');row.append(make('small',t.subject+' · '+t.date));const fact=t.facts.find(f=>norm(q).split(/\s+/).some(w=>norm(f).includes(w)));if(fact)row.append(make('span',fact,'ca-result-fact'));panel.append(row)}if(items.length>20)panel.append(make('p','Refine your search to see more precise results.'));if(!items.length)panel.append(make('p','Try a name, subject, year, rank or keyword.'))}search.addEventListener('input',renderSearch);clear.addEventListener('click',()=>{search.value='';renderSearch();search.focus()});}
 const visualTools=$('[data-ca-visual-tools]');
 if(visualTools){
  const kind=$('[data-ca-media-kind]'),subject=$('[data-ca-media-subject]'),cards=$$('[data-ca-media-card]');
  const update=()=>{let n=0;for(const c of cards){c.hidden=Boolean((kind.value&&c.dataset.caMediaCard!==kind.value)||(subject.value&&c.dataset.caMediaSubjectCard!==subject.value));if(!c.hidden)n++}$('[data-ca-media-total]').textContent=n+' of '+cards.length+' visuals';$('[data-ca-media-empty]').hidden=n!==0};
  visualTools.hidden=false;kind.addEventListener('change',update);subject.addEventListener('change',update);update();
 }
 if(typeof HTMLDialogElement!=='undefined'&&typeof HTMLDialogElement.prototype.showModal==='function'){
  let dialog,trigger;
  root.addEventListener('click',ev=>{const a=ev.target.closest('[data-ca-image-open]');if(!a||ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;const source=a.querySelector('img');if(!source||!source.complete||!source.naturalWidth)return;
   ev.preventDefault();trigger=a;
   if(!dialog){dialog=make('dialog',null,'ca-lightbox');dialog.setAttribute('aria-label','Enlarged study image');dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX>=0){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()}});root.append(dialog)}
   const bar=make('div',null,'ca-lightbox-tools'),original=link('Open full-size image',a.href),close=button('Close',()=>dialog.close());original.target='_blank';original.rel='noopener';bar.append(original,close);const img=make('img');img.src=source.currentSrc||source.src;img.alt=source.alt;dialog.replaceChildren(bar,img,make('p',a.closest('figure')?.querySelector('figcaption')?.textContent||source.alt));dialog.showModal();close.focus()
  });
 }
 const studio=$('[data-ca-studio]');if(studio){
  studio.hidden=false;const examSelect=$('[data-ca-session-exam]'),examParam=new URLSearchParams(location.search).get('exam');if(examSelect&&Array.from(examSelect.options).some(o=>o.value===examParam))examSelect.value=examParam;const panel=$('[data-ca-session]');let queue=[],pos=0,counts={again:0,hard:0,good:0},sessionActive=false;
  function done(){sessionActive=false;panel.replaceChildren(make('h3','Session complete'),make('p',queue.length+' questions self-assessed. Your review dates are saved locally.'));const result=make('div',null,'ca-session-result');for(const [label,k] of [['Remembered','good'],['Uncertain','hard'],['Missed','again']]){const box=make('div');box.append(make('strong',counts[k]),make('span',label));result.append(box)}panel.append(result,button('Start another session',start,'ca-primary'))}
  function show(){if(pos>=queue.length){done();return}const t=queue[pos];panel.replaceChildren();const header=make('div',null,'ca-session-header');header.append(make('span','Question '+(pos+1)+' of '+queue.length),button('End session',()=>{sessionActive=false;panel.replaceChildren(make('p','Session ended. Completed ratings have been saved.'))},'ca-text-button'));panel.append(header);const progress=make('progress');progress.max=queue.length;progress.value=pos;progress.setAttribute('aria-label','Session progress');panel.append(progress,make('p',t.subject,'ca-session-subject'),make('h3',t.question,'ca-session-question'));
   const field=make('textarea');field.rows=3;field.placeholder='Think or type your answer (optional; not automatically graded)';field.setAttribute('aria-label','Your answer');panel.append(field);
   const answer=make('div',null,'ca-session-answer');answer.hidden=true;answer.append(make('strong','Answer'),make('p',t.answer),link('Review full notes',t.url));const rate=make('div',null,'ca-ratings');
   for(const [k,label,delay] of [['again','Missed · 10 min',600000],['hard','Uncertain · 1 day',86400000],['good','Remembered · 3 days',259200000]])rate.append(button(label,()=>{state.review[t.id]={rating:k,due:Date.now()+delay};counts[k]++;state.last=t.id;persist();pos++;refresh();show()},'ca-rate ca-rate-'+k));answer.append(rate);
   const reveal=button('Reveal answer',()=>{answer.hidden=false;reveal.hidden=true;field.readOnly=true;rate.querySelector('button').focus()},'ca-primary');panel.append(reveal,answer);reveal.focus()
  }
  function start(){if(sessionActive&&!confirm('Start a new session? Completed ratings will be kept.'))return;const subject=$('[data-ca-session-subject]').value,mode=$('[data-ca-session-mode]').value,limit=$('[data-ca-session-limit]').value;queue=topics.filter(t=>(!subject||t.subject===subject)&&(!examSelect?.value||t.exams?.includes(examSelect.value))&&(mode==='all'||mode==='due'&&due(t)||mode==='saved'&&state.saved[t.id]));for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}if(limit!=='all')queue=queue.slice(0,Number(limit));if(!queue.length){sessionActive=false;panel.replaceChildren(make('p','No questions match these settings. Choose a mixed session or save some topics first.'));return}pos=0;counts={again:0,hard:0,good:0};sessionActive=true;show()}
  $('[data-ca-start]').addEventListener('click',start);
 }
 refresh();
 window.addEventListener('storage',ev=>{if(ev.key===key){try{state=clean(JSON.parse(ev.newValue||'null'));refresh()}catch{}}});
}
