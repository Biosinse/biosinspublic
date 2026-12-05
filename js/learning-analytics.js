import {historyRows} from './learning-history.mjs';
import {summarize,accuracy,validScore} from './learning-analytics-model.mjs';
const root=document.querySelector('[data-learning-analytics]');
if(root){
const q=k=>root.querySelector('[data-an-'+k+']'),el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const pct=n=>n==null?'—':Math.round(n)+'%';
const msg=(target,t)=>target.replaceChildren(el('p',t,'analytics-empty'));
let rows=[];try{rows=historyRows(localStorage)}catch{}
const exam=q('exam'),period=q('period');const paths=new Map();for(const r of rows)if(!paths.has(r.path))paths.set(r.path,r.title);
for(const [p,t] of paths){const o=el('option',t);o.value=p;exam.append(o);}
function render(){
 const a=summarize(rows,{days:period.value,path:exam.value}),t=a.totals;
 q('status').textContent=a.sessions?a.sessions+' saved session'+(a.sessions===1?'':'s')+' · '+a.scored+' scored · '+(a.sessions-a.scored)+' unscored or incomplete score records':'No matching practice sessions. Complete a practice session to begin your analysis.';
 const metrics=[['Practice sessions',a.sessions,'All matching sessions'],['Questions attempted',a.scored?t.correct+t.wrong:'—','Correct + incorrect'],['Accuracy',pct(a.accuracy),'Weighted across attempts'],['Skipped questions',a.scored?t.skipped:'—','Unanswered, not incorrect']];
 q('metrics').replaceChildren(...metrics.map(([k,v,h])=>{const n=el('article',undefined,'analytics-metric');n.append(el('span',k),el('strong',String(v)),el('small',h));return n;}));
 const o=q('outcomes');if(!t.total)msg(o,'No scored questions in this period.');else{
 const bar=el('div',undefined,'analytics-stacked');bar.setAttribute('aria-hidden','true');
 const legend=el('div',undefined,'analytics-legend');
 for(const [key,label] of [['correct','Correct'],['wrong','Incorrect'],['skipped','Skipped']]){const seg=el('span',undefined,'outcome-'+key);seg.style.flexGrow=String(t[key]);if(t[key])bar.append(seg);const item=el('div',undefined,'analytics-legend-row');item.append(el('span',label,'label-'+key),el('strong',t[key]+' · '+pct(100*t[key]/t.total)));legend.append(item);}
 o.replaceChildren(bar,legend);}
 const trend=q('trend');const days=a.trend.filter(d=>accuracy(d)!==null).slice(-14);if(!days.length)msg(trend,'Accuracy appears after you attempt scored questions.');else{const list=el('div',undefined,'analytics-trend');for(const d of days){const line=el('div',undefined,'analytics-trend-row');const label=el('span',new Date(d.date).toLocaleDateString(undefined,{month:'short',day:'numeric'}));const bar=el('progress');bar.max=100;bar.value=accuracy(d);bar.setAttribute('aria-label',label.textContent+' accuracy');line.append(label,bar,el('strong',pct(accuracy(d))));list.append(line);}trend.replaceChildren(list);if(a.trend.length>14)trend.append(el('small','Latest 14 scored practice days.'));}
 const topics=q('topics');if(!a.topics.length)msg(topics,'Topic-level records will appear when supported practice sessions are completed.');else{const table=el('table'),head=el('thead'),tr=el('tr');for(const h of ['Topic / practice area','Correct','Incorrect','Skipped','Accuracy','Sample']){const th=el('th',h);th.scope='col';tr.append(th);}head.append(tr);table.append(head);const body=el('tbody');for(const r of a.topics){const tr=el('tr'),th=el('th',r.topic);th.scope='row';th.append(el('small',r.title));tr.append(th);for(const v of [r.correct,r.wrong,r.skipped,pct(accuracy(r)),r.correct+r.wrong<5?'Limited attempts':r.correct+r.wrong+' attempted'])tr.append(el('td',String(v)));body.append(tr);}table.append(body);const wrap=el('div',undefined,'analytics-table');wrap.tabIndex=0;wrap.setAttribute('aria-label','Topic performance table');wrap.append(table);topics.replaceChildren(wrap);}
 const history=q('history');if(!a.rows.length)msg(history,'Your completed practice sessions will appear here.');else{const list=el('div',undefined,'analytics-history');for(const r of a.rows){const link=el('a');link.href=r.path+(/^#\\/results\\/[a-z0-9_-]+$/i.test(r.resultHash||'')?r.resultHash:'');const title=el('div');title.append(el('strong',r.title),el('small',new Date(r.date).toLocaleString()));const s=validScore(r);link.append(title,el('span',s?pct(accuracy(s))+' accuracy · '+s.total+' questions':'Unscored'));list.append(link);}history.replaceChildren(list);}
}
period.addEventListener('change',render);exam.addEventListener('change',render);render();
}
