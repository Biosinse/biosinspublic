import {historyRows,questionBookmarks} from './learning-history.mjs';
/* Local, account-free study desk; never modifies existing practice/history stores. */
const KEY='biosins.workspace.v1';
const valid=p=>typeof p==='string'&&/^\/(academics|exams|explore)\/[a-z0-9/_-]*\/$/i.test(p)&&!p.includes('//');
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{return {};}};
function clean(data){const out={};for(const key of ['recent','saved','difficult','favourites'])out[key]=(Array.isArray(data?.[key])?data[key]:[]).filter(x=>valid(x?.path)&&typeof x.title==='string').slice(0,key==='recent'?12:250).map(x=>({path:x.path,title:x.title.slice(0,180),scroll:Number.isFinite(x.scroll)?Math.max(0,x.scroll):0}));return out;}
let state=clean(read());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}};
const path=location.pathname,main=document.querySelector('main'),title=(document.querySelector('h1')?.textContent||document.title).trim();
const node=(tag,txt)=>{const el=document.createElement(tag);if(txt)el.textContent=txt;return el;};
const isLesson=!path.includes('/quick-revision/one-liners/')&&valid(path)&&!!main?.querySelector('.note-content,.ge-lesson,.hy-table-panel,.paper-reader,.up-note-article,.gate-xl[data-gate-xl="section"],.ecology-note')&&!main.querySelector('.preparation-banner');
function updateList(key){const item={path,title,scroll:scrollY};state[key]=[item,...state[key].filter(x=>x.path!==path)].slice(0,key==='recent'?12:250);return save();}
if(isLesson){
 const previous=state.recent.find(x=>x.path===path);
 const bar=node('section');bar.className='workspace-reader';bar.setAttribute('aria-label','Study tools');
 const progress=node('progress');progress.max=100;progress.value=0;progress.setAttribute('aria-label','Reading progress');
 Object.assign(progress.style,{position:'fixed',top:'0',left:'0',width:'100%',height:'4px',margin:'0',zIndex:'1000',borderRadius:'0',pointerEvents:'none'});
 const actions=node('div');actions.className='workspace-actions';
 const bookmark=node('button'),difficult=node('button'),top=node('button','Back to top'),print=node('button','Print lesson'),settings=node('button','Reading settings');
 for(const b of [bookmark,difficult,top,print,settings])b.type='button';
 function reflect(){for(const [key,b,label] of [['saved',bookmark,'Save lesson'],['difficult',difficult,'Mark difficult']]){const on=state[key].some(x=>x.path===path);b.textContent=on?(key==='saved'?'Saved ✓':'Difficult ✓'):label;b.setAttribute('aria-pressed',String(on));}}
 for(const [key,b] of [['saved',bookmark],['difficult',difficult]])b.addEventListener('click',()=>{if(state[key].some(x=>x.path===path)){state[key]=state[key].filter(x=>x.path!==path);save();}else if(!updateList(key))alert('This browser could not save your progress.');reflect();});
 top.onclick=()=>window.scrollTo({top:0,behavior:document.documentElement.dataset.readingMotion==='true'?'instant':'smooth'});print.onclick=()=>window.print();
 settings.onclick=()=>{const controls=document.querySelector('.reading-preferences');if(controls){controls.open=true;controls.scrollIntoView({block:'center'});controls.querySelector('summary')?.focus();}};
 const prefs=node('details');prefs.className='workspace-prefs';prefs.append(node('summary','Reading preferences'));const controls=document.querySelector('.reading-preferences .reading-controls');if(controls){const copy=controls.cloneNode(true);const originals=[...controls.querySelectorAll('input,select')];[...copy.querySelectorAll('input,select')].forEach((c,i)=>{c.value=originals[i].value;c.checked=originals[i].checked;});prefs.append(copy);}settings.onclick=()=>{prefs.open=!prefs.open;settings.setAttribute('aria-expanded',String(prefs.open));};const report=node('a','Report an error');report.href='https://github.com/Biosinse/biosinspublic/issues/new?title='+encodeURIComponent('Content correction: '+path);
 actions.append(bookmark,difficult,settings,top,print,report);bar.append(actions,prefs,progress);
 if(previous?.scroll>200){const resume=node('button','Return to last reading position');resume.type='button';resume.onclick=()=>{window.scrollTo({top:previous.scroll,behavior:'instant'});resume.remove();};actions.append(resume);}
 const heading=main.querySelector('.page-intro,.note-header');if(heading)heading.after(bar);else main.prepend(bar);
 reflect();if(!previous)updateList('recent');let timer;
 function track(){progress.value=Math.min(100,Math.round(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));clearTimeout(timer);timer=setTimeout(()=>updateList('recent'),300);}
 addEventListener('scroll',track,{passive:true});addEventListener('pagehide',()=>updateList('recent'));addEventListener('resize',()=>{progress.value=Math.min(100,Math.round(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));});progress.value=Math.min(100,Math.round(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
}
if(/^\/exams\//.test(path)&&main?.querySelector('.directory-actions,.gate-xl[data-gate-xl="subject"]')&&!main.querySelector('.preparation-banner')){const b=node('button');b.type='button';b.className='workspace-favourite';function reflect(){const on=state.favourites.some(r=>r.path===path);b.textContent=on?'★ Favourite exam':'☆ Add to favourite exams';b.setAttribute('aria-pressed',String(on));}b.onclick=()=>{if(state.favourites.some(r=>r.path===path)){state.favourites=state.favourites.filter(r=>r.path!==path);save();}else updateList('favourites');reflect();};reflect();main.querySelector('.page-intro')?.after(b);}
function savedDrafts(){const rows=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k?.endsWith(':draft')&&!k?.includes(':draft:'))continue;let url=k.match(/(\/exams\/[a-z0-9/_-]+\/)(?::|$)/i)?.[1];if(!valid(url))continue;const data=JSON.parse(localStorage.getItem(k)||'null');if(!Array.isArray(data?.ids)||!data.ids.length)continue;rows.push({path:url,title:'Resume practice · '+data.ids.length+' questions'});}}catch{}return rows.filter((r,i)=>rows.findIndex(x=>x.path===r.path)===i);}
for(const dash of document.querySelectorAll('[data-workspace-dashboard]')){
 for(const [key,label,rows] of [['recent','Recent lessons',state.recent.slice(0,6)],['saved','Saved resources',state.saved],['difficult','Difficult topics',state.difficult],['drafts','Unfinished practice',savedDrafts()],['favourites','Favourite exams',state.favourites]]){
 const target=dash.querySelector('[data-workspace-'+key+']');if(!target||!rows.length)continue;const h=node('h2',label),list=node('div');list.className='workspace-links';for(const r of rows){const a=node('a',r.title);a.href=r.path;list.append(a);}target.append(h,list);}
 const qb=dash.querySelector('[data-workspace-questions]');if(qb){const rows=questionBookmarks(localStorage);if(rows.length){qb.append(node('h2','Difficult questions'));const list=node('div');list.className='workspace-links';for(const url of new Set(rows.map(r=>r.path))){const items=rows.filter(r=>r.path===url);const a=node('a','Practise '+items.length+' saved question'+(items.length===1?'':'s')+' · '+items[0].title.slice(0,85));a.href=url;list.append(a);}qb.append(list);}}
 const history=dash.querySelector('[data-workspace-history]');if(history){history.append(node('h2','Practice history'));const rows=historyRows(localStorage);if(!rows.length)history.append(node('p','New completed sessions will appear here. Earlier results remain in their original practice tools.'));else{const list=node('div');list.className='workspace-links';for(const r of rows){const a=node('a',r.title+' · '+new Date(r.date).toLocaleDateString()+' · '+(r.correct==null?'Unscored':r.correct+' correct / '+r.total));a.href=r.path+(r.resultHash||'');list.append(a);}history.append(list);}}
 if(dash.querySelector('a')||path==='/saved/')dash.hidden=false;
 const exportButton=dash.querySelector('[data-workspace-export]');if(exportButton)exportButton.onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,...state},null,2)],{type:'application/json'}));const a=node('a');a.href=url;a.download='biosins-study-desk.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const input=dash.querySelector('[data-workspace-import]');if(input)input.onchange=async()=>{const msg=dash.querySelector('[data-workspace-message]');try{const file=input.files?.[0];if(!file||file.size>1000000)throw Error('Choose a BioSins study desk JSON file.');const data=JSON.parse(await file.text());if(data.version!==1)throw Error('Unsupported study desk file.');const imported=clean(data);for(const key of Object.keys(imported))state[key]=[...new Map([...state[key],...imported[key]].map(r=>[r.path,r])).values()];state=clean(state);if(!save())throw Error('Browser storage unavailable.');location.reload();}catch(e){msg.textContent=e.message||'Import failed.';}finally{input.value='';}};
}

