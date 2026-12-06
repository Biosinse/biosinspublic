// Date-aware feature switching, with a usable server-rendered fallback.
export function updateDailyFeature(root=document, now=new Date()){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const day=['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-');
 for(const group of root.querySelectorAll('[data-dw-feature]')){
  const options=[...group.querySelectorAll('[data-dw-date]')].sort((a,b)=>a.dataset.dwDate.localeCompare(b.dataset.dwDate));
  const active=options.filter(x=>x.dataset.dwDate<=day).at(-1)||options[0];
  for(const x of options)x.hidden=x!==active;
 }
}
if(typeof document!=='undefined'){updateDailyFeature();document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateDailyFeature();});}
