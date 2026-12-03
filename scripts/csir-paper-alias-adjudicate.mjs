import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { createCsirAudit } from '../data/csir-pyp-audit.mjs';

// Ingest only human-verified decisions. Candidate suggestions and their scores are never treated as proof.
const audit=createCsirAudit();
const outstanding=new Set(audit.duplicateReview.map(r=>r.id));
const known=new Set();
const reviewPaths=process.argv.slice(2);
if(!reviewPaths.length)throw Error('Pass one or more manually verified decision files');
const editorialFile=new URL('../data/csir-pyp-review/reviewed-alias-decisions.json',import.meta.url);
const existing=statSync(editorialFile,{throwIfNoEntry:false})?JSON.parse(readFileSync(editorialFile,'utf8')):[];
const byId=new Map(existing.map(r=>[r.aliasId,r]));
for(const path of reviewPaths){
 const input=JSON.parse(readFileSync(path,'utf8'));
 if(!Array.isArray(input))throw Error('Review input must be an array');
 for(const r of input){
  if(known.has(r.aliasId))throw Error('Overlapping alias review ownership: '+r.aliasId);
  known.add(r.aliasId);
  if(!outstanding.has(r.aliasId)&&!byId.has(r.aliasId))throw Error('Not an eligible unresolved booklet slot: '+r.aliasId);
  const aliasContentSha256=audit.managementDigest(r.aliasId);
  if(!aliasContentSha256)throw Error('No exact alias content: '+r.aliasId);
  if(r.decision==='unresolved')continue; // Preserve unavailable rather than presenting a guessed match.
  if(!['alias','distinct'].includes(r.decision)||typeof r.evidence!=='string'||r.evidence.length<12||r.evidence.length>360)
   throw Error('Missing manual paper proof: '+r.aliasId);
  const next={aliasId:r.aliasId,decision:r.decision,evidence:r.evidence,aliasContentSha256};
  if(r.decision==='alias'){
   const canonicalContentSha256=audit.managementDigest(r.canonicalId);
   const p=r.aliasChoiceToCanonical;
   if(!canonicalContentSha256||!Array.isArray(p)||p.length!==4||![1,2,3,4].every(i=>p.includes(i)))
    throw Error('Missing exact source/option order proof: '+r.aliasId);
   Object.assign(next,{canonicalId:r.canonicalId,canonicalContentSha256,aliasChoiceToCanonical:p});
  }
  if(byId.has(r.aliasId)&&JSON.stringify(byId.get(r.aliasId))!==JSON.stringify(next))throw Error('Conflicting manual review: '+r.aliasId);
  byId.set(r.aliasId,next);
 }
}
writeFileSync(editorialFile,JSON.stringify([...byId.values()].sort((a,b)=>a.aliasId.localeCompare(b.aliasId,'en',{numeric:true})),null,2)+'\n');
console.log(`Prepared ${byId.size} manual archive identity decisions. Run the practice-bank suite to verify exact semantic and official grading gates.`);
