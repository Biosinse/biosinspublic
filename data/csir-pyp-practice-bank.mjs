import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { createCsirAudit } from './csir-pyp-audit.mjs';

const folder=new URL('./csir-pyp-review/', import.meta.url);
const load=(name)=>JSON.parse(readFileSync(new URL(name,folder),'utf8'));
const taxonomy=load('revised-taxonomy.json');
export const csirPracticeTaxonomy=taxonomy.units;
export const csirPracticeSyllabus={url:taxonomy.syllabus,revision:taxonomy.revision,sha256:taxonomy.pdfSha256,note:taxonomy.note};

const keys=(value,expected)=>value&&Object.getPrototypeOf(value)===Object.prototype&&Object.keys(value).sort().join('|')===[...expected].sort().join('|');
const pathMap=new Map();
for(const u of csirPracticeTaxonomy)for(const s of u.sections)for(const t of s.subsections){
 if(pathMap.has(t.id)||!s.id.startsWith(u.id+'-')||!t.id.startsWith(s.id+'-')) throw Error('Invalid CSIR taxonomy hierarchy '+t.id);
 pathMap.set(t.id,{unitId:u.id,sectionId:s.id,subsectionId:t.id});
}
function validTopic(t){
 if(!keys(t,['unitId','sectionId','subsectionId']))return false;
 const expected=pathMap.get(t.subsectionId);
 return expected&&expected.unitId===t.unitId&&expected.sectionId===t.sectionId;
}
export function csirPracticeReviewDigest(record){
 return createHash('sha256').update(JSON.stringify([record.question,record.grading])).digest('hex');
}
export function assembleCsirPractice(audit,shards){
 const candidates=new Map(audit.candidates.map(r=>[r.id,r]));
 const checked=new Set(), published=[], removed=new Map();
 let safetyOmitted=0, reviewOmitted=0;
 for(const [shard,rows] of shards){
  if(!Array.isArray(rows)||!rows.length||rows.length>100)throw Error('Invalid CSIR review shard '+shard);
  for(const decision of rows){
   const id=decision?.id, candidate=candidates.get(id);
   if(!candidate||checked.has(id)||decision.contentSha256!==csirPracticeReviewDigest(candidate))
    throw Error('Unknown, duplicate, or stale CSIR topic decision '+id);
   checked.add(id);
   if(decision.status==='withheld'||decision.status==='unverified'){
    if(!keys(decision,['id','status','contentSha256']))throw Error('Excluded decisions cannot include topic or original content: '+id);
    removed.set(id,decision.status);
    if(decision.status==='withheld')safetyOmitted++;else reviewOmitted++;
    continue;
   }
   if(!keys(decision,['id','status','contentSha256','primary','related','topicRationale'])||decision.status!=='reviewed'||
      !validTopic(decision.primary)||!Array.isArray(decision.related)||decision.related.length>3||
      !decision.related.every(validTopic)||new Set([decision.primary,...decision.related].map(v=>v.subsectionId)).size!==decision.related.length+1||
      typeof decision.topicRationale!=='string'||decision.topicRationale.trim()!==decision.topicRationale||decision.topicRationale.length<12||decision.topicRationale.length>240||
      /[<>\u0000-\u001f]/u.test(decision.topicRationale))throw Error('Invalid reviewed CSIR topic decision '+id);
   const {n,id:questionId,part,stem,optionText,image,width,height,figureAlt,optionFigures}=candidate.question;
   const question={n,id:questionId,part,stem,optionText,...(image?{image,width,height,figureAlt}:{}),...(optionFigures?{optionFigures}:{})};
   published.push({id,part,primary:decision.primary,related:decision.related,question,grading:candidate.grading,origins:candidate.origins,
    provenance:{topicRationale:decision.topicRationale,reviewStatus:'reviewed'}});
  }
 }
 return {records:published.sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true})),coverage:{
  ...audit.counts, reviewed:checked.size, accepted:published.length, acceptedPartB:published.filter(r=>r.part==='B').length,
  acceptedPartC:published.filter(r=>r.part==='C').length, safetyOmitted,reviewOmitted,
  untagged:audit.candidates.length-checked.size,syllabusRevision:taxonomy.revision,
  scope:'Published practice includes only manually reviewed, official-scored Part B/C items; unreviewed topics and unresolved duplicate variants are excluded.',
 }};
}
const audit=createCsirAudit();
const publishedShards=readdirSync(folder).filter(f=>/^shard-[0-9]{2,4}-reviewed\.json$/u.test(f)).sort();
const bank=assembleCsirPractice(audit,publishedShards.map(f=>[f,load(f)]));
export const csirPracticeRecords=bank.records;
export const csirPracticeCoverage=bank.coverage;
