/* Local, account-free study desk; never modifies existing practice/history stores. */
const KEY='biosins.workspace.v1';
const valid=p=>typeof p==='string'&&/^\/(academics|exams|explore)\/[a-z0-9/_-]*\/$/i.test(p)&&!p.includes('//');
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{return {};}};
function clean(data){const out={};for(const key of ['recent','saved','difficult'])out[key]=(Array.isArray(data?.[key])?data[key]:[]).filter(x=>valid(x?.path)&&typeof x.title==='string').slice(0,key==='recent'?12:250).map(x=>({path:x.path,title:x.title.slice(0,180),scroll:Number.isFinite(x.scroll)?Math.max(0,x.scroll):0}));return out;}
let state=clean(read());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}};
const path=location.pathname,main=document.querySelector('main'),title=(document.querySelector('h1')?.textContent||document.title).trim();
const node=(tag,txt)=>{const el=document.createElement(tag);if(txt)el.textContent=txt;return el;};
const isLesson=valid(path)&&!!main?.querySelector('.note-content,.ge-lesson,.hy-table-panel,.paper-reader,.up-note-article,.gate-xl[data-gate-xl="section"],.ecology-note')&&!main.querySelector('.preparation-banner');
function updateList(key){const item={path,title,scroll:scrollY};state[key]=[item,...state[key].filter(x=>x.path!==path)].slice(0,key==='recent'?12:250);return save();}
if(isLesson){
 const previous=state.recent.find(x=>x.path===path);
 const bar=node('section');bar.className='workspace-reader';bar.setAttribute('aria-label','Study tools');
 const progress=node('progress');progress.max=100;progress.value=0;progress.setAttribute('aria-label','Reading progress');
 const actions=node('div');actions.className='workspace-actions';
 const bookmark=node('button'),difficult=node('button'),top=node('button','Back to top'),print=node('button','Print lesson'),settings=node('button','Reading settings');
 for(const b of [bookmark,difficult,top,print,settings])b.type='button';
 function reflect(){for(const [key,b,label] of [['saved',bookmark,'Save lesson'],['difficult',difficult,'Mark difficult']]){const on=state[key].some(x=>x.path===path);b.textContent=on?(key==='saved'?'Saved ✓':'Difficult ✓'):label;b.setAttribute('aria-pressed',String(on));}}
 for(const [key,b] of [['saved',bookmark],['difficult',difficult]])b.addEventListener('click',()=>{if(state[key].some(x=>x.path===path)){state[key]=state[key].filter(x=>x.path!==path);save();}else if(!updateList(key))alert('This browser could not save your progress.');reflect();});
 top.onclick=()=>window.scrollTo({top:0,behavior:document.documentElement.dataset.readingMotion==='true'?'instant':'smooth'});print.onclick=()=>window.print();
 settings.onclick=()=>{const controls=document.querySelector('.reading-preferences');if(controls){controls.open=true;controls.scrollIntoView({block:'center'});controls.querySelector('summary')?.focus();}};
 const prefs=node('details');prefs.className='workspace-prefs';prefs.append(node('summary','Reading preferences'));const controls=document.querySelector('.reading-preferences .reading-controls');if(controls){prefs.append(controls.cloneNode(true));const prefKey='biosins.reading.v1';const values=()=>{try{return JSON.parse(localStorage.getItem(prefKey)||'{}')||{};}catch{return {};}};for(const control of prefs.querySelectorAll('input,select')){const key=['size','dark','focus','motion'].find(k=>control.hasAttribute('data-reading-'+k));if(!key)continue;const v=values();if(key==='size')control.value=v.size||'normal';else control.checked=!!v[key];control.onchange=()=>{const original=document.querySelector('.reading-preferences [data-reading-'+key+']');if(!original)return;if(key==='size')original.value=control.value;else original.checked=control.checked;original.dispatchEvent(new Event('change'));};}}settings.onclick=()=>{prefs.open=!prefs.open;};const report=node('a','Report an error');report.href='https://github.com/Biosinse/biosinspublic/issues/new?title='+encodeURIComponent('Content correction: '+path);
 actions.append(bookmark,difficult,settings,top,print,report);bar.append(actions,prefs,progress);
 if(previous?.scroll>200){const resume=node('button','Return to last reading position');resume.type='button';resume.onclick=()=>{window.scrollTo({top:previous.scroll,behavior:'instant'});resume.remove();};actions.append(resume);}
 const heading=main.querySelector('.page-intro,.note-header');if(heading)heading.after(bar);else main.prepend(bar);
 reflect();if(!previous)updateList('recent');let timer;
 function track(){progress.value=Math.min(100,Math.round(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));clearTimeout(timer);timer=setTimeout(()=>updateList('recent'),300);}
 addEventListener('scroll',track,{passive:true});addEventListener('pagehide',()=>updateList('recent'));progress.value=0;
}
function savedDrafts(){const rows=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k?.endsWith(':draft')&&!k?.includes(':draft:'))continue;let url=k.match(/(\/exams\/[a-z0-9/_-]+\/)(?::|$)/i)?.[1];if(!valid(url))continue;const data=JSON.parse(localStorage.getItem(k)||'null');if(!Array.isArray(data?.ids)||!data.ids.length)continue;rows.push({path:url,title:'Resume practice · '+data.ids.length+' questions'});}}catch{}return rows.filter((r,i)=>rows.findIndex(x=>x.path===r.path)===i);}
for(const dash of document.querySelectorAll('[data-workspace-dashboard]')){
 for(const [key,label,rows] of [['recent','Recent lessons',state.recent.slice(0,6)],['saved','Saved resources',state.saved],['difficult','Difficult topics',state.difficult],['drafts','Unfinished practice',savedDrafts()]]){
 const target=dash.querySelector('[data-workspace-'+key+']');if(!target||!rows.length)continue;const h=node('h2',label),list=node('div');list.className='workspace-links';for(const r of rows){const a=node('a',r.title);a.href=r.path;list.append(a);}target.append(h,list);}
 if(dash.querySelector('a')||path==='/saved/')dash.hidden=false;
 const exportButton=dash.querySelector('[data-workspace-export]');if(exportButton)exportButton.onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,...state},null,2)],{type:'application/json'}));const a=node('a');a.href=url;a.download='biosins-study-desk.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const input=dash.querySelector('[data-workspace-import]');if(input)input.onchange=async()=>{const msg=dash.querySelector('[data-workspace-message]');try{const file=input.files?.[0];if(!file||file.size>1000000)throw Error('Choose a BioSins study desk JSON file.');const data=JSON.parse(await file.text());if(data.version!==1)throw Error('Unsupported study desk file.');const imported=clean(data);for(const key of Object.keys(imported))state[key]=[...new Map([...state[key],...imported[key]].map(r=>[r.path,r])).values()];state=clean(state);if(!save())throw Error('Browser storage unavailable.');location.reload();}catch(e){msg.textContent=e.message||'Import failed.';}finally{input.value='';}};
}
