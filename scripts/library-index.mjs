const clean=v=>String(v??'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const studyPath=p=>/^\/(academics|exams|explore)\//.test(p);
export function buildLibraryData(pages,csir,bank,examDirectory,releases){
 const map=new Map(pages.map(p=>[p.path,p]));
 const index=pages.filter(p=>studyPath(p.path)).map(p=>({url:p.path,title:clean(p.title),detail:clean(p.description),kind:p.indexable?'Study resource':'Pathway or outline',keywords:p.path.replace(/[-/]/g,' ')}));
 const questions=[];
 for(const r of csir){const href=r.origins?.[0]?.readerUrl;if(!href||!map.has(href.split('#')[0]))continue;questions.push({url:href,title:clean(r.question.stem),detail:'CSIR NET · Part '+r.part+' · reviewed previous-year question',kind:'Question',keywords:clean(r.question.optionText?.join(' '))});}
 let englishReviewed=0;
 for(const leaf of bank.leaves){for(const row of leaf.rows){const review=bank.reviews?.[leaf.id]?.[row[0]];if(!review||review.quarantine)continue;englishReviewed++;questions.push({url:'/exams/english-practice/',title:clean(review.stem??row[5]??row[6]),detail:'English vocabulary · reviewed entry (opens practice library)',kind:'Question',keywords:clean([review.answer,review.explanation,typeof row[6]==='string'?row[6]:''].filter(Boolean).join(' '))});}}
 const summary={resources:index.filter(x=>x.kind==='Study resource').length,questions:csir.length+englishReviewed,pathways:examDirectory.length,releases:releases.filter(r=>map.has(r.path))};
 return {index,questions,summary};
}
