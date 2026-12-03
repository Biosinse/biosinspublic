export function filterRecords(records,{unit='',section='',subsection='',part='both'}={}){
 const seen=new Set();
 return records.filter(r=>{
  if(!r.id||seen.has(r.id)||r.provenance?.reviewStatus!=='reviewed'||!['B','C'].includes(r.part)||
     !r.grading?.acceptedChoices?.length||(part!=='both'&&r.part!==part))return false;
  if(![r.primary,...(r.related||[])].some(tag=>tag&&(!unit||tag.unitId===unit)&&
      (!section||tag.sectionId===section)&&(!subsection||tag.subsectionId===subsection)))return false;
  seen.add(r.id);return true;
 });
}

export function selectRecords(pool,count,order='shuffle',random=Math.random){
 const n=Number(count), limit=pool.length;
 if(!Number.isInteger(n)||n<1||n>limit)throw new RangeError('Choose a question count within the available range.');
 const selected=pool.slice();
 if(order==='shuffle')for(let i=selected.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));[selected[i],selected[j]]=[selected[j],selected[i]];
 }
 return selected.slice(0,n);
}

export function gradeRecord(record,choice){
 const {acceptedChoices,positive,negative}=record.grading;
 if(![1,2,3,4].includes(choice))return {outcome:'skipped',marks:0};
 if(acceptedChoices.includes(choice))return {outcome:'correct',marks:positive};
 return {outcome:'wrong',marks:-Math.abs(negative)};
}

export function scoreRecords(records,answers){
 const result={total:records.length,correct:0,wrong:0,skipped:0,marks:0,maxMarks:0,accuracy:0};
 for(const record of records){
  const {outcome,marks}=gradeRecord(record,answers.get(record.id));
  result[outcome]++;result.marks+=marks;result.maxMarks+=record.grading.positive;
 }
 const attempted=result.correct+result.wrong;
 result.accuracy=attempted?Math.round(result.correct/attempted*100):0;
 return result;
}
