import {csirMechanisms,csirFormulae,csirRecall} from '../data/csir-quick-revision-seeds.mjs';
import {oneLinerOverview,addOneLinerUnits} from './csir-one-liners.mjs';
import {escape, pageIntro, preparationBanner} from './ui.mjs';
import {scientificIcon} from './scientific-icons.mjs';
import {recruitmentSubgroups} from './general-exams.mjs';

// Stable slugs keep all existing bookmarks and artwork intact.
export const revisionCategories=[
 ['high-yield-tables','Comparison Tables','Compare related concepts, classifications and functions.','data'],
 ['one-liners','Pointers','Recall concise facts, definitions and key concepts.','book'],
 ['mechanisms','Mechanisms & Processes','Follow pathways and processes step by step.','signal'],
 ['images','Visual Revision','Explore diagrams, graphs, maps and illustrations.','microscope'],
 ['formulae','Formulas & Calculations','Revise equations, units and numerical methods.','math'],
 ['flashcards','Flashcards','Recall answers before revealing them.','paper'],
 ['common-mistakes','Common Mistakes','Review misconceptions and exam traps.','brain'],
 ['revision-sheets','Revision Sheets','Review condensed chapter summaries.','book'],
 ['grammar-rules','Grammar Rules','Review grammar rules and usage.','book'],
 ['vocabulary','Vocabulary','Revise words, meanings and expressions.','book'],
 ['timelines','Timelines','Review events in chronological order.','chart'],
 ['shortcuts','Shortcuts & Techniques','Review efficient problem-solving methods.','math']
];
// Preserve former category routes, but do not advertise empty or redundant methods.
const legacyCategories=[
 ['graphs','Graphs & Data Interpretation','Read plots, charts and evidence.','chart'],
 ['experimental-predictions','Experimental Predictions','Predict results of changes to biological or physical systems.','flask'],
 ['mnemonics','Mnemonics & Memory Aids','Recall classifications and difficult facts.','brain'],
 ['concept-maps','Concept Maps','Connect related ideas.','sequences']
];
const csirRoot='/exams/csir-net/life-sciences/quick-revision/';
const fdaRoot='/exams/general/state/karnataka/fda-sda/quick-revision/';
const originalSlugs=new Set(['high-yield-tables','one-liners','mechanisms','images','formulae','flashcards',...legacyCategories.map(c=>c[0])]);
const noArithmetic=/\/central\/ssc\/(?:stenographer|cht)\/quick-revision\/$/;
const mixedRecall=/\/central\/(?:banking\/[^/]+|ssc\/(?:cgl|chsl|mts|gd|cpo|selection-post|delhi-police))\/quick-revision\/$/;
const vocabularyRoot='/subjects/general-kannada/reference/';
const vocabularySlugs=['synonyms','antonyms','multiple-meanings','idioms','proverbs','tadbhava-tatsama'];
const card=(url,title,copy,symbol)=>'<a class="directory-card" href="'+escape(url)+'">'+scientificIcon(symbol)+'<h3>'+escape(title)+'</h3><p>'+escape(copy)+'</p></a>';
const grid=items=>'<div class="directory-grid">'+items.join('')+'</div>';
const shell=(title,desc,crumbs,body)=>'<div class="container exam-directory">'+pageIntro({eyebrow:'BioSins / Quick Revision',title:escape(title),description:escape(desc),crumbs})+body+'</div>';
const flashcards=(items,label)=>'<section class="directory-group"><h2>'+escape(label)+'</h2><p>Recall the answer before opening each card. Close it to try again.</p>'+items.map(([q,a])=>'<details class="directory-notice"><summary><strong>'+escape(q)+'</strong></summary><p>'+escape(a)+'</p></details>').join('')+'</section>';
const biologyRecall=[['Which bacterial DNA polymerase is the principal replicative enzyme in E. coli?','DNA polymerase III.'],['Which eukaryotic polymerase primarily synthesizes the leading strand?','DNA polymerase ε.'],['What is the function of PCNA?','It is the eukaryotic sliding clamp that increases polymerase processivity.'],['Which ETC complex does not pump protons?','Complex II.'],['Which caspase initiates the intrinsic apoptotic pathway?','Caspase-9.']];
const generalRecall=[['What is 15% of 200?','30.'],['What is the formula for simple interest?','Principal × rate × time / 100, with annual rate in percent and time in years.'],['What is a synonym of concise?','Brief or succinct.'],['What is the difference between a ratio and a proportion?','A ratio compares quantities; a proportion states that two ratios are equal.']];
const studyEntries=items=>items.map(([title,main,note])=>'<section class="directory-notice"><h2>'+escape(title)+'</h2><p><strong>'+escape(main)+'</strong></p><p>'+escape(note)+'</p></section>').join('');
function insertLink(page,url){
 const link='<section class="directory-group"><h2>Quick Revision</h2>'+grid([card(url,'Quick Revision','Tables, visual summaries and concise concept review.','spark')])+'</section>';
 const at=page.content.lastIndexOf('</div>');
 if(at>=0)page.content=page.content.slice(0,at)+link+page.content.slice(at);
}
export function applyQuickRevisionHubs(pages){
 const byPath=new Map(pages.map(p=>[p.path,p]));
 const add=(path,title,desc,crumbs,body)=>{
  if(byPath.has(path))throw new Error('Duplicate revision route '+path);
  const p={path,title,description:desc,pillar:'exams',content:shell(title,desc,crumbs,body),bodyClass:'exam-directory-page',styles:['/css/exam-directory.css'],indexable:false,libraryHidden:true};
  pages.push(p);byPath.set(path,p);return p;
 };
 function hub(path,parent,general,existing=null){
  const parentPath=parent.path, name=parent.title;
  const base=[['Competitive Exams','/exams/'],...(general&&parentPath!=='/exams/general/'?[['General Competitive Exams','/exams/general/']]:[]),[name,parentPath]];
  const desc='Choose how you want to revise.';
  const target=c=>path+c[0]+'/';
  const vocabulary=path===fdaRoot?vocabularySlugs.map(slug=>byPath.get(vocabularyRoot+slug+'/')).filter(Boolean):[];
  const available=new Set();
  if(path===csirRoot)for(const slug of ['high-yield-tables','one-liners','mechanisms','formulae','flashcards'])available.add(slug);
  if(general&&path!==fdaRoot&&!noArithmetic.test(path))available.add('formulae');
  if(general&&mixedRecall.test(path))available.add('flashcards');
  if(vocabulary.length)available.add('vocabulary');
  const cats=revisionCategories.filter(c=>available.has(c[0]));
  const body=cats.length?grid(cats.map(c=>card(target(c),c[1],c[2],c[3]))):preparationBanner(parentPath,'Back to examination');
  // Legacy endpoints remain reachable by direct URL, never as empty cards.
  const routes=[...revisionCategories,...legacyCategories].filter(c=>available.has(c[0])||(originalSlugs.has(c[0])&&(!general||c[0]!=='experimental-predictions')));
  if(existing){const boundary=existing.content.indexOf('</header>');
   existing.content=boundary>=0?existing.content.slice(0,boundary+9)+body+'</div>':shell('Quick Revision · '+name,desc,[...base,['Quick Revision']],body);existing.description=desc;}
  else add(path,'Quick Revision · '+name,desc,[...base,['Quick Revision']],body);
  
  for(const c of routes){
   const url=target(c);
   if(byPath.has(url))continue; // Keep the original CSIR table collection and all descendants.
   let material='';
   if(c[0]==='one-liners'&&path===csirRoot){
    add(url,c[1],c[2],[...base,['Quick Revision',path],[c[1]]],oneLinerOverview(card,grid));
    addOneLinerUnits(add,base,path);
    continue;
   }
   if(c[0]==='vocabulary'&&vocabulary.length){
    material=grid(vocabulary.map(p=>card(p.path,p.title,p.description,'book')));
   } else if(path===csirRoot&&c[0]==='mechanisms'){
    material='<div class="revision-reading-content">'+studyEntries(csirMechanisms)+'</div>';
   } else if(path===csirRoot&&c[0]==='formulae'){
    material='<div class="revision-reading-content">'+studyEntries(csirFormulae)+'</div>';
   } else if(c[0]==='flashcards'&&(path===csirRoot||general)){
    material='<div class="revision-reading-content">'+flashcards(general?generalRecall:[...biologyRecall,...csirRecall],general?'Starter recall cards':'Unit-spanning recall cards')+'</div>';
   } else if(general&&c[0]==='formulae'){
    material='<section class="directory-notice revision-reading-content"><h2>Arithmetic starter formulae</h2><p>Percentage = part ÷ whole × 100</p><p>Simple interest = P × R × T ÷ 100</p><p>Speed = distance ÷ time</p><p>Average = sum of observations ÷ number of observations</p></section>';
   }
   add(url,c[1],c[2],[...base,['Quick Revision',path],[c[1]]],material?(material+'<p class="directory-notice">Initial collection; more topics will be added. <a href="'+escape(path)+'">All revision methods</a></p>'):preparationBanner(path,'All revision methods'));
  }
 }
 // Subject-level revision routes, including the separate GATE XL generator.
 for(const p of [...pages]){
  if(!p.path.startsWith('/exams/')||!p.path.endsWith('/quick-revision/')||/\/unit-\d+\/quick-revision\/$/.test(p.path))continue;
  const parent=byPath.get(p.path.slice(0,-'quick-revision/'.length));
  if(parent)hub(p.path,parent,false,p);
 }
 // Only concrete exam routes receive Quick Revision. Existing scientific subject and unit routes remain intact.
 const generalPaths=new Set(['/exams/general/state/karnataka/fda-sda/',...Object.entries(recruitmentSubgroups).flatMap(([group,items])=>items.map(item=>'/exams/general/'+group+'/'+item[0]+'/'))]);
 for(const path of generalPaths){const p=byPath.get(path);if(!p)continue;const url=path+'quick-revision/';hub(url,p,true);insertLink(p,url);}
}
