export function counts(paper,answers){
 return Object.fromEntries(paper.parts.map(p=>[p.id,paper.questions.filter(q=>q.part===p.id&&!q.withheld&&q.options.includes(answers[q.id])).length]));
}
export function choose(paper,answers,q,index){
 if(q.withheld||!Number.isInteger(index)||index<0||index>=q.options.length)return false;
 const part=paper.parts.find(p=>p.id===q.part);
 if(!q.options.includes(answers[q.id])&&counts(paper,answers)[part.id]>=part.limit)return false;
 answers[q.id]=q.options[index];return true;
}
export function summarise(paper,answers){
 const parts=paper.parts.map(p=>({...p,attempted:0,correct:0,wrong:0,skipped:0,withheld:0,excluded:0,score:0}));
 for(const q of paper.questions){const p=parts.find(p=>p.id===q.part);const selected=answers[q.id];
  if(q.withheld){p.withheld++;continue;}
  if(!q.options.includes(selected)){p.skipped++;continue;}p.attempted++;
  if(!paper.answerKey)continue;
  const key=paper.answerKey[q.id];if(key==='excluded'){p.excluded++;continue;}if(key==='dropped'){p.score+=p.positive;continue;}
  if(key.includes(selected)){p.correct++;p.score+=p.positive;}else{p.wrong++;p.score-=p.negative;}
 }
 return {parts,attempted:parts.reduce((n,p)=>n+p.attempted,0),skipped:parts.reduce((n,p)=>n+p.skipped,0),withheld:parts.reduce((n,p)=>n+p.withheld,0),excluded:parts.reduce((n,p)=>n+p.excluded,0),correct:parts.reduce((n,p)=>n+p.correct,0),wrong:parts.reduce((n,p)=>n+p.wrong,0),score:paper.answerKey?parts.reduce((n,p)=>n+p.score,0):null};
}
export function sanitise(paper,raw){
 if(!raw||raw.id!==paper.id||!Number.isFinite(raw.deadline)||!Number.isFinite(raw.started)||!Number.isInteger(raw.index)||raw.index<0||raw.index>=paper.questions.length)return null;
 const answers={};for(const q of paper.questions){const idx=q.options.indexOf(raw.answers?.[q.id]);if(idx>=0)choose(paper,answers,q,idx);}
 const flags=paper.questions.filter(q=>!q.withheld&&Array.isArray(raw.flags)&&raw.flags.includes(q.id)).map(q=>q.id);
 return {id:paper.id,started:raw.started,deadline:raw.deadline,index:raw.index,answers,flags,submitted:raw.submitted===true,finished:Number.isFinite(raw.finished)?raw.finished:null,...(raw.timingMode==='flexible'?{timingMode:'flexible',pausedRemaining:Number.isFinite(raw.pausedRemaining)?Math.max(0,Math.min(paper.duration*60000,raw.pausedRemaining)):null}: {})};
}
