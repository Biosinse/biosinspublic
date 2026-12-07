import {initializeRevisionTables} from './revision-reader-v2.js';
for(const root of document.querySelectorAll('[data-revision-workspace]')){
 const q=s=>root.querySelector(s),entries=JSON.parse(q('[data-revision-index]').textContent);
 const content=q('[data-rw-content]'),section=q('[data-rw-section]'),topic=q('[data-rw-topic]'),table=q('[data-rw-table]'),search=q('[data-rw-search]'),results=q('[data-rw-results]'),status=q('[data-rw-status]');
 const cache=new Map([[entries[0].url,content.innerHTML]]);
 let current=0,request=0;
 const options=(el,items,value)=>{el.replaceChildren(...items.map(([v,l])=>new Option(l,v,v===value,v===value)));};
 const unique=(list,key,label)=>[...new Map(list.map(e=>[e[key],e[label]]))];
 function sync(i){
  const e=entries[i];section.value=e.section;
  for(const el of root.querySelectorAll('[data-rw-section-tab]'))el.setAttribute('aria-pressed',String(el.dataset.rwSectionTab===e.section));
  options(topic,unique(entries.filter(x=>x.section===e.section),'topic','topicLabel'),e.topic);
  options(table,entries.filter(x=>x.topic===e.topic).map(x=>[x.url,x.title]),e.url);
  q('[data-rw-title]').textContent=e.title;
  q('[data-rw-position]').textContent=(i+1)+' / '+entries.length;
  q('[data-rw-direct]').href=e.url;
  for(const el of root.querySelectorAll('[data-rw-prev]'))el.disabled=i===0;
  for(const el of root.querySelectorAll('[data-rw-next]'))el.disabled=i===entries.length-1;
 }
 async function open(i,{historyMode='push',scroll=false}={}){
  if(i<0||i>=entries.length)return;
  const token=++request,e=entries[i];
  content.setAttribute('aria-busy','true');status.textContent='Opening table…';
  try{
   if(!cache.has(e.url)){
    const response=await fetch(e.url);
    if(!response.ok)throw Error('Unable to load table');
    const doc=new DOMParser().parseFromString(await response.text(),'text/html');
    const source=doc.querySelector('[data-revision-source]');
    if(!source)throw Error('Missing table content');
    source.querySelectorAll('.hy-nav').forEach(el=>el.remove());
    cache.set(e.url,source.innerHTML);
   }
   if(token!==request)return;
   current=i;content.innerHTML=cache.get(e.url);
   // The original server-rendered table may already have initialized.
   content.querySelectorAll('[data-hy-initialized]').forEach(el=>delete el.dataset.hyInitialized);
   initializeRevisionTables(content);sync(i);
   const url=new URL(location.href);url.searchParams.set('table',e.url);
   if(historyMode==='push')history.pushState(null,'',url);
   status.textContent='';if(scroll)q('[data-rw-title]').scrollIntoView({block:'start'});
  }catch{
   if(token!==request)return;
   sync(current);status.replaceChildren(document.createTextNode('Could not load that table. '));
   const link=document.createElement('a');link.href=e.url;link.textContent='Open the individual table instead';status.append(link);
  }finally{if(token===request)content.removeAttribute('aria-busy');}
 }
 const pick=predicate=>open(entries.findIndex(predicate));
 section.addEventListener('change',()=>pick(e=>e.section===section.value));
 for(const el of root.querySelectorAll('[data-rw-section-tab]'))el.addEventListener('click',()=>pick(e=>e.section===el.dataset.rwSectionTab));
 topic.addEventListener('change',()=>pick(e=>e.topic===topic.value));
 table.addEventListener('change',()=>pick(e=>e.url===table.value));
 q('[data-rw-unit]').addEventListener('change',e=>location.assign(e.target.value));
 for(const el of root.querySelectorAll('[data-rw-prev]'))el.addEventListener('click',()=>open(current-1,{scroll:true}));
 for(const el of root.querySelectorAll('[data-rw-next]'))el.addEventListener('click',()=>open(current+1,{scroll:true}));
 search.addEventListener('input',()=>{
  const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  results.hidden=!terms.length;results.replaceChildren();if(!terms.length)return;
  const matches=entries.filter(e=>terms.every(t=>(e.title+' '+e.topicLabel+' '+e.sectionLabel).toLowerCase().includes(t)));
  if(!matches.length){results.textContent='No matching tables in this unit.';return;}
  for(const e of matches.slice(0,40)){
   const a=document.createElement('a');a.href=e.url;a.textContent=e.title;
   a.addEventListener('click',ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();search.value='';results.hidden=true;open(entries.indexOf(e),{scroll:true});});
   results.append(a);
  }
 });
 function restore(){const url=new URL(location.href);const i=entries.findIndex(e=>e.url===url.searchParams.get('table'));if(i>=0&&i!==current)open(i,{historyMode:'none'});else if(i<0&&current!==0)open(0,{historyMode:'none'});}
 sync(0);restore();window.addEventListener('popstate',restore);
}
