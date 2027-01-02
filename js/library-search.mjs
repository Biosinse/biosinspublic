const norm=v=>String(v??'').normalize('NFKC').toLocaleLowerCase();
const tokens=v=>norm(v).match(/[\p{L}\p{M}\p{N}]+/gu)||[];
const synonyms={pyp:['previous year','past paper','previous-year'],pyq:['previous year','past paper','previous-year'],csir:['csir'],dna:['deoxyribonucleic acid'],rna:['ribonucleic acid'],mitochondria:['mitochondrion'],signalling:['signaling'],signaling:['signalling']};
// Keep the count, suggestions and paginated results on the same set of links.
export function isLibraryDestination(url){
 return typeof url==='string' && !url.includes('//') &&
   /^\/(?:academics|exams|explore|tools)\/[a-z0-9/_-]*(?:#[a-z0-9_-]+)?$/i.test(url);
}

export function searchRows(rows,query){
 const terms=tokens(query), phrase=terms.join(' ');
 const matches=(term,where)=>[term,...(Object.hasOwn(synonyms,term)?synonyms[term]:[])].some(value=>where.includes(value));
 return rows.map(r=>{
   const title=norm(r.title),hay=norm([title,r.detail,r.keywords].join(' '));
   const plainTitle=tokens(title.replace(/^\s*\d+[.)]\s+/u,'')).join(' ');
   const exact=phrase&&plainTitle===phrase;
   const contiguous=terms.length>1&&(' '+plainTitle+' ').includes(' '+phrase+' ');
   const specificity=exact?6:contiguous?2:0;
   // Prefer a usable study resource over a similarly titled pathway or placeholder.
   const ready=specificity&&r.kind==='Study resource'?1:0;
   const score=terms.reduce((s,t)=>s+(matches(t,title)?4:matches(t,hay)?1:0),0)+specificity+ready;
   return {r,score,ok:terms.every(t=>matches(t,hay))};
 }).filter(x=>x.ok).sort((a,b)=>b.score-a.score).map(x=>x.r);
}

export function suggestPages(rows,query,limit=6){if(String(query).trim().length<2)return [];const unique=new Map();for(const r of searchRows(rows,query)){if(!unique.has(r.url))unique.set(r.url,r);if(unique.size>=limit)break;}return [...unique.values()];}
