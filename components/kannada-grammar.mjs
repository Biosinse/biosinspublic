import {escape} from './ui.mjs';

import {pronounRoles,pronounDistance,verbRoles,adjectiveScene,genderAgreement,numberOrchard,caseLibrary,tenseTimeline,indeclinableRain,synonymPaths,antonymAxis,meaningFork,idiomHorizon,proverbDrops,figuresRiver,prosodyBeats,sentenceProof,spellingSigns,literatureTimeline,authorWorkMap,awardRecordMap,readingEvidence} from './kannada-illustrations.mjs';
const e=escape;
const nums='ಅಆಇಈ';
const en=t=>t?'<p class="kg-english" lang="en" hidden>'+e(t)+'</p>':'';
const table=(headers,rows)=>'<div class="ge-table"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+e(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const equation=s=>{
 const [main,...note]=s.split(' · ');
 const parts=main.split(/(\s+[+=→]\s+)/);
 const rendered=parts.map((p,i)=>i%2?'<span class="kg-operator" aria-hidden="true">'+e(p.trim())+'</span>':'<span class="ka-letter kg-word"><strong lang="kn">'+e(p.trim())+'</strong></span>').join('');
 return '<div class="kg-equation"><div class="kg-equation-tiles" aria-label="'+e(main)+'">'+rendered+'</div>'+(note.length?'<small>'+e(note.join(' · '))+'</small>':'')+'</div>';
};
const categoryTiles=rows=>'<div class="ka-facts kg-category-tiles">'+rows.map(([n,kn,en])=>'<div class="ka-stat"><strong>'+e(n)+'</strong><span lang="kn">'+e(kn)+'</span><small class="kg-english" lang="en" hidden>'+e(en)+'</small></div>').join('')+'</div>';
const blocks=t=>t.trim().split(/\n\s*\n/).filter(Boolean).map(b=>{
 const lines=b.split('\n');
 let out='',para=[];
 const flush=()=>{if(para.length){out+='<p>'+e(para.join(' ').trim())+'</p>';para=[];}};
 for(let i=0;i<lines.length;i++){
  const l=lines[i];
  if(/^\s+/.test(l)&&/[=→]/.test(l)){flush();out+=equation(l.trim());}
  else if(i===0&&lines.length>1&&l.length<95&&!/[.?!“”‘’]$/.test(l)&&!/[೧೨೩೪೫೬೭೮೯೦]\./.test(l)){flush();out+='<h3>'+e(l)+'</h3>';}
  else if(l.includes(' · ')&&b.split('\n').length===1){flush();out+='<p class="kg-rule">'+e(l)+'</p>';}
  else para.push(l);
 }
 flush();return out;
}).join('');
const sandhiRows=[['ಲೋಪ','ಮಾತು + ಇಲ್ಲ = ಮಾತಿಲ್ಲ','ಉ ಲೋಪ'],['ಆಗಮ · ಯಕಾರ','ಮನೆ + ಅಲ್ಲಿ = ಮನೆಯಲ್ಲಿ','ಯ್ ಸೇರ್ಪಡೆ'],['ಆಗಮ · ವಕಾರ','ಮಗು + ಇಗೆ = ಮಗುವಿಗೆ','ವ್ ಸೇರ್ಪಡೆ'],['ಆದೇಶ','ಮಳೆ + ಕಾಲ = ಮಳೆಗಾಲ','ಕ್ → ಗ್ (ಉತ್ತರಪದ)'],['ಸವರ್ಣದೀರ್ಘ','ಗಿರಿ + ಈಶ = ಗಿರೀಶ','ಇ + ಈ = ಈ'],['ಗುಣ','ದೇವ + ಇಂದ್ರ = ದೇವೇಂದ್ರ','ಅ + ಇ = ಏ'],['ವೃದ್ಧಿ','ಜನ + ಐಕ್ಯ = ಜನೈಕ್ಯ','ಅ + ಐ = ಐ'],['ಯಣ್','ಪ್ರತಿ + ಉತ್ತರ = ಪ್ರತ್ಯುತ್ತರ','ಇ → ಯ್'],['ಜಶ್ತ್ವ','ದಿಕ್ + ಅಂತ = ದಿಗಂತ','ಕ್ → ಗ್ (ಪೂರ್ವಪದ)'],['ಶ್ಚುತ್ವ','ಶರತ್ + ಚಂದ್ರ = ಶರಚ್ಚಂದ್ರ','ತ್ + ಚ್ = ಚ್ಚ್'],['ಅನುನಾಸಿಕ','ಚಿತ್ + ಮಯ = ಚಿನ್ಮಯ','ತ್ → ನ್']];
const samasaRows=[['ತತ್ಪುರುಷ','ತಲೆನೋವು = ತಲೆಯಲ್ಲಿ ನೋವು','ಸ್ಥಳದ ಸಂಬಂಧ'],['ಕರ್ಮಧಾರಯ','ಹೆಮ್ಮರ = ಹಿರಿದಾದ ಮರ','ಗುಣ'],['ದ್ವಿಗು','ಇಮ್ಮಡಿ = ಎರಡು ಮಡಿ','ಸಂಖ್ಯೆ / ಪ್ರಮಾಣ'],['ಅಂಶಿ','ಅಂಗೈ = ಕೈಯ ಅಡಿ','ಭಾಗ ಮತ್ತು ಇಡಿ'],['ದ್ವಂದ್ವ','ತಂದೆತಾಯಿ = ತಂದೆ ಮತ್ತು ತಾಯಿ','ಸಮಪ್ರಾಮುಖ್ಯ'],['ಬಹುವ್ರೀಹಿ','ಮುಕ್ಕಣ್ಣ = ಮೂರು ಕಣ್ಣುಳ್ಳವನು','ಬೇರೊಬ್ಬ ವ್ಯಕ್ತಿ'],['ಕ್ರಿಯಾ','ಕೈಮುಗಿ = ಕೈಗಳನ್ನು ಮುಗಿ','ಕೆಲಸ'],['ಗಮಕ','ಆ ಕಲ್ಲು = ಅದು + ಕಲ್ಲು','ನಾಮಪದವನ್ನು ಗುರುತಿಸುವುದು']];
const visual=(slug,i)=>{
 if(slug==='sandhi'&&i===0)return categoryTiles([['1','ಲೋಪ','Deletion'],['2','ಆಗಮ','Insertion'],['3','ಆದೇಶ','Substitution']]);
 if(slug==='samasa'&&i===0)return categoryTiles([['1','ತತ್ಪುರುಷ','Case relationship'],['2','ಕರ್ಮಧಾರಯ','Quality'],['3','ದ್ವಿಗು','Number'],['4','ಅಂಶಿ','Part and whole'],['5','ದ್ವಂದ್ವ','Coordination'],['6','ಬಹುವ್ರೀಹಿ','External referent'],['7','ಕ್ರಿಯಾ','Action'],['8','ಗಮಕ','Modifier']]);
 if(slug==='tadbhava-tatsama'&&i===5)return categoryTiles([['1','ದೇಶ್ಯ','Native Kannada'],['2','ಅನ್ಯದೇಶ್ಯ','Other-language borrowing'],['3','ತತ್ಸಮ','Retained Sanskrit form'],['4','ತದ್ಭವ','Changed Sanskrit-derived form']]);
 if(slug==='sandhi'&&i===2)return '<figure class="kg-visual"><div class="kg-tiles"><span>ಮನೆ</span><b class="kg-insert">ಯ್</b><span>ಅಲ್ಲಿ</span><i aria-hidden="true">→</i><strong>ಮನೆಯಲ್ಲಿ</strong></div><figcaption>ಮನೆ + ಅಲ್ಲಿ = ಮನೆಯಲ್ಲಿ · ಯಕಾರಾಗಮ</figcaption></figure>';
 if(slug==='samasa'&&i===3)return '<figure class="kg-visual"><svg viewBox="0 0 440 210" role="img" aria-label="ಅಂಗೈ ಎಂದರೆ ಕೈಯ ಒಳಭಾಗ"><defs><linearGradient id="kg-hand" x2="1" y2="1"><stop stop-color="#f5d7b8"/><stop offset="1" stop-color="#c99b75"/></linearGradient></defs><path d="M180 190L171 152 132 116Q119 103 128 94Q138 87 151 98L169 115 156 52Q153 39 163 36Q175 34 179 48L190 88 188 24Q188 12 199 12Q211 12 212 25L216 82 227 28Q230 17 241 20Q252 23 249 36L242 90 258 48Q263 37 272 42Q282 47 278 60L262 115Q262 160 231 179L232 190Z" fill="url(#kg-hand)" stroke="#886347" stroke-width="2"/><ellipse cx="215" cy="128" rx="34" ry="35" fill="#d1a84e" opacity=".72" stroke="#755a32"/><path d="M240 127H326M157 53H78" stroke="#587454" stroke-width="2"/><text x="332" y="132" fill="currentColor" font-size="18">1</text><text x="40" y="58" fill="currentColor" font-size="18">2</text></svg><figcaption>ಅಂಗೈ ಎಂದರೆ ಕೈಯ ಒಳಭಾಗ</figcaption></figure>'+table(['ಸಂಖ್ಯೆ','ಹೆಸರು','ಸಂಬಂಧ'],[['1','ಅಂಗೈ','ಕೈಯ ಒಳಭಾಗ · ಅಂಶ'],['2','ಕೈ','ಇಡಿಯಾದ ವಸ್ತು · ಅಂಶಿ']])+en('1: Palm (part). 2: Hand (whole).')+'';
 if(slug==='tadbhava-tatsama'&&i===0)return '<figure class="kg-visual"><div class="kg-sky"><span>ಆಕಾಶ<small>ತತ್ಸಮ</small></span><svg viewBox="0 0 150 76" aria-hidden="true"><circle cx="106" cy="22" r="18" fill="#e8bf69"/><path d="M20 63Q1 54 13 40Q20 32 34 36Q37 13 61 17Q78 17 85 36Q102 31 111 47Q118 63 99 67H23Z" fill="#fffefa" stroke="#adc7d3" stroke-width="2"/></svg><span>ಆಗಸ<small>ತದ್ಭವ</small></span></div><figcaption>ಒಂದೇ ಆಕಾಶವನ್ನು ಸೂಚಿಸುವ ಎರಡು ಸಂಬಂಧಿತ ಪದಗಳು</figcaption></figure>';
 return '';
};
function recall(pairs){return '<section class="ge-study-section" id="recall"><h2>ಪದಜೋಡಿಗಳ ಅಭ್ಯಾಸ</h2><label>ದಿಕ್ಕು <select data-kg-direction><option value="0">ತತ್ಸಮ → ತದ್ಭವ</option><option value="1">ತದ್ಭವ → ತತ್ಸಮ</option></select></label><div class="kg-recall">'+pairs.map(p=>'<details data-kg-pair data-first="'+e(p[0])+'" data-second="'+e(p[1])+'"><summary><strong data-kg-prompt>'+e(p[0])+'</strong><small>'+e(p[2])+'</small></summary><p data-kg-answer>'+e(p[1])+'</p></details>').join('')+'</div></section>';}
export function grammarBody(c,base,chapters,curriculum=[]){
 const links=curriculum.length?curriculum.map(item=>({...item,title:item.kn})):[{number:1,slug:'alphabet',title:'ವರ್ಣಮಾಲೆ'},...chapters];
 const adjacent=(offset,label)=>{
  const item=links.find(item=>item.number===c.number+offset);
  if(!item)return '';
  const title='<span>'+label+'</span><strong>'+e(item.title)+'</strong>';
  return item.slug?'<a data-kg-'+(offset<0?'prev':'next')+' href="'+e(base+item.slug+'/')+'">'+title+'</a>':'<span class="kg-pending">'+title+'<small>ಸಿದ್ಧವಾಗುತ್ತಿದೆ</small></span>';
 };
 const adjacentNav='<nav class="kg-adjacent" aria-label="ಹಿಂದಿನ ಮತ್ತು ಮುಂದಿನ ಅಧ್ಯಾಯ">'+adjacent(-1,'ಹಿಂದಿನ ಅಧ್ಯಾಯ')+(c.number===links[links.length-1].number?'<a data-kg-finish href="'+e(base)+'">ಎಲ್ಲ 26 ಅಧ್ಯಾಯಗಳಿಗೆ ಮರಳಿ</a>':adjacent(1,'ಮುಂದಿನ ಅಧ್ಯಾಯ'))+'</nav>';
 const total=c.quiz.length;
 const bank=c.bank?.groups?.length;const extraLinks=({verbs:[['verb-roots','ಧಾತುಗಳು ಮತ್ತು ಕ್ರಿಯಾರೂಪಗಳು']],indeclinables:[['paired-words','ದ್ವಿರುಕ್ತಿ ಮತ್ತು ಜೋಡುನುಡಿಗಳು']],spelling:[['spoken-written','ಆಡುಮಾತು ಮತ್ತು ಬರಹದ ರೂಪಗಳು']],synonyms:[['difficult-words','ಕಠಿಣ ಕನ್ನಡ ಪದಾರ್ಥಗಳು']],comprehension:[['difficult-words','ಕಠಿಣ ಕನ್ನಡ ಪದಾರ್ಥಗಳು']]})[c.slug]||[];const extraBankLinks=extraLinks.map(([slug,title])=>'<p><a class="text-link" href="/subjects/general-kannada/reference/'+e(slug)+'/">'+e(title)+' — ಪದಸಂಗ್ರಹ ತೆರೆಯಿರಿ</a></p>').join('');const bankLink=bank?'<p><a class="button button-primary" href="/subjects/general-kannada/reference/'+e(c.slug)+'/">ವಿಸ್ತೃತ ಪದಸಂಗ್ರಹವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ತೆರೆಯಿರಿ</a></p>':'';
 const toc=c.sections.map((s,i)=>'<a href="#section-'+(i+1)+'">'+e(s.title)+'</a>').join('');
 const pairs=c.sections.flatMap(s=>s.pairs);
 const nav=chapters.filter(x=>x.slug!==c.slug).map(x=>'<a href="'+e(base+x.slug+'/')+'">'+e(x.title)+'</a>').join('');
 const sections=c.sections.map((s,i)=>{
 let body=blocks(s.body);
 const illustration=s.visual==='roles'?pronounRoles:s.visual==='distance'?pronounDistance:s.visual==='verb-roles'?verbRoles:s.visual==='adjective-scene'?adjectiveScene:s.visual==='gender-agreement'?genderAgreement:s.visual==='number-orchard'?numberOrchard:s.visual==='case-library'?caseLibrary:s.visual==='tense-timeline'?tenseTimeline:s.visual==='indeclinable-rain'?indeclinableRain:s.visual==='synonym-paths'?synonymPaths:s.visual==='antonym-axis'?antonymAxis:s.visual==='meaning-fork'?meaningFork:s.visual==='idiom-horizon'?idiomHorizon:s.visual==='proverb-drops'?proverbDrops:s.visual==='figures-river'?figuresRiver:s.visual==='prosody-beats'?prosodyBeats:s.visual==='sentence-proof'?sentenceProof:s.visual==='spelling-signs'?spellingSigns:s.visual==='literature-timeline'?literatureTimeline:s.visual==='author-work-map'?authorWorkMap:s.visual==='award-record-map'?awardRecordMap:s.visual==='reading-evidence'?readingEvidence:'';
 if(s.tables)body+=illustration+s.tables.map(t=>table(t.headers,t.rows)).join('');
 if(s.pairs.length)body+=table(['ತತ್ಸಮ','ತದ್ಭವ','ಅರ್ಥ'],s.pairs);
 if(s.answers.length)body+='<div class="kg-written">'+s.answers.map((a,j)=>'<details><summary>ಮಾದರಿ ಉತ್ತರ '+(j+1)+'</summary><p>'+e(a)+'</p></details>').join('')+'</div>';
 if(s.checks.length)body+='<h3>ಸ್ವಯಂ ಪರಿಶೀಲನೆ</h3>'+s.checks.map((t,j)=>'<label class="ge-check"><input type="checkbox" data-kg-check="'+j+'"><span>'+e(t)+'</span></label>').join('');
 return '<section class="ge-study-section" id="section-'+(i+1)+'"><h2><span class="ka-section-number">'+String(i+1).padStart(2,'0')+'</span><span>'+e(s.title)+'</span></h2>'+(s.subtitle?'<p class="kg-subtitle">'+e(s.subtitle)+'</p>':'')+(s.tiles?categoryTiles(s.tiles):c.slug==='nouns'&&i===2?categoryTiles(c.categories):c.slug==='nouns'&&i===3?categoryTiles([['1','ರೂಢನಾಮ','Common name'],['2','ಅಂಕಿತನಾಮ','Proper name'],['3','ಅನ್ವರ್ಥನಾಮ','Meaning-based name']]):c.slug==='nouns'&&i===8?'<div class="ka-facts kg-category-tiles kg-compass" aria-label="ಎಂಟು ದಿಕ್ಕುಗಳು">'+['ವಾಯುವ್ಯ','ಉತ್ತರ','ಈಶಾನ್ಯ','ಪಶ್ಚಿಮ','✦','ಪೂರ್ವ','ನೈರುತ್ಯ','ದಕ್ಷಿಣ','ಆಗ್ನೇಯ'].map(t=>'<div class="ka-letter"><strong lang="kn">'+e(t)+'</strong></div>').join('')+'</div>':visual(c.slug,i))+body+en(s.english)+'</section>';
 }).join('');
 const revision=c.revision?table(c.revision.headers,c.revision.rows):c.slug==='sandhi'?table(['ಸಂಧಿ','ಉದಾಹರಣೆ','ಧ್ವನಿ ಬದಲಾವಣೆ'],sandhiRows):c.slug==='samasa'?table(['ಸಮಾಸ','ವಿಗ್ರಹವಾಕ್ಯ','ಸುಳಿವು'],samasaRows):table(['ವಿಧ','ಉದಾಹರಣೆ','ಮೂಲ'],[['ದೇಶ್ಯ','ಕೈ','ಕನ್ನಡ'],['ಅನ್ಯದೇಶ್ಯ','ಬಸ್ಸು','ಇಂಗ್ಲಿಷ್'],['ತತ್ಸಮ','ಆಕಾಶ','ಸಂಸ್ಕೃತ ಮೂಲರೂಪ'],['ತದ್ಭವ','ಆಗಸ','ಬದಲಾದ ಸಂಸ್ಕೃತ ಮೂಲ']]);
 const passages=c.passages||[];
 const passageNav=passages.length?'<nav class="kg-next" aria-label="ಅಭ್ಯಾಸದ ಗದ್ಯಭಾಗಗಳು">'+passages.map((p,j)=>'<a href="#kg-passage-'+(j+1)+'">ಗದ್ಯಭಾಗ '+(j+1)+'</a>').join('')+'</nav>':'';
 let activePassage=-1;
 const quiz=c.quiz.map((q,i)=>{
  const first=passages.findIndex(p=>p.start===i);
  const reading=first<0?'':(() => {
   activePassage=first;const p=passages[first];
   return '<section class="ge-study-section" data-kg-passage id="kg-passage-'+(first+1)+'" tabindex="-1"><h3>'+e(p.title)+'</h3>'+en(p.englishTitle)+blocks(p.body)+en(p.english)+'</section>';
  })();
  const reread=activePassage<0?'':'<p><a data-kg-reread href="#kg-passage-'+(activePassage+1)+'">ಗದ್ಯಭಾಗ '+(activePassage+1)+' ಮತ್ತೆ ಓದಿ</a></p>';
  return reading+'<fieldset data-kg-question data-correct="'+q.a+'"><legend>'+String(i+1).padStart(2,'0')+'. '+e(q.q)+'</legend>'+reread+q.options.map((o,j)=>'<label class="ge-option"><input type="radio" name="kg-q-'+i+'" value="'+j+'"><span>'+nums[j]+') '+e(o)+'</span></label>').join('')+'<div class="ge-explanation" hidden><strong data-kg-result></strong><p>ಸರಿಯಾದ ಉತ್ತರ: '+nums[q.a]+') '+e(q.options[q.a])+'</p><p>'+e(q.why)+'</p>'+en(q.english)+'</div></fieldset>';
 }).join('');
 return '<div class="ge-study ka-editorial kg-study" data-kg-chapter="'+e(c.slug)+'"'+(c.original?' data-kg-save-quiz':'')+' data-ka-language="bilingual"><aside class="ge-toc" lang="kn"><h2>ಅಧ್ಯಾಯದ ವಿಷಯಗಳು</h2>'+toc+(bank?'<a href="/subjects/general-kannada/reference/'+e(c.slug)+'/">ಪದಸಂಗ್ರಹ</a>':'')+'<a href="#revision">ಪುನರಾವರ್ತನೆ</a>'+(pairs.length?'<a href="#recall">ಪದಜೋಡಿಗಳ ಅಭ್ಯಾಸ</a>':'')+'<a href="#practice">ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು</a><a href="#references">ಆಕರಗಳು</a><a href="'+e(base)+'">ಎಲ್ಲ ಅಧ್ಯಾಯಗಳು</a><progress data-kg-progress max="'+total+'" value="0" aria-label="ಅಭ್ಯಾಸದ ಪ್ರಗತಿ"></progress><p data-kg-count aria-live="polite">0 / '+total+'</p></aside><article class="ge-lesson" lang="kn"><div class="ka-language-control" role="group" aria-label="ಅಧ್ಯಯನದ ಭಾಷೆ"><button type="button" data-kg-mode="kn" disabled aria-pressed="false">ಕನ್ನಡ</button><button type="button" data-kg-mode="bilingual" disabled aria-pressed="true">ಕನ್ನಡ + ಇಂಗ್ಲಿಷ್</button></div><p class="ka-chapter-kicker">ಅಧ್ಯಾಯ '+String(c.number).padStart(2,'0')+' · ಸಾಮಾನ್ಯ ಕನ್ನಡ</p><p class="kg-subtitle">ಸಾಮಾನ್ಯ ಕನ್ನಡ · ಮೂಲ ಪಾಠ, ಪುನರಾವರ್ತನೆ ಮತ್ತು ಅಭ್ಯಾಸ</p>'+sections+bankLink+extraBankLinks+'<section class="ge-study-section" id="revision"><h2>ಒಂದು ನೋಟದಲ್ಲಿ ಪುನರಾವರ್ತನೆ</h2>'+revision+'</section>'+(pairs.length?recall(pairs):'')+'<section class="ge-study-section" id="practice"><h2>ಅಭ್ಯಾಸ · '+total+' ಮಾದರಿ ಪ್ರಶ್ನೆಗಳು</h2><p>ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ ಒಂದು ಸರಿಯಾದ ಉತ್ತರ. ಇವು ಅಭ್ಯಾಸಕ್ಕಾಗಿ ರಚಿಸಿದ ಪ್ರಶ್ನೆಗಳು; ಹಿಂದಿನ ವರ್ಷದ ಅಧಿಕೃತ ಪ್ರಶ್ನೆಗಳಲ್ಲ.</p>'+passageNav+'<form id="ge-quiz">'+quiz+'<button class="kg-reset" type="reset">ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಿ</button><output data-kg-score aria-live="polite">0 / '+total+'</output></form></section><section class="ge-study-section" id="references"><h2>ಆಕರಗಳು</h2><p>'+e(c.original||c.slug==='nouns'?'ಇದು ಬಯೋಸಿನ್ಸ್ ರಚಿಸಿದ ಮೂಲ ಅಧ್ಯಾಯ. ವ್ಯಾಕರಣ ಪರಿಭಾಷೆಗಾಗಿ ಪರಿಶೀಲಿಸಿದ ಆಕರಗಳು:':'ಒದಗಿಸಿದ ಅಧ್ಯಾಯದ ಪಠ್ಯ ಮತ್ತು ಪ್ರಶ್ನೆಗಳು. ಮೂಲ ಅಧ್ಯಾಯದಲ್ಲಿ ಸೂಚಿಸಿದ ಆಕರಗಳು:')+'</p><ul>'+c.refs.map(t=>typeof t==='string'?'<li>'+e(t)+'</li>':'<li><a href="'+e(t.url)+'">'+e(t.title)+'</a></li>').join('')+'</ul></section>'+adjacentNav+'<nav class="kg-next" aria-label="ಇತರ ಅಧ್ಯಾಯಗಳು"><a href="'+e(base+'alphabet/')+'">ವರ್ಣಮಾಲೆ</a>'+nav+'</nav></article></div>';
}
