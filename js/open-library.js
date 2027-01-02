import {searchRows,suggestPages,isLibraryDestination} from './library-search.mjs';
const $=(s,r=document)=>r.querySelector(s);
const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}};
const write=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
const prefsKey='biosins.reading.v1',recentKey='biosins.recent-page.v1';
const stored=read(prefsKey)||{};
const prefs={size:'normal',dark:false,focus:false,motion:false,...stored,theme:window.BioSinsTheme?.read()||(['light','dark','system'].includes(stored.theme)?stored.theme:stored.dark?'dark':'light')};
const systemDark=matchMedia('(prefers-color-scheme: dark)');
function applyPrefs(){window.BioSinsTheme?.apply(prefs.theme);const el=document.documentElement;el.dataset.readingSize=['normal','large','larger'].includes(prefs.size)?prefs.size:'normal';prefs.dark=prefs.theme==='dark'||(prefs.theme==='system'&&systemDark.matches);el.dataset.readingDark=String(prefs.dark);el.dataset.readingTheme=prefs.theme;el.dataset.readingFocus=String(!!prefs.focus);el.dataset.readingMotion=String(!!prefs.motion);const next=prefs.dark?'dark':'light';document.querySelector('meta[name="theme-color"]')?.setAttribute('content',prefs.dark?'#14231d':'#faf9f5');document.dispatchEvent(new CustomEvent('biosins-theme-change',{detail:next}));syncFloater();}
function syncControls(){for(const key of ['size','theme','focus','motion'])for(const c of document.querySelectorAll('input[data-reading-'+key+'],select[data-reading-'+key+']')){if(key==='size'||key==='theme')c.value=prefs[key];else c.checked=!!prefs[key];}}
const floater=document.createElement('div');floater.className='theme-floater';floater.setAttribute('role','group');floater.setAttribute('aria-label','Website appearance');
const themeIcons={light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>',dark:'<path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>'};
for(const mode of ['light','dark']){const button=document.createElement('button');button.type='button';button.dataset.themeChoice=mode;button.title=mode==='light'?'Light mode':'Dark mode';button.setAttribute('aria-label',button.title);button.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+themeIcons[mode]+'</svg>';button.addEventListener('click',()=>setTheme(mode));floater.append(button);}
document.body.append(floater);
function syncFloater(){for(const b of floater.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.themeChoice===(prefs.dark?'dark':'light')));}
function setTheme(mode){if(!['light','dark','system'].includes(mode))return;prefs.theme=mode;window.BioSinsTheme?.write(mode);applyPrefs();write(prefsKey,prefs);syncControls();}
applyPrefs();syncControls();
document.addEventListener('biosins-theme-request',e=>setTheme(e.detail));
function reloadPrefs(){const v=read(prefsKey)||{};Object.assign(prefs,v);prefs.theme=window.BioSinsTheme?.read()||(['light','dark','system'].includes(v.theme)?v.theme:v.dark?'dark':'light');applyPrefs();syncControls();}
window.addEventListener('storage',e=>{if(e.key===prefsKey||e.key==='biosins.theme.v2'||e.key===null)reloadPrefs();});
window.addEventListener('pageshow',reloadPrefs);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reloadPrefs();});
document.addEventListener('change',e=>{const c=e.target,key=['size','theme','focus','motion'].find(k=>c.hasAttribute?.('data-reading-'+k));if(!key)return;if(key==='theme'){setTheme(c.value);return;}prefs[key]=(key==='size'||key==='theme')?c.value:c.checked;applyPrefs();write(prefsKey,prefs);syncControls();});
systemDark.addEventListener?.('change',()=>{if(prefs.theme==='system')applyPrefs();});
const safeStudyPath=p=>typeof p==='string'&&/^\/(academics|exams|explore)\/[a-z0-9/_-]*\/$/i.test(p)&&!p.includes('//');
if(safeStudyPath(location.pathname)&&location.pathname!='/exams/'&&location.pathname!='/academics/'&&location.pathname!='/explore/'){const title=$('h1')?.textContent?.trim()||document.title;if(!document.querySelector('.preparation-banner')&&document.querySelector('.note-content,.ge-lesson,.up-note-article,.hy-table-panel,.paper-reader,.gate-xl[data-gate-xl="section"],.ecology-note'))write(recentKey,{path:location.pathname,title:title.slice(0,180)});}
const recent=$('[data-continue]');
if(recent){const item=read(recentKey);if(safeStudyPath(item?.path)&&typeof item.title==='string'){$('[data-recent-title]',recent).textContent=item.title;$('[data-recent-link]',recent).href=item.path;recent.hidden=false;}$('[data-clear-recent]',recent)?.addEventListener('click',()=>{try{localStorage.removeItem(recentKey)}catch{}recent.hidden=true;});}
async function get(path){const res=await fetch(path);if(!res.ok)throw Error('Index unavailable');return res.json();}
const stats=$('[data-library-stats]');if(stats)get('/data/library-summary.json').then(data=>{for(const key of ['resources','questions','pathways']){const el=$('[data-stat="'+key+'"]',stats);if(!Number.isSafeInteger(data[key]))return;el.textContent=data[key].toLocaleString('en-IN');}stats.hidden=false;}).catch(()=>{});
const library=$('.open-library');

