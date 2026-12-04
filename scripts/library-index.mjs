const clean=v=>String(v??'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const searchableText=v=>clean(String(v??'').replace(/<(?:script|style|svg)\b[^>]*>[\s\S]*?<\/(?:script|style|svg)>/gi,' ')).slice(0,5000);
const studyPath=p=>/^\/(academics|exams|explore)\//.test(p);
export function buildLibraryData(pages,csir,bank,examDirectory,releases){
 const map=new Map(pages.map(p=>[p.path,p]));
 const index=pages.filter(p=>studyPath(p.path)&&!p.libraryHidden&&!p.content?.includes('class="preparation-banner"')&&!(/^\/exams\/csir-net\/life-sciences\/unit-\d+\/quick-revision\/$/.test(p.path))).map(p=>({url:p.path,title:clean(p.title),detail:clean(p.description),kind:p.indexable?'Study resource':'Pathway or outline',keywords:p.path.replace(/[-/]/g,' ')+((p.indexable||p.focusDirectory)&&!p.path.includes('/previous-year-papers/')?' '+searchableText(p.content):'')}));
 const questions=[];
 for(const r of csir){const href=r.origins?.[0]?.readerUrl;if(!href||!map.has(href.split('#')[0]))continue;questions.push({url:href,title:clean(r.question.stem),detail:'CSIR NET · Part '+r.part+' · reviewed previous-year question',kind:'Question',keywords:clean(r.question.optionText?.join(' '))});}
 let englishReviewed=0;
 for(const leaf of bank.leaves){for(const row of leaf.rows){const review=bank.reviews?.[leaf.id]?.[row[0]];if(!review||review.quarantine)continue;englishReviewed++;questions.push({url:'/exams/english-practice/',title:clean(review.stem??(review.original?row[5]:row[6])??row[5]),detail:'English vocabulary · reviewed entry (opens practice library)',kind:'Question',keywords:clean([review.answer,review.explanation,typeof row[6]==='string'?row[6]:''].filter(Boolean).join(' '))});}}
 const summary={resources:index.filter(x=>x.kind==='Study resource').length,questions:csir.length+englishReviewed,pathways:examDirectory.length,releases:releases.filter(r=>map.has(r.path))};
 return {index,questions,summary};
}
