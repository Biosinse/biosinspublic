// Editorial reader: local-only bookmarks and resume, sharing and article progress.
const root=document.querySelector('[data-explore-reader]');
if(root){
 const article=root.querySelector('[data-story-article]'), path=location.pathname;
 const title=article.querySelector('h1').textContent.trim(), key='biosins.workspace.v1';
 const read=()=>{try{const value=JSON.parse(localStorage.getItem(key)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}catch{return {};}};
 const list=(s,k)=>Array.isArray(s[k])?s[k].filter(r=>r&&typeof r.path==='string'):[];
 const update=(k,mutate)=>{try{const s=read();s[k]=mutate(list(s,k));localStorage.setItem(key,JSON.stringify(s));return true;}catch{return false;}};
 const button=selector=>root.querySelector(selector), save=button('[data-story-save]'),share=button('[data-story-share]'),print=button('[data-story-print]'),resume=button('[data-story-resume]'),status=button('[data-story-status]'),fallback=root.querySelector('.bio-share-fallback'),meter=root.querySelector('.bio-reading-meter'),progress=button('[data-story-progress]'),percent=button('[data-story-percent]');
 const say=text=>{status.textContent=text;status.hidden=false;};
 const reflect=()=>{const saved=list(read(),'saved').some(r=>r.path===path);save.textContent=saved?'Article saved':'Save article';save.setAttribute('aria-pressed',String(saved));};
 for(const element of [save,share,print,root.querySelector('.bio-reader-settings'),meter])element.hidden=false;
 reflect();
 save.addEventListener('click',()=>{const was=list(read(),'saved').some(r=>r.path===path);const ok=update('saved',rows=>was?rows.filter(r=>r.path!==path):[{path,title,scroll:scrollY},...rows.filter(r=>r.path!==path)].slice(0,250));reflect();say(ok?(was?'Bookmark removed.':'Saved on this browser. Find it in My Preparation under Saved resources.'):'This browser could not save the bookmark.');});
 addEventListener('storage',event=>{if(event.key===key)reflect();});
 share.addEventListener('click',async()=>{const url=location.origin+path;
  if(navigator.share){try{await navigator.share({title,url});return;}catch(error){if(error?.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(url);say('Article link copied.');}catch{fallback.hidden=false;const input=fallback.querySelector('input');input.value=url;input.focus();input.select();say('Copy the selected article link.');}
 });
 print.addEventListener('click',()=>window.print());
 const previous=list(read(),'recent').find(r=>r.path===path);
 if(Number.isFinite(previous?.scroll)&&previous.scroll>200){resume.hidden=false;resume.addEventListener('click',()=>{resume.hidden=true;window.scrollTo({top:Math.min(previous.scroll,document.documentElement.scrollHeight-innerHeight),behavior:'instant'});});}
 const links=[...root.querySelectorAll('.bio-reader-contents a')].map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(([,target])=>target);
 let timer=0, moved=false;
 const record=()=>{if(moved)update('recent',rows=>[{path,title,scroll:scrollY},...rows.filter(r=>r.path!==path)].slice(0,12));};
 const track=()=>{const rect=article.getBoundingClientRect(),total=Math.max(1,rect.height-innerHeight),value=Math.max(0,Math.min(100,Math.round((-rect.top)/total*100)));progress.value=value;percent.textContent=value+'% read';
 let current=null;for(const [a,target] of links)if(target.getBoundingClientRect().top<=150)current=a;
 for(const [a] of links){if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}
 };
 addEventListener('scroll',()=>{moved=true;track();clearTimeout(timer);timer=setTimeout(record,350);},{passive:true});addEventListener('resize',track,{passive:true});addEventListener('pagehide',record);track();
}
