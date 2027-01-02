const norm=v=>String(v??'').normalize('NFKC').toLocaleLowerCase();
const tokens=v=>norm(v).match(/[\p{L}\p{M}\p{N}]+/gu)||[];
const escapeRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const bioPrefix=/^(?:m|t|r|c|ds|ss|si|mi|mt|cp)?(?:dna|rna)$/;
const synonyms=Object.assign(Object.create(null),{
 pyp:['previous year','past paper','previous-year'],
 pyps:['previous year','past paper','previous-year'],
 pyq:['previous year','past paper','previous-year'],
 pyqs:['previous year','past paper','previous-year'],
 calc:['calculator','calculators'],
 calculator:['calculators','bio-tools','molarity','dilution','beer-lambert'],
 calculators:['calculator','bio-tools','molarity','dilution','beer-lambert'],
 hw:['hardy-weinberg','hardy weinberg'],
 tm:['melting temperature','dna/rna'],
 csir:['csir'],
 dna:['deoxyribonucleic acid'],
 rna:['ribonucleic acid'],
 mitochondria:['mitochondrion','mitochondrial'],
 mitochondrion:['mitochondria','mitochondrial'],
 eukaryote:['eukaryotic','eukaryotes'],
 eukaryotic:['eukaryote','eukaryotes'],
 prokaryote:['prokaryotic','prokaryotes'],
 prokaryotic:['prokaryote','prokaryotes'],
 enzyme:['enzymes'],
 enzymes:['enzyme'],
 institute:['institutes','university','universities','research-careers'],
 institutes:['institute','university','universities','research-careers'],
 signalling:['signaling'],signaling:['signalling'],
 colour:['color'],color:['colour'],
 haemoglobin:['hemoglobin'],hemoglobin:['haemoglobin'],
 oestrogen:['estrogen'],estrogen:['oestrogen'],
 oesophagus:['esophagus'],esophagus:['oesophagus'],
 leucocyte:['leukocyte'],leukocyte:['leucocyte'],
 behaviour:['behavior'],behavior:['behaviour'],
 organisation:['organization'],organization:['organisation'],
 centre:['center'],center:['centre'],
 analyse:['analyze'],analyze:['analyse'],
 synthesise:['synthesize'],synthesize:['synthesise'],
 catalyse:['catalyze'],catalyze:['catalyse'],
 favour:['favor'],favor:['favour']
});
// Keep the count, suggestions and paginated results on the same set of links.
export function isLibraryDestination(url){
 return typeof url==='string' && !url.includes('//') &&
   /^\/(?:academics|exams|explore|tools|research-careers)\/[a-z0-9/_-]*(?:#[a-z0-9_-]+)?$/i.test(url);
}

const termMatches=(value,where)=>{
 if(!value)return false;
 if(value.length>3||value.includes(' '))return where.includes(value);
 // Prevent short tokens like "rna" from matching unrelated words like "internal" or "journal".
 const re=bioPrefix.test(value)
  ? new RegExp('(?:^|[^\\p{L}\\p{N}])(?:m|t|r|c|ds|ss|si|mi|mt|cp)?'+escapeRe(value)+'(?:s|es)?(?:$|[^\\p{L}\\p{N}])','iu')
  : new RegExp('(?:^|[^\\p{L}\\p{N}])'+escapeRe(value)+'(?:s|es)?(?:$|[^\\p{L}\\p{N}])','iu');
 return re.test(where);
};

export function searchRows(rows,query){
 const terms=tokens(query), phrase=terms.join(' ');
 const matches=(term,where)=>[term,...(Object.hasOwn(synonyms,term)?synonyms[term]:[])].some(value=>termMatches(value,where));
 return rows.map(r=>{
   const title=norm(r.title),hay=norm([title,r.detail,r.keywords].join(' '));
   const plainTitle=tokens(title.replace(/^\s*\d+[.)]\s+/u,'')).join(' ');
   const exact=phrase&&plainTitle===phrase;
   const contiguous=terms.length>1&&(' '+plainTitle+' ').includes(' '+phrase+' ');
   const specificity=exact?6:contiguous?2:0;
   // Prefer a usable study resource over a similarly titled pathway or placeholder.
   const ready=r.kind==='Study resource'?(specificity?2:0.5):0;
   const score=terms.reduce((s,t)=>s+(matches(t,title)?4:matches(t,hay)?1:0),0)+specificity+ready;
   return {r,score,ok:terms.every(t=>matches(t,hay))};
 }).filter(x=>x.ok).sort((a,b)=>b.score-a.score).map(x=>x.r);
}

export function suggestPages(rows,query,limit=6){if(String(query).trim().length<2)return [];const unique=new Map();for(const r of searchRows(rows,query)){if(!unique.has(r.url))unique.set(r.url,r);if(unique.size>=limit)break;}return [...unique.values()];}
