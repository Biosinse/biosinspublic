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
const card=(url,title,copy,symbol)=>'<a class="directory-card" href="'+escape(url)+'">'+scientificIcon(symbol)+'<h3>'+escape(title)+'</h3><p>'+escape(copy)+'</p></a>';
const grid=items=>'<div class="directory-grid">'+items.join('')+'</div>';
const shell=(title,desc,crumbs,body)=>'<div class="container exam-directory">'+pageIntro({eyebrow:'BioSins / Quick Revision',title:escape(title),description:escape(desc),crumbs})+body+'</div>';
const flashcards=(items,label)=>'<section class="directory-group"><h2>'+escape(label)+'</h2><p>Recall the answer before opening each card. Close it to try again.</p>'+items.map(([q,a])=>'<details class="directory-notice"><summary><strong>'+escape(q)+'</strong></summary><p>'+escape(a)+'</p></details>').join('')+'</section>';
const biologyRecall=[['Which bacterial DNA polymerase is the principal replicative enzyme in E. coli?','DNA polymerase III.'],['Which eukaryotic polymerase primarily synthesizes the leading strand?','DNA polymerase ε.'],['What is the function of PCNA?','It is the eukaryotic sliding clamp that increases polymerase processivity.'],['Which ETC complex does not pump protons?','Complex II.'],['Which caspase initiates the intrinsic apoptotic pathway?','Caspase-9.']];
const generalRecall=[['What is 15% of 200?','30.'],['What is the formula for simple interest?','Principal × rate × time / 100, with annual rate in percent and time in years.'],['What is a synonym of concise?','Brief or succinct.'],['What is the difference between a ratio and a proportion?','A ratio compares quantities; a proportion states that two ratios are equal.']];

