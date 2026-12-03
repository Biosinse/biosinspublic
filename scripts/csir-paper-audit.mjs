import { createHash } from 'node:crypto';
import { mkdirSync,writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createCsirAudit } from '../data/csir-pyp-audit.mjs';
const audit=createCsirAudit();
const ordered=[...audit.candidates].sort((a,b)=>{
 const [ay]=a.id.split('/'),[by]=b.id.split('/');
 return Number(by)-Number(ay)||a.id.localeCompare(b.id,'en',{numeric:true});
});
const reviewSource=(r)=>({
 id:r.id,part:r.part,
 origins:r.origins,
 contentSha256:createHash('sha256').update(JSON.stringify([r.question,r.grading])).digest('hex')
});
const result={version:1,scope:'Mechanical audit only; no automated scientific/topic review credit',
 counts:audit.counts,papers:audit.papers,holds:audit.holds,scheduled:audit.scheduled};
console.log(JSON.stringify(result,null,2));
if(process.argv[2]){
 const dir=resolve(process.argv[2]);mkdirSync(dir,{recursive:true});
 const emit=(f,data)=>writeFileSync(resolve(dir,f),JSON.stringify(data,null,2)+'\n');
 emit('report.json',result);
 emit('unresolved-booklet-aliases.json',audit.duplicateReview);
 for(let i=0;i<ordered.length;i+=50){
  const part=ordered.slice(i,i+50);
  const id=String(1+i/50).padStart(2,'0');
  emit(`shard-${id}-refs.json`,part.map(reviewSource));
  emit(`shard-${id}-review-input.json`,part.map(r=>({...reviewSource(r),question:r.question,grading:r.grading})));
 }
}
