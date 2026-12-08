// A single, hash-addressable topic reader; the full document remains readable without JavaScript.
const reader=document.querySelector('[data-one-liner-reader]');
if(reader){
 const menu=reader.querySelector('.one-liner-menu'),content=reader.querySelector('.one-liner-content');
 const panels=[...reader.querySelectorAll('[data-one-liner-panel]')],sections=[...reader.querySelectorAll('.one-liner-topic')],links=[...reader.querySelectorAll('.one-liner-link')];
 const pagination=reader.querySelector('.one-liner-pagination'),prev=pagination.querySelector('[data-one-liner-prev]'),next=pagination.querySelector('[data-one-liner-next]');
 const mobile=matchMedia('(max-width:820px)');
 let active=null;
 const decode=()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return '';}};
 const resolve=id=>panels.find(p=>p.id===id)||panels.find(p=>p.closest('.one-liner-topic')?.id===id)||panels[0];
 function navLink(a,p,label){a.hidden=!p;if(p){a.href='#'+p.id;a.querySelector('span').textContent=label;a.setAttribute('aria-label',label+': '+(p.querySelector('h3,h2')?.textContent||p.id));}else a.removeAttribute('href');}
 function select(id,{scroll=false}={}){
  const p=resolve(id);if(!p)return;
  const parent=p.closest('.one-liner-topic');
  for(const s of sections)s.hidden=s!==parent;
  for(const panel of panels)panel.hidden=panel!==p;
  for(const l of links){
   const on=l.getAttribute('href')==='#'+p.id;
   if(on){l.setAttribute('aria-current','location');for(let el=l.parentElement;el&&el!==menu;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;}
   else l.removeAttribute('aria-current');
  }
  reader.querySelector('.one-liner-mobile-topic').textContent=p.querySelector('h3,h2')?.textContent||'';
  const i=panels.indexOf(p);navLink(prev,panels[i-1],'Previous topic');navLink(next,panels[i+1],'Next topic');pagination.hidden=false;active=p;
  if(scroll){if(mobile.matches)menu.open=false;requestAnimationFrame(()=>content.scrollIntoView({block:'start',behavior:'instant'}));}
 }
 function choose(e){
  const a=e.target.closest('a[href^="#"]');if(!a||!reader.contains(a)||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const id=a.getAttribute('href').slice(1);if(!resolve(id))return;
  e.preventDefault();if(location.hash!=='#'+id)history.pushState(null,'','#'+id);select(id,{scroll:true});
 }
 reader.addEventListener('click',choose);
 window.addEventListener('hashchange',()=>select(decode(),{scroll:true}));
 mobile.addEventListener('change',()=>{menu.open=!mobile.matches;});
 select(decode(),{scroll:!!decode()});menu.open=!mobile.matches;
}
