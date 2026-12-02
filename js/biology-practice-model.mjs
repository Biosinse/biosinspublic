
export function filteredQuestions(config,{unit='',section='',subunit=''}={}){
 const found=config.questions.filter(q=>(!unit||q.unit===unit)&&(!section||q.section===section)&&(!subunit||q.subunit===subunit));
 const seen=new Set();
 return found.filter(q=>{const id=q.id.replace(/^\d+-/,'');if(seen.has(id))return false;seen.add(id);return true;});
}
export function chooseQuestions(pool,count,random=Math.random){
 const n=Number(count);if(!Number.isInteger(n)||n<1||n>pool.length)throw Error('Choose a valid available question count.');
 const out=pool.slice();
 for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out.slice(0,n);
}
export function scoreSession(questions,answers){
 let correct=0,wrong=0,skipped=0;
 for(const q of questions){const a=answers[q.id];if(a===undefined||a===null)skipped++;else if(a===q.answer)correct++;else wrong++;}
 return {correct,wrong,skipped,total:questions.length,accuracy:correct+wrong?Math.round(100*correct/(correct+wrong)):0};
}
