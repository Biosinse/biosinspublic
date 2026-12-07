// The table remains usable without JavaScript. Enhance only the local reading layout.
const mobile=window.matchMedia('(max-width:700px)');
export function initializeRevisionTables(root=document){
for(const panel of root.querySelectorAll('.hy-table-panel')){
 if(panel.dataset.hyInitialized)continue;
 panel.dataset.hyInitialized='true';
 const controls=panel.querySelector('.hy-view-controls');
 const buttons=[...panel.querySelectorAll('[data-hy-view]')];
 const table=panel.querySelector('table');
 if(!controls||buttons.length!==2||!table)continue;
 let manual=false;
 function apply(view){
  panel.classList.toggle('hy-cards',view==='cards');
  // Explicit roles preserve table semantics in browsers where grid/block table styling changes the accessibility tree.
  table.setAttribute('role','table');
  for(const [selector,role] of [['thead,tbody','rowgroup'],['tr','row'],['thead th','columnheader'],['tbody th','rowheader'],['td','cell']]){
   for(const element of table.querySelectorAll(selector))element.setAttribute('role',role);
  }
  for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.hyView===view));
 }
 for(const button of buttons)button.addEventListener('click',()=>{manual=true;apply(button.dataset.hyView);});
 apply(mobile.matches?'cards':'table');controls.hidden=false;
 mobile.addEventListener('change',e=>{if(!panel.isConnected)return;if(!manual)apply(e.matches?'cards':'table');});
 // Use normal print table layout, then restore the chosen reading mode.
 let wasCards=false;
 window.addEventListener('beforeprint',()=>{wasCards=panel.classList.contains('hy-cards');panel.classList.remove('hy-cards');});
 window.addEventListener('afterprint',()=>{if(wasCards)panel.classList.add('hy-cards');});
}

}
initializeRevisionTables();
