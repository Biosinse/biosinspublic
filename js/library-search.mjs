const norm=v=>String(v??'').normalize('NFKC').toLocaleLowerCase();
const tokens=v=>norm(v).match(/[\p{L}\p{M}\p{N}]+/gu)||[];
const synonyms={pyp:['previous year','past paper','previous-year'],pyq:['previous year','past paper','previous-year'],gk:['general knowledge','general studies'],kannada:['ಕನ್ನಡ'],alphabet:['ವರ್ಣಮಾಲೆ'],csir:['csir'],dna:['deoxyribonucleic acid'],rna:['ribonucleic acid'],mitochondria:['mitochondrion'],signalling:['signaling'],signaling:['signalling']};
export function searchRows(rows,query){const terms=tokens(query);return rows.map(r=>{const title=norm(r.title),hay=norm([title,r.detail,r.keywords].join(' '));const matches=(t,where)=>[t,...(synonyms[t]||[])].some(x=>where.includes(x));return {r,score:terms.reduce((s,t)=>s+(matches(t,title)?4:matches(t,hay)?1:0),0),ok:terms.every(t=>matches(t,hay))};}).filter(x=>x.ok).sort((a,b)=>b.score-a.score).map(x=>x.r);}

export function suggestPages(rows,query,limit=6){if(String(query).trim().length<2)return [];const unique=new Map();for(const r of searchRows(rows,query)){if(!unique.has(r.url))unique.set(r.url,r);if(unique.size>=limit)break;}return [...unique.values()];}
