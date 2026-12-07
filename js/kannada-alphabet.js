const root=document.querySelector('.ge-study');
if(root){
const locale=JSON.parse(root.dataset.kaTranslations);
let mode='bilingual';
const languageKey='biosins.general.kannada.language.v1';
const choices=[...root.querySelectorAll('[data-ka-mode]')];
const textMap={...locale.ui,'Home':'ಮುಖಪುಟ','General Competitive Exams':'ಸಾಮಾನ್ಯ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳು','State government exams':'ರಾಜ್ಯ ಸರ್ಕಾರಿ ಪರೀಕ್ಷೆಗಳು','Karnataka':'ಕರ್ನಾಟಕ','FDA & SDA':'ಪ್ರಥಮ ಮತ್ತು ದ್ವಿತೀಯ ದರ್ಜೆ ಸಹಾಯಕರು','Paper II':'ಪತ್ರಿಕೆ 2','General Kannada':'ಸಾಮಾನ್ಯ ಕನ್ನಡ','Kannada Alphabet':'ಕನ್ನಡ ವರ್ಣಮಾಲೆ','Kannada Alphabet — ವರ್ಣಮಾಲೆ':'ಅಧ್ಯಾಯ 1: ಕನ್ನಡ ವರ್ಣಮಾಲೆ','BioSins / General exam preparation':'ಬಯೋಸಿನ್ಸ್ / ಸಾಮಾನ್ಯ ಪರೀಕ್ಷಾ ಸಿದ್ಧತೆ','Detailed General Kannada study, interactive letters, articulation and original practice.':'ಸಾಮಾನ್ಯ ಕನ್ನಡದ ವಿಸ್ತೃತ ಅಧ್ಯಯನ, ಅಕ್ಷರಗಳು, ಉಚ್ಚಾರಣೆ ಮತ್ತು ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು.','Academics':'ಶೈಕ್ಷಣಿಕ ಅಧ್ಯಯನ','Competitive Exams':'ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳು','Explore':'ಅನ್ವೇಷಿಸಿ','My learning':'ನನ್ನ ಅಧ್ಯಯನ','Search':'ಹುಡುಕಿ','About BioSins':'ಬಯೋಸಿನ್ಸ್ ಕುರಿತು','Support BioSins':'ಬಯೋಸಿನ್ಸ್‌ಗೆ ಬೆಂಬಲ ನೀಡಿ','Skip to content':'ವಿಷಯಕ್ಕೆ ಹೋಗಿ','A little curiosity goes a long way.':'ಕುತೂಹಲವು ಜ್ಞಾನದ ದಾರಿ ತೋರಿಸುತ್ತದೆ.','Free to learn. Built with care.':'ಉಚಿತ ಕಲಿಕೆ. ಕಾಳಜಿಯಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ.','© 2026 BioSins · Free learning.':'© 2026 ಬಯೋಸಿನ್ಸ್ · ಉಚಿತ ಕಲಿಕೆ.','About':'ನಮ್ಮ ಕುರಿತು','Support':'ಬೆಂಬಲ','Privacy':'ಗೌಪ್ಯತೆ','Terms':'ನಿಯಮಗಳು','Accessibility':'ಸುಲಭ ಪ್ರವೇಶ','REFERENCE EDITION · 01':'ಉಲ್ಲೇಖ ಆವೃತ್ತಿ · 01','Breadcrumb':'ಪುಟದ ಹಾದಿ','Main navigation':'ಮುಖ್ಯ ಸಂಚರಣೆ','Mobile navigation':'ಮೊಬೈಲ್ ಸಂಚರಣೆ','Open navigation':'ಸಂಚರಣೆ ತೆರೆಯಿರಿ','Search BioSins':'ಬಯೋಸಿನ್ಸ್‌ನಲ್ಲಿ ಹುಡುಕಿ','Footer':'ಅಡಿಭಾಗ','BioSins home':'ಬಯೋಸಿನ್ಸ್ ಮುಖಪುಟ','ಅಧ್ಯಯನದ ಭಾಷೆ / Study language':'ಅಧ್ಯಯನದ ಭಾಷೆ'};
locale.titles.forEach(([en,kn])=>textMap[en]=kn);
const savedNodes=[],savedAttrs=[];
const nodes=[...root.querySelectorAll('.ka-widget'),document.querySelector('.page-intro'),document.querySelector('.breadcrumbs'),document.querySelector('.site-header'),document.querySelector('.site-footer'),document.querySelector('.skip-link')].filter(Boolean);
const lookup=s=>Object.hasOwn(textMap,s)?textMap[s]:s;
for(const host of nodes){const walker=document.createTreeWalker(host,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){const value=n.nodeValue;const trim=value.trim();if(trim&&lookup(trim)!==trim)savedNodes.push([n,value,value.replace(trim,lookup(trim))]);}for(const e of [host,...host.querySelectorAll('[aria-label],[title]')])for(const attr of ['aria-label','title']){const v=e.getAttribute(attr);if(v&&lookup(v)!==v)savedAttrs.push([e,attr,v,lookup(v)]);}}
let activeArt=null;

const cons=root.querySelector('#ge-cons'),series=root.querySelector('#ge-kag-series');
const signs=['','ಾ','ಿ','ೀ','ು','ೂ','ೃ','ೆ','ೇ','ೈ','ೊ','ೋ','ೌ','ಂ','ಃ'];
const update=()=>{series.querySelectorAll('strong').forEach((el,i)=>el.textContent=cons.value+signs[i]);};
cons.addEventListener('change',update);update();
const artDescriptions=["Back of tongue approaches the soft palate.","Tongue blade/front approaches the hard palate; modern sounds often affricated.","Tongue tip curls towards the region behind the alveolar ridge.","Tongue tip or blade approaches the upper teeth.","Both lips form the primary closure."];
root.querySelectorAll('[data-ge-art]').forEach(btn=>btn.addEventListener('click',()=>{
const index=btn.dataset.geArt;root.querySelectorAll('[data-ge-art]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
root.querySelectorAll('[data-ge-point]').forEach(g=>g.classList.toggle('ge-active',g.dataset.gePoint===index));
activeArt=Number(index);showArt();
}));
const checks=[...root.querySelectorAll('[data-ge-check]')],key='biosins.general.kannada.alphabet.revision.v2';
let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||'[]');}catch{}if(!Array.isArray(saved))saved=[];
checks.forEach((c,i)=>c.checked=saved.includes(i));
const progress=()=>{const done=checks.flatMap((c,i)=>c.checked?[i]:[]);root.querySelector('#ge-progress').textContent=done.length+' / '+checks.length+(mode==='kn'?' ಪೂರ್ಣಗೊಂಡಿವೆ':' completed');root.querySelector('#ge-revision-bar').value=done.length;root.querySelector('#ka-sidebar-progress').textContent=(mode==='kn'?'ಪುನರಾವರ್ತನೆ: ':'Revision: ')+done.length+' / '+checks.length;try{localStorage.setItem(key,JSON.stringify(done));}catch{}};
checks.forEach(c=>c.addEventListener('change',progress));progress();
const showArt=()=>{root.querySelector('#ge-art-feedback').textContent=activeArt===null?(mode==='kn'?'ಒಂದು ಸ್ಥಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.':'Select a location to highlight it.'):mode==='kn'?locale.art[activeArt]:artDescriptions[activeArt]+' '+locale.art[activeArt];};
const originalTitle=document.title;
function setLanguage(next){
 mode=next==='kn'?'kn':'bilingual';
 const pure=mode==='kn';root.dataset.kaLanguage=mode;document.documentElement.lang=pure?'kn':'en';document.title=pure?'ಕನ್ನಡ ವರ್ಣಮಾಲೆ · ಬಯೋಸಿನ್ಸ್':originalTitle;
 root.querySelectorAll('.ka-bilingual').forEach(e=>e.hidden=pure);root.querySelectorAll('.ka-kannada').forEach(e=>e.hidden=!pure);
 for(const [node,en,kn] of savedNodes)node.nodeValue=pure?kn:en;
 for(const [e,attr,en,kn] of savedAttrs)e.setAttribute(attr,pure?kn:en);
 choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kaMode===mode)));
 progress();showArt();try{localStorage.setItem(languageKey,mode);}catch{}
}
choices.forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.kaMode)));
let initial='bilingual';try{initial=localStorage.getItem(languageKey)||initial;}catch{}setLanguage(initial);
}
