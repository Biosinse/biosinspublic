import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { historicalSourceSlots, csir2025Sources, originalPaper, paperAssets } from './past-papers.mjs';

const base='/exams/csir-net/life-sciences/previous-year-papers/';
const originId=(s,n)=>`${s.year}/${s.cycle}/${s.entry}:q${n}`;
const paperFor=s=>originalPaper('csir-net','life-sciences',s.year,s.cycle,s.entry);
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const json=(path)=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
const exactSlots=[
 {year:2026,cycle:'june',entry:'shift-1',folder:'csir-2026'},
 ...csir2025Sources.map(({cycle})=>({year:2025,cycle,entry:'shift-1',folder:`csir-2025-${cycle}`})),
 ...historicalSourceSlots
];
const extraCatalogHolds=[
 [2019,'december','2019-12-27-assam-meghalaya','Regional original not authenticated'],
 [2019,'june','set-b','Official resource differs from the complete A booklet; exact English source coverage not verified'],
 [2019,'june','set-c','Official resource differs from the complete A booklet; exact English source coverage not verified'],
 [2014,'june','paper','No complete authorized A/B/C printed source; revised keys alone are insufficient'],
 [2013,'december','paper','Official original and effective source key not authenticated'],
 [2013,'december','guwahati','Separate published sitting; exact regional original and key not authenticated'],
 [2011,'december','paper','Official physical original and effective key not authenticated'],
 [2011,'june','paper','Official physical original and effective key not authenticated']
];
const crosswalks=Object.fromEntries(['b','c'].map(k=>{
 const entries=json(`./csir-pyp-review/june-2013-set-${k}-to-a.json`);
 if(Object.keys(entries).length!==145||new Set(Object.values(entries)).size!==145||
    Object.entries(entries).some(([n,v])=>!Number.isInteger(+n)||+n<1||+n>145||!Number.isInteger(v)||v<1||v>145))
  throw Error('June 2013 visual crosswalk is not a full 145↔145 bijection');
 return [`2013/june/set-${k}`,entries];
}));
const adjudications=new Map(json('./csir-pyp-review/visually-adjudicated-aliases.json').map(e=>[e.aliasId,e]));
function adjudicationRows(){
 try {return json('./csir-pyp-review/reviewed-alias-decisions.json');}
 catch(e){if(e.code==='ENOENT')return [];throw e;}
}
const editorialRows=adjudicationRows();
if(!Array.isArray(editorialRows)||new Set(editorialRows.map(e=>e.aliasId)).size!==editorialRows.length)
 throw Error('Duplicate or malformed manual booklet decisions');
const editorialDecisions=new Map(editorialRows.map(e=>[e.aliasId,e]));
const verifiedSources={
 '2024/december/shift-1':'https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20251007153254514Final_Answer_Keys_All_Subjects_Dec-2024_07Oct2025.pdf#page=4',
 '2024/december/shift-2':'https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20251007153254514Final_Answer_Keys_All_Subjects_Dec-2024_07Oct2025.pdf#page=5'
};
const normalized=text=>text.normalize('NFC').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/gu,' ').trim();

