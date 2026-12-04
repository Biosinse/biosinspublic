import {escape,icon} from './ui.mjs';
import {revisionButton,revisionHeading,revisionNavigation,revisionTable} from './revision-reader-ui.mjs';
const pad=n=>String(n).padStart(2,'0');
const section=(root,l)=>root+'section-'+l.toLowerCase()+'/';
const topic=(root,k)=>section(root,k[0])+'subsection-'+k.toLowerCase()+'/';
const table=(root,k,i)=>topic(root,k)+'table-'+pad(i+1)+'/';
const safeLink=(s)=>typeof s==='string'&&/^https:\/\//.test(s);
const syllabus='https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20260121115025355Merged_Syllabus_CSIR-DBT_21Jan2026.pdf';
export const detailedCount=content=>Object.values(content).reduce((n,v)=>n+v.length,0);
function originalFigure({src,caption,width,height},code){
 if(!/^\/assets\/csir\/unit(03|04|09)\/original\/[a-z0-9-]+\.webp$/.test(src)||!src.startsWith('/assets/csir/unit'+code+'/')||!caption||!Number.isInteger(width)||!Number.isInteger(height))throw Error('Invalid original figure for Unit '+code);
 return '<figure class="hy-science-figure hy-original-figure hy-blended-plate"><a class="hy-figure-media hy-enlarge-figure" href="'+escape(src)+'" target="_blank" rel="noopener" aria-label="Enlarge diagram (opens in a new tab)"><img src="'+escape(src)+'" alt="'+escape(caption)+'" width="'+width+'" height="'+height+'" loading="lazy" decoding="async"><span class="hy-enlarge-label" aria-hidden="true">Tap to enlarge <span aria-hidden="true">↗︎</span></span></a><figcaption><p>'+escape(caption)+'</p></figcaption></figure>';
}
export function detailedUnit({
 root,uc,addPage,card,grid,code,title,outline,content,syllabusPage,previews
}){
 const topicsInOrder=outline.flatMap(([l,,topics])=>topics.map((name,i)=>({k:l+(i+1),name})));
 const ordered=topicsInOrder.filter(x=>content[x.k]?.length);
 const topicNavigation=previews?topicsInOrder:ordered;
 const all=outline.reduce((n,[,,topics])=>n+topics.length,0);
 const official=syllabus+(syllabusPage?'#page='+syllabusPage:'');
 const summary='<div class="hy-unit-summary"><span class="eyebrow">Unit '+escape(code)+' · Revised syllabus</span><h2>'+escape(title)+'</h2><p>'+detailedCount(content)+' detailed tables · '+ordered.length+' of '+all+(previews?' subsections have tables · '+all+' study pages':' conceptual subsections covered')+'</p><div class="hy-resource-buttons">'+revisionButton(official,'Official syllabus',{symbol:'book',external:true})+'</div></div>';
 const cards=grid(outline.map(([l,heading,topics])=>{
  const count=topics.reduce((n,_,i)=>n+(content[l+(i+1)]?.length||0),0);
  return card(section(root,l),heading,'Section '+l,topics.length+' subsections · '+count+' tables','book');
 }));
 outline.forEach(([l,heading,topics])=>{
  const path=section(root,l), sc=[...uc,['Section '+l,path]];
  const toc='<section class="hy-outline">'+revisionHeading('Subsection roadmap','branch')+'<p class="hy-outline-intro">Open a concept for comparisons, figures and the exam takeaway.</p><ol>'+topics.map((name,i)=>{
   const k=l+(i+1),n=content[k]?.length||0;
   return '<li class="'+(n?'hy-ready':'hy-pending')+'"><div class="hy-topic-icon">'+icon(n?'book':'cell')+'</div><div class="hy-topic-copy"><span class="hy-kicker">'+k+'</span><strong>'+escape(name)+'</strong><span class="hy-topic-status">'+(n?n+(n===1?' table':' tables'):previews?'Table in preparation':'In preparation')+'</span></div>'+(n?revisionButton(topic(root,k),'Open tables',{primary:true}):previews?revisionButton(topic(root,k),'Open study page'):'<span class="hy-pending-label">Planned</span>')+'</li>';
  }).join('')+'</ol></section><div class="hy-nav-buttons">'+revisionButton(root,'All unit sections',{back:true})+'</div>';
  addPage(path,'Section '+l+' · '+heading,'Concept-wise comparison tables in syllabus order.',[...uc,['Section '+l]],toc);
  topics.forEach((name,j)=>{
   const k=l+(j+1),items=content[k]||[];if(!items.length&&!previews)return;
   const sub=topic(root,k),ac=[...sc,[k+' · '+name,sub]],ord=topicNavigation.findIndex(o=>o.k===k);
   const prev=topicNavigation[ord-1],next=topicNavigation[ord+1];
   const preview=previews?'<aside class="hy-takeaway">'+revisionHeading('Study focus','book')+'<p>'+escape(previews[k])+'</p>'+(!items.length?'<p>Table and illustration in preparation.</p>':'')+'</aside>':'';
   const links=previews?'<div class="hy-nav-buttons">'+(prev?revisionButton(topic(root,prev.k),'Previous subsection',{back:true}):'')+(next?revisionButton(topic(root,next.k),'Next subsection'):'')+'</div>':'';
   addPage(sub,k+' · '+name,previews?'A focused stop in the Unit '+code+' roadmap.':'Select an exam-focused comparison.',[...sc,[k]],'<div class="hy-nav-buttons hy-index-actions">'+revisionButton(path,'All Section '+l+' subsections',{back:true})+'</div>'+preview+(items.length?grid(items.map((t,i)=>card(table(root,k,i),t.title,'Table '+pad(i+1),t.rows.length+' comparison rows','book'))):'')+links);
   items.forEach((t,i)=>{
    const nav={previous:i>0?{href:table(root,k,i-1),label:'Previous table'}:prev?{href:topic(root,prev.k),label:'Previous subsection'}:null,section:{href:sub,label:'All '+k+' tables'},next:i+1<items.length?{href:table(root,k,i+1),label:'Next table'}:next?{href:topic(root,next.k),label:'Next subsection'}:{href:root,label:'All unit sections'},position:i+1,total:items.length};
    const extra=(t.reading||[]).filter(x=>Array.isArray(x)&&safeLink(x[1])).map(([label,href])=>revisionButton(href,label,{external:true})).join('');
    const figure=originalFigure(t.originalFigure,code);
    const meta='<div class="hy-detail-meta"><span>'+icon('cell')+' Unit '+escape(code)+' · '+k+'</span><span>'+icon('book')+' '+t.rows.length+' comparison rows</span><span>'+icon('spark')+' Parts B &amp; C</span></div>';
    const takeaway='<aside class="hy-takeaway">'+revisionHeading('Exam takeaway','spark')+'<p>'+escape(t.takeaway)+'</p></aside>';
    const references='<details class="hy-reference"><summary>'+icon('book')+' Further reading and syllabus</summary><div class="hy-resource-buttons">'+extra+revisionButton(official,'Official syllabus',{external:true})+'</div></details>';
    addPage(table(root,k,i),t.title,'Exam-focused comparison and scientific illustration.',[...ac,[t.title]],meta+revisionNavigation({...nav,top:true})+figure+revisionTable(t.title,t.headers,t.rows,{detailed:true})+takeaway+'<p class="hy-pyq-status">Syllabus-based revision. No exact PYQ mapping verified for this table yet.</p>'+references+revisionNavigation(nav));
   });
  });
 });
 return summary+cards;
}
