"use strict";

const bankEl=document.getElementById('embedded-bank');
let BANK=null; try{const raw=(bankEl?.textContent||'').trim(); BANK=raw?JSON.parse(raw):{version:1,leaves:[]};}catch(e){BANK={version:1,leaves:[]};}
let state={bank:BANK, selected:new Set(['A1']), perLeaf:{}, initialLetters:[], mode:'drills', order:'shuffled', countMode:'preset-50', count:50, studiedOnly:false, timingMode:'strict', current:null, resultsFilter:'all', resultsSub:null, sortKey:'leaf', sortDir:1};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function norm(s){return String(s==null?'':s).normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');}
function fmtDur(sec){sec=Math.max(0,Math.round(sec)); const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60; if(h>0) return h+' h '+String(m).padStart(2,'0')+' min '+String(s).padStart(2,'0')+' sec'; return m+' min '+String(s).padStart(2,'0')+' sec';}
function fmtClock(sec){sec=Math.max(0,Math.round(sec)); const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60; return (h>0?String(h).padStart(2,'0')+':':'')+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
function mulberry(seed){let a=seed>>>0; return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shuffleArr(arr,rand){const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a;}
function cleanToken(s){if(!s) return ''; let seg=String(s).split(',')[0]; seg=seg.split('(')[0]; seg=seg.replace(/\s+\d+\s*$/,'').trim(); seg=seg.replace(/[\)\]\};:.]+$/,'').trim(); return seg;}
function firstSlash(s){return String(s||'').split('//')[0].trim();}
function firstComma(s){let seg=String(s||'').split(',')[0]; seg=seg.split('(')[0].trim(); return seg;}
function leafById(id){return state.bank.leaves.find(l=>l.id===id);}
function isPracticeKind(k){return k.startsWith('practice')||k==='delhi';}
function isVocabKind(k){return !isPracticeKind(k);}
// Stored imports share a review only when the original curriculum row matches.
let publishedLeaves = new Map(BANK.leaves.map(leaf => [leaf.id, leaf]));
function setPublishedBank(data){
  BANK=data||{version:1,leaves:[]};
  publishedLeaves=new Map((BANK.leaves||[]).map(leaf=>[leaf.id,leaf]));
  state.bank=BANK;
}
function reviewFor(leaf, row) {
  const review = BANK.reviews?.[leaf.id]?.[row[0]];
  if (!review) return null;
  const original = publishedLeaves.get(leaf.id)?.rows[row[0] - 1];
  if (original === row) return review;
  return original && JSON.stringify(original) === JSON.stringify(row) ? review : null;
}
function reviewedPrompt(leaf, review) {
  if (leaf.kind.startsWith('idiom')) return 'Select the most appropriate meaning of the idiom or phrase.' + '\n' + review.stem;
  if (review.stem.includes('_____')) return 'Select the most appropriate option to complete the expression.' + '\n' + review.stem;
  if (review.answer.includes(' ')) return 'Select the expression that best fits the description.' + '\n' + review.stem;
  const instruction = leaf.kind.startsWith('ows')
    ? 'Select the most appropriate one-word substitution for the given phrase.'
    : 'Select the most appropriate answer.';
  return instruction + '\n' + review.stem;
}
function canonicalAnswer(leaf,row){
  if(!isVocabKind(leaf.kind)) return '';
  const review=reviewFor(leaf,row);
  if(review) return review.answer;
  const target=row[6], meaning=row[7];
  if(leaf.kind==='spell'||leaf.kind==='spell_exam') return target;
  if(leaf.kind==='ows'||leaf.kind==='ows_exam') return target;
  if(leaf.kind==='idiom'||leaf.kind==='idiom_exam') return firstSlash(meaning);
  if(leaf.kind==='syn_common'||leaf.kind==='syn'||leaf.kind==='syn_exam') return cleanToken(meaning);
  if(leaf.kind==='ant'||leaf.kind==='ant_exam') return cleanToken(meaning);
  if(leaf.kind==='hindu') return firstComma(meaning);
  if(leaf.kind==='homonym') return String(meaning||'').trim();
  if(leaf.kind==='phrasal') return String(meaning||'').trim();
  if(leaf.kind==='worddef'||leaf.kind==='worddef_foreign') return String(meaning||'').trim();
  if(leaf.kind==='root') return firstComma(meaning);
  return String(meaning||'').trim();
}
function alternativesSet(leaf,row){
  const set=new Set(); const can=canonicalAnswer(leaf,row); if(can) set.add(norm(can));
  const meaning=row[7]||'';
  if(['syn_common','syn','syn_exam','ant','ant_exam','hindu','root'].includes(leaf.kind)){
    String(meaning).split(',').forEach(seg=>{const c=cleanToken(seg); if(c) set.add(norm(c)); if(leaf.kind==='root'){const t=seg.trim(); if(t) set.add(norm(t));}});
  }
  if(leaf.kind==='idiom'||leaf.kind==='idiom_exam'){ String(meaning).split('//').forEach(seg=>{const t=seg.trim(); if(t) set.add(norm(t));}); }
  return set;
}
function drillPrompt(leaf,row){
  const review=reviewFor(leaf,row);
  if(review) return reviewedPrompt(leaf,review);
  const target=row[6], meaning=row[7], extra=row[10]||'';
  if(leaf.kind==='ows'||leaf.kind==='ows_exam')return 'Select the most appropriate one-word substitution for the given phrase.\n'+cleanQuestionText(meaning,row[5]);
  if(leaf.kind==='idiom'||leaf.kind==='idiom_exam')return 'Select the most appropriate meaning of the given idiom or phrase.\n'+target;
  if(leaf.kind==='syn'||leaf.kind==='syn_exam'||leaf.kind==='syn_common'||leaf.kind==='hindu')return 'Select the most appropriate synonym of the given word.\n'+target;
  if(leaf.kind==='ant'||leaf.kind==='ant_exam')return 'Select the most appropriate antonym of the given word.\n'+target;
  if(leaf.kind==='homonym')return 'Select the correct meaning of the given pair.\n'+target;
  if(leaf.kind==='phrasal')return 'Select the most appropriate meaning of the given phrasal verb.\n'+target;
  if(leaf.kind==='worddef'||leaf.kind==='worddef_foreign')return 'Select the correct definition of the given word.\n'+target+(extra?' ('+extra+')':'');
  if(leaf.kind==='root')return 'Select the correct meaning of the given root word.\n'+target;
  if(leaf.kind==='spell'||leaf.kind==='spell_exam')return 'Recall the spelling of the displayed word.';
  return 'Select the most appropriate answer.\n'+target;
}
function originalQuestion(leaf,row,i){
  const leafId=leaf.id;
  const review=reviewFor(leaf,row);
  const prompt=originalPrompt(leaf,row); const opts=(review?.options ?? row[6]).slice(); const correct=row[7];
      return {qid:'q'+(i+1), leafId, leafCode:leaf.code, leafTitle:leaf.title, kind:leaf.kind, loc:locator(leaf,row), pos:row[0], serial:row[2], exam:'', panel:'', set:row[1], pdf:row[3], printed:row[4], target:'', meaning:'', hindi:'', extra:'', explanation:review?.explanation, prompt, type:'mcq', options:opts, correctIndex:correct, answerText:opts[correct]||'', acceptList:[norm(opts[correct]||'')]};
}
function originalPrompt(leaf,row){
  const q=reviewFor(leaf,row)?.stem ?? row[5];
  if(leaf.kind==='practice_syn') return 'Select the most appropriate synonym of the given word.\n'+q;
  if(leaf.kind==='practice_ant') return 'Select the most appropriate antonym of the given word.\n'+q;
  if(leaf.kind==='practice_ows') return 'Select the most appropriate one-word substitution for the given phrase.\n'+cleanQuestionText(q,row[4]);
  if(leaf.kind==='practice_idiom') return 'Select the most appropriate meaning of the given idiom or phrase.\n'+q;
  if(leaf.kind==='practice_spell') return q;
  if(leaf.kind==='delhi') return q;
  return q;
}
function locator(leaf,row){
  if(isPracticeKind(leaf.kind)){ const set=row[1], sn=row[2]; return leaf.code+' \u2022 Set '+(set||'\u2014')+' \u2022 SN '+sn+' \u2022 PDF '+row[3]+' \u2022 Printed '+row[4]; }
  const serial=row[1], exam=row[2], panel=row[3], pdf=row[4], printed=row[5];
  if(leaf.kind==='root') return leaf.code+' \u2022 Position '+row[0]+' \u2022 PDF '+pdf+' \u2022 Printed '+printed;
  let s=leaf.code+' \u2022 SN '+(serial||'\u2014');
  if(exam) s+=' \u2022 '+exam;
  if(panel) s+=' \u2022 Panel '+panel;
  s+=' \u2022 PDF '+pdf+' \u2022 Printed '+printed; return s;
}
function perLeafCfg(id){ if(!state.perLeaf[id]) state.perLeaf[id]={from:null,to:null,exam:'ALL',panel:'ALL',set:'ALL',minFreq:null}; return state.perLeaf[id]; }