export function createCsirAudit(){
 const paperBytes=new Map(paperAssets().map(({path,bytes})=>[path,bytes]));
 const assets=new Map([...paperBytes].map(([path,bytes])=>[path,sha(bytes)]));
 const byId=new Map(), grouped=new Map(), exact=new Map(), duplicateReview=[];
 const counts={publishedPapers:0,positions:0,partA:0,partB:0,partC:0,heldPositions:0,excludedOther:0,attemptedOnly:0,alternateKeys:0,officialPapers:0,independentPapers:0,officialScorableBC:0,independentScorableBC:0,figureAssets:assets.size,nativeTableBlocks:0,questionsWithFigures:0};
 const papers=[], pending=[];
 const imageKey=path=>{if(!path)return '';const hash=assets.get(path);if(!hash)throw Error('Missing asset '+path);return hash;};
 const recordDigest=({question,grading})=>sha(JSON.stringify([question,grading,imageKey(question.image),...(question.optionFigures??[]).map(f=>imageKey(f?.image))]));
 const optionTokens=q=>q.optionText.map((choice,i)=>JSON.stringify([normalized(choice),imageKey(q.optionFigures?.[i]?.image)]));
 const profile=({slot:s,question:q,grading:g})=>{
  const opt=optionTokens(q);
  return JSON.stringify([s.year,s.cycle,q.part,normalized(q.stem),imageKey(q.image),[...opt].sort(),g.acceptedChoices.map(n=>opt[n-1]).sort(),g.positive,g.negative]);
 };
 for(const s of exactSlots){
  const p=paperFor(s);
  if(!p){pending.push({year:s.year,cycle:s.cycle,entry:s.entry,reason:s.year===2025?'Exact reusable original not authenticated':'Native source not available'});continue;}
  const official=p.answerKeyType==='official-source-copy';
  counts.publishedPapers++;counts[official?'officialPapers':'independentPapers']++;
  const stats={year:s.year,cycle:s.cycle,entry:s.entry,session:p.session,answerKeyType:p.answerKeyType,positions:0,heldPositions:0,excludedOther:0,attemptedOnly:0,alternateKeys:0,officialScorableBC:0};
  let sourceUrl=null;
  if(official){
   try {const i=json(`./papers/${s.folder}/source-index.draft.json`);sourceUrl=i.sourcePdf??null;} catch(e){if(e.code!=='ENOENT')throw e;}
  }
  for(const q of p.questions){
   const a=p.answerKey[q.id];
   const hasFigure=Boolean(q.image||q.optionFigures?.some(f=>f?.image));
   for(const f of [q,...q.optionFigures??[]])if(f?.image) imageKey(f.image);
   counts.positions++;stats.positions++;counts['part'+q.part]++;
   counts.questionsWithFigures+=Number(hasFigure);
   counts.nativeTableBlocks+=q.stem.split(/\n\s*\n/u).filter(block=>block.split('\n').length>1&&block.split('\n').every(line=>line.trim().startsWith('|')&&line.trim().endsWith('|'))).length;
   for(const k of [q.withheld?'heldPositions':null,a==='excluded'&&!q.withheld?'excludedOther':null,a==='dropped'?'attemptedOnly':null,Array.isArray(a)&&a.length>1?'alternateKeys':null].filter(Boolean)){counts[k]++;stats[k]++;}
   if(q.withheld||q.part==='A'||!Array.isArray(a)) continue;
   counts[official?'officialScorableBC':'independentScorableBC']++;
   if(!official)continue;
   stats.officialScorableBC++;
   const id=originId(s,q.n);
   const part=p.parts.find(v=>v.id===q.part);
   const acceptedChoices=a.map(choice=>q.options.indexOf(choice)+1).sort((x,y)=>x-y);
   if(!part||!acceptedChoices.length||acceptedChoices.some(n=>n<1||n>4))throw Error('Invalid original grading '+id);
   byId.set(id,{id,slot:s,question:q,grading:{acceptedChoices,positive:part.positive,negative:part.negative},origin:{year:s.year,cycle:s.cycle,entry:s.entry,session:p.session,questionNumber:q.n,readerUrl:`${base}${s.year}/${s.cycle}/${s.entry}/view/#question-${q.n}`,keyUrl:verifiedSources[`${s.year}/${s.cycle}/${s.entry}`]??p.keySource,...(sourceUrl?{sourceUrl}:{})}});
  }
  papers.push(stats);
 }
 const entries=[...byId.values()].sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true}));
 for(const row of entries){
  if(crosswalks[`${row.slot.year}/${row.slot.cycle}/${row.slot.entry}`])continue;
  if(/^set-[bc]$/u.test(row.slot.entry))continue;
  const signature=profile(row);
  const existing=exact.get(signature);
  if(existing){grouped.get(existing).origins.push(row.origin);continue;}
  exact.set(signature,row.id);
  grouped.set(row.id,{id:row.id,part:row.question.part,question:row.question,grading:row.grading,origins:[row.origin]});
 }
 for(const row of entries){
  if(!/^set-[bc]$/u.test(row.slot.entry))continue;
  const visual=crosswalks[`${row.slot.year}/${row.slot.cycle}/${row.slot.entry}`];
  const replay=adjudications.get(row.id);
  const editorial=editorialDecisions.get(row.id);
  if(editorial&&(!['alias','distinct','unresolved'].includes(editorial.decision)||
     editorial.aliasContentSha256!==recordDigest(row)||typeof editorial.evidence!=='string'||editorial.evidence.length<12||
     editorial.evidence.length>360||/[<>\u0000-\u001f]/u.test(editorial.evidence)))
   throw Error('Stale or invalid manually reviewed booklet decision '+row.id);
  if(editorial?.decision==='distinct'){
   if(visual||replay||exact.has(profile(row)))throw Error('Attempted to promote a known booklet duplicate '+row.id);
   grouped.set(row.id,{id:row.id,part:row.question.part,question:row.question,grading:row.grading,origins:[{...row.origin,relation:'independently-verified-distinct-booklet-item'}]});
   continue;
  }
  const canonicalId=visual?originId({...row.slot,entry:'set-a'},visual[row.question.n]):replay?.canonicalId??editorial?.canonicalId??null;
  const candidate=canonicalId?byId.get(canonicalId):null;
  const accepted=canonicalId&&candidate?exact.get(profile(candidate)):exact.get(profile(row));
  if(replay){
   const perm=replay.aliasChoiceToCanonical;
   const sameSet=(a,b)=>a.length===b.length&&a.every(v=>b.includes(v));
   const [canonicalPic,aliasPic]=[candidate,row].map(r=>{
    if(!r)throw Error('No source for visual alias '+row.id);
    const f=r.question.image;
    const bytes=paperBytes.get(f);
    return bytes?createHash('sha1').update('blob '+bytes.length).update(Buffer.from([0])).update(bytes).digest('hex'):null;
   });
   if(!accepted||candidate.slot.year!==row.slot.year||candidate.slot.cycle!==row.slot.cycle||candidate.slot.entry!=='set-a'||
      candidate.question.part!==row.question.part||normalized(candidate.question.stem)!==normalized(row.question.stem)||
      !Array.isArray(perm)||perm.length!==4||!sameSet(perm,[1,2,3,4])||
      row.question.optionText.some((choice,i)=>normalized(choice)!==normalized(candidate.question.optionText[perm[i]-1]))||
      !sameSet(row.grading.acceptedChoices.map(i=>perm[i-1]),candidate.grading.acceptedChoices)||
      row.grading.positive!==candidate.grading.positive||row.grading.negative!==candidate.grading.negative||
      canonicalPic!==replay.canonicalFigureBlob||aliasPic!==replay.aliasFigureBlob)
    throw Error('Stale visual alias adjudication '+row.id);
  }
  if(editorial?.decision==='alias'){
   const perm=editorial.aliasChoiceToCanonical;
   const sameSet=(a,b)=>a.length===b.length&&a.every(v=>b.includes(v));
   if(!accepted||!candidate||candidate.slot.year!==row.slot.year||candidate.slot.cycle!==row.slot.cycle||
      candidate.slot.entry!=='set-a'||candidate.question.part!==row.question.part||
      editorial.canonicalContentSha256!==recordDigest(candidate)||!Array.isArray(perm)||perm.length!==4||!sameSet(perm,[1,2,3,4])||
      !sameSet(row.grading.acceptedChoices.map(i=>perm[i-1]),candidate.grading.acceptedChoices)||
      row.grading.positive!==candidate.grading.positive||row.grading.negative!==candidate.grading.negative)
    throw Error('Unverified official grading correspondence for booklet alias '+row.id);
  }
  if(accepted){
   const primary=grouped.get(accepted), source=byId.get(accepted);
   if(visual&&(primary.part!==row.question.part||source.grading.positive!==row.grading.positive||
      source.grading.negative!==row.grading.negative||source.grading.acceptedChoices.length!==row.grading.acceptedChoices.length))
    throw Error('Visual crosswalk points at inconsistent official grading '+row.id);
   primary.origins.push({...row.origin,relation:visual?'source-checked-booklet-crosswalk':(replay||editorial)?'independently-checked-original-figure':'exact-native-content-and-grading'});
  }else duplicateReview.push({id:row.id,readerUrl:row.origin.readerUrl,reason:'Confirm exact booklet relation against original A; not counted as a distinct eligible item'});
 }
 const tokenize=s=>new Set(normalized(s).toLocaleLowerCase('en').match(/[\p{L}\p{N}]+/gu)??[]);
 const similarity=(a,b)=>{
  const overlap=[...a].filter(v=>b.has(v)).length;
  return a.size+b.size?2*overlap/(a.size+b.size):0;
 };
 const earlierByCycle=new Map();
 for(const row of entries.filter(r=>r.slot.entry==='set-a')){
  const key=`${row.slot.year}/${row.slot.cycle}/${row.question.part}`;
  const target=earlierByCycle.get(key)??[];
  target.push({id:row.id,stem:tokenize(row.question.stem),options:tokenize(row.question.optionText.join(' '))});
  earlierByCycle.set(key,target);
 }
 for(const entry of duplicateReview){
  const row=byId.get(entry.id), stem=tokenize(row.question.stem), options=tokenize(row.question.optionText.join(' '));
  const group=earlierByCycle.get(`${row.slot.year}/${row.slot.cycle}/${row.question.part}`)??[];
  entry.suggestedReferences=group.map(a=>({id:a.id,score:0.8*similarity(stem,a.stem)+0.2*similarity(options,a.options)}))
   .sort((a,b)=>b.score-a.score).slice(0,3).filter(a=>a.score>=0.5)
   .map(a=>({id:a.id,readerUrl:byId.get(a.id).origin.readerUrl}));
 }
 const candidates=[...grouped.values()];
 for(const id of editorialDecisions.keys())if(!byId.has(id))throw Error('No eligible archive item for booklet decision '+id);
 const managementDigest=id=>{const row=byId.get(id);return row?recordDigest(row):null;};
 return {managementDigest,counts:{...counts,confirmedAliases:candidates.reduce((n,r)=>n+r.origins.length-1,0),canonicalCandidates:candidates.length,unresolvedBookletAliases:duplicateReview.length,
  archiveSlots:papers.length+pending.length+extraCatalogHolds.length+1,pendingPapers:pending.length+extraCatalogHolds.length,scheduledPapers:1},
  papers,holds:pending.concat(extraCatalogHolds.map(([year,cycle,entry,reason])=>({year,cycle,entry,reason}))),
  scheduled:[{year:2026,cycle:'december',entry:'shift-2'}],candidates,duplicateReview};
}
