// Native FDA/SDA paper imports use the shared original-paper reader and mock engine.
// Only complete, rights-cleared source booklets are eligible for public tests.
import {readdirSync,readFileSync} from 'node:fs';
export function validateKarnatakaPaper(p){
 const fail=message=>{throw new Error('Karnataka paper: '+message);};
 if(!p||!/^[-a-z0-9]+$/.test(p.id)||!['KEA','KPSC'].includes(p.exam)||!Number.isInteger(p.year)||!p.subject||!p.session||!p.date||!p.shift||!p.source||!p.sourcePermission||!p.keySource)fail('missing metadata or reproduction permission');
 if(!Number.isInteger(p.duration)||p.duration<=0||!Number.isFinite(p.maxMarks)||p.maxMarks<=0||!Array.isArray(p.parts)||!p.parts.length||!Array.isArray(p.questions)||!p.questions.length)fail('invalid exam scheme');
 const parts=new Map(p.parts.map(x=>[x.id,x]));
 if(parts.size!==p.parts.length||p.parts.some(x=>!/^[-a-zA-Z0-9]+$/.test(x.id)||!x.name||!Number.isInteger(x.count)||x.count<=0||!Number.isInteger(x.limit)||x.limit<1||x.limit>x.count||!Number.isFinite(x.positive)||x.positive<=0||!Number.isFinite(x.negative)||x.negative<0))fail('invalid sections');
 if(p.parts.reduce((n,x)=>n+x.count,0)!==p.questions.length||p.parts.reduce((n,x)=>n+x.limit*x.positive,0)!==p.maxMarks)fail('incomplete paper or marks mismatch');
 const ids=new Set();
 for(const [i,q] of p.questions.entries()){
  if(q.n!==i+1||typeof q.id!=='string'||!q.id||ids.has(q.id)||!parts.has(q.part)||typeof q.stem!=='string'||!q.stem.trim()||!Array.isArray(q.options)||q.options.length!==4||new Set(q.options).size!==4||q.options.some(o=>typeof o!=='string'||!o.trim())||!Array.isArray(q.optionText)||q.optionText.length!==4||q.optionText.some(o=>typeof o!=='string'||!o.trim()))fail('invalid question '+(i+1));
  ids.add(q.id);
  if(p.answerKey){const key=p.answerKey[q.id];if(key!=='dropped'&&key!=='excluded'&&(!Array.isArray(key)||!key.length||key.some(o=>!q.options.includes(o))))fail('invalid key '+q.n);}
 }
 for(const part of p.parts)if(p.questions.filter(q=>q.part===part.id).length!==part.count)fail('section count mismatch');
 if(p.answerKey&&Object.keys(p.answerKey).length!==ids.size)fail('incomplete key');
 if(p.answerKey&&!['official-source-copy','biosins-independent'].includes(p.answerKeyType))fail('missing key provenance');
 return {...p,examFamily:'karnataka-fda-sda',keySourceLabel:p.exam+' answer-key source'};
}
const folder=new URL('./papers/karnataka-fda-sda/',import.meta.url);
let names=[];
try{names=readdirSync(folder).filter(n=>n.endsWith('.json')).sort();}catch(err){if(err.code!=='ENOENT')throw err;}
export const karnatakaPapers=names.map(name=>validateKarnatakaPaper(JSON.parse(readFileSync(new URL(name,folder),'utf8')))).sort((a,b)=>b.year-a.year||b.id.localeCompare(a.id));
if(new Set(karnatakaPapers.map(p=>p.id)).size!==karnatakaPapers.length)throw Error('Duplicate Karnataka paper ID');
