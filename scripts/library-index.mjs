const clean=v=>String(v??'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const dedupeTokens=(v,maxLen=1800)=>{
 const seen=new Set(),out=[];let len=0;
 for(const tok of clean(v).toLowerCase().split(/\s+/)){
  if(tok.length<2||seen.has(tok))continue;
  if(len+tok.length+1>maxLen)break;
  seen.add(tok);out.push(tok);len+=tok.length+1;
 }
 return out.join(' ');
};
const searchableText=v=>dedupeTokens(String(v??'').replace(/<(?:script|style|svg)\b[^>]*>[\s\S]*?<\/(?:script|style|svg)>/gi,' '));
const studyPath=p=>/^\/(academics|exams|explore)\//.test(p);
export function buildLibraryData(pages,csir,bank,examDirectory,releases){
 const map=new Map(pages.map(p=>[p.path,p]));
 const index=pages.filter(p=>studyPath(p.path)&&!p.libraryHidden&&!p.content?.includes('class="preparation-banner"')&&!(/^\/exams\/csir-net\/life-sciences\/unit-\d+\/quick-revision\/$/.test(p.path))).map(p=>({url:p.path,title:clean(p.title),detail:clean(p.description),kind:p.indexable?'Study resource':'Pathway or outline',keywords:p.path.replace(/[-/]/g,' ')+((p.indexable||p.focusDirectory)&&!p.path.includes('/previous-year-papers/')?' '+searchableText(p.content):'')}));
 const questions=[];
 const questionShards={csir:[],english:[],other:[]};
 for(const r of csir){const href=r.origins?.[0]?.readerUrl;if(!href||!map.has(href.split('#')[0]))continue;const item={url:href,title:clean(r.question.stem),detail:'CSIR NET · Part '+r.part+' · reviewed previous-year question',kind:'Question',keywords:clean(r.question.optionText?.join(' '))};questions.push(item);questionShards.csir.push(item);}
 let englishReviewed=0;
 for(const leaf of bank.leaves){for(const row of leaf.rows){const review=bank.reviews?.[leaf.id]?.[row[0]];if(!review||review.quarantine)continue;englishReviewed++;const item={url:'/exams/english-practice/',title:clean(review.stem??(review.original?row[5]:row[6])??row[5]),detail:'English vocabulary · reviewed entry (opens practice library)',kind:'Question',keywords:clean([review.answer,review.explanation,typeof row[6]==='string'?row[6]:''].filter(Boolean).join(' '))};questions.push(item);questionShards.english.push(item);}}
 const shards={csir:questionShards.csir.length?'/data/library-questions-csir.json':null,english:questionShards.english.length?'/data/library-questions-english.json':null,other:questionShards.other.length?'/data/library-questions-other.json':null};
 const summary={resources:index.filter(x=>x.kind==='Study resource').length,questions:csir.length+englishReviewed,pathways:examDirectory.length,releases:releases.filter(r=>map.has(r.path)),shards};
 return {index,questions,questionShards,summary};
}