if(main){
 const grids=[...main.querySelectorAll('.directory-grid')].filter(g=>g.querySelectorAll(':scope > a.directory-card').length>=7);
 if(grids.length){const control=node('div');control.className='directory-view-control';control.setAttribute('aria-label','Directory view');let view='cards';try{view=localStorage.getItem('biosins.directory-view')==='list'?'list':'cards';}catch{}const buttons=['cards','list'].map(v=>{const b=node('button',v==='cards'?'Card view':'List view');b.type='button';b.onclick=()=>{view=v;try{localStorage.setItem('biosins.directory-view',v);}catch{}apply();};control.append(b);return b;});function apply(){for(const g of grids)g.dataset.view=view;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(view===['cards','list'][i])));}grids[0].before(control);apply();}
 for(const figure of main.querySelectorAll('.hy-science-figure,.ka-numbered-figure,.paper-question-art,.note-content figure,.ge-lesson figure')){
 const img=figure.querySelector('img');if(!img||!img.getAttribute('src'))continue;
 const button=node('button','View full-screen diagram');button.type='button';button.className='diagram-zoom-button';
 button.onclick=()=>{const dialog=node('dialog');dialog.className='diagram-dialog';dialog.setAttribute('aria-label','Scientific diagram viewer');const close=node('button','Close diagram'),zoom=node('button','Zoom in');close.type=zoom.type='button';const full=node('img');full.src=img.currentSrc||img.src;full.alt=img.alt||'Study illustration';close.onclick=()=>dialog.close();zoom.onclick=()=>{const on=dialog.dataset.zoom!=='true';dialog.dataset.zoom=String(on);zoom.textContent=on?'Zoom out':'Zoom in';};dialog.append(close,zoom,full);document.body.append(dialog);dialog.addEventListener('close',()=>{dialog.remove();button.focus();},{once:true});dialog.showModal();close.focus();};figure.after(button);
 }
}

/* Shared long-page navigation, independent of lesson classification. */
if(main){
 const jump=node('button','↑');jump.type='button';jump.className='site-back-to-top';jump.setAttribute('aria-label','Back to top');jump.title='Back to top';
 Object.assign(jump.style,{position:'fixed',right:'max(16px, env(safe-area-inset-right))',bottom:'calc(88px + env(safe-area-inset-bottom, 0px))',zIndex:'90',width:'44px',height:'44px',borderRadius:'50%',border:'1px solid currentColor',background:'Canvas',color:'CanvasText',fontSize:'24px',cursor:'pointer',boxShadow:'0 2px 8px #0002'});
 jump.hidden=true;document.body.append(jump);
 const refresh=()=>{jump.hidden=scrollY<Math.max(400,innerHeight*.65)||document.documentElement.scrollHeight-innerHeight<400;};
 jump.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.readingMotion==='true'?'instant':'smooth'});});
 addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);refresh();
}