if(library){const form=$('form',library),input=$('input[name=q]',form),kind=$('#library-kind',library),status=$('[data-library-status]',library),target=$('[data-library-results]',library),more=$('[data-library-more]',library);const area=$('#library-area',library),exam=$('#library-exam',library),suggestions=$('[data-library-suggestions]',library);const params=new URLSearchParams(location.search);kind.value=['all','pages','questions'].includes(params.get('type'))?params.get('type'):'all';area.value=['all','biology','academic','explore'].includes(params.get('area'))?params.get('area'):'all';input.value=(params.get('q')||'').slice(0,160);const validRows=rows=>rows.filter(row=>isLibraryDestination(row?.url));
 let pagesPromise=null,examsPopulated=false,shardCache=new Map(),results=[],limit=30,request=0,questionsUnavailable=false;
 const loadPages=()=>{
  if(!pagesPromise)pagesPromise=get('/data/library-index.json').then(rows=>{
   const valid=validRows(rows);
   if(!examsPopulated){
    examsPopulated=true;
    const names=[...new Set(valid.map(r=>examName(r.url)).filter(x=>x&&!['category','general'].includes(x)))].sort();
    for(const name of names)exam.add(new Option(name.replaceAll('-',' ').toUpperCase(),name));
    if(names.includes(params.get('exam')))exam.value=params.get('exam');
   }
   return valid;
  }).catch(err=>{pagesPromise=null;throw err;});
  return pagesPromise;
 };
 const loadShard=name=>{if(!shardCache.has(name))shardCache.set(name,get('/data/library-questions-'+name+'.json').then(validRows).catch(()=>{shardCache.delete(name);return null;}));return shardCache.get(name);};
 const loadQuestions=async(areaVal,examVal)=>{if(examVal&&examVal!=='all')return examVal.startsWith('csir')?loadShard('csir'):[];if(areaVal==='academic'||areaVal==='explore')return [];return loadShard('csir');};
 const examName=url=>url.match(/^\/exams\/([^/]+)\//)?.[1]||'';
 const areaName=url=>url.startsWith('/academics/')?'academic':url.startsWith('/explore/')?'explore':'biology';
 function draw(){target.replaceChildren();for(const r of results.slice(0,limit)){const article=document.createElement('article');article.className='open-result';const label=document.createElement('p');label.className='eyebrow';label.textContent=r.kind;const h=document.createElement('h2'),a=document.createElement('a'),desc=document.createElement('p');a.href=r.url;a.textContent=r.title||'Reviewed practice entry';h.append(a);desc.textContent=r.detail;highlight(a,input.value);highlight(desc,input.value);article.append(label,h,desc);target.append(article);}more.hidden=limit>=results.length;const count=results.length;
   const summary=count
     ? count.toLocaleString('en-IN')+(count===1?' matching resource':' matching resources')+' · showing '+Math.min(limit,count)
     : questionsUnavailable?'':'No matching resources. Try a shorter search or change the filters.';
   status.textContent=[summary,questionsUnavailable?'Reviewed questions could not load. Select Search to retry.':''].filter(Boolean).join(' ');
 }
 function highlight(el,query){const terms=query.trim().split(/\s+/).filter(t=>t.length>1).slice(0,10);if(!terms.length)return;const txt=el.textContent;const lower=txt.toLocaleLowerCase();let at=0;const parts=[];while(at<txt.length){let best=-1,len=0;for(const term of terms){const i=lower.indexOf(term.toLocaleLowerCase(),at);if(i>=0&&(best<0||i<best)){best=i;len=term.length;}}if(best<0){parts.push(document.createTextNode(txt.slice(at)));break;}if(best>at)parts.push(document.createTextNode(txt.slice(at,best)));const mark=document.createElement('mark');mark.textContent=txt.slice(best,best+len);parts.push(mark);at=best+len;}el.replaceChildren(...parts);}
 function drawSuggestions(rows,query){if(!suggestions)return;suggestions.replaceChildren();const matches=suggestPages(rows,query);suggestions.hidden=!matches.length;if(!matches.length)return;const h=document.createElement('p');h.textContent='Suggested study resources';suggestions.append(h);for(const r of matches){const a=document.createElement('a');a.href=r.url;a.textContent=r.title;highlight(a,query);suggestions.append(a);}}
 async function render(){const id=++request;target.replaceChildren();more.hidden=true;status.textContent='Searching…';limit=30;try{const query=input.value.trim(),mode=kind.value;const pages=mode==='questions'?[]:await loadPages();if(id!==request)return;drawSuggestions(pages.filter(r=>(area.value==='all'||areaName(r.url)===area.value)&&(exam.value==='all'||examName(r.url)===exam.value)),query);const qs=mode==='pages'||(!query&&mode!=='questions')?[]:await loadQuestions(area.value,exam.value);if(id!==request)return;questionsUnavailable=qs===null;results=searchRows([...pages,...(qs??[])].filter(r=>(area.value==='all'||areaName(r.url)===area.value)&&(exam.value==='all'||examName(r.url)===exam.value)),query);draw();const next=new URLSearchParams();if(query)next.set('q',query);if(kind.value!=='all')next.set('type',kind.value);if(area.value!=='all')next.set('area',area.value);if(exam.value!=='all')next.set('exam',exam.value);history.replaceState(null,'','/library/'+(next.size?'?'+next:''));}catch{if(id===request){drawSuggestions([], '');status.textContent='Search index unavailable. Select Search to retry.';}}}
 let timer;input.addEventListener('input',()=>{request++;clearTimeout(timer);timer=setTimeout(render,200)});kind.addEventListener('change',render);area.addEventListener('change',()=>{exam.value='all';render();});exam.addEventListener('change',render);form.addEventListener('submit',e=>{e.preventDefault();clearTimeout(timer);render();});more.addEventListener('click',()=>{limit+=30;draw()});loadPages().then(render).catch(()=>render());}
