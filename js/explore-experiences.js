// These controls enhance existing static content; no account or network requests.
for(const root of document.querySelectorAll('[data-ex-scale]')){
 const select=root.querySelector('[data-scale-select]');
 const update=()=>{for(const panel of root.querySelectorAll('[data-scale-panel]'))panel.hidden=panel.dataset.scalePanel!==select.value;for(const dot of root.querySelectorAll('[data-scale-dot]'))dot.setAttribute('r',dot.dataset.scaleDot===select.value?'9':'5');};
 select.addEventListener('change',update);update();
}
for(const filter of document.querySelectorAll('[data-ex-filter]')){
 const query=filter.querySelector('[data-ex-query]'),count=filter.querySelector('[data-ex-count]'),list=filter.parentElement.querySelector('[data-ex-list]');if(!list)continue;
 const rows=[...list.querySelectorAll('[data-ex-search]')];
 const update=()=>{const q=query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let visible=0;for(const row of rows){row.hidden=!q.every(word=>row.dataset.exSearch.includes(word));if(!row.hidden)visible++;}count.textContent=visible+' of '+rows.length+' stories';};
 filter.hidden=false;query.addEventListener('input',update);update();
}
