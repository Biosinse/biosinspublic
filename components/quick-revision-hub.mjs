import {escape, pageIntro, preparationBanner} from './ui.mjs';
import {scientificIcon} from './scientific-icons.mjs';
import {recruitmentSubgroups} from './general-exams.mjs';
import {tableLibraryRoot} from './csir-revision-tables.mjs';

export const revisionCategories=[
 ['high-yield-tables','High-Yield Tables','Compare related concepts, classifications and functions.','data'],
 ['one-liners','High-Yield One-Liners','Recall concise facts and essential definitions.','book'],
 ['mechanisms','Mechanisms & Flowcharts','Follow processes, pathways and reasoning step by step.','signal'],
 ['images','High-Yield Images','Explore labelled diagrams, structures and visual summaries.','microscope'],
 ['formulae','Formulae & Constants','Revise equations, units, quantities and numerical methods.','math'],
 ['graphs','Graphs & Data Interpretation','Read plots, charts and evidence.','chart'],
 ['experimental-predictions','Experimental Predictions','Predict results of changes to biological or physical systems.','flask'],
 ['mnemonics','Mnemonics & Memory Aids','Recall classifications, sequences and difficult facts.','brain'],
 ['concept-maps','Concept Maps','Connect related ideas and see the bigger picture.','sequences'],
 ['flashcards','Active Recall Flashcards','Reveal answers and practise recalling key concepts.','paper']
];
const generalRoot='/exams/general/quick-revision/';
const csirRoot='/exams/csir-net/life-sciences/quick-revision/';
const generalCategories=revisionCategories.filter(c=>c[0]!=='experimental-predictions').map(c=>c[0]==='mechanisms'?[c[0],'Methods & Flowcharts','Follow grammar rules, reasoning methods and problem-solving steps.',c[3]]:c[0]==='images'?[c[0],'High-Yield Images & Maps','Revise maps, timelines and visual concepts.',c[3]]:c);
const categoriesFor=(general)=>general?generalCategories:revisionCategories;
const card=(url,title,copy,symbol)=>'<a class="directory-card" href="'+escape(url)+'">'+scientificIcon(symbol)+'<h3>'+escape(title)+'</h3><p>'+escape(copy)+'</p><span class="text-link">Explore →</span></a>';
const grid=items=>'<div class="directory-grid">'+items.join('')+'</div>';
const shell=(title,desc,crumbs,body)=>'<div class="container exam-directory">'+pageIntro({eyebrow:'BioSins / Quick Revision',title:escape(title),description:escape(desc),crumbs})+body+'</div>';
const flashcards=(items,label)=>'<section class="directory-group"><h2>'+escape(label)+'</h2><p>Recall the answer before opening each card. Close it to try again.</p>'+items.map(([q,a])=>'<details class="directory-notice"><summary><strong>'+escape(q)+'</strong></summary><p>'+escape(a)+'</p></details>').join('')+'</section>';
const biologyRecall=[['Which bacterial DNA polymerase is the principal replicative enzyme in E. coli?','DNA polymerase III.'],['Which eukaryotic polymerase primarily synthesizes the leading strand?','DNA polymerase ε.'],['What is the function of PCNA?','It is the eukaryotic sliding clamp that increases polymerase processivity.'],['Which ETC complex does not pump protons?','Complex II.'],['Which caspase initiates the intrinsic apoptotic pathway?','Caspase-9.']];
const generalRecall=[['What is 15% of 200?','30.'],['What is the formula for simple interest?','Principal × rate × time / 100, with annual rate in percent and time in years.'],['What is a synonym of concise?','Brief or succinct.'],['What is the difference between a ratio and a proportion?','A ratio compares quantities; a proportion states that two ratios are equal.']];
function insertLink(page,url){
 const link='<section class="directory-group"><h2>Quick Revision</h2>'+grid([card(url,'Quick Revision','Choose your revision method.','spark')])+'</section>';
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
 function hub(path,parent,general,shared=false,existing=null){
  const parentPath=parent.path, name=parent.title;
  const base=[['Competitive Exams','/exams/'],...(general&&parentPath!=='/exams/general/'?[['General Competitive Exams','/exams/general/']]:[]),[name,parentPath]];
  const desc='Choose how you want to revise.';
  const cats=categoriesFor(general);
  const target=c=>general&&!shared?generalRoot+c[0]+'/':path+c[0]+'/';
  const body=(general&&!shared?'<p>These revision collections are shared across general examinations. Select material relevant to your official syllabus.</p>':'')+grid(cats.map(c=>card(target(c),c[1],c[2],c[3])));
  if(existing){const boundary=existing.content.indexOf('</header>');
   existing.content=boundary>=0?existing.content.slice(0,boundary+9)+body+'</div>':shell('Quick Revision · '+name,desc,[...base,['Quick Revision']],body);existing.description=desc;}
  else add(path,'Quick Revision · '+name,desc,[...base,['Quick Revision']],body);
  if(general&&!shared)return;
  for(const c of cats){
   const url=target(c);
   if(byPath.has(url))continue; // Keep the original CSIR table collection and all descendants.
   let material='';
   if(c[0]==='flashcards'&&(path===csirRoot||shared)){
    material=flashcards(shared?generalRecall:biologyRecall,'Starter recall cards');
   } else if(shared&&c[0]==='formulae'){
    material='<section class="directory-notice"><h2>Arithmetic starter formulae</h2><p>Percentage = part ÷ whole × 100</p><p>Simple interest = P × R × T ÷ 100</p><p>Speed = distance ÷ time</p><p>Average = sum of observations ÷ number of observations</p></section>';
   }
   add(url,c[1],c[2],[...base,['Quick Revision',path],[c[1]]],material+preparationBanner(path,'All revision methods'));
  }
 }
 // Subject-level revision routes, including the separate GATE XL generator.
 for(const p of [...pages]){
  if(!p.path.startsWith('/exams/')||!p.path.endsWith('/quick-revision/')||/\/unit-\d+\/quick-revision\/$/.test(p.path))continue;
  const parent=byPath.get(p.path.slice(0,-'quick-revision/'.length));
  if(parent)hub(p.path,parent,false,false,p);
 }
 // Shared general subject content; contextual links avoid copying material across exams.
 const general=byPath.get('/exams/general/');
 if(general){hub(generalRoot,general,true,true);insertLink(general,generalRoot);}
 const generalPaths=new Set([
  '/exams/general/recruitment/','/exams/general/entrance/','/exams/general/eligibility/',
  '/exams/general/central/upsc/','/exams/general/central/ssc/','/exams/general/central/banking/','/exams/general/central/railways/',
  '/exams/general/state/','/exams/general/state/karnataka/','/exams/general/state/karnataka/fda-sda/',
  '/exams/general/state/karnataka/fda-sda/paper-2/','/exams/general/state/karnataka/fda-sda/paper-2/kannada/',
  ...Object.entries(recruitmentSubgroups).flatMap(([group,items])=>items.map(item=>'/exams/general/'+group+'/'+item[0]+'/'))
 ]);
 for(const p of pages)if(p.path.startsWith('/exams/general/')&&!p.path.includes('/quick-revision/')&&p.focusDirectory&&p.title!=='Examination outside current focus')generalPaths.add(p.path);
 for(const path of generalPaths){
  const p=byPath.get(path);if(!p)continue;
  const url=path+'quick-revision/';hub(url,p,true);insertLink(p,url);
 }
 // Shared aptitude and static GK outlines also get revision entry points.
 for(const path of ['/exams/static-gk/','/exams/ugc-net-paper-1/','/exams/csir-net-part-a/']){
  const p=byPath.get(path);if(!p)continue;
  const url=path+'quick-revision/';hub(url,p,true);insertLink(p,url);
 }
}