const qualityHold = new Set(['A1:4','A1:22','A1:23','A1:34','A1:60','A1:68','A1:78','A1:552','A1:553','A1:556','A1:762','A1:765','A1:766']);
const editorialRepairs=[{"n":304,"old":"Cobweb","meaning":"A spider’s home","page":"23","v":["Cobweb","A web spun by a spider."]},{"n":310,"old":"Coffle","meaning":"A collection of slaves","page":"23","v":["Coffle","A group of enslaved people or animals tied together in a line."]},{"n":312,"old":"Colleague","meaning":"A person that one work with at the same place, in a profession or a business","page":"24","v":["Colleague","A person with whom one works."]},{"n":316,"old":"Commission","meaning":"Money given to agent on sales","page":"24","v":["Commission","A payment made to an agent, typically a percentage of sales."]},{"n":317,"old":"Compassion","meaning":"To have a strong feeling of sympathy with a desire to help.","page":"24","v":["Compassion","Sympathetic concern for the suffering of others, with a desire to help."]},{"n":334,"old":"Conflagrant","meaning":"Combustibles — flammable","page":"24","v":["Conflagrant","Burning fiercely; on fire."]},{"n":340,"old":"Connoisseur","meaning":"Aman who knows a lot about things like food, music and art","page":"25","v":["Connoisseur","A person with expert knowledge or judgement in art, food, music or a similar field."]},{"n":342,"old":"Conscientious","meaning":"One who does one’s work thoroughly and seriously","page":"25","v":["Conscientious","Wishing to do one's work thoroughly and carefully."]},{"n":343,"old":"Conservation","meaning":"A careful preservation and protection of wildlife is the need of the hour.","page":"25","v":["Conservation","The protection and careful preservation of natural resources or wildlife."]},{"n":353,"old":"Contented","meaning":"Someone who is satisfied with life is general","page":"25","v":["Contented","Satisfied with one's circumstances in life."]},{"n":355,"old":"Contingency","meaning":"An event that may / may not happen","page":"25","v":["Contingency","A possible future event or circumstance that cannot be predicted with certainty."]},{"n":361,"old":"Corroborate","meaning":"To confirm with the help of evidence i","page":"25","v":["Corroborate","To confirm a statement with supporting evidence."]},{"n":362,"old":"Cortege","meaning":"A funeral procession 16","page":"25","v":["Cortege","A funeral procession."]},{"n":369,"old":"Credulous","meaning":"A person who readily believes others easily","page":"26","v":["Credulous","Too ready to believe things without sufficient evidence."]},{"n":374,"old":"Critic","meaning":"One who finds nothing good in anything","page":"26","v":["Critic","A person who expresses an unfavourable opinion or judges the merits of something."]},{"n":383,"old":"Culture","meaning":"All the arts, beliefs and social institutions etc. Characteristic of a race","page":"26","v":["Culture","The arts, customs, beliefs and social institutions characteristic of a society."]},{"n":393,"old":"Cytology","meaning":"Dealing with cells","page":"27","v":["Cytology","The scientific study of cells."]},{"n":400,"old":"Deficiency","meaning":"A shortage of vitamins, minerals, etc. Needed for good health","page":"27","v":["Deficiency","A shortage of a substance necessary for health."]},{"n":410,"old":"Den","meaning":"A lions’ home","page":"27","v":["Den","The lair or resting place of a wild animal, such as a lion."]},{"n":414,"old":"Deponent","meaning":"Person who gives written testimony for use ina law court","page":"27","v":["Deponent","A person who gives sworn testimony, especially in writing."]},{"n":425,"old":"Destitute","meaning":"A person without money, food and other things necessary for life","page":"28","v":["Destitute","Without the basic necessities of life, such as money, food or shelter."]},{"n":444,"old":"Disaster Discus","meaning":"An act that has disastrous consequences","page":"28","v":["Disaster","An event that causes great damage or suffering.","आपदा"]},{"n":445,"old":"Disenfranchisem","meaning":"A heavy round plate of metal thrown by an athlete","page":"28","v":["Discus","A heavy, round plate thrown by an athlete in a sporting event.","चक्का"]},{"n":446,"old":"ent Disgraceful","meaning":"The state of being deprived of a right or privilege, especially the right to vote.","page":"28","v":["Disenfranchisement","The state of being deprived of a right or privilege, especially the right to vote.","मताधिकार से वंचित करना"]},{"n":447,"old":"[unreadable or unlocated]","meaning":"An act that makes feel morally bad or ashamed. 19","page":"28","v":["Disgraceful","Deserving or causing shame.","शर्मनाक"]},{"n":465,"old":"Drove","meaning":"A herd or flock of animals being driven ina body","page":"29","v":["Drove","A herd or flock of animals being driven together."]},{"n":473,"old":"Dyslexia","meaning":"A disorder that involve difficulty in reading, interpret words","page":"29","v":["Dyslexia","A learning difficulty that primarily affects accurate and fluent reading and spelling."]},{"n":474,"old":"Eavesdropper","meaning":"One who listens Secretly to private conversation","page":"29","v":["Eavesdropper","A person who secretly listens to a private conversation."]},{"n":478,"old":"Ecology","meaning":"Study of the interaction of people with their environment","page":"30","v":["Ecology","The study of the relationships between organisms and their environment."]},{"n":490,"old":"Elegy","meaning":"A poem that express lament for the dead","page":"30","v":["Elegy","A poem expressing sorrow for the dead."]},{"n":492,"old":"Elocution","meaning":"The art of effective Speaking // Public oratory skills","page":"30","v":["Elocution","The art of clear and effective public speaking."]},{"n":499,"old":"Embed","meaning":"Fix an object firmly and deeply ina surrounding mass","page":"30","v":["Embed","To fix an object firmly and deeply in a surrounding mass."]}];
function cleanQuestionText(s,page){let t=String(s??'').replace(/\bina\b/g,'in a').replace(/\bAman\b/g,'A man').replace(/\bAword\b/g,'A word').replace(/\bAstory\b/g,'A story').replace(/\bAcluster\b/g,'A cluster').replace(/\bAcopy\b/g,'A copy').replace(/\bAmass\b/g,'A mass').replace(/\bAsong\b/g,'A song');if(page&&/^\d+$/.test(String(page)))t=t.replace(new RegExp('\\s+'+page+'\\s*$'),'');return t.trim();}
function repairLegacyBank(bank){
  const leaf=bank?.leaves?.find(l=>l.id==='A1');if(!leaf)return bank;
  for(const p of editorialRepairs){const row=leaf.rows.find(r=>r[0]===p.n&&String(r[1])===String(p.n)&&String(r[4])===String(p.page)&&r[6]===p.old&&r[7]===p.meaning);if(!row)continue;row[6]=p.v[0];row[7]=p.v[1];if(p.v[2])row[8]=p.v[2];row[11]=1;row[12]='Editorial OCR/wording correction';}
  for(const row of leaf.rows)row[7]=cleanQuestionText(row[7],row[5]);return bank;
}
function rowEligible(leaf,r){
  const review=reviewFor(leaf,r);
  if(review) return !review.quarantine;
  if(qualityHold.has(leaf.id+':'+r[0])) return false;
  if(isPracticeKind(leaf.kind)) return r[8]===1 && Array.isArray(r[6]) && r[6].length===4 && Number.isInteger(r[7]) && r[7]>=0 && r[7]<r[6].length && r[6].every(x=>norm(x)) && new Set(r[6].map(norm)).size===r[6].length && !!norm(r[5]);
  return r[11]===1 && !!norm(r[6]) && !!norm(canonicalAnswer(leaf,r)) && !/\[(?:unreadable|unlocated)/i.test(String(r[6])+' '+String(canonicalAnswer(leaf,r)));
}
function canRecall(leaf){ return ['ows','ows_exam','syn','syn_exam','syn_common','ant','ant_exam'].includes(leaf.kind); }
function usablePool(leaf,rows){
  if(isPracticeKind(leaf.kind)||leaf.kind==='spell'||leaf.kind==='spell_exam'||canRecall(leaf)) return rows;
  const candidateRows=state.studiedOnly?rows:leaf.rows.filter(r=>rowEligible(leaf,r));
  const distinct=new Set(candidateRows.map(r=>norm(canonicalAnswer(leaf,r))));
  if(distinct.size<4)return rows.filter(row=>reviewFor(leaf,row));
  return rows.filter(r=>{if(reviewFor(leaf,r))return true;const al=alternativesSet(leaf,r);let n=0;for(const x of distinct){if(!al.has(x)&&++n>=3)return true;}return false;});
}

function startsWithBookLetter(leaf,row,letter){
  // For substitutions the restored headword can correct the OCR of the book entry.
  const headword=leaf.kind.startsWith('ows') ? (reviewFor(leaf,row)?.answer ?? row[6]) : row[6];
  const first=String(headword ?? '').normalize('NFKD').trimStart().match(/^[\p{P}\p{Z}]*([A-Za-z])/u);
  return first?.[1].toUpperCase()===letter;
}
function selectedLetters(scope){
  const values=Array.isArray(scope?.initialLetters)?scope.initialLetters:[scope?.initialLetter];
  return [...new Set(values.filter(v=>typeof v==='string'&&/^[A-Z]$/.test(v)))].sort();
}
function letterLabel(scope){
  const letters=selectedLetters(scope);
  return letters.length===0?'A–Z':letters.length===1?'Letter '+letters[0]:'Letters '+letters.join(', ');
}
function letterSuffix(scope){
  return selectedLetters(scope).length?' · '+esc(letterLabel(scope)):'';
}
function toggleBookLetter(letter){
  const letters=selectedLetters(state);
  state.initialLetters=letter===''?[]:letters.includes(letter)?letters.filter(v=>v!==letter):[...letters,letter].sort();
  if(state.initialLetters.length===26)state.initialLetters=[];
}
function filteredPool(leaf, mode){
  const cfg=perLeafCfg(leaf.id); const out=[];
  const isVocab=isVocabKind(leaf.kind);
  const bounds=[cfg.from,cfg.to,cfg.minFreq].filter(value=>value!==null && value!==undefined && value!=='');
  if(bounds.some(value=>!Number.isSafeInteger(Number(value)) || Number(value)<1) ||
     (cfg.from!=null && cfg.to!=null && Number(cfg.from)>Number(cfg.to))) return out;
  if(mode==='drills' && !isVocab) return out;
  if(mode==='original' && isVocab) return out;
  for(const row of leaf.rows){
    const eligible = rowEligible(leaf,row);
    if(!eligible) continue;
    if(isVocab){
      if(state.initialLetters.length && !state.initialLetters.some(letter=>startsWithBookLetter(leaf,row,letter))) continue;
      const serial=row[1], exam=row[2], panel=row[3], freq=row[9];
      if(cfg.minFreq!=null && cfg.minFreq!==''){
        const mf=Number(cfg.minFreq); if(freq==null || freq<mf) continue;
      }
      if(cfg.exam && cfg.exam!=='ALL' && exam!==cfg.exam) continue;
      if(cfg.panel && cfg.panel!=='ALL' && String(panel)!==String(cfg.panel)) continue;
      let key=null;
      if(leaf.kind==='root') key=row[0];
      else { const n=parseInt(String(serial),10); key=isNaN(n)?null:n; }
      if(cfg.from!=null && cfg.from!=='' && (key==null || key<Number(cfg.from))) continue;
      if(cfg.to!=null && cfg.to!=='' && (key==null || key>Number(cfg.to))) continue;
      out.push(row);
    } else {
      const set=row[1], sn=row[2];
      if(cfg.set && cfg.set!=='ALL' && String(set)!==String(cfg.set)) continue;
      const key=parseInt(String(sn),10);
      if(cfg.from!=null && cfg.from!=='' && (isNaN(key)||key<Number(cfg.from))) continue;
      if(cfg.to!=null && cfg.to!=='' && (isNaN(key)||key>Number(cfg.to))) continue;
      out.push(row);
    }
  }
  return out;
}
function dedupKey(leaf,row,mode){
  if(mode==='drills') return norm(drillPrompt(leaf,row))+'||'+norm(canonicalAnswer(leaf,row));
  const q=originalPrompt(leaf,row); const opts=reviewFor(leaf,row)?.options ?? row[6]; return norm(q)+'||'+opts.map(o=>norm(o)).join('||')+'||'+row[7];
}
function combinedPool(){
  const groups=[]; const seen=new Set(); let dups=0;
  for(const leaf of state.bank.leaves){ if(!state.selected.has(leaf.id)) continue; const pool=usablePool(leaf,filteredPool(leaf, state.mode)); const kept=[];
    for(const row of pool){ const k=dedupKey(leaf,row,state.mode); if(seen.has(k)){dups++; continue;} seen.add(k); kept.push(row); }
    if(kept.length) groups.push({leaf, rows:kept});
  }
  return {groups, total:groups.reduce((a,g)=>a+g.rows.length,0), dups};
}
function allocationFor(requested, groups){
  const total=groups.reduce((a,g)=>a+g.rows.length,0); if(total===0) return {alloc:[], total};
  const raw=groups.map(g=>({leaf:g.leaf, count:g.rows.length, exact:requested*g.rows.length/total, floor:Math.floor(requested*g.rows.length/total)}));
  let sum=raw.reduce((a,r)=>a+r.floor,0); let rem=requested-sum;
  const order=raw.map((r,i)=>({i, frac:r.exact-r.floor})).sort((a,b)=>b.frac-a.frac || a.i-b.i);
  for(const o of order){ if(rem<=0) break; if(raw[o.i].floor < raw[o.i].count){ raw[o.i].floor++; rem--; } }
  // if still rem due to caps, distribute to any with capacity
  for(let i=0;i<raw.length && rem>0;i++){ if(raw[i].floor < raw[i].count){ raw[i].floor++; rem--; } }
  return {alloc:raw.map(r=>({leaf:r.leaf, count:r.count, take:r.floor})), total};
}
function buildQuestions(){
  const {groups,total,dups}=combinedPool();
  const warnings=[];
  if(dups>0) warnings.push(dups+' duplicate question(s) removed from this mixed mock (same target and answer).');
  let requested;
  if(state.countMode==='all') requested=total;
  else requested=Number(state.count)||0;
  if(total===0) return {questions:[], total, requested:0, warnings:[...warnings,'No questions available for '+state.mode+'.'], allocation:[]};
  if(!Number.isInteger(requested)||requested<=0) return {questions:[], total, requested, warnings:[...warnings,'Choose a question count.'], allocation:[]};
  if(requested>total) return {questions:[], total, requested, warnings:[...warnings,'Only '+total+' question(s) available in this scope. Use \u201CUse all\u201D or reduce the count.'], allocation:[]};
  const {alloc}=allocationFor(requested, groups);
  const seed=(Date.now()%2147483647)+Math.floor(Math.random()*100000);
  const rand=mulberry(seed);
  const picked=[];
  for(const a of alloc){
    const g=groups.find(x=>x.leaf.id===a.leaf.id); if(!g) continue;
    let pool=g.rows.slice();
    if(state.order==='shuffled') pool=shuffleArr(pool, rand);
    picked.push(...pool.slice(0,a.take).map(r=>({leafId:a.leaf.id, row:r})));
  }
  let finalPicked=picked;
  if(state.order==='shuffled') finalPicked=shuffleArr(picked, rand);
  const questions=[]; const qWarnings=[];
  const optionPools = new Map();
  function optionsFor(leaf) {
    if (!optionPools.has(leaf.id)) {
      const rows = state.studiedOnly ? filteredPool(leaf, state.mode) : leaf.rows.filter(row => rowEligible(leaf, row));
      const unique = new Map();
      for (const row of rows) {
        const answer = canonicalAnswer(leaf, row);
        unique.set(norm(answer), answer);
      }
      optionPools.set(leaf.id, { list: [...unique.values()], keys: unique });
    }
    return optionPools.get(leaf.id);
  }
  for(let i=0;i<finalPicked.length;i++){
    const {leafId,row}=finalPicked[i]; const leaf=leafById(leafId);
    const review = reviewFor(leaf, row);
    if (review && state.mode === 'drills') {
      const inRange = !state.studiedOnly || review.distractors.every(word => optionsFor(leaf).keys.has(norm(word)));
      const options = inRange ? shuffleArr([review.answer, ...review.distractors], rand) : null;
      const prompt = reviewedPrompt(leaf, review);
      questions.push({
        qid: 'q'+(i+1), leafId, leafCode: leaf.code, leafTitle: leaf.title, kind: leaf.kind,
        loc: locator(leaf,row), pos: row[0], serial: row[1], exam: row[2], panel: row[3], set: '',
        pdf: row[4], printed: row[5], target: leaf.kind.startsWith('idiom') ? review.stem : review.answer,
        meaning: leaf.kind.startsWith('idiom') ? review.answer : review.stem, explanation: review.explanation,
        origin: 'authored-practice', prompt: options ? prompt : prompt.replace('Select','Enter'),
        type: options ? 'mcq' : 'recall', options, correctIndex: options ? options.indexOf(review.answer) : -1,
        answerText: review.answer, acceptList: [norm(review.answer)]
      });
      continue;
    }
    if(state.mode==='original'){
      questions.push(originalQuestion(leaf,row,i));
    } else {
      if(leaf.kind==='spell'||leaf.kind==='spell_exam'){
        questions.push({qid:'q'+(i+1), leafId, leafCode:leaf.code, leafTitle:leaf.title, kind:leaf.kind, loc:locator(leaf,row), pos:row[0], serial:row[1], exam:row[2], panel:row[3], set:'', pdf:row[4], printed:row[5], target:row[6], meaning:row[7], hindi:row[8], extra:row[10], prompt:drillPrompt(leaf,row), type:'recall', options:null, correctIndex:-1, answerText:row[6], acceptList:[norm(row[6])]});
      } else {
        const alt=alternativesSet(leaf,row);
        const can=canonicalAnswer(leaf,row);
        const pool=optionsFor(leaf).list;
        const cands=[];
        // Partial sampling avoids allocating a shuffled copy of the entire subsection for every question.
        const used=new Set(alt);
        const add=word=>{const key=norm(word); if(!used.has(key)){used.add(key); cands.push(word);}};
        for(let attempt=0;attempt<16 && pool.length && cands.length<3;attempt++) add(pool[Math.floor(rand()*pool.length)]);
        if(cands.length<3) for(const word of pool){add(word); if(cands.length===3) break;}
        if(cands.length<3){
          if(['ows','ows_exam','syn','syn_exam','syn_common','ant','ant_exam'].includes(leaf.kind)){
            // recall fallback
            questions.push({qid:'q'+(i+1), leafId, leafCode:leaf.code, leafTitle:leaf.title, kind:leaf.kind, loc:locator(leaf,row), pos:row[0], serial:row[1], exam:row[2], panel:row[3], set:'', pdf:row[4], printed:row[5], target:row[6], meaning:row[7], hindi:row[8], extra:row[10], prompt:drillPrompt(leaf,row).replace('Select the most appropriate','Enter the most appropriate'), type:'recall', options:null, correctIndex:-1, answerText:can, acceptList:[...alt]});
            qWarnings.push('Narrow range in '+leaf.code+': using typed recall for this question because fewer than 3 distinct distractors were available.');
          } else {
            qWarnings.push('Skipped a question in '+leaf.code+' (fewer than 3 distinct distractors in the selected range). Expand the range or turn off \u201CStudied entries only\u201D.');
            continue;
          }
        } else {
          const distractors=cands;
          const opts=shuffleArr([can, ...distractors], rand); const correct=opts.findIndex(o=>norm(o)===norm(can));
          questions.push({qid:'q'+(i+1), leafId, leafCode:leaf.code, leafTitle:leaf.title, kind:leaf.kind, loc:locator(leaf,row), pos:row[0], serial:row[1], exam:row[2], panel:row[3], set:'', pdf:row[4], printed:row[5], target:row[6], meaning:row[7], hindi:row[8], extra:row[10], prompt:drillPrompt(leaf,row), type:'mcq', options:opts, correctIndex:correct, answerText:can, acceptList:[...alt]});
        }
      }
    }
  }
  const allWarnings=[...warnings, ...[...new Set(qWarnings)]];
  return {questions, total, requested, warnings:allWarnings, allocation:alloc, seed};
}

// ---------- Storage ----------
const LS_KEYS={bank:'kk.bank.v1', attempts:'kk.attempts.v1', inprog:'kk.inprog.v1'};
let idbDb=null;
function idbOpen(){ return new Promise(res=>{ let done=false; const finish=(v)=>{ if(done) return; done=true; res(v); }; const t=setTimeout(()=>finish(false), 1200); try{ if(typeof indexedDB==='undefined'){ clearTimeout(t); finish(false); return; } const r=indexedDB.open('kaalaKitabDB',1); r.onupgradeneeded=()=>{ try{ const db=r.result; if(!db.objectStoreNames.contains('kv')) db.createObjectStore('kv'); if(!db.objectStoreNames.contains('attempts')) db.createObjectStore('attempts',{keyPath:'id'}); }catch(e){} }; r.onsuccess=()=>{ clearTimeout(t); idbDb=r.result; finish(true); }; r.onerror=()=>{ clearTimeout(t); finish(false); }; r.onblocked=()=>{ clearTimeout(t); finish(false); }; }catch(e){ clearTimeout(t); finish(false); } });}
function idbGet(store,key){ return new Promise(res=>{ let done=false; const finish=(v)=>{ if(done) return; done=true; res(v); }; const t=setTimeout(()=>finish(null), 1000); try{ if(!idbDb){ clearTimeout(t); finish(null); return; } const tx=idbDb.transaction([store],'readonly'); const st=tx.objectStore(store); const rq=st.get(key); rq.onsuccess=()=>{ clearTimeout(t); finish(rq.result==null?null:rq.result); }; rq.onerror=()=>{ clearTimeout(t); finish(null); }; }catch(e){ clearTimeout(t); finish(null); } });}
function idbPut(store,key,val){ return new Promise(res=>{ let done=false; const finish=(v)=>{ if(done) return; done=true; res(v); }; const t=setTimeout(()=>finish(false), 1000); try{ if(!idbDb){ clearTimeout(t); finish(false); return; } const tx=idbDb.transaction([store],'readwrite'); const st=tx.objectStore(store); if(store==='attempts'){ st.put(val);} else { st.put(val,key);} tx.oncomplete=()=>{ clearTimeout(t); finish(true); }; tx.onerror=()=>{ clearTimeout(t); finish(false); }; tx.onabort=()=>{ clearTimeout(t); finish(false); }; }catch(e){ clearTimeout(t); finish(false); } });}
function idbAll(store){ return new Promise(res=>{ let done=false; const finish=(v)=>{ if(done) return; done=true; res(v); }; const t=setTimeout(()=>finish([]), 1000); try{ if(!idbDb){ clearTimeout(t); finish([]); return; } const tx=idbDb.transaction([store],'readonly'); const st=tx.objectStore(store); const rq=st.getAll(); rq.onsuccess=()=>{ clearTimeout(t); finish(rq.result||[]); }; rq.onerror=()=>{ clearTimeout(t); finish([]); }; }catch(e){ clearTimeout(t); finish([]); } });}
function idbDel(store,key){ return new Promise(res=>{ let done=false; const finish=(v)=>{ if(done) return; done=true; res(v); }; const t=setTimeout(()=>finish(false), 1000); try{ if(!idbDb){ clearTimeout(t); finish(false); return; } const tx=idbDb.transaction([store],'readwrite'); tx.objectStore(store).delete(key); tx.oncomplete=()=>{ clearTimeout(t); finish(true); }; tx.onerror=()=>{ clearTimeout(t); finish(false); }; }catch(e){ clearTimeout(t); finish(false); } });}
async function storageGet(key, fallback){
  const v=await idbGet('kv',key); if(v!=null) return v;
  try{ const raw=localStorage.getItem(LS_KEYS[key]||key); if(raw) return JSON.parse(raw);}catch(e){}
  return fallback;
}
async function storageSet(key,val){
  const ok=await idbPut('kv',key,val); if(ok)return true;try{localStorage.setItem(LS_KEYS[key]||key, JSON.stringify(val));return true;}catch(e){return false;}
}
const sessionAttempts=new Map();
async function loadAttempts(){const map=new Map();try{const a=JSON.parse(localStorage.getItem(LS_KEYS.attempts)||'[]');if(Array.isArray(a))for(const x of a)map.set(x.id,x);}catch(e){} for(const x of await idbAll('attempts'))map.set(x.id,x);for(const x of sessionAttempts.values())map.set(x.id,x);return [...map.values()];}
async function saveAttempt(att){att.saved=true;const ok=await idbPut('attempts',att.id,att);att.saved=ok;if(!ok){try{const cur=await loadAttempts();const map=new Map(cur.map(a=>[a.id,a]));att.saved=true;map.set(att.id,att);localStorage.setItem(LS_KEYS.attempts,JSON.stringify([...map.values()]));}catch(e){att.saved=false;}}sessionAttempts.set(att.id,att);return att.saved;}
let progressQueue=Promise.resolve(), sessionDraft, storageWarningShown=false;
async function saveInProgress(att){
  const snapshot=att?{...att,answers:Object.fromEntries(Object.entries(att.answers).map(([id,a])=>[id,{...a}]))}:null;
  sessionDraft=snapshot;
  progressQueue=progressQueue.catch(()=>{}).then(async()=>{
    if(snapshot!==sessionDraft)return;
    if(!snapshot){
      await idbDel('kv','inprog');
      try{localStorage.removeItem(LS_KEYS.inprog);}catch{}
      return;
    }
    const ok=await storageSet('inprog',snapshot);
    if(!ok && !storageWarningShown){
      storageWarningShown=true;
      alert('Device storage is unavailable. You can continue in this tab. Closing or refreshing it will lose this unfinished test.');
    }
  });
  return progressQueue;
}
async function loadInProgress(){
  await progressQueue.catch(()=>{});
  return sessionDraft===undefined?await storageGet('inprog',null):sessionDraft;
}
function uid(){ return (crypto.randomUUID?crypto.randomUUID():'id-'+Date.now()+'-'+Math.floor(Math.random()*1e9)); }
// ---------- Builder ----------

/* Original BioSins illustrations and icons, authored for this site. No external assets. */
const studioArt={"book":"<svg class=\"studio-art book-art\" viewBox=\"0 0 320 198\" width=\"320\" height=\"198\" aria-hidden=\"true\" focusable=\"false\">\n<ellipse cx=\"163\" cy=\"98\" rx=\"116\" ry=\"83\" fill=\"#e8efe1\"/><ellipse cx=\"163\" cy=\"168\" rx=\"106\" ry=\"8\" fill=\"#d0ddcc\"/>\n<path d=\"M45 151c22-37 17-62-5-78M50 123c-19-5-27-18-27-34 17 3 27 15 27 34M53 102c4-20 14-33 29-38 1 18-8 34-29 38M271 156c-18-18-17-42-2-65M269 130c14-7 20-18 21-31-14 5-21 17-21 31M267 117c-14-5-23-18-23-31 15 5 22 16 23 31\" stroke=\"#799478\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/>\n<path d=\"M67 77q49-18 96 9 47-27 96-9v79q-48-17-96 7-48-24-96-7z\" fill=\"#315b47\" stroke=\"#173e32\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<path d=\"M75 67q45-12 88 14v75q-43-24-88-12z\" fill=\"#fffcf3\" stroke=\"#315b47\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M163 81q43-26 88-14v77q-45-12-88 12z\" fill=\"#f7f3e5\" stroke=\"#315b47\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path d=\"M163 81v75M88 99q32-5 61 8M88 111q32-5 61 8M88 123q28-4 51 4M177 99q30-13 61-8M177 111q30-13 61-8M177 123q25-10 46-7\" stroke=\"#95a793\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"/>\n<path d=\"M224 67v37l-7-5-7 9V70\" fill=\"#ce9b57\" stroke=\"#a8793f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n<g transform=\"translate(96 19) rotate(-10 24 24)\"><rect width=\"48\" height=\"48\" rx=\"10\" fill=\"#fdfaf0\" stroke=\"#8ca386\" stroke-width=\"1.5\"/><text x=\"24\" y=\"33\" font-size=\"31\" font-family=\"Georgia,serif\" text-anchor=\"middle\" fill=\"#315b47\">A</text></g>\n<g transform=\"translate(157 10) rotate(8 24 24)\"><rect width=\"48\" height=\"48\" rx=\"10\" fill=\"#315b47\"/><text x=\"24\" y=\"33\" font-size=\"31\" font-family=\"Georgia,serif\" text-anchor=\"middle\" fill=\"#fff9e9\">B</text></g>\n<path d=\"M230 35v14M223 42h14M66 33v10M61 38h10\" stroke=\"#b88b4c\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"57\" cy=\"58\" r=\"2.8\" fill=\"#ce9b57\"/><circle cx=\"249\" cy=\"53\" r=\"2.5\" fill=\"#ce9b57\"/></svg>","history":"<svg class=\"studio-art history-art\" viewBox=\"0 0 248 174\" width=\"248\" height=\"174\" aria-hidden=\"true\" focusable=\"false\">\n<ellipse cx=\"124\" cy=\"89\" rx=\"90\" ry=\"76\" fill=\"#e8efe1\"/><ellipse cx=\"123\" cy=\"152\" rx=\"77\" ry=\"7\" fill=\"#d0ddcc\"/>\n<g transform=\"rotate(-9 104 90)\"><rect x=\"67\" y=\"29\" width=\"80\" height=\"116\" rx=\"9\" fill=\"#d4e2ce\" stroke=\"#759277\" stroke-width=\"2\"/></g>\n<rect x=\"83\" y=\"23\" width=\"92\" height=\"123\" rx=\"10\" fill=\"#fffcf3\" stroke=\"#315b47\" stroke-width=\"2\"/><rect x=\"111\" y=\"17\" width=\"36\" height=\"15\" rx=\"5\" fill=\"#315b47\"/>\n<path d=\"M101 50h55M101 60h33\" stroke=\"#98aa94\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M103 116h51M103 116V79\" stroke=\"#b3c0ad\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\"/>\n<rect x=\"108\" y=\"100\" width=\"10\" height=\"16\" rx=\"2\" fill=\"#a1b498\"/><rect x=\"125\" y=\"89\" width=\"10\" height=\"27\" rx=\"2\" fill=\"#789878\"/><rect x=\"142\" y=\"76\" width=\"10\" height=\"40\" rx=\"2\" fill=\"#315b47\"/>\n<path d=\"M109 89l18-10 20-13M140 66h7v7\" stroke=\"#bc8d4e\" stroke-width=\"2.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n<circle cx=\"179\" cy=\"124\" r=\"20\" fill=\"#315b47\" stroke=\"#fffcf3\" stroke-width=\"3\"/><path d=\"m170 124 6 6 12-13\" stroke=\"#fff9e9\" stroke-width=\"2.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n<path d=\"M49 71v14M42 78h14M194 39v10M189 44h10\" stroke=\"#bc8d4e\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>"};
const studioIconPaths={"A":"<path d=\"M3 5h7a3 3 0 0 1 3 3v13a4 4 0 0 0-4-3H3zM21 5h-5a3 3 0 0 0-3 3v13a4 4 0 0 1 4-3h4z\"/>","B":"<path d=\"M4 5h16v11H10l-6 4z\"/><path d=\"M8 9h3v3H8zM15 9h2v3h-2z\"/>","C":"<path d=\"M4 8h16m-4-4 4 4-4 4M20 16H4m4-4-4 4 4 4\"/>","D":"<path d=\"m4 16 5-12 5 12M6 12h6m3 5 2 2 4-5\"/>","E":"<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M8 8h8M8 12h3m3 0h2m-8 4h8\"/>","F":"<path d=\"m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z\"/>","G":"<path d=\"M12 5v6m-7 8v-5h14v5M12 14v5\"/><circle cx=\"12\" cy=\"4\" r=\"2\"/><circle cx=\"5\" cy=\"20\" r=\"2\"/><circle cx=\"12\" cy=\"20\" r=\"2\"/><circle cx=\"19\" cy=\"20\" r=\"2\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7v5l3 2\"/>","left":"<path d=\"M19 12H5m6-6-6 6 6 6\"/>","right":"<path d=\"M5 12h14m-6-6 6 6-6 6\"/>","clear":"<path d=\"m4 13 9-9 7 7-9 9H8l-4-4zM10 7l7 7m-6 6h10\"/>","mark":"<path d=\"M6 4h12v17l-6-4-6 4z\"/>","save":"<path d=\"M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-6h8v6\"/>","submit":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 3 3 5-6\"/>"};
function studioIcon(key){return '<svg class="studio-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(studioIconPaths[key]||'')+'</svg>';}

let builderSearch = '';
const selections = {drills: new Set(['A1']), original: new Set(['A4'])};
const expandedRanges = new Set();
const groupsOpen = new Map();
const sectionNames = {A:'One-word substitutions',B:'Idioms and phrases',C:'Synonyms and antonyms',D:'Spelling',E:'Newspaper vocabulary',F:'Special words',G:'Prefixes, suffixes and roots'};
const scopeMetadata = new WeakMap();
function metadata(leaf) {
  if (!scopeMetadata.has(leaf)) {
    const original = isPracticeKind(leaf.kind);
    const serialIndex = original ? 2 : leaf.kind==='root' ? 0 : 1;
    const values = index => [...new Set(leaf.rows.map(r=>String(r[index]??'')).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
    scopeMetadata.set(leaf, {
      max:leaf.rows.reduce((n,r)=>Math.max(n,parseInt(r[serialIndex],10)||0),0),
      exams:original?[]:values(2), panels:original?[]:values(3), sets:original?values(1):[],
      freq:!original && leaf.rows.some(r=>r[9]!=null)
    });
  }
  return scopeMetadata.get(leaf);
}
function shortTitle(leaf) {
  return leaf.title.replace(/^[A-G]?\d*[a-z-]*\.\s+/i,'').replace(/\s*\(till February 2023\)/i,'')
    .replace(/\s+asked in (recent )?SSC exams/i,'').replace(/\s*\(by TCS\)/i,'');
}
function visibleLeaves() {
  const query=builderSearch.trim().toLowerCase();
  return state.bank.leaves.filter(leaf=>isPracticeKind(leaf.kind)===(state.mode==='original') &&
    [leaf.code,leaf.title,leaf.part,sectionNames[leaf.id[0]]].join(' ').toLowerCase().includes(query));
}
function renderBuilder() {
  const view=document.getElementById('view-builder');
  view.innerHTML=`<div class="builder-intro"><div class="builder-copy"><h2>Master Your Vocabulary</h2><div class="builder-scoring"><span><strong>20s</strong> per question</span><span><strong>+2</strong> correct</span><span><strong>−0.5</strong> incorrect</span></div></div><div class="builder-art">${studioArt.book}</div></div>
    <div class="builder-layout"><section class="topic-panel"><div class="panel-heading"><h3><span class="step-index">01</span> Study topics</h3>
    <button class="text-action" type="button" id="clearSelBtn">Clear selection</button></div>
    <label class="search-field"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/></svg>
    <input type="search" id="leafSearch" aria-label="Search topics" placeholder="Search topics or subsection codes" value="${esc(builderSearch)}"></label>
    <div class="tree-tools"><span class="small muted">Choose one or more subsections</span><button class="text-action" type="button" id="selAllBtn">Select matching topics</button></div><div id="treeWrap"></div>
    </section><aside class="builder-settings"><section id="configCard"></section><section id="summaryCard"></section></aside></div>`;
  view.querySelector('#leafSearch').oninput=e=>{builderSearch=e.target.value;renderTree();};
  view.querySelector('#selAllBtn').onclick=()=>{for(const l of visibleLeaves())state.selected.add(l.id);renderTree();renderSummary();};
  view.querySelector('#clearSelBtn').onclick=()=>{state.selected.clear();renderTree();renderSummary();};
  renderTree();renderConfig();renderSummary();
}
function rangeEditor(leaf) {
  const cfg=perLeafCfg(leaf.id), meta=metadata(leaf), id=esc(leaf.id);
  function number(key,label,placeholder) {
    return `<label>${label}<input type="number" inputmode="numeric" step="1" min="1" data-cfg="${key}" data-leaf="${id}" value="${esc(cfg[key]??'')}" placeholder="${placeholder}"></label>`;
  }
  function select(key,label,values) {
    if(!values.length) return '';
    return `<label>${label}<select data-cfg="${key}" data-leaf="${id}"><option value="ALL">All</option>${values.map(v=>`<option value="${esc(v)}" ${String(cfg[key])===v?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
  }
  const presets=[[1,50],[1,100],[101,200],[301,500]].filter(([,end])=>end<=meta.max);
  return `<div class="leafcfg" id="cfg-${id}"><p class="range-hint">Study range · inclusive book numbers</p><div class="cfgrow range-fields">${number('from','From',1)}${number('to','Through',meta.max)}</div>
    <div class="presets">${presets.map(([a,b])=>`<button type="button" data-range="${a},${b}" data-leaf="${id}">${a}–${b}</button>`).join('')}
    <button type="button" data-range="," data-leaf="${id}">Full range</button></div>
    <div class="cfgrow">${select('exam','Exam',meta.exams)}${select('panel','Panel',meta.panels)}${select('set','Practice set',meta.sets)}${meta.freq?number('minFreq','Minimum repetitions',1):''}</div></div>`;
}
function renderTree() {
  const tree=document.getElementById('treeWrap');
  const groups=new Map();
  for(const l of visibleLeaves()){const key=l.id[0];if(!groups.has(key))groups.set(key,[]);groups.get(key).push(l);}
  tree.innerHTML=[...groups].map(([key,leaves])=>{
    const open=builderSearch || (groupsOpen.get(key)??leaves.some(l=>state.selected.has(l.id)));
    return `<details class="topic-group" data-section="${key}" ${open?'open':''}><summary><span class="topic-label"><span class="topic-icon">${studioIcon(key)}</span>${esc(sectionNames[key])}</span></summary>
    <label class="group-select"><input type="checkbox" data-group="${leaves.map(l=>l.id).join(',')}">Select this group</label>
    ${leaves.map(l=>{
      const id=esc(l.id), expanded=expandedRanges.has(l.id);
      return `<div class="leafrow"><div class="leaf-heading"><label><input type="checkbox" data-leaf-check="${id}" ${state.selected.has(l.id)?'checked':''}>
      <span><span class="leaf-code">${esc(l.code)}</span> ${esc(shortTitle(l))}</span></label>
      <button type="button" class="text-action" data-toggle-cfg="${id}" aria-expanded="${expanded}" aria-label="Study range for ${id}">Range</button></div>
      <span class="counts" data-count="${id}"></span>${expanded?rangeEditor(l):''}</div>`;
    }).join('')}</details>`;
  }).join('')||'<p class="muted">No topics match this search.</p>';
  for(const l of visibleLeaves()) updateLeafCount(l);
  function syncGroups(){
    for(const input of tree.querySelectorAll('[data-group]')){
      const ids=input.dataset.group.split(','), n=ids.filter(id=>state.selected.has(id)).length;
      input.checked=n===ids.length;input.indeterminate=n>0 && n<ids.length;
    }
  }
  syncGroups();
  tree.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(!builderSearch && d.isConnected)groupsOpen.set(d.dataset.section,d.open);});
  tree.onchange=e=>{
    const input=e.target;
    if(input.dataset.group || input.dataset.leafCheck){
      const ids=input.dataset.group?.split(',')??[input.dataset.leafCheck];
      for(const id of ids) input.checked?state.selected.add(id):state.selected.delete(id);
      tree.querySelectorAll('[data-leaf-check]').forEach(c=>c.checked=state.selected.has(c.dataset.leafCheck));
      syncGroups();renderSummary();
    }else if(input.tagName==='SELECT') updateFilter(input);
  };
  tree.oninput=e=>{if(e.target.type==='number')updateFilter(e.target);};
  function updateFilter(input){
    const cfg=perLeafCfg(input.dataset.leaf);
    cfg[input.dataset.cfg]=input.type==='number'?(input.validity.badInput?-1:input.value===''?null:input.valueAsNumber):input.value;
    updateLeafCount(leafById(input.dataset.leaf));renderSummary();
  }
  tree.onclick=e=>{
    const button=e.target.closest('button');if(!button)return;
    if(button.dataset.toggleCfg){
      const id=button.dataset.toggleCfg;
      expandedRanges.has(id)?expandedRanges.delete(id):expandedRanges.add(id);
      renderTree();tree.querySelector('[data-toggle-cfg="'+id+'"]').focus({preventScroll:true});
    }else if(button.hasAttribute('data-range')){
      const cfg=perLeafCfg(button.dataset.leaf);
      [cfg.from,cfg.to]=button.dataset.range.split(',').map(v=>v?Number(v):null);
      const editor=button.closest('.leafcfg');
      for(const key of ['from','to'])editor.querySelector('[data-cfg="'+key+'"]').value=cfg[key]??'';
      updateLeafCount(leafById(button.dataset.leaf));renderSummary();
    }
  };
}
function updateLeafCount(leaf) {
  const node=document.querySelector('[data-count="'+leaf.id+'"]');if(!node)return;
  const cfg=perLeafCfg(leaf.id);
  const total=filteredPool(leaf,state.mode).length;
  const range=cfg.from!=null||cfg.to!=null?' · '+(cfg.from??1)+'–'+(cfg.to??metadata(leaf).max):'';
  node.textContent=total.toLocaleString('en-IN')+' questions'+range;
}
function renderConfig() {
  const el=document.getElementById('configCard');
  function group(name,title,options,value){
    return `<fieldset><legend>${title}</legend><div class="segments">${options.map(([key,label])=>`<label><input type="radio" name="${name}" value="${key}" ${key===value?'checked':''}><span>${label}</span></label>`).join('')}</div></fieldset>`;
  }
  el.innerHTML='<h3><span class="step-index">02</span> Test settings</h3>'+
    group('mode','Question source',[['drills','Vocabulary'],['original','Book practice sets']],state.mode)+
    (state.mode==='drills' ? '<section class="alphabet-panel" aria-labelledby="alphabet-heading"><div class="alphabet-heading"><h4 id="alphabet-heading">Alphabet-wise practice</h4><span class="letter-selection" id="letterSelection">'+esc(letterLabel(state))+'</span></div><p class="small muted">Select one or more starting letters. Tap a selected letter to remove it, or All to reset.</p><div class="alphabet-grid" role="group" aria-label="Choose starting letters">'+
      [['','All'],...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',letter=>[letter,letter])].map(([value,label])=>'<button type="button" class="letter-key" data-letter="'+value+'" aria-pressed="'+(value===''?!state.initialLetters.length:state.initialLetters.includes(value))+'">'+label+'</button>').join('')+
      '</div></section>' : '')+
    group('countMode','Questions',[...[10,20,25,50,100,200].map(n=>['preset-'+n,n]),['all','All'],['custom','Custom']],state.countMode)+
    (state.countMode==='custom'?'<label class="custom-field">Number of questions<input id="customCount" type="number" inputmode="numeric" min="1" step="1" value="'+esc(state.count||'')+'"></label>':'')+
    group('order','Question order',[['source','Alphabetical order'],['shuffled','Random order']],state.order)+
    (state.mode==='drills'?'<details class="advanced"><summary>Answer options</summary><label><input type="checkbox" id="studiedOnly" '+(state.studiedOnly?'checked':'')+'>Use only words from my selected range</label><p class="small muted">Narrow ranges can use typed recall.</p></details>':'');
  function selectLetter(letter) {
    toggleBookLetter(letter);
    el.querySelectorAll('[data-letter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.letter===''?!state.initialLetters.length:state.initialLetters.includes(button.dataset.letter))));
    const badge=el.querySelector('#letterSelection');
    if(badge)badge.textContent=letterLabel(state);
    for(const leaf of visibleLeaves()) updateLeafCount(leaf);
  }
  el.onclick=e=>{
    const button=e.target.closest('button[data-letter]');
    if(button){selectLetter(button.dataset.letter);renderSummary();}
  };
  el.onchange=e=>{
    const r=e.target;
    // The input event already updates the custom count. Do not replace the Start button on blur during a click.
    if(r.id==='customCount')return;
    if(r.name==='mode'){
      selections[state.mode]=state.selected;state.mode=r.value;state.selected=selections[state.mode];renderTree();renderConfig();
    }else if(r.name==='order')state.order=r.value;
    else if(r.name==='countMode'){
      state.countMode=r.value;if(r.value.startsWith('preset-'))state.count=Number(r.value.slice(7));
      renderConfig();if(r.value==='custom')el.querySelector('#customCount').focus();
    }else if(r.id==='studiedOnly'){state.studiedOnly=r.checked;}
    renderSummary();
  };
  el.oninput=e=>{if(e.target.id==='customCount'){state.count=e.target.valueAsNumber||0;renderSummary();}};
}
function renderSummary(){
  const el=document.getElementById('summaryCard'), {total,dups,groups}=combinedPool();
  const count=state.countMode==='all'?total:state.count;
  const valid=Number.isSafeInteger(count) && count>0 && count<=total;
  const selected=[...state.selected].map(id=>leafById(id)?.code).filter(Boolean);
  const letter=state.mode==='drills' && state.initialLetters.length ? letterLabel(state) : '';
  const mixed=valid && groups.length>1?allocationFor(count,groups).alloc:[];
  const single=state.selected.size===1?leafById([...state.selected][0]):null;
  const replay=state.mode==='original' && single && perLeafCfg(single.id).set!=='ALL' && total>0;
  const issue=!selected.length?'Select a topic to start.':!total?(letter?'No entries match '+letter+' in your selected topics and range.':'No questions available in this range.'):!valid?'Choose a whole number between 1 and '+total+'.':'';
  el.innerHTML=`<h3><span class="step-index">03</span> Your mock</h3><p class="summary-topics">${esc(selected.join(', ')||'No topics selected')}${letter?' · '+esc(letter):''}</p>
    <dl class="summary-metrics"><div><dt>Available</dt><dd>${total.toLocaleString('en-IN')}</dd></div>
    <div><dt>Questions</dt><dd>${valid?count:'—'}</dd></div><div><dt>Duration</dt><dd>${valid?fmtClock(count*20):'—'}</dd></div></dl>
    ${mixed.length?`<details class="advanced"><summary>Question distribution</summary><ul>${mixed.map(a=>'<li>'+esc(a.leaf.code)+' · '+a.take+' of '+a.count+'</li>').join('')}</ul></details>`:''}
    ${dups?'<p class="small muted">'+dups+' duplicate questions excluded.</p>':''}
    ${issue?'<p role="status" class="scope-warning">'+esc(issue)+'</p>':''}
    <button class="btn start" id="startBtn" type="button" ${valid?'':'disabled'}>Start test</button>
    ${!valid&&total?'<button class="text-action" type="button" id="useAllBtn">Use all '+total+' questions</button>':''}
    ${replay?'<button class="btn secondary" id="replayBtn" type="button">Replay this set in printed order</button>':''}
    <label class="kk-timing">Test timing<select id="timingMode"><option value="strict"${state.timingMode==='strict'?' selected':''}>Strict exam · timer continues</option><option value="flexible"${state.timingMode==='flexible'?' selected':''}>Flexible learning · pause timer</option></select></label><p class="small muted">20 seconds per question. Flexible mode freezes the timer when you pause.</p>`;
  el.querySelector('#timingMode').onchange=e=>{state.timingMode=e.target.value;};
  el.querySelector('#startBtn').onclick=()=>startTest(false);
  const all=el.querySelector('#useAllBtn');if(all)all.onclick=()=>{state.countMode='all';renderConfig();renderSummary();};
  const replayBtn=el.querySelector('#replayBtn');if(replayBtn)replayBtn.onclick=()=>startTest(true);
}
function buildReplayQuestions(){
  const leafId=[...state.selected][0]; const leaf=leafById(leafId); const pool=filteredPool(leaf,'original');
  const questions=pool.map((row,i)=>originalQuestion(leaf,row,i));
  return {questions, total:pool.length, requested:pool.length, warnings:[], allocation:[{leaf, count:pool.length, take:pool.length}], seed:12345};
}
// Only Resume test opens an existing draft.
let attemptAction=false;
async function allowNewAttempt(){
  const existing=state.current?.status==='in-progress'?state.current:await loadInProgress();
  if(existing?.status!=='in-progress')return true;
  const topics=[...new Set(existing.questions.map(q=>q.leafTitle))].join(', ');
  return confirm('You have an unfinished test: '+topics+' ('+existing.questions.length+' questions).\n\nStart a NEW test and discard that unfinished attempt? Submitted results will not be affected.\n\nCancel to keep it; use Resume test to continue it.');
}
async function beginAttempt(att){
  pauseActive();stopTimer();recallState={};state.current=att;
  await saveInProgress(att);
  location.hash='#/exam';
}
async function startTest(isReplay){
  if(attemptAction)return;
  attemptAction=true;
  try{
  let built;
  if(isReplay){ built=buildReplayQuestions(); }
  else { built=buildQuestions(); }
  if(!built.questions.length){ alert('No questions could be built: '+(built.warnings.join(' ')||'Empty scope.')); return; }
  if(built.questions.length!==built.requested){alert('The requested question count could not be generated. Adjust the range or count.');return;}
  if(!await allowNewAttempt())return;
  const now=new Date(); const durationSec=built.questions.length*20;
  const att={ id:uid(), createdAt:now.toISOString(), startedAt:now.toISOString(), submittedAt:null, status:'in-progress', timingMode:state.timingMode,pausedRemaining:null, mode:state.mode, order:isReplay?'source':state.order, studiedOnly:state.studiedOnly, scope:{initialLetters:state.mode==='drills'?[...state.initialLetters]:[],initialLetter:state.mode==='drills'&&state.initialLetters.length===1?state.initialLetters[0]:'',leafIds:[...state.selected], perLeaf:JSON.parse(JSON.stringify(state.perLeaf)), requested:built.requested, capacity:built.total, allocation:built.allocation.map(a=>({leafId:a.leaf.id, count:a.count, take:a.take}))}, seed:built.seed, durationSec, deadline:new Date(now.getTime()+durationSec*1000).toISOString(), questions:built.questions, answers:{}, currentIndex:0, scoring:{plus:2,minus:-0.5,zero:0}, retryOf:null };
  for(const q of built.questions) att.answers[q.qid]={selected:null, text:'', marked:false, activeMs:0, visited:false};
  await beginAttempt(att);
  }finally{attemptAction=false;}
}

// ---------- Exam ----------
let examTimer=null, activeStart=null, recallState={};
function freezeAttempt(att){if(att?.status==='in-progress'&&att.timingMode==='flexible'&&att.pausedRemaining==null)att.pausedRemaining=Math.max(0,Date.parse(att.deadline)-Date.now());}
function thawAttempt(att){if(att?.timingMode==='flexible'&&Number.isFinite(att.pausedRemaining)){const remaining=Math.max(0,Math.min(att.durationSec*1000,att.pausedRemaining));att.deadline=new Date(Date.now()+remaining).toISOString();att.startedAt=new Date(Date.parse(att.deadline)-att.durationSec*1000).toISOString();att.pausedRemaining=null;}}
function stopTimer(){ if(examTimer) clearInterval(examTimer); examTimer=null; }
function pauseActive(){ if(activeStart!=null && state.current){ const q=state.current.questions[state.current.currentIndex]; if(q){ const a=state.current.answers[q.qid]; a.activeMs+=Math.max(0,Math.min(Date.now(),Date.parse(state.current.deadline))-activeStart); } activeStart=null; } }
function resumeActive(){ if(document.visibilityState==='visible' && state.current?.status==='in-progress' && location.hash==='#/exam' && activeStart==null) activeStart=Date.now(); }
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden'){pauseActive(); if(state.current?.status==='in-progress')saveInProgress(state.current);} else resumeActive(); });
window.addEventListener('pagehide',()=>{pauseActive();if(state.current?.status==='in-progress'){freezeAttempt(state.current);saveInProgress(state.current);}});
window.addEventListener('pageshow',e=>{if(e.persisted&&location.hash==='#/exam'&&state.current?.status==='in-progress'){thawAttempt(state.current);resumeActive();saveInProgress(state.current);}});
function timeLeftSec(att){ return Math.max(0, Math.ceil((att.timingMode==='flexible'&&Number.isFinite(att.pausedRemaining)?att.pausedRemaining:Date.parse(att.deadline)-Date.now())/1000)); }
function updateTimerAppearance(att){
  const left=timeLeftSec(att),t=document.getElementById('timerEl'),clock=t?.closest('.exam-clock');
  if(t)t.textContent=fmtClock(left);
  if(clock){
    clock.classList.toggle('time-warning',left<=Math.min(60,Math.ceil(att.durationSec*.25)));
    clock.classList.toggle('time-critical',left<=Math.min(15,Math.ceil(att.durationSec*.1)));
  }
  return left;
}
async function renderExam(){
  const el=document.getElementById('view-exam');
  if(state.current?.status!=='in-progress'){ const prog=await loadInProgress(); if(location.hash!=='#/exam')return; if(prog?.status==='in-progress'){state.current=prog;recallState={};} else {state.current=null;location.hash='#/builder';return;} }
  const att=state.current;thawAttempt(att);
  if(new Date(att.deadline).getTime()<=Date.now() && att.status==='in-progress'){ await submitAttempt(); return; }
  stopTimer();
  el.innerHTML='<div class="exam-header"><div><div class="exam-eyebrow">SSC ENGLISH</div><h2 style="margin:0">Mock test</h2><div class="exam-count">'+att.questions.length+' questions</div></div><div class="exam-clock"><span class="small muted clock-label">'+studioIcon('clock')+' Time remaining</span><div class="timer" id="timerEl">'+fmtClock(timeLeftSec(att))+'</div><div class="muted small" id="progressEl"></div><progress id="answerProgress" value="0" max="'+att.questions.length+'" aria-label="Answered questions"></progress></div></div><div class="examgrid"><div><div class="card" id="qCard"></div><div class="exam-actions"><button class="btn secondary" id="prevBtn" type="button">'+studioIcon('left')+'<span>Previous</span></button><button class="btn" id="nextBtn" type="button">'+studioIcon('right')+'<span>Next</span></button><button class="btn secondary" id="clearBtn" type="button">'+studioIcon('clear')+'<span>Clear response</span></button><button class="btn secondary" id="markBtn" type="button">'+studioIcon('mark')+'<span>Mark for review</span></button><button class="btn" id="finishBtn" type="button">'+studioIcon('submit')+'<span>Submit test</span></button></div></div><div class="card palette-card"><h3 style="margin-top:0">Question palette</h3><div class="status-key"><span><i class="key-icon answered">✓</i>Answered</span><span><i class="key-icon skipped">○</i>Visited</span><span><i class="key-icon unseen">·</i>Not visited</span><span><i class="key-icon marked">⚑</i>Marked</span><span><i class="key-icon">✓ ⚑</i>Answered and marked</span></div><div class="palette" id="paletteEl"></div><button class="btn secondary small" id="saveExitBtn" type="button">'+studioIcon('save')+'<span>Pause &amp; save</span></button></div></div><dialog id="finishModal" aria-labelledby="finish-heading"><h3 id="finish-heading">Submit this test?</h3><div id="finishSummary"></div><div style="display:flex;gap:8px;margin-top:14px"><button class="btn" id="confirmFinish" type="button">Submit</button><button class="btn secondary" id="cancelFinish" type="button">Keep answering</button></div></dialog>';
  document.getElementById('prevBtn').addEventListener('click',()=>{ goTo(state.current.currentIndex-1); });
  document.getElementById('nextBtn').addEventListener('click',()=>{ goTo(state.current.currentIndex+1); });
  document.getElementById('clearBtn').addEventListener('click',()=>{ clearCurrent(); });
  document.getElementById('markBtn').addEventListener('click',()=>{ toggleMark(); });
  document.getElementById('finishBtn').addEventListener('click',()=>{ showFinishModal(); });
  document.getElementById('saveExitBtn').addEventListener('click',()=>{ if(attemptAction)return;pauseActive();freezeAttempt(state.current);stopTimer();location.hash='#/builder'; });
  document.getElementById('cancelFinish').addEventListener('click',()=>{ document.getElementById('finishModal').close(); });
  document.getElementById('confirmFinish').addEventListener('click',async()=>{ document.getElementById('finishModal').close(); await submitAttempt(); });
  updateTimerAppearance(att);
  examTimer=setInterval(()=>{ if(state.current&&updateTimerAppearance(state.current)<=0)submitAttempt(); },500);
  // mark visited for current
  const q=att.questions[att.currentIndex]; if(q) att.answers[q.qid].visited=true;
  resumeActive(); renderQuestion(); renderPalette(); updateProgress();
  saveInProgress(att);
}
function goTo(idx){
  const att=state.current; if(!att) return;
  pauseActive(); if(idx<0) idx=0; if(idx>=att.questions.length) idx=att.questions.length-1; att.currentIndex=idx;
  const q=att.questions[idx]; att.answers[q.qid].visited=true; resumeActive(); renderQuestion(); renderPalette(); updateProgress(); saveInProgress(att);
}
function updateProgress(){
  const att=state.current; if(!att) return; const el=document.getElementById('progressEl'); if(!el) return;
  const answered=Object.values(att.answers).filter(a=>a.selected!=null || (a.text||'').trim()!=='').length;
  const marked=Object.values(att.answers).filter(a=>a.marked).length;
  const progress=document.getElementById('answerProgress');if(progress)progress.value=answered;
  el.textContent='Answered '+answered+' / '+att.questions.length+' \u2022 Marked '+marked+' \u2022 Q '+(att.currentIndex+1)+' of '+att.questions.length;

}
function renderPalette() {
  const el=document.getElementById('paletteEl'), att=state.current;
  if(!el || !att)return;
  function paint(button,i) {
    const answer=att.answers[att.questions[i].qid];
    const answered=answer.selected!=null || Boolean(answer.text?.trim());
    const status=answered?'answered':answer.visited?'visited':'not visited';
    const icon=answered?'✓':answer.visited?'○':'·';
    button.className=['pal',answered?'answered':'',answer.marked?'marked':'',i===att.currentIndex?'current':''].join(' ');
    button.setAttribute('aria-label','Question '+(i+1)+', '+status+(answer.marked?', marked for review':''));
    if(i===att.currentIndex)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
    button.innerHTML='<span>'+(i+1)+'</span><small aria-hidden="true">'+icon+(answer.marked?' ⚑':'')+'</small>';
  }
  if(!el.childElementCount) {
    const fragment=document.createDocumentFragment();
    att.questions.forEach((q,i)=>{
      const button=document.createElement('button');button.type='button';button.dataset.goto=i;
      paint(button,i);fragment.append(button);
    });
    el.append(fragment);
    el.onclick=e=>{const button=e.target.closest('[data-goto]');if(button)goTo(Number(button.dataset.goto));};
  }else {
    const previous=Number(el.dataset.current);
    if(Number.isInteger(previous))paint(el.children[previous],previous);
    paint(el.children[att.currentIndex],att.currentIndex);
  }
  el.dataset.current=att.currentIndex;
  document.getElementById('prevBtn').disabled=att.currentIndex===0;
  document.getElementById('nextBtn').disabled=att.currentIndex===att.questions.length-1;
}
function clearCurrent(){ const att=state.current; const q=att.questions[att.currentIndex]; const a=att.answers[q.qid]; a.selected=null; a.text=''; if(q.type==='recall') {recallState[q.qid]='hidden'; a.recallReady=false;} renderQuestion(); renderPalette(); updateProgress(); saveInProgress(att); }
function toggleMark(){ const att=state.current; const q=att.questions[att.currentIndex]; const a=att.answers[q.qid]; a.marked=!a.marked; renderQuestion(); renderPalette(); updateProgress(); saveInProgress(att); }
function renderQuestion(){
  const att=state.current; const q=att.questions[att.currentIndex]; const a=att.answers[q.qid]; const card=document.getElementById('qCard'); if(!card) return;
  let body='';
  if(q.type==='mcq'){
    body=q.options.map((opt,i)=>{ const sel=a.selected===i?'selected':''; return '<label class="opt '+sel+'"><input type="radio" name="opt" value="'+i+'" '+(a.selected===i?'checked':'')+'><span class="option-letter">'+String.fromCharCode(65+i)+'</span><span class="option-text">'+esc(opt)+'</span></label>'; }).join('');
  } else {
    const spelling=q.kind==='spell'||q.kind==='spell_exam'; const rs=spelling?(recallState[q.qid]||(a.recallReady||a.text?'typing':'hidden')):'typing';
    if(rs==='hidden'){
      body='<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:14px"><p>Tap <strong>Reveal</strong> to see the word. Memorise its spelling, then tap <strong>Hide</strong> before you type. The word is hidden while you type.</p><button class="btn" id="revealBtn" type="button">Reveal</button></div>';
    } else if(rs==='revealed'){
      body='<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:16px;text-align:center"><div style="font-size:32px;font-weight:800;letter-spacing:.5px">'+esc(q.answerText)+'</div><p class="muted">Memorise it, then hide it before typing.</p><button class="btn" id="hideBtn" type="button">Hide &amp; type</button></div>';
    } else {
      body='<label for="recallInput">Your answer</label><input id="recallInput" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(a.text||'')+'" placeholder="Type the word"><p class="muted">Answers are not case-sensitive.</p>';
    }
  }
  const parts=String(q.prompt||'').split('\n');
  const instruction=parts.length>1?parts.shift():'';
  const stem=parts.join('\n');
  card.innerHTML='<div class="question-top"><span class="question-number">Question '+(att.currentIndex+1)+' <span>/ '+att.questions.length+'</span></span>'+(a.marked?'<span class="question-flag">⚑ Marked for review</span>':'')+'</div>'+(instruction?'<p class="question-direction">'+esc(instruction)+'</p>':'')+'<h3 class="question-stem">'+esc(stem)+'</h3>'+body;
  const radios=card.querySelectorAll('input[name="opt"]'); radios.forEach(r=>r.addEventListener('change',()=>{ a.selected=Number(r.value); renderPalette(); updateProgress(); saveInProgress(att); // re-render to show selected style without losing focus? keep simple: update classes
    card.querySelectorAll('.opt').forEach((el2,idx)=>{ el2.classList.toggle('selected', idx===a.selected); }); }));
  const reveal=card.querySelector('#revealBtn'); if(reveal) reveal.addEventListener('click',()=>{ recallState[q.qid]='revealed'; renderQuestion(); });
  const hide=card.querySelector('#hideBtn'); if(hide) hide.addEventListener('click',()=>{ recallState[q.qid]='typing'; a.recallReady=true; saveInProgress(att); renderQuestion(); const inp=document.getElementById('recallInput'); if(inp) inp.focus(); });
  const inp=card.querySelector('#recallInput'); if(inp) inp.addEventListener('input',()=>{ a.text=inp.value; renderPalette(); updateProgress(); saveInProgress(att); });
  const markBtn=document.getElementById('markBtn'); if(markBtn){markBtn.innerHTML=studioIcon('mark')+'<span>'+(a.marked?'Unmark':'Mark for review')+'</span>';markBtn.setAttribute('aria-pressed',String(a.marked));}
}
function showFinishModal(){
  const att=state.current; const answered=Object.values(att.answers).filter(a=>a.selected!=null || (a.text||'').trim()!=='').length; const marked=Object.values(att.answers).filter(a=>a.marked).length;
  document.getElementById('finishSummary').innerHTML='<p>Answered '+answered+' / '+att.questions.length+'</p><p>Unanswered '+(att.questions.length-answered)+'</p><p>Marked '+marked+'</p><p>Time left '+fmtClock(timeLeftSec(att))+'</p><p class="muted">Unanswered questions score 0. Wrong answers score \u22120.5.</p>';
  document.getElementById('finishModal').showModal();
  document.getElementById('cancelFinish').focus();
}
function outcomeFor(att,q){
  const a=att.answers[q.qid]; const attempted=(q.type==='mcq'? a.selected!=null : (a.text||'').trim()!=='');
  if(!attempted) return 'skipped';
  if(q.type==='mcq') return a.selected===q.correctIndex?'correct':'wrong';
  const t=norm(a.text); if(q.acceptList && q.acceptList.map(x=>norm(x)).includes(t)) return 'correct'; return 'wrong';
}
function scoreAttempt(att){
  let correct=0, wrong=0, skipped=0, score=0; let activeAttemptedMs=0;
  for(const q of att.questions){ const o=outcomeFor(att,q); const a=att.answers[q.qid]; if(o==='correct'){correct++; score+=2; activeAttemptedMs+=a.activeMs||0;} else if(o==='wrong'){wrong++; score+=-0.5; activeAttemptedMs+=a.activeMs||0;} else {skipped++;} }
  const attempted=correct+wrong; const total=att.questions.length;
  const accuracy=attempted? (correct/attempted*100):null; const coverage=total? (attempted/total*100):0;
  const elapsedSec=att.submittedAt? Math.max(0, Math.round((new Date(att.submittedAt).getTime()-new Date(att.startedAt).getTime())/1000)) : Math.round(att.durationSec);
  const avgActive=attempted? (activeAttemptedMs/attempted/1000):null;
  return {correct,wrong,skipped,attempted,total,score,max:total*2,accuracy,coverage,elapsedSec,avgActive};
}
async function submitAttempt(){
  if(attemptAction||state.current?.status!=='in-progress')return;const att=state.current;attemptAction=true;
  try{
  pauseActive(); stopTimer(); att.submittedAt=new Date(Math.min(Date.now(),Date.parse(att.deadline))).toISOString(); att.status='submitted';
  // prevent duplicate: check existing
  const existing=await loadAttempts(); if(existing.some(x=>x.id===att.id && x.status==='submitted')){ await saveInProgress(null);state.current=null;location.hash='#/results/'+att.id; return; }
  await saveAttempt(att);try{const {recordLearning}=await import('/js/learning-history.mjs');const score=scoreAttempt(att);recordLearning(localStorage,{id:'english:'+att.id,path:'/exams/english-practice/',title:'English vocabulary · Mock test',date:Date.parse(att.submittedAt),resultHash:'#/results/'+att.id,...score,rows:att.questions.map(q=>({topic:q.leafTitle,outcome:outcomeFor(att,q)}))});}catch{} await saveInProgress(null); const id=att.id; state.current=null; location.hash='#/results/'+id;
  }finally{attemptAction=false;}
}
// ---------- Results ----------
async function getAttempt(id){
  if(state.current && state.current.id===id) return state.current;
  const arr=await loadAttempts(); return arr.find(a=>a.id===id)||null;
}
function mistakeKey(q){
  return JSON.stringify([q.leafId,q.pos,norm(q.answerText),norm(q.prompt)]);
}
function repeatedMistakes(att,history){
  const earlier=new Set();
  for(const past of history){
    if(past.id===att.id || past.status!=='submitted' || Date.parse(past.submittedAt)>Date.parse(att.startedAt))continue;
    for(const q of past.questions)if(outcomeFor(past,q)==='wrong')earlier.add(mistakeKey(q));
  }
  return new Set(att.questions.filter(q=>outcomeFor(att,q)==='wrong' && earlier.has(mistakeKey(q))).map(q=>q.qid));
}
function motionAllowed(){return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;}
function animateResultCounters(root){
  if(!motionAllowed())return;
  for(const node of root.querySelectorAll('.kpi .big')){
    const final=node.textContent,match=final.match(/^(-?\d+(?:\.\d+)?)(.*)$/);
    if(!match)continue;
    const target=Number(match[1]),suffix=match[2],digits=match[1].includes('.')?match[1].split('.')[1].length:0;
    const visual=document.createElement('span');visual.setAttribute('aria-hidden','true');
    node.setAttribute('aria-label',final);node.replaceChildren(visual);
    const start=performance.now();
    function step(now){
      if(!visual.isConnected)return;
      const f=Math.min(1,(now-start)/420);
      visual.textContent=f===1?final:(target*(1-Math.pow(1-f,3))).toFixed(digits)+suffix;
      if(f<1&&motionAllowed())requestAnimationFrame(step);else visual.textContent=final;
    }
    visual.textContent=final;requestAnimationFrame(step);
  }
}
function showLoading(view){
  const el=document.getElementById('view-'+view);
  if(!el)return;
  el.innerHTML='<p class="muted loading-status" role="status">Loading saved results…</p><div class="loading-skeleton" aria-hidden="true"><span></span><span></span><span></span></div>';
}
async function renderResults(id){
  const el=document.getElementById('view-results'); const att=await getAttempt(id);
  if(!att){ el.innerHTML='<p class="muted">Result not found.</p>'; return; }
  state.repeated=repeatedMistakes(att,await loadAttempts());
  state.resultsFilter='all';state.resultsSub=null;
  const s=scoreAttempt(att);
  const fmtPct=v=>v==null?' \u2014 ':v.toFixed(1)+'%';
  const fmtSec=v=>v==null?' \u2014 ':v.toFixed(1)+' sec';
  el.innerHTML='<h2>Test analysis</h2><p class="muted">'+new Date(att.submittedAt||att.createdAt).toLocaleString()+' \u2022 '+esc(att.mode)+letterSuffix(att.scope)+' \u2022 '+att.questions.length+' questions · '+(att.saved===false?'Not saved — download a backup':'<span class="saved-indicator">'+studioIcon('submit')+' Saved on this device</span>')+'</p>'+
  '<div class="kpi"><div class="card"><div class="muted">Net score</div><div class="big">'+s.score.toFixed(1)+' / '+s.max+'</div><div class="muted">Penalty: '+(s.wrong*0.5).toFixed(1)+' marks</div></div><div class="card"><div class="muted">Correct / Incorrect / Skipped</div><div class="big">'+s.correct+' / '+s.wrong+' / '+s.skipped+'</div><div class="muted">Attempted '+s.attempted+' of '+s.total+'</div></div><div class="card"><div class="muted">Accuracy</div><div class="big">'+fmtPct(s.accuracy)+'</div><div class="muted">n = '+s.attempted+' attempted</div></div><div class="card"><div class="muted">Attempt rate</div><div class="big">'+fmtPct(s.coverage)+'</div><div class="muted">Total elapsed '+fmtDur(s.elapsedSec)+' \u2022 Avg active per attempted '+fmtSec(s.avgActive)+'</div></div></div>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap" class="no-print"><button class="btn" id="printBtn" type="button">Print / Save as PDF</button><button class="btn secondary" id="dlBtn" type="button">Download backup (JSON)</button><button class="btn secondary" id="retryWrongBtn" type="button">Retry mistakes ('+s.wrong+')</button><button class="btn secondary" id="retrySkipBtn" type="button">Retry skipped ('+s.skipped+')</button><a class="btn secondary" href="#/builder">New mock</a><a class="btn secondary" href="#/myresults">Test history</a></div>'+
  '<div id="chartsWrap"></div><div id="subTableWrap"></div><div id="reviewWrap"></div>';
  document.getElementById('printBtn').addEventListener('click',()=>{ location.hash='#/print/'+att.id; });
  document.getElementById('dlBtn').addEventListener('click',()=>{ downloadBackup(att); });
  document.getElementById('retryWrongBtn').addEventListener('click',()=>{ retryAttempt(att,'wrong'); });
  document.getElementById('retrySkipBtn').addEventListener('click',()=>{ retryAttempt(att,'skipped'); });
  renderCharts(att,s); renderSubTable(att,s); renderReview(att,s); animateResultCounters(el);
}
function downloadBackup(att){
  const blob=new Blob([JSON.stringify(att,null,2)],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='biosins-vocabulary-result-'+att.id+'.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function groupByLeaf(att){
  const map=new Map(); for(const q of att.questions){ if(!map.has(q.leafId)) map.set(q.leafId,{leafId:q.leafId, leafCode:q.leafCode, leafTitle:q.leafTitle, qs:[]}); map.get(q.leafId).qs.push(q); } return [...map.values()];
}
function renderCharts(att,s){
 const wrap=document.getElementById('chartsWrap');if(!wrap)return;
 const groups=groupByLeaf(att), colors={correct:'#23845b',wrong:'#c84b4b',skipped:'#bdc7d5'};
 const p=(n)=>s.total?100*n/s.total:0;
 const counts=[['correct','Correct',s.correct],['wrong','Incorrect',s.wrong],['skipped','Skipped',s.skipped]];
 const go=(filter,sub=null,idx=null)=>{state.resultsFilter=filter;state.resultsSub=sub;renderReview(att,s,idx);document.getElementById('reviewWrap').scrollIntoView({block:'start',behavior:motionAllowed()?'smooth':'auto'});};
 const stacked=groups.map(g=>{const n={correct:0,wrong:0,skipped:0};for(const q of g.qs)n[outcomeFor(att,q)]++;return '<div style="margin:14px 0"><div class="small"><strong>'+esc(g.leafTitle)+'</strong></div><div class="bar" style="margin:7px 0">'+Object.keys(n).map(k=>n[k]?'<button type="button" style="width:'+100*n[k]/g.qs.length+'%;background:'+colors[k]+'" data-segment="'+k+'" data-sub="'+esc(g.leafId)+'" aria-label="'+k+' '+n[k]+'" title="'+k+' '+n[k]+'"></button>':'').join('')+'</div><div class="muted">'+n.correct+' correct · '+n.wrong+' incorrect · '+n.skipped+' skipped</div></div>';}).join('');
 const maxPace=Math.max(40,...att.questions.map(q=>(att.answers[q.qid].activeMs||0)/1000));
 const pace=att.questions.map((q,i)=>{const sec=(att.answers[q.qid].activeMs||0)/1000,o=outcomeFor(att,q);return '<button type="button" class="pbar '+o+'" style="background:'+colors[o]+';height:'+Math.max(4,sec/maxPace*130)+'px" data-pace="'+i+'" title="Q'+(i+1)+' · '+sec.toFixed(1)+' s · '+o+'" aria-label="Question '+(i+1)+', '+sec.toFixed(1)+' seconds, '+o+'"></button>';}).join('');
 const heat=att.questions.map((q,i)=>{const o=outcomeFor(att,q),sec=(att.answers[q.qid].activeMs||0)/1000;return '<button type="button" style="background:'+(o==='correct'?'#dcfce7':o==='wrong'?'#fee2e2':'#eef2f6')+';'+(sec>20?'border-bottom:3px solid #9a6b20':'')+'" data-heat="'+i+'" aria-label="Question '+(i+1)+', '+o+', '+sec.toFixed(1)+' seconds" title="'+o+' · '+sec.toFixed(1)+' s">'+(i+1)+'</button>';}).join('');
 const slow=att.questions.filter(q=>(att.answers[q.qid].activeMs||0)>20000).length;
 wrap.innerHTML='<div class="analysis-grid"><section class="card"><h3>Answer breakdown</h3><div class="analysis-overview"><div class="donut" role="img" aria-label="'+s.correct+' correct, '+s.wrong+' incorrect, '+s.skipped+' skipped" style="background:conic-gradient('+colors.correct+' 0 '+p(s.correct)+'%, '+colors.wrong+' '+p(s.correct)+'% '+p(s.correct+s.wrong)+'%, '+colors.skipped+' '+p(s.correct+s.wrong)+'% 100%)"><div class="donut-center"><strong>'+s.total+'</strong><span class="muted">Questions</span></div></div><div class="result-legend">'+counts.map(([k,label,n])=>'<button type="button" data-outcome="'+k+'"><i class="dot" style="background:'+colors[k]+'"></i>'+label+'<b>'+n+' · '+p(n).toFixed(0)+'%</b></button>').join('')+'</div></div></section><section class="card"><h3>Revision priorities</h3><div class="insight"><div><strong>Unanswered questions</strong><span>'+s.skipped+' of '+s.total+' · Coverage '+s.coverage.toFixed(1)+'%</span></div><button class="btn secondary small" data-outcome="skipped">Review</button></div><div class="insight"><div><strong>Incorrect answers</strong><span>'+s.wrong+' of '+s.attempted+' attempted</span></div><button class="btn secondary small" data-outcome="wrong">Review</button></div><div class="insight"><div><strong>Time-intensive questions</strong><span>'+slow+' took more than 20 seconds</span></div><button class="btn secondary small" data-outcome="slow">Review</button></div></section><section class="card wide"><h3>Subsection performance</h3><p class="muted">Select a segment to review its questions.</p>'+stacked+'</section><section class="card wide"><h3>Time per question</h3><p class="muted">Dashed line: 20-second benchmark · Select a bar for the answer.</p><div class="pace"><div class="pace-benchmark" style="bottom:'+20/maxPace*130+'px"></div>'+pace+'</div><div class="muted">0 s — '+maxPace.toFixed(0)+' s scale</div></section><section class="card"><h3>Question map</h3><p class="muted">Green: correct · Red: incorrect · Grey: skipped · Gold underline: &gt;20 s</p><div class="heat">'+heat+'</div></section><section class="card"><h3>Test history</h3><div id="historyChart"></div></section></div>';
 wrap.querySelectorAll('[data-outcome]').forEach(b=>b.onclick=()=>go(b.dataset.outcome));wrap.querySelectorAll('[data-segment]').forEach(b=>b.onclick=()=>go(b.dataset.segment,b.dataset.sub));wrap.querySelectorAll('[data-pace],[data-heat]').forEach(b=>b.onclick=()=>go('all',null,Number(b.dataset.pace??b.dataset.heat)));renderHistoryChart();
}
async function renderHistoryChart(){
  const el=document.getElementById('historyChart'); if(!el) return;
  const arr=await loadAttempts(); const subs=arr.filter(a=>a.status==='submitted').sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));
  if(!subs.length){ el.innerHTML='<p class="muted">No saved attempts yet. Finish a test to see history here.</p>'; return; }
  el.innerHTML='<p class="muted">Scoring +2 / \u22120.5 / 0 \u2022 '+subs.length+' attempt(s). Score (blue or red) and accuracy (gold). Score bars use a signed scale.</p>'+subs.map((a,i)=>{ const ss=scoreAttempt(a); const scorePct=a.questions.length? ss.score/ss.max*100:0; const acc=ss.accuracy==null?0:ss.accuracy; return '<div style="margin:8px 0"><div class="small">'+(i+1)+'. '+new Date(a.createdAt).toLocaleDateString()+' \u2022 '+esc(a.mode)+letterSuffix(a.scope)+' \u2022 '+a.questions.length+' Q \u2022 Score '+ss.score.toFixed(1)+' / '+ss.max+'</div><div class="negative-track"><i style="left:'+(scorePct<0?20+scorePct*.8:20)+'%;width:'+Math.abs(scorePct)*.8+'%;background:'+(scorePct<0?'#c84b4b':'var(--accent)')+'"></i></div><div class="bar" style="margin-top:3px"><div style="width:'+acc+'%;background:#f59e0b"></div></div><div class="muted small">Score '+scorePct.toFixed(1)+'% \u2022 Accuracy '+(ss.accuracy==null?' \u2014 ':ss.accuracy.toFixed(1)+'%')+'</div></div>'; }).join('');
}
function renderSubTable(att,s){
  const wrap=document.getElementById('subTableWrap'); if(!wrap) return;
  const groups=groupByLeaf(att);
  const rows=groups.map(g=>{ let c=0,w=0,sk=0, actMs=0, attN=0; for(const q of g.qs){ const o=outcomeFor(att,q); const a=att.answers[q.qid]; if(o==='correct'){c++; attN++; actMs+=a.activeMs||0;} else if(o==='wrong'){w++; attN++; actMs+=a.activeMs||0;} else sk++; } const tot=g.qs.length; const score=c*2 + w*(-0.5); const acc=attN? c/attN*100:null; const cov=tot? attN/tot*100:0; const avg=attN? actMs/attN/1000:null; return {leafCode:g.leafCode, leafTitle:g.leafTitle, total:tot, correct:c, wrong:w, skipped:sk, attempted:attN, score, accuracy:acc, coverage:cov, pace:avg}; });
  const sortFns={leaf:(a,b)=>a.leafCode.localeCompare(b.leafCode), total:(a,b)=>a.total-b.total, correct:(a,b)=>a.correct-b.correct, wrong:(a,b)=>a.wrong-b.wrong, skipped:(a,b)=>a.skipped-b.skipped, attempted:(a,b)=>a.attempted-b.attempted, score:(a,b)=>a.score-b.score, accuracy:(a,b)=>(a.accuracy??-1)-(b.accuracy??-1), coverage:(a,b)=>a.coverage-b.coverage, pace:(a,b)=>(a.pace??-1)-(b.pace??-1)};
  const key=state.sortKey; const dir=state.sortDir; rows.sort((a,b)=> (sortFns[key]?sortFns[key](a,b):0)*dir);
  const th=(k,label)=>'<th data-sort="'+k+'">'+label+(key===k?(dir===1?' \u25b2':' \u25bc'):'')+'</th>';
  wrap.innerHTML='<div class="card" style="margin-top:12px"><h3>Subsection breakdown</h3><table><thead><tr>'+th('leaf','Subsection')+th('total','Total')+th('correct','Correct')+th('wrong','Wrong')+th('skipped','Skipped')+th('attempted','Attempted')+th('score','Score')+th('accuracy','Accuracy')+th('coverage','Coverage')+th('pace','Avg active')+'</tr></thead><tbody>'+rows.map(r=>'<tr><td>'+esc(r.leafCode)+' \u2014 '+esc(r.leafTitle)+'</td><td>'+r.total+'</td><td>'+r.correct+'</td><td>'+r.wrong+'</td><td>'+r.skipped+'</td><td>'+r.attempted+'</td><td>'+r.score.toFixed(1)+'</td><td>'+(r.accuracy==null?' \u2014 ':r.accuracy.toFixed(1)+'% (n='+r.attempted+')')+'</td><td>'+r.coverage.toFixed(1)+'%</td><td>'+(r.pace==null?' \u2014 ':r.pace.toFixed(1)+' sec')+'</td></tr>').join('')+'</tbody></table></div>';
  wrap.querySelectorAll('[data-sort]').forEach(thEl=>thEl.addEventListener('click',()=>{ const k=thEl.dataset.sort; if(state.sortKey===k) state.sortDir*=-1; else { state.sortKey=k; state.sortDir=1; } renderSubTable(att,s); }));
}
function renderReview(att,s, focusIdx){
  const wrap=document.getElementById('reviewWrap'); if(!wrap) return;
  const filters=[['all','All'],['correct','Correct'],['wrong','Incorrect'],['skipped','Skipped'],['slow','Slow (>20 sec active)'],['marked','Marked'],['repeated','Repeated mistakes']];
  let html='<div class="card" style="margin-top:12px"><h3>Review</h3><div class="filterbar">'+filters.map(f=>'<button type="button" data-filter="'+f[0]+'" class="'+(state.resultsFilter===f[0]?'active':'')+'">'+f[1]+'</button>').join('')+(state.resultsSub?'<button type="button" id="clearSubFilter" class="active">Clear subsection filter: '+esc(leafById(state.resultsSub)?.code||state.resultsSub)+' \u00d7</button>':'')+'</div><div id="reviewList"></div></div>';
  wrap.innerHTML=html;
  wrap.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{ state.resultsFilter=b.dataset.filter; renderReview(att,s); }));
  const clr=wrap.querySelector('#clearSubFilter'); if(clr) clr.addEventListener('click',()=>{ state.resultsSub=null; renderReview(att,s); });
  const list=wrap.querySelector('#reviewList');
  let items=att.questions.map((q,i)=>({q,i,o:outcomeFor(att,q), a:att.answers[q.qid]}));
  if(state.resultsSub) items=items.filter(x=>x.q.leafId===state.resultsSub);
  if(state.resultsFilter==='correct') items=items.filter(x=>x.o==='correct');
  if(state.resultsFilter==='wrong') items=items.filter(x=>x.o==='wrong');
  if(state.resultsFilter==='skipped') items=items.filter(x=>x.o==='skipped');
  if(state.resultsFilter==='slow') items=items.filter(x=>((x.a.activeMs||0)/1000)>20);
  if(state.resultsFilter==='repeated') items=items.filter(x=>state.repeated?.has(x.q.qid));
  if(state.resultsFilter==='marked') items=items.filter(x=>x.a.marked);
  if(focusIdx!=null){ const f=items.find(x=>x.i===focusIdx); if(f) items=[f, ...items.filter(x=>x.i!==focusIdx)]; }
  if(!items.length){ list.innerHTML='<p class="muted">No questions match this filter.</p>'; return; }
  if(state.resultsFilter!=='all' || state.resultsSub){
    const retry=document.createElement('button');retry.type='button';retry.className='btn secondary';
    retry.textContent='Practise this selection ('+items.length+')';
    retry.onclick=()=>retryAttempt(att,'selection',items.map(item=>item.q));
    list.before(retry);
  }
  const pageSize=40;let page=0;const renderPage=()=>{const start=page*pageSize;list.innerHTML='<div class="review-nav"><span class="muted">'+(start+1)+'–'+Math.min(start+pageSize,items.length)+' of '+items.length+'</span><button class="btn secondary small" id="reviewPrev" '+(page===0?'disabled':'')+'>Previous</button><button class="btn secondary small" id="reviewNext" '+(start+pageSize>=items.length?'disabled':'')+'>Next</button></div>'+items.slice(start,start+pageSize).map(({q,i,o,a})=>{
    const cand=q.type==='mcq'? (a.selected!=null? q.options[a.selected] : 'Skipped') : ((a.text||'').trim()? a.text : 'Skipped');
    const correct=q.type==='mcq'? q.options[q.correctIndex] : q.answerText;
    const source=q.explanation ? '<p>'+esc(q.explanation)+'</p>' : q.kind!=='delhi' && !q.kind.startsWith('practice') ? ('<div><strong>Meaning:</strong> '+esc(q.meaning||''))+(q.hindi?' \u2022 Hindi: '+esc(q.hindi):'')+(q.extra?' \u2022 Extra: '+esc(q.extra):'')+'</div>' : (q.hindi?'<div>Hindi: '+esc(q.hindi)+'</div>':'');
    return '<div class="review"><div class="loc">'+esc(q.leafCode)+' · '+esc(q.serial||q.pos)+'</div><div style="display:flex;gap:8px;align-items:center"><strong>Q'+(i+1)+'</strong><span class="badge '+o+'">'+o+'</span>'+(a.marked?'<span class="badge skipped">Marked</span>':'')+'<span class="muted small">Active '+(((a.activeMs||0)/1000).toFixed(1))+' sec</span></div><p style="margin:8px 0"><strong>'+esc(q.prompt)+'</strong></p>'+(q.type==='mcq'?'<div>Options: '+q.options.map((op,oi)=>'<span class="pill" style="'+(oi===q.correctIndex?'background:#dcfce7;border-color:#86efac':'')+'">'+esc(op)+'</span>').join('')+'</div>':'')+'<div><strong>Your answer:</strong> '+esc(String(cand))+'</div><div><strong>Correct answer:</strong> '+esc(String(correct))+'</div>'+source+'</div>';
  }).join('');list.querySelector('#reviewPrev').onclick=()=>{if(page>0){page--;renderPage();}};list.querySelector('#reviewNext').onclick=()=>{if((page+1)*pageSize<items.length){page++;renderPage();}};};renderPage();
}
async function retryAttempt(att, kind, selection){
  if(attemptAction)return;
  attemptAction=true;
  try{
  const qs=kind==='selection'?selection:att.questions.filter(q=>{ const o=outcomeFor(att,q); return kind==='wrong'? o==='wrong' : o==='skipped'; });
  if(!qs.length){ alert('No '+kind+' questions to retry.'); return; }
  if(!await allowNewAttempt())return;
  const seed=(Date.now()%2147483647)+7; const rand=mulberry(seed);
  const newQs=qs.map((q,i)=>{ const nq=JSON.parse(JSON.stringify(q)); nq.qid='q'+(i+1); if(nq.type==='mcq' && att.mode==='drills'){ nq.options=shuffleArr(nq.options, rand); nq.correctIndex=nq.options.findIndex(o=>norm(o)===norm(nq.answerText)); } return nq; });
  const now=new Date(); const durationSec=newQs.length*20;
  const natt={ id:uid(), createdAt:now.toISOString(), startedAt:now.toISOString(), submittedAt:null, status:'in-progress', timingMode:att.timingMode||'strict',pausedRemaining:null, mode:att.mode, order:att.order, studiedOnly:att.studiedOnly, scope:{initialLetters:selectedLetters(att.scope),initialLetter:selectedLetters(att.scope).length===1?selectedLetters(att.scope)[0]:'',leafIds:[...new Set(newQs.map(q=>q.leafId))], perLeaf:att.scope.perLeaf, requested:newQs.length, capacity:newQs.length, allocation:[]}, seed, durationSec, deadline:new Date(now.getTime()+durationSec*1000).toISOString(), questions:newQs, answers:{}, currentIndex:0, scoring:{plus:2,minus:-0.5,zero:0}, retryOf:att.id };
  for(const q of newQs) natt.answers[q.qid]={selected:null, text:'', marked:false, activeMs:0, visited:false};
  await beginAttempt(natt);
  }finally{attemptAction=false;}
}
// ---------- Test history ----------
async function renderMyResults(){
  const el=document.getElementById('view-myresults'); const arr=await loadAttempts(); const subs=arr.filter(a=>a.status==='submitted').sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
  el.innerHTML='<h2>Test history</h2><p class="muted">Saved in this browser on this device. Use Download backup on a result, then Import backup here to move it to another device.</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0"><label style="flex:1">Import result backup (JSON)<input id="importBackupInput" type="file" accept=".json,application/json"></label><button class="btn secondary" id="refreshResults" type="button">Refresh</button></div><div id="myList"></div><div id="myMsg"></div>';
  document.getElementById('refreshResults').addEventListener('click',()=>renderMyResults());
  document.getElementById('importBackupInput').addEventListener('change',async(e)=>{ const f=e.target.files[0]; if(!f) return; await importBackupFile(f); });
  const list=document.getElementById('myList');
  if(!subs.length){ list.innerHTML='<section class="history-empty card">'+studioArt.history+'<h3>Your progress starts here</h3><p>No saved results yet. Finish a mock test to see your scores and revision priorities.</p><a class="btn" href="#/builder">Create a mock test</a></section>'; return; }
  list.innerHTML=subs.map(a=>{ const ss=scoreAttempt(a); return '<div class="card" style="margin:8px 0"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><strong>'+new Date(a.createdAt).toLocaleString()+'</strong><div class="muted small">'+esc(a.mode)+letterSuffix(a.scope)+' \u2022 '+a.questions.length+' questions \u2022 Topics: '+esc(a.scope.leafIds.map(id=>{const l=leafById(id); return l?l.code:id;}).join(', '))+'</div></div><div>Score <strong>'+ss.score.toFixed(1)+' / '+ss.max+'</strong> \u2022 Accuracy '+(ss.accuracy==null?' \u2014 ':ss.accuracy.toFixed(1)+'%')+' \u2022 Coverage '+ss.coverage.toFixed(1)+'%</div></div><a class="btn secondary small" href="#/results/'+esc(a.id)+'">Open</a></div>'; }).join('');
}
function validateBackup(o){
 if(typeof o.id!=='string'||!/^[-a-zA-Z0-9]{1,100}$/.test(o.id)||o.status!=='submitted'||!o.scope||!Array.isArray(o.scope.leafIds)||!o.questions.length||o.questions.length>30000||!Number.isFinite(Date.parse(o.startedAt))||!Number.isFinite(Date.parse(o.submittedAt)))throw new Error('Invalid attempt metadata.');
 const seen=new Set();for(const q of o.questions){const a=o.answers[q.qid];if(typeof q.qid!=='string'||seen.has(q.qid)||typeof q.prompt!=='string'||!a||!Number.isFinite(a.activeMs)||a.activeMs<0||!['mcq','recall'].includes(q.type))throw new Error('Invalid question or answer.');seen.add(q.qid);if(q.type==='mcq'&&(!Array.isArray(q.options)||!q.options.every(x=>typeof x==='string')||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>=q.options.length||(a.selected!=null&&(!Number.isInteger(a.selected)||a.selected<0||a.selected>=q.options.length))))throw new Error('Invalid answer options.');if(q.type==='recall'&&(!Array.isArray(q.acceptList)||typeof a.text!=='string'))throw new Error('Invalid recall answer.');}
}
async function importBackupFile(file){
  const msg=document.getElementById('myMsg');
  try{
    if(file.size>50*1024*1024) throw new Error('Backup file exceeds the 50 MB safety limit.');
    const text=await file.text(); const obj=JSON.parse(text);
    if(!obj || typeof obj!=='object' || !obj.id || !Array.isArray(obj.questions) || !obj.answers || !obj.scoring) throw new Error('Not a valid vocabulary practice result backup.');
    if(obj.scoring.plus!==2 || obj.scoring.minus!==-0.5 || obj.scoring.zero!==0) throw new Error('Scoring scheme does not match +2 / \u22120.5 / 0.');
    validateBackup(obj); const existing=await loadAttempts(); if(existing.some(a=>a.id===obj.id)){ msg.innerHTML='<p>Already saved \u2014 this result is already in Test history. No duplicate was added.</p>'; return; }
    obj.status='submitted'; if(!await saveAttempt(obj))throw new Error('Storage unavailable. Keep the original backup.'); msg.innerHTML='<p>Imported. It now appears in Test history.</p>'; renderMyResults();
  }catch(e){ msg.innerHTML='<p style="color:#b91c1c">Import failed: '+esc(e.message)+' Your existing history was kept.</p>'; }
}
// ---------- Print ----------
async function renderPrint(id){
  const el=document.getElementById('view-print'); const att=await getAttempt(id); if(!att){ el.innerHTML='<p>Result not found.</p>'; return; }
  const s=scoreAttempt(att);
  el.innerHTML='<div class="print-only"><h1>BioSins | English Vocabulary Practice \u2014 Result</h1></div><h2>Result \u2014 '+new Date(att.submittedAt||att.createdAt).toLocaleString()+'</h2><p>'+esc(att.mode)+letterSuffix(att.scope)+' \u2022 '+att.questions.length+' questions \u2022 Topics: '+esc(att.scope.leafIds.map(id=>{const l=leafById(id); return l?l.code:id;}).join(', '))+'</p><div class="kpi"><div class="card"><div class="muted">Net score</div><div class="big">'+s.score.toFixed(1)+' / '+s.max+'</div></div><div class="card"><div class="muted">Correct / Incorrect / Skipped</div><div class="big">'+s.correct+' / '+s.wrong+' / '+s.skipped+'</div></div><div class="card"><div class="muted">Accuracy</div><div class="big">'+(s.accuracy==null?' \u2014 ':s.accuracy.toFixed(1)+'%')+'</div></div><div class="card"><div class="muted">Coverage</div><div class="big">'+s.coverage.toFixed(1)+'%</div></div></div><p>Elapsed '+fmtDur(s.elapsedSec)+' \u2022 Avg active per attempted '+(s.avgActive==null?' \u2014 ':s.avgActive.toFixed(1)+' sec')+' \u2022 Scoring +2 / \u22120.5 / 0</p><div class="no-print" style="display:flex;gap:8px"><button class="btn" id="printNowBtn" type="button">Print / Save as PDF</button><a class="btn secondary" href="#/results/'+esc(att.id)+'">Back to result</a></div><h3>Subsection breakdown</h3><table><thead><tr><th>Subsection</th><th>Total</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Score</th></tr></thead><tbody>'+groupByLeaf(att).map(g=>{ let c=0,w=0,sk=0; for(const q of g.qs){ const o=outcomeFor(att,q); if(o==='correct')c++; else if(o==='wrong')w++; else sk++; } return '<tr><td>'+esc(g.leafCode)+' \u2014 '+esc(g.leafTitle)+'</td><td>'+g.qs.length+'</td><td>'+c+'</td><td>'+w+'</td><td>'+sk+'</td><td>'+(c*2+w*(-0.5)).toFixed(1)+'</td></tr>'; }).join('')+'</tbody></table><h3>Review</h3>'+att.questions.map((q,i)=>{ const o=outcomeFor(att,q); const a=att.answers[q.qid]; const cand=q.type==='mcq'? (a.selected!=null? q.options[a.selected]:'Skipped') : ((a.text||'').trim()?a.text:'Skipped'); const corr=q.type==='mcq'? q.options[q.correctIndex]:q.answerText; return '<div class="review"><div class="loc">'+esc(q.loc)+'</div><p><strong>Q'+(i+1)+' ('+o+')</strong> '+esc(q.prompt)+'</p><p>Your answer: '+esc(String(cand))+' \u2022 Correct: '+esc(String(corr))+' \u2022 Active '+(((a.activeMs||0)/1000).toFixed(1))+' sec</p></div>'; }).join('');
  document.getElementById('printNowBtn')?.addEventListener('click',()=>window.print());
}

// ---------- Import DOCX (browser) ----------
function headingToLeafJS(txt){
  const t=(txt||'').trim();
  const m=[["A1.","A1"],["A2.","A2"],["A3.","A3"],["A4.","A4"],["B1.","B1"],["B2.","B2"],["B3. Exam wise","B3-EXAM"],["B3. Practice","B3-PRACTICE"],["C1.","C1"],["C2.","C2"],["C3.","C3"],["C4.","C4"],["C5.","C5"],["C6.","C6"],["C7.","C7"],["C8.","C8"],["C9.","C9"],["D1.","D1"],["D2.","D2"],["D3.","D3"],["D4.","D4"],["E.","E"],["i. List of Common","F-i"],["Homonym Questions","F-DELHI"],["ii. List of 500","F-ii"],["iii. List of Phobia","F-iii"],["iv. List of Mania","F-iv"],["v. List of Phile","F-v"],["vi. Words for Killing","F-vi"],["vii. Words Denoting Age","F-vii"],["viii. Words Related to Sleep","F-viii"],["ix. Words Denoting Places","F-ix"],["x. List of Logy","F-x"],["xi. List of Graphy","F-xi"],["xii. Form of Government","F-xii"],["xiii. Form of Worship","F-xiii"],["xiv. Name of Scientific","F-xiv"],["xv. Literary","F-xv"],["xvi. Foreign","F-xvi"],["G.","G"]];
  for(const [pfx,lid] of m) if(t.startsWith(pfx)) return lid; return null;
}
const MAX_DOCX_BYTES=25*1024*1024;
const MAX_ZIP_ENTRIES=2000;
const MAX_UNCOMPRESSED_BYTES=64*1024*1024;
async function readStreamBounded(stream,limitBytes){
  const reader=stream.getReader(); const chunks=[]; let total=0;
  for(;;){
    const {value,done}=await reader.read(); if(done) break;
    total+=value.byteLength;
    if(total>limitBytes){ await reader.cancel(); throw new Error('DOCX contents exceed safety size limit.'); }
    chunks.push(value);
  }
  const merged=new Uint8Array(total); let offset=0;
  for(const chunk of chunks){ merged.set(chunk,offset); offset+=chunk.byteLength; }
  return merged;
}
async function unzipDocx(buf){
  if(buf.byteLength>MAX_DOCX_BYTES) throw new Error('DOCX file exceeds the 25 MB safety limit.');
  const view=new DataView(buf); let eocd=-1; for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--){ if(view.getUint32(i,true)===0x06054b50){ eocd=i; break; } }
  if(eocd<0) throw new Error('Not a valid DOCX (no ZIP directory).');
  const cdCount=view.getUint16(eocd+10,true); const cdOff=view.getUint32(eocd+16,true);
  if(cdCount>MAX_ZIP_ENTRIES) throw new Error('DOCX contains too many archive entries.');
  if(cdOff<0||cdOff+4>buf.byteLength) throw new Error('Invalid ZIP central directory offset.');
  const out=new Map(); let off=cdOff; let totalOut=0;
  for(let n=0;n<cdCount;n++){
    if(off+46>buf.byteLength) throw new Error('Truncated ZIP central directory.');
    if(view.getUint32(off,true)!==0x02014b50) break;
    const method=view.getUint16(off+10,true); const compSize=view.getUint32(off+20,true);
    const fnLen=view.getUint16(off+28,true); const exLen=view.getUint16(off+30,true); const comLen=view.getUint16(off+32,true);
    const localOff=view.getUint32(off+42,true);
    if(off+46+fnLen+exLen+comLen>buf.byteLength) throw new Error('Invalid ZIP filename entry.');
    const fnBytes=new Uint8Array(buf, off+46, fnLen); const fname=new TextDecoder().decode(fnBytes);
    if(localOff+30>buf.byteLength) throw new Error('Invalid ZIP local file header.');
    const lview=new DataView(buf, localOff); const lfnLen=lview.getUint16(26,true); const lexLen=lview.getUint16(28,true); const dataStart=localOff+30+lfnLen+lexLen;
    if(dataStart+compSize>buf.byteLength) throw new Error('Truncated ZIP entry data.');
    const comp=new Uint8Array(buf, dataStart, compSize);
    let text='';
    if(method===0){ totalOut+=comp.byteLength; if(totalOut>MAX_UNCOMPRESSED_BYTES) throw new Error('DOCX contents exceed safety size limit.'); text=new TextDecoder().decode(comp); }
    else if(method===8){ const ds=new DecompressionStream('deflate-raw'); const dec=await readStreamBounded(new Blob([comp]).stream().pipeThrough(ds),MAX_UNCOMPRESSED_BYTES-totalOut); totalOut+=dec.byteLength; text=new TextDecoder().decode(dec); }
    else throw new Error('Unsupported ZIP method '+method);
    out.set(fname, text); off+=46+fnLen+exLen+comLen;
  }
  return out;
}
function jsHasUnreadable(s){ return String(s||'').toLowerCase().includes('[unreadable')||String(s||'').toLowerCase().includes('[unlocated'); }
function jsStripFreq(s){ return String(s||'').trim().replace(/\s*\(\d+\)\s*$/,''); }
function jsParseFreq(s){ const m=String(s||'').trim().match(/\((\d+)\)\s*$/); return m?Number(m[1]):null; }
function jsParseIntOrNull(s){ if(s==null) return null; const t=String(s).trim(); return /^\d+$/.test(t)?Number(t):null; }
function jsCleanToken(s){ if(!s) return ''; let seg=String(s).split(',')[0]; seg=seg.split('(')[0]; seg=seg.replace(/\s+\d+\s*$/,'').trim(); seg=seg.replace(/[\)\]\};:.]+$/,'').trim(); return seg; }
function jsExtractHindi(s){ if(!s) return ''; const parts=String(s).match(/[\u0900-\u097F][\u0900-\u097F\s\(\),\;\.]*/g)||[]; return parts.join(' ').replace(/\s+/g,' ').trim().slice(0,120); }
function jsHasVowel(t){ return /[aeiouAEIOU]/.test(t); }
function jsCheckTwoWord(w){ const toks=w.split(' '); if(toks.length!==2) return false; const [a,b]=toks; if(a.length<3||b.length<3) return false; if(!jsHasVowel(a)||!jsHasVowel(b)) return false; if(!/^[A-Za-z\-']+$/.test(a)||!/^[A-Za-z\-']+$/.test(b)) return false; return true; }
function jsCheckSingle(w){ return /^[A-Za-z]+(-[A-Za-z]+)?$/.test(w||'') && (w||'').length>=2; }
function jsCleanSpelling(raw){
  if(raw==null) return [null,'missing spelling']; let s=String(raw).trim(); if(!s) return [null,'missing spelling']; if(jsHasUnreadable(s)) return [null,'unreadable']; if(s.includes('(')||s.includes(')')) return [null,'ambiguous OCR (parenthesis)']; if(s.includes('- ')) s=s.split('- ').join('');
  const toks=s.split(/\s+/); if(toks.length===1){ const c=toks[0]; if(!/^[A-Za-z]+(-[A-Za-z]+)?$/.test(c)) return [null,'ambiguous OCR (punctuation/digit)']; if(c.length<2) return [null,'too short']; if(c.toLowerCase().includes('q')&&!c.toLowerCase().includes('qu')) return [null,'ambiguous OCR (q without u)']; if(['total','spelling'].includes(c.toLowerCase())) return [null,'header fragment']; return [c,'']; }
  if(toks.length===2){ const [a,b]=toks; if((a.length<=2||/\d/.test(a)) && /^[A-Za-z]+(-[A-Za-z]+)?$/.test(b) && b.length>=3){ if(b.toLowerCase().includes('q')&&!b.toLowerCase().includes('qu')) return [null,'ambiguous OCR']; return [b,'']; } return [null,'ambiguous OCR (two tokens merged)']; }
  return [null,'ambiguous OCR (multiple tokens merged)'];
}
function jsCleanVocabRow(leaf, d, pos){
  const kind=leaf.kind; let eligible=true, reason=''; let target='', meaning='', hindi='', freq=null, extra='', exam='', panel='', serial=d['SN']||'';
  const bad = (s)=> jsHasUnreadable(s);
  if(kind==='ows'){ const phrase=d['Phrases']||''; const wordRaw=d['One Word (#R)']||''; const posTag=d['PoS']||''; hindi=d['Hindi']||''; freq=jsParseFreq(wordRaw); const word=jsStripFreq(wordRaw); if(bad(phrase)||bad(wordRaw)){eligible=false;reason='unreadable';} else if(!phrase.trim()||!word){eligible=false;reason='missing field';} else if(phrase.trim().length<3||word.length<2){eligible=false;reason='too short';} else if(/\d/.test(word)){eligible=false;reason='ambiguous OCR (digit in headword)';} else if(/[\[\]|©™°§]/.test(word)){eligible=false;reason='ambiguous OCR';} else if((posTag.match(/\(/g)||[]).length>=2 || (posTag.match(/\.\)/g)||[]).length>=2){eligible=false;reason='merged rows (double PoS)';} else if(word.split(' ').length>=3){eligible=false;reason='merged / ambiguous headword';} else if(word.split(' ').length===2 && !jsCheckTwoWord(word)){eligible=false;reason='ambiguous OCR (headword)';} target=word; meaning=phrase; }
  else if(kind==='ows_exam'){ const phrase=d['Many Word']||''; const word=d['One Word']||''; exam=d['Exam reference']||''; serial=d['SN']||''; if(bad(phrase)||bad(word)||bad(serial)){eligible=false;reason='unreadable';} else if(!phrase.trim()||!word.trim()||!exam.trim()){eligible=false;reason='missing field';} else if(jsParseIntOrNull(serial)==null){eligible=false;reason='unreadable serial';} else if(/\d/.test(word)){eligible=false;reason='ambiguous OCR (digit)';} else if(word.split(' ').length>=3){eligible=false;reason='merged headword';} else if(word.split(' ').length===2 && !jsCheckTwoWord(word)){eligible=false;reason='ambiguous OCR';} target=word.trim(); meaning=phrase; }
  else if(kind==='idiom'){ const idiomRaw=d['Idioms / Phrases (#R)']||d['Idioms / Phrases']||''; const meaningRaw=d['Meaning (as per SSC Papers)']||''; hindi=d['Hindi']||''; freq=jsParseFreq(idiomRaw); const idiom=jsStripFreq(idiomRaw); if(bad(idiomRaw)||bad(meaningRaw)){eligible=false;reason='unreadable';} else if(idiom.length<2||meaningRaw.trim().length<3){eligible=false;reason='missing/too short';} else if(/\d/.test(idiom)){eligible=false;reason='ambiguous OCR (digit in idiom)';} else if(/[\[\]|©™°§]/.test(idiom)){eligible=false;reason='ambiguous OCR';} target=idiom; meaning=meaningRaw; }
  else if(kind==='idiom_exam'){ const idiom=d['Idioms / Phrases']||''; const meaningRaw=d['Meaning']||''; exam=d['Exam reference']||''; serial=d['SN']||''; if(bad(idiom)||bad(meaningRaw)||bad(serial)){eligible=false;reason='unreadable';} else if(!idiom.trim()||!meaningRaw.trim()||!exam.trim()){eligible=false;reason='missing field';} else if(jsParseIntOrNull(serial)==null){eligible=false;reason='unreadable serial';} else if(/\d/.test(idiom)){eligible=false;reason='ambiguous OCR';} target=idiom.trim(); meaning=meaningRaw; }
  else if(kind==='syn_common'){ const wordRaw=d['WORD (Hindi Meaning)']||''; const synRaw=d['Synonym']||''; const antRaw=d['Antonym (Hindi Meaning)']||''; freq=jsParseIntOrNull(d['#R']); const word=wordRaw.split(/[\(\[]|[\u0900-\u097F]/)[0].trim(); if(bad(wordRaw)||bad(synRaw)){eligible=false;reason='unreadable';} else if(!word||!synRaw.trim()){eligible=false;reason='missing field';} else if(word.includes(' ')){eligible=false;reason='ambiguous OCR (word)';} else if(!jsCheckSingle(word)){eligible=false;reason='ambiguous OCR (word)';} else { const sf=jsCleanToken(synRaw); if(!sf||sf.includes(' ')||/\d/.test(sf)){eligible=false;reason='ambiguous/missing synonym';} } target=word; meaning=synRaw; hindi=jsExtractHindi(wordRaw+' '+antRaw); extra=antRaw; }
  else if(kind==='syn'){ const word=d['WORD']||''; hindi=d['Hindi Meaning']||''; const synRaw=d['Synonyms']||''; freq=jsParseIntOrNull(d['#R']); serial=d['SN']||''; if(bad(word)||bad(synRaw)){eligible=false;reason='unreadable';} else if(!word.trim()||!synRaw.trim()){eligible=false;reason='missing field';} else if(word.trim().includes(' ') && !word.trim().startsWith('To ')){eligible=false;reason='ambiguous OCR (word)';} else if(word.trim().startsWith('To ') && word.trim().split(' ').length!==2){eligible=false;reason='ambiguous OCR';} else if(jsParseIntOrNull(serial)==null){eligible=false;reason='unreadable serial';} else { const sf=jsCleanToken(synRaw); if(!sf||sf.includes(' ')||/\d/.test(sf)){eligible=false;reason='ambiguous/missing synonym';} } target=word.trim(); meaning=synRaw; }
  else if(kind==='syn_exam'){ const word=d['WORD']||''; const synRaw=d['Synonym']||''; exam=d['Exam reference']||''; panel=d['Panel']||''; serial=d['SN']||''; if(bad(word)||bad(synRaw)||bad(serial)){eligible=false;reason='unreadable';} else if(!word.trim()||!synRaw.trim()||!exam.trim()){eligible=false;reason='missing field';} else if(jsParseIntOrNull(serial)==null){eligible=false;reason='unreadable serial';} else { const sf=jsCleanToken(synRaw); if(!sf||sf.includes(' ')||/\d/.test(sf)){eligible=false;reason='ambiguous/missing synonym';} } target=word.trim(); meaning=synRaw; }
  else if(kind==='ant'){ const wordRaw=d['WORD']||''; const antRaw=d['Antonyms']||''; freq=jsParseIntOrNull(d['#R']); serial=d['SN']||''; const word=wordRaw.split(/[\(\[]|[\u0900-\u097F]/)[0].trim(); if(bad(wordRaw)||bad(antRaw)){eligible=false;reason='unreadable';} else if(!word||!antRaw.trim()){eligible=false;reason='missing field';} else if(jsParseIntOrNull(serial)==null){eligible=false;reason='unreadable serial';} else if(/[&|©™°§\[\]]/.test(word)){eligible=false;reason='ambiguous OCR';} else if(word.includes(' ')){ if(word.startsWith('To ')){ const parts=word.split(' '); if(parts.length!==2||parts[1].length<3){eligible=false;reason='ambiguous OCR (word)';} } else if(!jsCheckTwoWord(word)){eligible=false;reason='ambiguous OCR (word)';} } else if(!jsCheckSingle(word)){eligible=false;reason='ambiguous OCR (word)';} else { const af=jsCleanToken(antRaw); if(!af||af.includes(' ')||/\d/.test(af)){eligible=false;reason='ambiguous/missing antonym';} } target=word; meaning=antRaw; hindi=jsExtractHindi(wordRaw+' '+antRaw); }
  else if(kind==='ant_exam'){ const word=d['WORD']||''; const antRaw=d['Antonym']||''; exam=d['Exam reference']||''; panel=d['Panel']||''; serial=d['SN']||''; if(bad(word)||bad(antRaw)||bad(serial)){eligible=false;reason='unreadable';} else if(!word.trim()||!antRaw.trim()||!exam.trim()){eligible=false;reason='missing field';} else if(jsParseIntOrNull(serial)==null){eligible=false;reason='unreadable serial';} else { const af=jsCleanToken(antRaw); if(!af||af.includes(' ')||/\d/.test(af)){eligible=false;reason='ambiguous/missing antonym';} } target=word.trim(); meaning=antRaw; }
  else if(kind==='spell'||kind==='spell_exam'){ const spellRaw=d['Correct Spelling']||''; freq=jsParseIntOrNull(d['#R']); serial=d['SN']||''; exam=d['Exam reference']||''; panel=kind==='spell_exam'?(d['Panel']||''):""; const [cleaned,r]=jsCleanSpelling(spellRaw); if(cleaned==null){eligible=false;reason=r;} else if(jsParseIntOrNull(serial)==null){eligible=false;reason='unreadable serial';} else if(kind==='spell_exam'&&!exam.trim()){eligible=false;reason='missing exam';} target=cleaned||spellRaw; meaning=''; extra=spellRaw; }
  else if(kind==='hindu'){ const vocab=d['Vocabulary']||''; const meaningRaw=d['Meaning (Synonyms)']||''; hindi=d['Hindi']||''; if(bad(vocab)||bad(meaningRaw)){eligible=false;reason='unreadable';} else if(!vocab.trim()||!meaningRaw.trim()){eligible=false;reason='missing field';} else if(vocab.trim().includes(' ')){eligible=false;reason='merged vocabulary (space)';} else if(!jsCheckSingle(vocab.trim())){eligible=false;reason='ambiguous OCR (vocabulary)';} else { const first=meaningRaw.split(',')[0].trim().split('(')[0].trim(); if(!first||first.length<2||bad(first)){eligible=false;reason='ambiguous/missing meaning';} } target=vocab.trim(); meaning=meaningRaw; if(bad(hindi)) hindi=''; }
  else if(kind==='homonym'){ const word=d['Word']||''; const meaningRaw=d['Meaning']||''; if(bad(word)||bad(meaningRaw)){eligible=false;reason='unreadable';} else if(!word.trim()||!meaningRaw.trim()){eligible=false;reason='missing field';} else if(/\d/.test(word)){eligible=false;reason='ambiguous OCR';} else if(word.split(' ').length<2||word.split(' ').length>4){eligible=false;reason='homonym pair expected';} else if(word.split(' ').some(t=>t.length<2||!jsHasVowel(t))){eligible=false;reason='ambiguous OCR';} target=word.trim(); meaning=meaningRaw; }
  else if(kind==='phrasal'){ const verb=d['Phrasal Verb']||''; const meaningRaw=d['Meaning']||''; if(bad(verb)||bad(meaningRaw)){eligible=false;reason='unreadable';} else if(!verb.trim()||!meaningRaw.trim()){eligible=false;reason='missing field';} else if(/\d/.test(verb)){eligible=false;reason='ambiguous OCR';} else if(verb.split(' ').length<2||verb.split(' ').length>4){eligible=false;reason='phrasal verb expected';} target=verb.trim(); meaning=meaningRaw; }
  else if(kind==='worddef'){ const w=d['Words']||''; const defi=d['Definition']||''; if(bad(w)||bad(defi)){eligible=false;reason='unreadable';} else if(!w.trim()||!defi.trim()){eligible=false;reason='missing field';} else if(w.includes(' / ')){ const first=w.split(' / ')[0].trim(); if(!/^[^\W\d_]+(-[^\W\d_]+)?$/.test(first)){eligible=false;reason='ambiguous OCR (word)';} else { target=first; meaning=defi; extra=w; return [pos, serial, exam, panel, d['PDF page']||'', d['Printed page']||'', target, meaning, hindi, freq, extra, 1, '']; } } else if(w.trim().includes(' ')){eligible=false;reason='merged word (space)';} else if(!jsCheckSingle(w.trim()) && w.trim()!=='Manége'){eligible=false;reason='ambiguous OCR (word)';} target=w.trim(); meaning=defi; if(w.trim()==='Manége') eligible=true; }
  else if(kind==='worddef_foreign'){ const w=d['Words']||''; const origin=d['Origin']||''; const defi=d['Definition']||''; if(bad(w)||bad(defi)){eligible=false;reason='unreadable';} else if(!w.trim()||!defi.trim()){eligible=false;reason='missing field';} else if(/\d/.test(w)){eligible=false;reason='ambiguous OCR';} else if(w.split(' ').length>3){eligible=false;reason='ambiguous OCR';} else if(w.split(' ').some(t=>t.length<2)){eligible=false;reason='ambiguous OCR';} target=w.trim(); meaning=defi; extra=origin; }
  else if(kind==='root'){ const root=d['Root word']||''; const meaningRaw=d['Meaning']||''; const examples=d['Examples']||''; if(bad(meaningRaw)){eligible=false;reason='unreadable';} else if(!root.trim()||!meaningRaw.trim()){eligible=false;reason='missing field';} else if(['root word','oot word','examples'].includes(root.trim().toLowerCase())){eligible=false;reason='header fragment';} else if(!/^[A-Za-z][A-Za-z\/, \-]*$/.test(root.trim())){eligible=false;reason='ambiguous OCR (root)';} else if(/\d/.test(meaningRaw)){eligible=false;reason='ambiguous OCR (digit in meaning)';} else if(meaningRaw.trim().length<3){eligible=false;reason='too short';} else if(/[^\x00-\x7F]/.test(meaningRaw)){eligible=false;reason='ambiguous OCR (non-ASCII meaning)';} else if([']','}','§','H','1','[',')'].includes(meaningRaw.trim())){eligible=false;reason='ambiguous OCR';} target=root.trim(); meaning=meaningRaw; extra=examples; }
  else { eligible=false; reason='unknown kind'; }
  return [pos, serial, exam, panel, d['PDF page']||'', d['Printed page']||'', target, meaning, hindi, freq, extra, eligible?1:0, reason];
}
function jsCleanPracticeRow(leaf, d, pos){
  if(leaf.kind==='delhi'){ const qao=d['Question and options']||''; const ans=d['Answer']||''; const serial=d['SN']||''; const m=qao.match(/^([\s\S]*?)\s+1\)\s*([\s\S]*?)\s+2\)\s*([\s\S]*?)\s+3\)\s*([\s\S]*?)\s+4\)\s*([\s\S]*)$/); if(!m) return [pos, '', serial, d['PDF page']||'', d['Printed page']||'', qao, [], -1, 0, 'cannot parse question/options divisions']; const stem=m[1].trim(); const opts=[m[2].trim(),m[3].trim(),m[4].trim(),m[5].trim()]; let eligible=true, reason=''; let idx=null; if(stem.length<3||opts.some(o=>!o||o.length>60)){eligible=false;reason='ambiguous options';} else { for(let i=0;i<4;i++) if(opts[i].toLowerCase()===ans.trim().toLowerCase()) idx=i; if(idx==null){eligible=false;reason='answer not in options';} } return [pos, '', serial, d['PDF page']||'', d['Printed page']||'', stem, opts, idx==null?-1:idx, eligible?1:0, reason]; }
  const set_no=d['Set']||''; const sn=d['SN']||''; const q=d['Question']||''; const opts=[d['A']||'',d['B']||'',d['C']||'',d['D']||'']; const key=(d['Key']||'').trim().toLowerCase(); const keyIdx={'a':0,'b':1,'c':2,'d':3}[key]??-1; let eligible=true, reason='';
  if(keyIdx===-1){eligible=false;reason='missing/invalid key';} else if(opts.some(o=>!o.trim())){eligible=false;reason='missing options (embedded options / OCR split)';} else if(/\(a\)|\(b\)|\(c\)|\(d\)/i.test(q)){eligible=false;reason='embedded options in stem';} else if(opts.some(o=>o.toLowerCase().includes('[unreadable'))||q.toLowerCase().includes('[unreadable')){eligible=false;reason='unreadable';} else if(q.trim().length<3){eligible=false;reason='stem too short';} else if(['practice_ows','practice_syn','practice_ant'].includes(leaf.kind)){ if(opts.some(o=>{const t=o.trim(); if(!t.includes(' ')) return false; if(/[\u00a9\u00a2()\[\]|\u00b0\u00a7\/]/.test(t)||/\d/.test(t)) return true; const words=t.split(/\s+/); if(words.length>3) return true; if(t.length>25) return true; const low=' '+t.toLowerCase()+' '; if([' of ',' for ',' to ',' and ',' or ',' a ',' the ',' is ',' in ',' with '].some(x=>low.includes(x))) return true; return false;})){eligible=false;reason='ambiguous OCR (option contains space / merged stem)';} else if(opts.some(o=>o.trim().length<1||o.trim().length>40)){eligible=false;reason='ambiguous option length';} else if(new Set(opts.map(o=>o.trim().toLowerCase())).size<4){eligible=false;reason='duplicate options';} } else if(leaf.kind==='practice_idiom'){ if(['PRAGTIGE','OiK','Tdi','))','(Tdi'].some(x=>q.includes(x))){eligible=false;reason='ambiguous OCR (garbage in stem)';} else if(opts.some(o=>o.trim().length<3||o.trim().length>140)){eligible=false;reason='ambiguous option length';} else if(new Set(opts.map(o=>o.trim().toLowerCase())).size<4){eligible=false;reason='duplicate options';} } else if(leaf.kind==='practice_spell'){ if(opts.some(o=>o.trim().includes(' '))){eligible=false;reason='ambiguous OCR (option space)';} else if(new Set(opts.map(o=>o.trim().toLowerCase())).size<4){eligible=false;reason='duplicate options';} }
  if(['practice_syn','practice_ant'].includes(leaf.kind)){ if(q.trim().includes(' ')){eligible=false;reason='ambiguous OCR (stem space / merged)';} else if(!/^[A-Za-z\-']+$/.test(q.trim())){eligible=false;reason='ambiguous OCR (stem)';} }
  return [pos, set_no, sn, d['PDF page']||'', d['Printed page']||'', q, opts, keyIdx, eligible?1:0, reason];
}
async function importDocxFile(file, statusEl){
  statusEl.innerHTML='<p>Reading DOCX\u2026 this may take a few seconds.</p>';
  try{
    if(file.size>MAX_DOCX_BYTES) throw new Error('DOCX file exceeds the 25 MB safety limit.');
    const buf=await file.arrayBuffer(); const files=await unzipDocx(buf); const xml=files.get('word/document.xml'); if(!xml) throw new Error('word/document.xml not found in DOCX.');
    if(/<!(?:DOCTYPE|ENTITY)\b/i.test(xml)) throw new Error('Unsafe XML declarations are not permitted in DOCX files.');
    const parser=new DOMParser(); const doc=parser.parseFromString(xml,'application/xml'); if(doc.getElementsByTagName('parsererror').length) throw new Error('Could not parse document.xml.');
    const body=doc.getElementsByTagName('w:body')[0]||doc.documentElement; const raw={}; for(const l of state.bank.leaves) raw[l.id]=[];
    let cur=null, curH4=null;
    const getText=(el)=>{ let s=''; const ts=el.getElementsByTagName('w:t'); for(let i=0;i<ts.length;i++) s+=(ts[i].textContent||''); return s; };
    const getStyle=(pEl)=>{ const pPr=pEl.getElementsByTagName('w:pPr')[0]; if(!pPr) return ''; const st=pPr.getElementsByTagName('w:pStyle')[0]; if(!st) return ''; return (st.getAttribute('w:val')||'').replace(/ /g,''); };
    for(let i=0;i<body.childNodes.length;i++){
      const child=body.childNodes[i]; if(child.nodeType!==1) continue; const tag=child.tagName||'';
      if(tag.endsWith('p')){ const txt=getText(child).trim(); const style=getStyle(child); if(style.startsWith('Heading')){ if(['Heading3','Heading4'].includes(style)){ if(['Source OCR blocks','Printed answer keys','Exam references in printed headings'].includes(txt)){ curH4=txt; } else { const lid=headingToLeafJS(txt); if(lid){ cur=lid; curH4=null; } } } } }
      else if(tag.endsWith('tbl')){ if(curH4) continue; if(!cur) continue; const trs=child.getElementsByTagName('w:tr'); if(!trs.length) continue; const hdr=[]; const firstTr=trs[0]; const firstTcs=firstTr.getElementsByTagName('w:tc'); for(let j=0;j<firstTcs.length;j++) hdr.push(getText(firstTcs[j]).trim()); for(let r=1;r<trs.length;r++){ const tcs=trs[r].getElementsByTagName('w:tc'); const dict={}; for(let c=0;c<tcs.length;c++){ dict[hdr[c]||('col'+c)]=getText(tcs[c]).trim(); } raw[cur].push(dict); } }
    }
    const newLeaves=[];
    for(const leaf of state.bank.leaves){ const rowsOut=[]; const list=raw[leaf.id]||[]; list.forEach((d,idx)=>{ const pos=idx+1; if(isPracticeKind(leaf.kind)) rowsOut.push(jsCleanPracticeRow(leaf,d,pos)); else rowsOut.push(jsCleanVocabRow(leaf,d,pos)); }); newLeaves.push({id:leaf.id, code:leaf.code, title:leaf.title, section:leaf.section, part:leaf.part, kind:leaf.kind, rows:rowsOut}); }
    const totalSrc=newLeaves.reduce((a,l)=>a+l.rows.length,0);
    if(totalSrc<1000) throw new Error('Only '+totalSrc+' table rows were found. This does not look like the full book. Your previous bank was kept.');
    const newBank=repairLegacyBank({version:1, leaves:newLeaves});
    if(newLeaves.some(l=>!l.rows.length))throw new Error('One or more required subsections are missing.'); if(!await storageSet('bank', newBank))throw new Error('Could not persist the imported bank.'); state.bank=newBank; state.selected=new Set(['A1']); state.perLeaf={};
    statusEl.innerHTML='<p style="color:#15803d"><strong>Imported.</strong> '+totalSrc+' source rows. Counts and answers now come from this import.</p>';
    renderImport(); renderBuilder();
  }catch(e){ statusEl.innerHTML='<p style="color:#b91c1c">Import failed: '+esc(e.message)+' Your previous bank was kept.</p>'; }
}
function renderImport(){
  const el=document.getElementById('view-import');
  let rowsHtml=state.bank.leaves.map(leaf=>{ const src=leaf.rows.length; const elig=leaf.rows.filter(r=> rowEligible(leaf,r)).length; const excl=src-elig; const reasons={}; for(const r of leaf.rows){ const e=rowEligible(leaf,r); if(!e){ const rs=reviewFor(leaf,r)?.quarantine || (qualityHold.has(leaf.id+':'+r[0])?'Manual OCR quality hold':(isVocabKind(leaf.kind)?r[12]:r[9])||'Invalid or ambiguous row'); reasons[rs]=(reasons[rs]||0)+1; } } const top=Object.entries(reasons).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>esc(k)+' ('+v+')').join('; '); return '<tr><td>'+esc(leaf.code)+' \u2014 '+esc(leaf.title)+'</td><td>'+src+'</td><td>'+elig+'</td><td>'+excl+'</td><td>'+(top||'\u2014')+'</td></tr>'; }).join('');
  const totalSrc=state.bank.leaves.reduce((a,l)=>a+l.rows.length,0); const totalElig=state.bank.leaves.reduce((a,l)=>a+l.rows.filter(r=>rowEligible(l,r)).length,0);
  el.innerHTML='<h2>Question bank</h2><p class="muted">Import a DOCX to replace the local question bank. OCR-derived entries may contain errors; excluded rows are not scored. The supplied source text is retained.</p><div class="card"><label>Choose the DOCX file<input id="docxInput" type="file" accept=".docx"></label><div id="importStatus" style="margin-top:10px"></div><p class="muted">The file is parsed in this browser. Nothing is uploaded.</p></div><div class="card" style="margin-top:12px"><h3>Question bank audit</h3><p class="muted">Total source '+totalSrc+' \u2022 Eligible '+totalElig+' \u2022 Excluded '+(totalSrc-totalElig)+'. Excluded rows are hidden from tests and drills. Top exclusion reasons are shown per leaf.</p><table><thead><tr><th>Subsection</th><th>Source</th><th>Eligible</th><th>Excluded</th><th>Top exclusion reasons</th></tr></thead><tbody>'+rowsHtml+'</tbody></table></div>';
  document.getElementById('docxInput').addEventListener('change',async(e)=>{ const f=e.target.files[0]; if(!f) return; await importDocxFile(f, document.getElementById('importStatus')); });
}
// ---------- Router / init ----------
function showView(name){
  for(const v of ['builder','exam','results','myresults','import','print']){
    const el=document.getElementById('view-'+v);
    el.classList.toggle('hidden',v!==name);el.classList.toggle('studio-enter',v===name&&['builder','results','myresults'].includes(name));
  }
  document.querySelectorAll('#mainnav a').forEach(a=>{ a.classList.toggle('active', a.dataset.nav===name || (name==='results'&&a.dataset.nav==='myresults') || (name==='print'&&a.dataset.nav==='myresults')); });
}
async function resumeSavedTest(){
  if(attemptAction)return;
  const prog=await loadInProgress();
  if(attemptAction||prog?.status!=='in-progress')return;
  pauseActive();stopTimer();recallState={};state.current=prog;
  location.hash='#/exam';
}
async function updateResumeBtn(){
  const prog=await loadInProgress();const btn=document.getElementById('resumeBtn');
  const show=prog?.status==='in-progress'&&location.hash!=='#/exam';
  btn.classList.toggle('hidden',!show);
  if(show){btn.textContent='Resume test ('+prog.questions.length+')';btn.onclick=resumeSavedTest;}
}
let routeVersion=0;
async function route(){
  const version=++routeVersion;const h=location.hash||'#/builder';
  if(h!=='#/exam'){
    const dialog=document.getElementById('finishModal');if(dialog?.open)dialog.close();
    pauseActive();stopTimer();const leaving=state.current;
    if(leaving?.status==='in-progress'){freezeAttempt(leaving);await saveInProgress(leaving);if(state.current===leaving&&version===routeVersion){state.current=null;recallState={};}}
  }
  if(version!==routeVersion||h!==(location.hash||'#/builder'))return;
  await updateResumeBtn();
  if(version!==routeVersion||h!==(location.hash||'#/builder'))return;
  if(h==='#/exam'){ showView('exam'); await renderExam(); }
  else if(h.startsWith('#/results/')){ showView('results'); showLoading('results'); await renderResults(h.split('/')[2]); }
  else if(h.startsWith('#/print/')){ showView('print'); await renderPrint(h.split('/')[2]); }
  else if(h.startsWith('#/myresults')){ showView('myresults'); showLoading('myresults'); await renderMyResults(); }
  else if(h.startsWith('#/import')){ showView('import'); renderImport(); }
  else { showView('builder'); renderBuilder(); }
}
// Delegated, optional visual feedback. Never intercept the control's native click.
document.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!motionAllowed())return;
  const button=e.target.closest('#view-builder .start:not(:disabled)');if(!button)return;
  const rect=button.getBoundingClientRect();
  button.style.setProperty('--spot-x',(e.clientX-rect.left)+'px');
  button.style.setProperty('--spot-y',(e.clientY-rect.top)+'px');
},{passive:true});
document.addEventListener('pointerdown',e=>{
  if(!motionAllowed()||e.button!==0)return;
  const button=e.target.closest('#view-builder .letter-key,#view-builder .start,#view-builder .presets button');
  if(!button||button.disabled)return;
  const rect=button.getBoundingClientRect(),size=2*Math.hypot(rect.width,rect.height);
  const ripple=document.createElement('span');ripple.className='studio-ripple';ripple.setAttribute('aria-hidden','true');
  ripple.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(e.clientX-rect.left-size/2)+'px;top:'+(e.clientY-rect.top-size/2)+'px';
  button.querySelector('.studio-ripple')?.remove();button.append(ripple);
  ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});setTimeout(()=>ripple.remove(),600);
},{passive:true});
window.addEventListener('hashchange', route);
async function loadExternalBank(){
  const src=bankEl?.dataset?.bankSrc;
  if(BANK?.leaves?.length||!src||typeof fetch!=='function') return true;
  const builderEl=document.getElementById('view-builder');
  if(builderEl) builderEl.innerHTML='<p class="muted loading-status" role="status">Loading vocabulary bank…</p>';
  const cacheKey='bank-cache:'+src;
  try{
    const cached=await storageGet(cacheKey,null);
    if(cached?.leaves?.length){ setPublishedBank(cached); return true; }
  }catch{}
  try{
    const res=await fetch(src);
    if(!res.ok) throw new Error('HTTP '+res.status);
    const data=await res.json();
    if(!data||!Array.isArray(data.leaves)||!data.leaves.length) throw new Error('Invalid vocabulary bank data.');
    setPublishedBank(data);
    storageSet(cacheKey,data).catch(()=>{});
    return true;
  }catch(e){
    if(builderEl) builderEl.innerHTML='<div class="card" role="alert"><h2>Could not load the vocabulary bank</h2><p class="muted">'+esc(e.message||'Please check your connection and try again.')+'</p><button class="btn" type="button" id="retryBankBtn">Retry</button></div>';
    document.getElementById('retryBankBtn')?.addEventListener('click',async()=>{ if(await loadExternalBank()){ if(!location.hash) location.hash='#/builder'; else await route(); } });
    return false;
  }
}
(async function init(){
  try{ await Promise.race([idbOpen(), new Promise(r=>setTimeout(()=>r(false), 1500))]); }catch(e){}
  let hasCustom=false;
  try{ const stored=await storageGet('bank',null); if(stored && stored.leaves && stored.leaves.length){ state.bank=repairLegacyBank(stored); hasCustom=true; } }catch(e){}
  if(!hasCustom){
    const ok=await loadExternalBank();
    if(!ok) return;
  }else if(bankEl?.dataset?.bankSrc && !BANK?.leaves?.length){
    // Background-load published bank reviews for custom-imported banks if available.
    loadExternalBank().then(()=>{ state.bank=repairLegacyBank(state.bank); }).catch(()=>{});
  }
  if(!location.hash) location.hash='#/builder'; else await route();
})();
