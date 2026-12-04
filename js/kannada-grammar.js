const root=document.querySelector('[data-kg-chapter]');
if(root){
 const langKey='biosins.general.kannada.language.v1';
 const key='biosins.general.kannada.'+root.dataset.kgChapter+'.checks.v1';
 let mode='bilingual';try{if(localStorage.getItem(langKey)==='kn')mode='kn';}catch{}
 const setMode=m=>{mode=m;root.dataset.kaLanguage=m;root.querySelectorAll('.kg-english').forEach(el=>el.hidden=m!=='bilingual');root.querySelectorAll('[data-kg-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kgMode===m)));try{localStorage.setItem(langKey,m);}catch{}};
 const modeButtons=[...root.querySelectorAll('[data-kg-mode]')];
 modeButtons.forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.kgMode)));
 setMode(mode);
 modeButtons.forEach(b=>b.disabled=false);
 const fields=[...root.querySelectorAll('[data-kg-question]')];
 const quiz=root.querySelector('#ge-quiz');
 const attemptKey=root.hasAttribute('data-kg-save-quiz')?'biosins.general.kannada.'+root.dataset.kgChapter+'.quiz.v1':null;
 let attempt=[];
 if(attemptKey){try{attempt=JSON.parse(localStorage.getItem(attemptKey)||'[]');}catch{}}
 fields.forEach((field,i)=>field.querySelectorAll('input').forEach(input=>{input.checked=Array.isArray(attempt)&&attempt[i]===input.value;}));
 const save=()=>{if(attemptKey)try{localStorage.setItem(attemptKey,JSON.stringify(fields.map(field=>field.querySelector('input:checked')?.value??null)));}catch{}};
 const update=()=>{let count=0,correct=0;for(const field of fields){const selected=field.querySelector('input:checked');const feedback=field.querySelector('.ge-explanation');feedback.hidden=!selected;for(const l of field.querySelectorAll('.ge-option')){const i=l.querySelector('input');l.classList.toggle('kg-right',!!selected&&i.value===field.dataset.correct);l.classList.toggle('kg-wrong',!!selected&&i.checked&&i.value!==field.dataset.correct);}if(selected){count++;const good=selected.value===field.dataset.correct;if(good)correct++;field.querySelector('[data-kg-result]').textContent=good?'ಸರಿಯಾದ ಉತ್ತರ!':'ಉತ್ತರವನ್ನು ಮತ್ತೊಮ್ಮೆ ಗಮನಿಸಿ.';}}root.querySelector('[data-kg-progress]').value=count;root.querySelector('[data-kg-count]').textContent=count+' / '+fields.length;root.querySelector('[data-kg-score]').textContent='ಸರಿಯಾದ ಉತ್ತರಗಳು: '+correct+' / '+fields.length+' · ಉತ್ತರಿಸಿದವು: '+count;};
 if(quiz){
 quiz.addEventListener('change',()=>{update();save();});
 quiz.addEventListener('reset',event=>{
  event.preventDefault();
  fields.forEach(field=>field.querySelectorAll('input').forEach(input=>{input.checked=false;}));
  update();save();
 });
 update();
 }
 const checks=[...root.querySelectorAll('[data-kg-check]')];let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||'[]');}catch{}if(!Array.isArray(saved))saved=[];checks.forEach((c,i)=>{c.checked=saved.includes(i);c.addEventListener('change',()=>{try{localStorage.setItem(key,JSON.stringify(checks.flatMap((x,j)=>x.checked?[j]:[])));}catch{}});});
 root.querySelector('[data-kg-direction]')?.addEventListener('change',event=>{const rev=event.target.value==='1';root.querySelectorAll('[data-kg-pair]').forEach(d=>{d.open=false;d.querySelector('[data-kg-prompt]').textContent=rev?d.dataset.second:d.dataset.first;d.querySelector('[data-kg-answer]').textContent=rev?d.dataset.first:d.dataset.second;});});

 const bank=root.querySelector('[data-kg-bank]');
 if(bank){
  const search=bank.querySelector('[data-kg-bank-search]'),filter=bank.querySelector('[data-kg-bank-filter]'),reset=bank.querySelector('[data-kg-bank-reset]');
  const normalize=value=>value.normalize('NFC').toLowerCase().trim();
  const groups=[...bank.querySelectorAll('[data-kg-bank-block]')].map(group=>({group,rows:[...group.querySelectorAll('[data-kg-bank-row]')].map(row=>({row,text:normalize([...row.cells].map(cell=>cell.textContent).join(' '))}))}));
  const total=groups.reduce((count,g)=>count+g.rows.length,0);
  const apply=()=>{
   const tokens=normalize(search.value).split(/\s+/).filter(Boolean);let visible=0;
   for(const {group,rows} of groups){
    let inGroup=0;
    const selected=filter.value==='all'||filter.value===group.dataset.kgBankBlock;
    for(const {row,text} of rows){row.hidden=!(selected&&tokens.every(token=>text.includes(token)));if(!row.hidden)inGroup++;}
    group.hidden=inGroup===0;visible+=inGroup;
   }
   bank.querySelector('[data-kg-bank-count]').textContent=visible+' / '+total;
   bank.querySelector('[data-kg-bank-empty]').hidden=visible!==0;
  };
  search.addEventListener('input',apply);filter.addEventListener('change',apply);
  reset.addEventListener('click',()=>{search.value='';filter.value='all';apply();search.focus();});
  for(const control of [search,filter,reset])control.disabled=false;
  apply();
 }

}
