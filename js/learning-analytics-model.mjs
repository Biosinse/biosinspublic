// Pure analytics for actual recorded sessions. Unknown scores are never treated as zero.
const count=v=>Number.isSafeInteger(v)&&v>=0?v:null;
const outcome=r=>{const c=count(r.correct),w=count(r.wrong),s=count(r.skipped),t=count(r.total);return c!==null&&w!==null&&s!==null&&t!==null&&c+w+s===t?{correct:c,wrong:w,skipped:s,total:t}:null};
const empty=()=>({correct:0,wrong:0,skipped:0,total:0});
const add=(a,b)=>{for(const k of Object.keys(empty()))a[k]+=b[k];return a};
export const accuracy=r=>r.correct+r.wrong?100*r.correct/(r.correct+r.wrong):null;
export function summarize(rows,{days='all',path='all',now=Date.now()}={}){
 const cutoff=days==='all'?-Infinity:now-Number(days)*86400000;
 const selected=rows.filter(r=>r.date>=cutoff&&r.date<=now&&(path==='all'||r.path===path)).sort((a,b)=>b.date-a.date);
 const totals=empty(),topics=new Map(),trend=new Map();let scored=0;
 for(const r of selected){const o=outcome(r);if(!o)continue;scored++;add(totals,o);
 const day=new Date(r.date).toLocaleDateString('en-CA');const stamp=new Date(r.date);stamp.setHours(0,0,0,0);const key=stamp.getTime();
 const d=trend.get(key)||{...empty(),label:day,date:key};add(d,o);trend.set(key,d);
 for(const t of Array.isArray(r.topics)?r.topics:[]){if(typeof t.topic!=='string')continue;const c=count(t.correct),w=count(t.wrong),s=count(t.skipped);if(c===null||w===null||s===null)continue;const k=JSON.stringify([r.path,t.topic]);const row=topics.get(k)||{...empty(),topic:t.topic,path:r.path,title:r.title};add(row,{correct:c,wrong:w,skipped:s,total:c+w+s});topics.set(k,row);}
 }
 return {sessions:selected.length,scored,totals,accuracy:accuracy(totals),rows:selected,topics:[...topics.values()].sort((a,b)=>(accuracy(a)??Infinity)-(accuracy(b)??Infinity)||b.total-a.total),trend:[...trend.values()].sort((a,b)=>a.date-b.date)};
}
export function validScore(row){return outcome(row);}
