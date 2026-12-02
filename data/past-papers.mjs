import {editorialOptions,editorialNotes} from './papers/csir-2026/editorial-solutions.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const base=new URL('./papers/csir-2026/',import.meta.url);
const encoded=Array.from({length:10},(_,i)=>readFileSync(new URL('chunk-'+String(i+1).padStart(2,'0')+'.txt',base),'utf8')).join('');
const bytes=Buffer.from(encoded,'base64');
if(createHash('sha256').update(bytes).digest('hex')!=='a11a76f0f827d9497698c1cb47364c3fc1c5f7b1314b5cb67f08e2e45daa7631')throw Error('CSIR 2026 source integrity mismatch');
const imported=JSON.parse(bytes.toString('utf8'));
const prefix='/assets/papers/csir-2026/';
export const csir2026={
 id:'csir-life-sciences-2026-june-shift-1',exam:'Joint CSIR–UGC NET',subject:'Life Sciences',year:2026,session:'June 2026',date:'17 July 2026',shift:'Shift 1 · 9 AM–12 PM',duration:180,maxMarks:200,
 source:'Original June 2026 response-sheet question artwork supplied for BioSins; candidate data excluded.',
 keySource:'https://csirnet.nta.nic.in/candidate-activity-2026/',
 schemeSource:'https://csirhrdg.res.in/Home/Index/1/InPage/37/26',
 parts:[{id:'A',name:'General Aptitude',count:20,limit:15,positive:2,negative:0.5},{id:'B',name:'Life Sciences',count:50,limit:35,positive:2,negative:0.5},{id:'C',name:'Analytical Life Sciences',count:75,limit:25,positive:4,negative:1}],
 // Use a verified map of question ID → correct option ID(s), or "dropped", when supplied.
 answerKey:Object.fromEntries(imported.map(q=>{const choice=editorialOptions[q.n-1];if(choice===undefined)throw Error('Missing editorial answer '+q.n);return [q.id,choice===null?'excluded':(Array.isArray(choice)?choice:[choice]).map(n=>q.options[n-1])];})),
 answerKeyType:'biosins-independent',
 answerNotes:Object.fromEntries(imported.filter(q=>editorialNotes[q.n]).map(q=>[q.id,editorialNotes[q.n]])),
 questions:imported.map(({n,id,part,options,width,height})=>({n,id,part,options,width,height,image:prefix+String(n).padStart(3,'0')+'.jpg'}))
};
export function originalPaper(exam,paper,year){return exam==='csir-net'&&paper==='life-sciences'&&year===2026?csir2026:null;}
export function paperAssets(){return imported.map(q=>({path:prefix+String(q.n).padStart(3,'0')+'.jpg',bytes:Buffer.from(q.image,'base64')}));}
export function validatePaper(paper){
 if(paper.questions.length!==paper.parts.reduce((s,p)=>s+p.count,0))throw Error('Incorrect paper question total');
 const ids=new Set();
 for(let i=0;i<paper.questions.length;i++){
  const q=paper.questions[i];
  if(q.n!==i+1||ids.has(q.id)||q.options.length!==4||new Set(q.options).size!==4||!paper.parts.some(p=>p.id===q.part))throw Error('Invalid question metadata: '+q.n);
  ids.add(q.id);
 }
 for(const p of paper.parts){if(paper.questions.filter(q=>q.part===p.id).length!==p.count)throw Error('Incorrect part count');}
 if(paper.parts.reduce((s,p)=>s+p.limit*p.positive,0)!==paper.maxMarks)throw Error('Incorrect maximum marks');
 if(paper.answerKey)for(const q of paper.questions){const key=paper.answerKey[q.id];if(key!=='dropped'&&key!=='excluded'&&(!Array.isArray(key)||!key.length||!key.every(x=>q.options.includes(x))))throw Error('Missing or invalid key: '+q.id);}
 return true;
}
validatePaper(csir2026);
