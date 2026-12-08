const root=document.querySelector('[data-exam-selector]');
if(root){
 const section=root.closest('#my-exams'),list=section.querySelector('[data-selected-exams]'),status=section.querySelector('[data-exam-selection-status]');
 const opener=section.querySelector('[data-exam-select-open]'),options=root.querySelector('[data-exam-options]'),step=root.querySelector('[data-exam-step]'),back=root.querySelector('[data-exam-back]'),next=root.querySelector('[data-exam-next]');
 const key='biosins.selected-exams.v1';
 let tree=[],available=new Map(),saved=[],stack=[],choice=null;
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 function persist(){try{localStorage.setItem(key,JSON.stringify(saved));return true;}catch{return false;}}
 function renderSaved(){
  list.replaceChildren();
  if(!saved.length){const p=el('p','No exams selected yet. Add your first exam.');p.className='my-exams-empty';list.append(p);return;}
  for(const id of saved){const item=available.get(id);if(!item){const card=el('article');card.className='my-exam-card';card.append(el('span','Archived selection: '+id),el('small','Saved locally; available again when restored.'));list.append(card);continue;}
   const card=el('article');card.className='my-exam-card';
   const link=el('a',item.display);link.href=item.path;card.append(link);
   if(item.shared)card.append(el('small','Shared preparation pathway'));
   const remove=el('button','Remove');remove.type='button';remove.setAttribute('aria-label','Remove '+item.display);
   remove.onclick=()=>{saved=saved.filter(x=>x!==id);const ok=persist();renderSaved();status.textContent=ok?'Exam removed.':'Exam removed for this visit only.';opener.focus();};
   card.append(remove);list.append(card);
  }
 }
 function renderStep(){
  options.replaceChildren();choice=null;next.disabled=true;next.textContent='Next';back.disabled=!stack.length;
  step.textContent='Step '+(stack.length+1)+' · '+(stack.length?stack.map(n=>n.label).join(' › '):'Choose your learning area');
  const items=stack.at(-1)?.children||tree;
  for(const [i,item] of items.entries()){
   const label=el('label');const radio=el('input');radio.type='radio';radio.name='exam-choice';radio.value=String(i);
   radio.onchange=()=>{choice=item;next.disabled=false;next.textContent=item.children?'Next':'Add exam';};
   label.append(radio,el('span',item.label));options.append(label);
  }
  options.querySelector('input')?.focus();
 }
 opener.onclick=()=>{if(!tree.length){status.textContent='Exam selector is unavailable. Use the examination directories above.';return;}stack=[];root.showModal();renderStep();};
 root.querySelector('[data-exam-select-close]').onclick=()=>root.close();
 root.addEventListener('close',()=>{if(location.hash==='#select-exam')history.replaceState(null,'',location.pathname+location.search+'#my-exams');opener.focus();});
 back.onclick=()=>{stack.pop();renderStep();};
 next.onclick=()=>{if(!choice)return;if(choice.children){stack.push(choice);renderStep();return;}
  if(!saved.includes(choice.id))saved.push(choice.id);
  const ok=persist();renderSaved();root.close();status.textContent=ok?'Exam added to My Exams.':'Exam added for this visit only; browser storage is unavailable.';
 };
 opener.disabled=true;
 fetch('/data/exam-selection.json').then(r=>{if(!r.ok)throw Error('catalogue');return r.json();}).then(data=>{
  if(!Array.isArray(data))throw Error('catalogue');
  tree=data;
  function visit(items,parents=[]){for(const item of items){if(item.children)visit(item.children,[...parents,item.label]);else if(/^\/exams\/[a-z0-9/_-]+\/$/.test(item.path)){available.set(item.id,{...item,display:parents.length>=3&&parents[0]==='Biology & Life Sciences'?parents.at(-1)+' · '+item.label:item.label});}}}
  visit(tree);
  try{const stored=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(stored))saved=[...new Set(stored.filter(id=>typeof id==='string'))];}catch{}
  renderSaved();opener.disabled=false;
  function openFromHeader(){if(location.hash==='#select-exam'&&!root.open)opener.click();}
  addEventListener('hashchange',openFromHeader);openFromHeader();
 }).catch(()=>{status.textContent='Exam selector could not load. Browse the examination directories above.';});
}
