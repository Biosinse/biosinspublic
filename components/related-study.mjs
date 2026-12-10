import {escape} from './ui.mjs';

const unitStudy=/^(\/exams\/(?:[a-z0-9-]+\/)+unit-\d+)\/study\/[a-z0-9/_-]*$/;
const readers=new Set(['u09-textbook','u13-lesson','note-content','up-note-article','ecology-note','ge-lesson']);
const classNames=html=>new Set([...html.matchAll(/\bclass="([^"]+)"/g)].flatMap(m=>m[1].split(/\s+/)));
const markupLinks=html=>new Set([...html.matchAll(/\bhref="([^"#?]+)(?:[#?][^"]*)?"/g)].map(m=>m[1]));

export function addRelatedStudyLinks(pages){
  const byPath=new Map(pages.filter(p=>!p.libraryHidden).map(p=>[p.path,p]));
  const linksForUnit=new Map();
  function unitLinks(unit){
    if(linksForUnit.has(unit))return linksForUnit.get(unit);
    const targets=[];
    const paths=Object.fromEntries(['quick-revision','practice','previous-year-papers'].map(key=>[key,unit+'/'+key+'/']));
    const hub=byPath.get(unit+'/');
    const offered=new Set(hub?markupLinks(hub.content):[]);
    const pageFor=key=>offered.has(paths[key])?byPath.get(paths[key]):undefined;
    const quick=pageFor('quick-revision');
    if(quick&&!classNames(quick.content).has('preparation-banner')&&[...markupLinks(quick.content)].some(url=>url!==quick.path&&byPath.has(url)&&url.includes('/quick-revision/')))targets.push(['Quick Revision',quick.path]);
    const practice=pageFor('practice');
    if(practice&&!classNames(practice.content).has('preparation-banner')&&/\bdata-(?:csir-pace|practice-builder|builder)\b/.test(practice.content))targets.push(['Practise this unit',practice.path]);
    const papers=pageFor('previous-year-papers');
    if(papers&&[...markupLinks(papers.content)].some(url=>url.startsWith(papers.path)&&/^\d{4}\//.test(url.slice(papers.path.length))&&byPath.has(url)))targets.push(['Previous-year papers',papers.path]);
    linksForUnit.set(unit,targets);
    return targets;
  }
  return pages.map(page=>{
    const unit=unitStudy.exec(page.path)?.[1];
    if(!unit||page.indexable===false||!byPath.has(page.path))return page;
    const classes=classNames(page.content);
    if(classes.has('preparation-banner')||![...readers].some(reader=>classes.has(reader)))return page;
    const existing=markupLinks(page.content);
    const links=unitLinks(unit).filter(([,url])=>!existing.has(url));
    if(!links.length)return page;
    const items=links.map(([name,url])=>'<li><a href="'+escape(url)+'">'+escape(name)+'</a></li>').join('');
    return {...page,content:page.content+'<nav class="container related-study" aria-label="More from this unit"><ul>'+items+'</ul></nav>'};
  });
}