const csirFacts=[["01 · Biomolecules",["Competitive inhibition increases apparent Km without changing Vmax.","Pure noncompetitive inhibition decreases Vmax without changing Km.","Disulfide bonds are covalent links between cysteine residues."]],["02 · Cellular organization",["The nucleolus is the principal site of ribosome subunit assembly.","Kinesin-1 usually moves toward microtubule plus ends.","The Na⁺/K⁺ ATPase exports three Na⁺ and imports two K⁺ per ATP hydrolyzed."]],["03 · Fundamental processes",["DNA polymerases synthesize DNA 5′→3′.","Eukaryotic RNA polymerase II produces most mRNAs.","Pol α lacks intrinsic proofreading activity."]],["04 · Cell signaling",["Gs stimulates adenylyl cyclase; Gi inhibits many adenylyl cyclases.","MHC I typically presents peptides to CD8 T cells.","Caspase-9 initiates the intrinsic apoptotic cascade."]],["05 · Developmental biology",["Determination precedes overt differentiation in many developmental systems.","The Spemann organizer induces neural and dorsal structures in amphibian embryos.","Hox genes specify positional identities along the body axis."]],["06 · Plant physiology",["Photosystem II oxidizes water; photosystem I supports NADP⁺ reduction.","RuBisCO catalyzes both carboxylation and oxygenation of RuBP.","Abscisic acid promotes stomatal closure during water stress."]],["07 · Animal physiology",["ADH increases water permeability in collecting ducts through aquaporin-2.","The sinoatrial node normally initiates the cardiac impulse.","Insulin promotes glucose uptake in skeletal muscle and adipose tissue via GLUT4."]],["08 · Inheritance",["A testcross uses a homozygous recessive partner to reveal a genotype.","Recombination frequency approaches but does not exceed 50% for two loci.","Incomplete penetrance means not every carrier expresses the associated phenotype."]],["09 · Evolution and diversity",["Genetic drift is stronger in smaller effective populations.","Homologous structures reflect shared ancestry.","Natural selection changes allele frequencies through differences in reproductive success."]],["10 · Ecology and behaviour",["Net primary production equals gross primary production minus autotrophic respiration.","Carrying capacity is the equilibrium population in the simple logistic model.","Hamilton’s rule predicts selection for altruism when rB exceeds C."]],["11 · Bioinformatics",["BLAST E-value estimates chance matches of equal or better score.","Global alignment compares sequences end to end; local alignment finds high-scoring regions.","Orthologs diverge through speciation; paralogs arise through duplication."]],["12 · Biochemical engineering",["Specific growth rate has units of reciprocal time.","A chemostat links steady-state growth to dilution rate under ideal non-washout conditions.","Volumetric productivity is product formed per reactor volume per time."]],["13 · Biotechnology",["Monoclonal antibodies share a defined clonal origin.","Reporter genes provide measurable indicators of regulatory activity.","A selectable marker distinguishes cells carrying a desired selectable trait."]],["14 · Methods in biology",["SDS-PAGE separates denatured proteins principally by molecular mass.","Southern blotting detects specific DNA sequences.","Fluorescence resonance energy transfer depends strongly on donor–acceptor distance."]]];
const csirMechanisms=[["DNA replication","Origin activation → helicase unwinding → priming → leading/lagging extension → primer processing → ligation","Both new strands grow 5′→3′."],["Spliceosomal RNA splicing","Splice-site recognition → branch-point attack → lariat formation → exon ligation → intron release","Two transesterification reactions join the exons."],["Intrinsic apoptosis","Cellular stress → BAX/BAK-mediated mitochondrial permeabilization → cytochrome c release → apoptosome → caspase-9 → executioner caspases","Anti-apoptotic BCL-2 family members restrain mitochondrial permeabilization."],["Gs signaling","Ligand → GPCR → Gαs-GTP → adenylyl cyclase → cAMP → PKA","GTP hydrolysis and phosphodiesterases contribute to termination."],["Photosynthetic electron flow","Water → PSII → plastoquinone → cytochrome b6f → plastocyanin → PSI → ferredoxin → NADP⁺","The proton gradient drives ATP synthesis."],["Cardiac conduction","SA node → atria → AV node → bundle of His → bundle branches → Purkinje fibers","AV nodal delay allows ventricular filling."],["Protein targeting to ER","Signal peptide → SRP recognition → ER docking → translocon → translation/translocation","Many secretory proteins use cotranslational targeting."],["Antigen presentation by MHC I","Cytosolic protein → proteasomal peptides → TAP → ER loading on MHC I → cell surface","Usually recognized by CD8 T cells; alternative pathways exist."]];
const csirFormulae=[["Enzyme kinetics","v = Vmax[S] / (Km + [S])","Michaelis–Menten assumptions; at [S] = Km, v = Vmax/2."],["Catalytic efficiency","kcat/Km","Second-order rate constant under low-substrate conditions; units M⁻¹ s⁻¹."],["Free energy","ΔG = ΔG°′ + RT ln Q","Use consistent reference state and units; T in kelvin."],["Osmotic pressure","π = iCRT","Ideal dilute solution; i is the van ’t Hoff factor."],["Hardy–Weinberg","p² + 2pq + q² = 1","Two alleles, p + q = 1; equilibrium assumptions apply."],["Logistic growth","dN/dt = rN(1 − N/K)","N population size; K carrying capacity."],["Exponential growth","N(t) = N₀ eʳᵗ","Constant per-capita growth rate r."],["Shannon diversity","H′ = −Σ pᵢ ln pᵢ","pᵢ is the relative abundance of species i."],["Beer–Lambert law","A = εlc","Absorbance, molar absorptivity, path length and concentration."],["Standard error of the mean","SEM = s/√n","Independent sample observations, s sample standard deviation."],["Dilution","C₁V₁ = C₂V₂","Conservation of dissolved solute for a simple dilution."],["Resolution (light microscopy)","d ≈ 0.61λ/NA","Rayleigh criterion for lateral resolution; smaller d is better."]];
const csirRecall=[["Which inhibition pattern raises apparent Km but leaves Vmax unchanged?","Competitive inhibition."],["Which cytoskeletal motor generally moves toward microtubule minus ends?","Cytoplasmic dynein."],["Which eukaryotic DNA polymerase extends the RNA primer?","Pol α."],["Which G protein activates phospholipase Cβ?","Gαq."],["Which genes specify anterior–posterior positional identity?","Hox genes."],["Which plant hormone promotes drought-induced stomatal closure?","Abscisic acid."],["Which hormone promotes collecting-duct aquaporin-2 insertion?","ADH (vasopressin)."],["What is the upper limit of two-locus recombination frequency?","50%."],["What process has stronger effects in small effective populations?","Genetic drift."],["What is net primary production?","GPP minus autotrophic respiration."],["What are homologs arising from gene duplication called?","Paralogs."],["What are the units of specific growth rate?","Reciprocal time, e.g. h⁻¹."],["What does a reporter gene measure?","An observable output of regulatory activity."],["What molecule is detected by Southern blotting?","DNA."]];
const factSections=groups=>groups.map(([title,facts])=>'<section class="directory-group"><h2>'+escape(title)+'</h2><ul>'+facts.map(f=>'<li>'+escape(f)+'</li>').join('')+'</ul></section>').join('');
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
   if(path===csirRoot&&c[0]==='one-liners'){
    material=factSections(csirFacts);
   } else if(path===csirRoot&&c[0]==='mechanisms'){
    material=studyEntries(csirMechanisms);
   } else if(path===csirRoot&&c[0]==='formulae'){
    material=studyEntries(csirFormulae);
   } else if(c[0]==='flashcards'&&(path===csirRoot||shared)){
    material=flashcards(shared?generalRecall:[...biologyRecall,...csirRecall],shared?'Starter recall cards':'Unit-spanning recall cards');
   } else if(shared&&c[0]==='formulae'){
    material='<section class="directory-notice"><h2>Arithmetic starter formulae</h2><p>Percentage = part ÷ whole × 100</p><p>Simple interest = P × R × T ÷ 100</p><p>Speed = distance ÷ time</p><p>Average = sum of observations ÷ number of observations</p></section>';
   }
   add(url,c[1],c[2],[...base,['Quick Revision',path],[c[1]]],material?(material+'<p class="directory-notice">Initial collection; more topics will be added. <a href="'+escape(path)+'">All revision methods</a></p>'):preparationBanner(path,'All revision methods'));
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
