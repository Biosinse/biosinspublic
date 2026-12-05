const root=document.querySelector('[data-alar-reference]');
if(root){
 const get=s=>root.querySelector(s),search=get('[data-alar-search]'),field=get('[data-alar-field]'),letter=get('[data-alar-letter]'),type=get('[data-alar-type]'),reset=get('[data-alar-reset]'),status=get('[data-alar-status]'),results=get('[data-alar-results]'),retry=get('[data-alar-retry]'),pagination=get('[data-alar-pagination]'),prev=get('[data-alar-prev]'),next=get('[data-alar-next]'),pageLabel=get('[data-alar-page]');
 const normalize=v=>String(v).normalize('NFC').trim().toLocaleLowerCase();
 const pageSize=25,base='/data/alar-reference/';let rows=[],filtered=[],page=0,loading=false,debounce;
 const el=(tag,value,cls)=>{const e=document.createElement(tag);if(value!==undefined)e.textContent=value;if(cls)e.className=cls;return e;};
 const link=(label,url)=>{const a=el('a',label);a.href=url;return a;};
 function makeCard(row){
  const article=el('article',undefined,'alar-entry'),head=el('div',undefined,'alar-entry-head'),title=el('h3',row.word);title.lang='kn';head.append(title,link('Original entry','https://alar.ink/dictionary/kannada/english/'+encodeURIComponent(row.word)));article.append(head);
  const senses=row.senses.filter(s=>!type.value||s.type===type.value),list=el('ol',undefined,'alar-senses');const add=(s,target)=>{const item=el('li'),label=el('span',s.type,'alar-pos'),meaning=el('span',s.meaning);meaning.lang='en';item.append(label,meaning);target.append(item);};
  senses.slice(0,3).forEach(s=>add(s,list));article.append(list);
  if(senses.length>3){const details=el('details'),summary=el('summary','More meanings ('+(senses.length-3)+')'),rest=el('ol',undefined,'alar-senses');rest.start=4;senses.slice(3).forEach(s=>add(s,rest));details.append(summary,rest);article.append(details);}
  if(row.editorial&&(!type.value||senses.some(s=>s.id===row.editorial.senseId))){const note=el('section',undefined,'alar-editorial'),selected=row.senses.find(s=>s.id===row.editorial.senseId);note.dataset.alarEditorial='';note.append(el('h4','ಕನ್ನಡ ವಿವರಣೆ · BioSins study note'),el('p',selected.meaning,'alar-note'));const meaning=el('p',row.editorial.meaning);meaning.lang='kn';const example=el('p','ಉದಾಹರಣೆ: '+row.editorial.example);example.lang='kn';note.append(meaning,example);article.append(note);}
  if(row.omitted)article.append(el('p','Additional source senses: consult the original entry.','alar-note'));return article;
 }
 function render(){
  const count=filtered.length,pages=Math.max(1,Math.ceil(count/pageSize));page=Math.min(page,pages-1);
  const fragment=document.createDocumentFragment();filtered.slice(page*pageSize,(page+1)*pageSize).forEach(row=>fragment.append(makeCard(row)));results.replaceChildren(fragment);
  status.textContent=count?count.toLocaleString('en-IN')+' matching headwords · showing '+(page*pageSize+1)+'–'+Math.min(count,(page+1)*pageSize):'No matching headwords in this selected reference. Try a different word or filter.';
  pagination.hidden=!count;prev.disabled=page===0;next.disabled=page>=pages-1;pageLabel.textContent='Page '+(page+1)+' of '+pages;
 }
 function filter(){
  const q=normalize(search.value),f=field.value,l=letter.value,t=type.value;page=0;
  filtered=rows.filter(row=>(!l||row.word.startsWith(l))&&(!t||row.senses.some(s=>s.type===t))&&(!q||(f!=='meaning'&&row.wordKey.includes(q))||(f!=='word'&&(row.senses.some(s=>(!t||s.type===t)&&s.key.includes(q))||(!t||row.senses.some(s=>s.type===t&&s.id===row.editorial?.senseId))&&row.editorial&&normalize(row.editorial.meaning+' '+row.editorial.example).includes(q)))));
  if(q&&f!=='meaning')filtered.sort((a,b)=>(a.wordKey===q?0:a.wordKey.startsWith(q)?1:2)-(b.wordKey===q?0:b.wordKey.startsWith(q)?1:2)||a.order-b.order);
  render();
 }
 function fillSelect(select,values){for(const v of values){const option=el('option',v);option.value=v;select.append(option);}}
 async function init(){
  if(loading)return;loading=true;retry.hidden=true;status.textContent='Loading the selected dictionary reference…';
  try{
   const manifestResponse=await fetch(base+'selected-4047.json');if(!manifestResponse.ok)throw Error('Manifest unavailable');const manifest=await manifestResponse.json();
   if(!Array.isArray(manifest.parts)||!manifest.parts.length||manifest.parts.some(p=>!/^data\/alar-reference\/part-\d{2}\.json$/.test(p.path)))throw Error('Invalid manifest');
   const parts=await Promise.all(manifest.parts.map(async p=>{const r=await fetch('/'+p.path);if(!r.ok)throw Error('Data unavailable');const d=await r.json();if(d.records?.length!==p.headwords)throw Error('Incomplete data');return d.records;}));
   const editorialResponse=await fetch(base+'editorial-01.json');if(!editorialResponse.ok)throw Error('Editorial data unavailable');const editorialData=await editorialResponse.json();const editorial=new Map(editorialData.records.map(r=>[r.word,r]));
   rows=parts.flat().map((row,order)=>({...row,editorial:editorial.get(row.word),order,wordKey:normalize(row.word),senses:row.senses.map(s=>({...s,key:normalize(s.meaning)}))}));
   if(rows.length!==manifest.stats.headwords||new Set(rows.map(r=>r.word)).size!==rows.length)throw Error('Invalid dictionary');
   if(editorial.size!==editorialData.records.length||rows.filter(r=>r.editorial).length!==editorial.size||rows.some(r=>r.editorial&&!r.senses.some(s=>s.id===r.editorial.senseId)))throw Error('Invalid editorial data');
   fillSelect(letter,[...new Set(rows.map(r=>[...r.word][0]))].sort((a,b)=>a.localeCompare(b,'kn')));
   fillSelect(type,[...new Set(rows.flatMap(r=>r.senses.map(s=>s.type)))].sort());
   const downloads=get('[data-alar-downloads]');downloads.replaceChildren(el('h3','Download the open database'),link('Manifest',base+'selected-4047.json'),link('Full ODbL licence',base+'LICENSE.txt'));
   for(const p of manifest.parts)downloads.append(link(p.path.split('/').pop()+' ('+p.headwords+' headwords)','/'+p.path));
   for(const control of [search,field,letter,type,reset])control.disabled=false;
   filter();
  }catch{status.textContent='Could not load the dictionary. Please retry.';retry.hidden=false;}
  finally{loading=false;}
 }
 search.addEventListener('input',()=>{clearTimeout(debounce);debounce=setTimeout(filter,150);});for(const c of [field,letter,type])c.addEventListener('change',filter);
 reset.addEventListener('click',()=>{clearTimeout(debounce);search.value='';field.value='all';letter.value='';type.value='';filter();search.focus();});
 prev.addEventListener('click',()=>{page--;render();status.scrollIntoView({block:'nearest'});});next.addEventListener('click',()=>{page++;render();status.scrollIntoView({block:'nearest'});});retry.addEventListener('click',init);
 init();
}
