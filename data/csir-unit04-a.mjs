export const unit04A={
 A1:[{
  title:'Hormones and receptor location: surface versus intracellular signaling',
  headers:['Concept or example','What happens','Exam distinction'],
  rows:[
   ['Target-cell specificity','A circulating hormone reaches many tissues, but only cells with appropriate receptors and signaling machinery respond directly.','Hormone delivery and target-cell responsiveness are different. Receptor presence alone does not guarantee the same response in every tissue.'],
   ['Peptide and protein hormones','Many peptide hormones are hydrophilic and signal through membrane receptors because they do not freely cross the lipid bilayer.','Insulin acts through a receptor tyrosine kinase; glucagon acts through a GPCR. Peptide hormone does not imply one receptor family.'],
   ['Steroid hormones','Many steroids enter target cells and bind intracellular receptors that can regulate transcription. Classical glucocorticoid signaling involves an intracellular receptor and nuclear effects.','Some steroid responses are rapid and do not follow the classical transcriptional route. Do not make timing or location an absolute rule.'],
   ['Thyroid hormones','Thyroid hormone signals through nuclear receptors, despite being derived from an amino acid rather than from cholesterol. Entry can involve specific transporters.','Chemical origin does not determine receptor location. Catecholamines and thyroid hormones are both amino-acid derivatives but typically signal differently.'],
   ['Catecholamines','Adrenaline can signal through several cell-surface adrenergic GPCR subtypes, with differing intracellular effects.','The same extracellular ligand does not guarantee the same G protein, second messenger or organ response.'],
   ['Surface receptor relays','Ligand binding outside the cell can alter a receptor’s intracellular activity or a protein it contacts. The hormone itself does not need to enter the cytosol.','Separate the extracellular first messenger from intracellular signals generated or released after receptor activation.'],
   ['Intracellular receptor states','Some receptors are mainly cytoplasmic before activation; others can already be nuclear or DNA-associated. Ligand binding can change which regulatory factors are recruited.','Nuclear receptor does not always mean ligand-induced movement into the nucleus. The diagram shows one classical route.'],
   ['Effects and timing','Signaling can change an existing enzyme or channel rapidly or alter transcription and protein levels over a longer interval. Either route can produce multiple outputs.','Surface receptors can affect transcription too. Timing is a hint, not proof of receptor location.']
  ],
  takeaway:'Identify the hormone, receptor location and first intracellular event separately. Use named examples to avoid treating peptide, steroid and amino-acid-derived signals as three absolute rules.',
  reading:[['Human glucocorticoid receptor structure and function','https://pubmed.ncbi.nlm.nih.gov/2867473/'],['Human insulin receptor and the tyrosine kinase family','https://pubmed.ncbi.nlm.nih.gov/2983222/']],
  originalFigure:{src:'/assets/csir/unit04/original/hormone-receptor-location-biosins.webp',width:1536,height:1024,caption:'Classical comparison of a peptide hormone staying outside the cell and an intracellular steroid-bound receptor acting at nuclear DNA. The image shows representative receptor locations, not an exclusive rule or a molecular-scale structure.'}
 }],
 A2:[{
  title:'Cell-surface receptors: channels, GPCRs and enzyme-linked receptors',
  headers:['Receptor class or clue','First consequence of binding','Exam distinction'],
  rows:[
   ['Cell-surface receptors','A ligand can change the state of a membrane protein without crossing the bilayer. The first intracellular consequence depends on the receptor family.','Choose the first event after binding, not a later response that several families can share.'],
   ['Ligand-gated ion channel','Ligand binding changes the probability that the receptor’s pore is open. Ions move according to their electrochemical gradients.','The receptor itself contains the pore. The open channel is not a pump, and the ligand is not generally the ion passing through it.'],
   ['GPCR','An activated G-protein-coupled receptor interacts with a heterotrimeric G protein and promotes nucleotide exchange on Gα. The G protein then acts on an effector.','This receptor is neither a pore nor a receptor tyrosine kinase. A GPCR can indirectly regulate an ion channel.'],
   ['Receptor tyrosine kinase','Ligand binding often brings receptor chains together or rearranges a pre-existing complex. Intracellular receptor kinase domains phosphorylate tyrosines and support recruitment of other proteins.','Do not require ligand-induced dimer formation in every RTK. Insulin receptors, for example, are assembled before binding.'],
   ['Kinase-associated receptor','Some receptors lack intrinsic kinase activity but signal through associated enzymes. Cytokine-receptor signaling through JAK is a classic example.','A phosphorylated receptor is not necessarily the enzyme that carried out the phosphorylation.'],
   ['Other enzyme-linked receptors','Some receptors act through different catalytic chemistry, such as receptor guanylyl cyclases or receptor serine/threonine kinases.','Enzyme-linked is broader than RTK. cGMP generation and tyrosine phosphorylation are not interchangeable reading clues.'],
   ['Response speed','Direct ion flow can begin rapidly; G-protein and kinase cascades can also act quickly and can have later effects on gene expression.','Speed alone is less diagnostic than evidence of ion current, G-protein activation or receptor-associated catalysis.'],
   ['Interpret a shared readout','A rise in cytosolic calcium can reflect entry through a plasma-membrane channel or release from an intracellular store downstream of another receptor.','The same second messenger does not identify the receptor family. Ask where the signal came from and what step was direct.']
  ],
  takeaway:'Start with the receptor’s first job: open its own channel, activate a G protein, or use an intrinsic or associated enzyme. Later signals can converge.',
  reading:[['Nicotinic acetylcholine receptor structure','https://pubmed.ncbi.nlm.nih.gov/15701510/'],['Adrenergic receptor and G-protein complex','https://pubmed.ncbi.nlm.nih.gov/21772288/'],['Ligand and extracellular EGFR domains','https://pubmed.ncbi.nlm.nih.gov/12297050/']],
  originalFigure:{src:'/assets/csir/unit04/original/surface-receptor-families-biosins.webp',width:1536,height:1024,caption:'Three representative receptor families. A ligand-gated pore allows ion flow, a GPCR interacts with a G protein on the cytosolic side, and a receptor tyrosine kinase has intracellular catalytic domains. Models are schematic.'}
 }],
 A3:[{
  title:'The GPCR switch: nucleotide exchange, effector activity and reset',
  headers:['Stage or clue','What happens','Exam distinction'],
  rows:[
   ['Resting heterotrimer','The classical resting G protein has GDP bound to Gα, which associates with Gβ and Gγ on the cytoplasmic side of the membrane.','Gα, Gβ and Gγ together are the G protein. The seven-helix receptor is a separate molecule.'],
   ['Receptor activation','An agonist can favor a receptor conformation that interacts productively with a G protein. The receptor accelerates release of GDP from Gα.','The receptor facilitates GDP–GTP exchange. It does not convert GDP to GTP by adding a phosphate.'],
   ['GTP loading','When GTP binds Gα, the complex changes conformation, allowing Gα and Gβγ to regulate downstream partners.','Textbook figures can show separation, but complete physical dissociation is not required to illustrate every signaling system.'],
   ['Two signaling arms','Gα-GTP can act on particular effectors, and Gβγ can also directly regulate some channels and enzymes.','Gβγ is not just a passive anchor. Which subunit controls an output depends on the effector.'],
   ['Different Gα families','Gαs often stimulates adenylyl cyclase; Gαi can inhibit certain adenylyl cyclase isoforms; Gαq commonly activates phospholipase Cβ.','Name the G protein and target independently. Not every GPCR raises cAMP, and one receptor may couple differently in different contexts.'],
   ['GTP hydrolysis and reset','Gα hydrolyzes bound GTP to GDP. Regulators of G-protein signaling can accelerate hydrolysis for some Gα proteins, shortening the active state.','Hydrolysis ends the Gα signal. GDP release starts the next exchange cycle. Those are different reactions.'],
   ['Receptor desensitization','Many activated GPCRs can be phosphorylated and bind arrestins, reducing coupling to G proteins and sometimes promoting internalization.','Receptor desensitization is upstream of the Gα nucleotide cycle. It is not the same as GTP hydrolysis.'],
   ['Interpret a pulse','Ligand removal prevents new receptor-driven activation, but an already active G protein or a downstream messenger can persist briefly.','Signal duration depends on multiple shutoff steps. The receptor, G protein and second messenger can return to baseline at different times.']
  ],
  takeaway:'Exchange switches Gα on; hydrolysis switches it off. Desensitization reduces receptor coupling, and second-messenger removal is a separate downstream step.',
  reading:[['Structure of an agonist-bound GPCR–Gs complex','https://pubmed.ncbi.nlm.nih.gov/21772288/'],['Gilman’s experimental account of G proteins and adenylyl cyclase','https://www.nobelprize.org/uploads/2018/06/gilman-lecture.pdf']],
  originalFigure:{src:'/assets/csir/unit04/original/gpcr-nucleotide-switch-biosins.webp',width:1536,height:1024,caption:'The GDP-bound and GTP-bound states of a classical heterotrimeric G protein. The schematic emphasizes nucleotide exchange and effector access; complete separation of subunits is not universal.'}
 }],
 A4:[{
  title:'Adenylyl cyclase, cAMP and protein kinase A',
  headers:['Pathway element','What it does','Exam distinction'],
  rows:[
   ['Gαs and Gαi','Activated Gαs stimulates suitable transmembrane adenylyl cyclases. Gαi can inhibit particular cyclase isoforms.','These G proteins act on the effector. PKA does not synthesize cAMP.'],
   ['Adenylyl cyclase','Adenylyl cyclase converts ATP to 3′,5′-cyclic AMP. In a membrane cyclase, the catalytic site faces the cytosol.','Cyclase is the enzyme and cAMP is its small-molecule product. ATP is not the extracellular ligand in the classical hormone example.'],
   ['cAMP as second messenger','cAMP relays information inside the cell. Local production, breakdown and compartmentalization shape which effectors respond.','cAMP need not spread uniformly or activate only one target.'],
   ['Protein kinase A','cAMP binds regulatory subunits of PKA, relieving inhibition of the catalytic subunits. PKA can then phosphorylate proteins on serine or threonine.','cAMP is not added to the substrate. PKA uses ATP as the phosphate donor for phosphorylation.'],
   ['Targets beyond PKA','Examples of other cAMP sensors are EPAC proteins and cyclic nucleotide-gated channels in appropriate cells.','An increase in cAMP does not establish that a measured output must require PKA.'],
   ['Phosphodiesterases','cAMP phosphodiesterases hydrolyze cAMP to 5′-AMP, shortening or localizing the signal.','Phosphodiesterases remove the second messenger. Protein phosphatases remove phosphate groups from previously phosphorylated proteins.'],
   ['Gene expression and rapid outputs','PKA can control existing enzymes or channels and can also influence transcription through regulators such as CREB.','Changes in fuel metabolism or channel current can precede new gene expression.'],
   ['Perturbation logic','If cAMP synthesis drops, a cAMP-dependent output may fall. If cAMP removal slows while synthesis continues, cAMP can persist longer.','Interpret the level measured: cAMP, substrate phosphorylation and transcription are related but not identical readouts.']
  ],
  takeaway:'Trace GPCR → G protein → cyclase → cAMP → effector. Keep second-messenger breakdown separate from reversal of protein phosphorylation.',
  reading:[['Gilman on G proteins and regulation of adenylyl cyclase','https://www.nobelprize.org/uploads/2018/06/gilman-lecture.pdf'],['Structure of an adrenergic receptor–Gs complex','https://pubmed.ncbi.nlm.nih.gov/21772288/']],
  originalFigure:{src:'/assets/csir/unit04/original/camp-pka-biosins.webp',width:1536,height:1024,caption:'The stimulatory branch of cAMP signaling: a membrane receptor activates Gαs, cyclase produces cAMP, and cAMP can signal to PKA or be hydrolyzed to AMP. The inhibitory branch and other cAMP effectors are discussed in the table.'}
 }],
 A5:[{
  title:'PLC, IP₃ and DAG: membrane and calcium signaling',
  headers:['Step or molecule','Where it acts','Exam distinction'],
  rows:[
   ['Phospholipase C','PLC cleaves the membrane lipid PI(4,5)P₂. In a common GPCR route Gαq activates PLCβ; some receptor tyrosine kinase routes activate PLCγ.','PLC is the enzyme, not the second messenger. Different receptors can reach similar downstream signals.'],
   ['One lipid, two products','PLC produces soluble inositol 1,4,5-trisphosphate (IP₃) and membrane-associated diacylglycerol (DAG).','The products separate by location. IP₃ contains the inositol headgroup; DAG keeps the hydrophobic tails.'],
   ['IP₃','IP₃ moves in the cytosol and binds to IP₃ receptors in the endoplasmic reticulum membrane.','The IP₃ receptor is a calcium channel. It does not pump IP₃ into the ER.'],
   ['Calcium release','Opened IP₃ receptors let Ca²⁺ move from the ER lumen to the cytosol down its electrochemical gradient.','This initial calcium rise can come from an internal store, not from the extracellular space.'],
   ['DAG and PKC','DAG remains in a membrane and supports activation of conventional and novel PKC families. Conventional forms also require calcium; novel forms do not require it for activation.','Not every PKC isoform requires both DAG and calcium. Atypical PKCs are not activated by DAG in this way.'],
   ['Calcium-dependent effectors','Calcium can bind proteins such as calmodulin and alter their regulation of downstream enzymes.','Not all calcium responses are mediated by PKC, and calmodulin is not an ion channel.'],
   ['Signal termination','IP₃ and DAG can be metabolized. Pumps help lower cytosolic calcium by refilling stores or exporting calcium, depending on their location.','Closing the release channel stops additional ER release; calcium already in the cytosol still needs to be removed or buffered.'],
   ['Distinguish two phosphoinositide routes','PLC cleaves PI(4,5)P₂ to make IP₃ and DAG; PI3K can instead phosphorylate PI(4,5)P₂ to form the membrane lipid PIP₃.','Soluble IP₃ and membrane-bound PIP₃ are not the same signal.']
  ],
  takeaway:'PLC makes one signal that travels (IP₃) and one that stays in the membrane (DAG). IP₃ opens an ER calcium channel; calcium moves out of the ER and into the cytosol.',
  reading:[['Early demonstration of IP₃-driven calcium release','https://pubmed.ncbi.nlm.nih.gov/6605482/'],['Early account of DAG and protein kinase C','https://www.nature.com/articles/308693a0']],
  originalFigure:{src:'/assets/csir/unit04/original/plc-ip3-dag-calcium-biosins.webp',width:1536,height:1024,caption:'PLC cleavage divides a membrane lipid into soluble IP₃ and membrane-retained DAG. IP₃ activates its ER receptor from the cytosolic side; Ca²⁺ then moves from the ER lumen into the cytosol.'}
 }],
 A6:[{
  title:'Receptor tyrosine kinases and the Ras–MAPK cascade',
  headers:['Step or concept','What it does','Exam distinction'],
  rows:[
   ['Receptor activation','Ligand binding changes the arrangement of many receptor tyrosine kinases so their intracellular domains can phosphorylate target tyrosines.','Activation can involve dimerization or rearrangement of an existing complex. Do not assume all RTKs start as free monomers.'],
   ['Phosphotyrosine docking','Phosphorylated tyrosines on receptors or associated proteins can become docking sites for proteins with matching recognition domains.','Docking is not equivalent to the docked protein being phosphorylated. Some docked proteins are adaptors rather than enzymes.'],
   ['Grb2 and SOS','Grb2 is an adaptor that can connect a phosphorylated receptor or receptor-associated protein to SOS. SOS promotes guanine-nucleotide exchange on Ras.','Grb2 is not the exchange enzyme, and SOS does not add a phosphate to Ras.'],
   ['Ras as a switch','Ras is a small, monomeric GTPase. Ras–GTP can recruit or activate downstream effectors including Raf in a classical MAPK pathway.','Ras is not a kinase, and it is not the Gα subunit of a heterotrimeric G protein.'],
   ['Raf, MEK and ERK','A classical relay runs Raf → MEK → ERK. Raf phosphorylates MEK, and activated MEK phosphorylates ERK on both threonine and tyrosine regulatory residues.','MEK is a dual-specificity kinase. ERK is the MAP kinase in this named branch. Keep enzyme order distinct from protein names.'],
   ['Downstream outputs','Activated ERK can regulate cytoplasmic proteins and nuclear factors. Other outputs from the same receptor can pass through different branches.','Growth-factor signaling does not always mean ERK is the only output, nor does activated ERK prove that an RTK initiated the signal.'],
   ['Reset and feedback','Ras can hydrolyze GTP, GAPs can accelerate that reaction, and phosphatases can remove activating phosphate groups within the cascade.','GTP hydrolysis resets a switch. Dephosphorylation reverses a modification. These are not the same shutoff event.'],
   ['Timing matters','The strength and duration of kinase activity can differ among stimuli and cell types, contributing to different responses.','One snapshot of phosphorylated ERK does not tell you whether activation was transient or sustained.']
  ],
  takeaway:'Adaptor → exchange factor → small GTPase → kinase relay. Only after Ras–GTP engages the cascade do the Raf, MEK and ERK steps follow.',
  reading:[['The Grb2–SOS connection to a receptor tyrosine kinase','https://pubmed.ncbi.nlm.nih.gov/8479540/'],['Early evidence for a Ras–Raf kinase relay','https://pubmed.ncbi.nlm.nih.gov/8503013/']],
  originalFigure:{src:'/assets/csir/unit04/original/rtk-ras-mapk-biosins.webp',width:1536,height:1024,caption:'A representative growth-factor receptor connects through Grb2 and SOS to the Ras switch, followed by a Raf–MEK–ERK kinase relay. Molecules are schematic and not to scale.'}
 }],
 A7:[{
  title:'JAK–STAT signaling: a receptor-associated route to transcription',
  headers:['Step or feature','Core event','Exam distinction'],
  rows:[
   ['Receptor organization','Many cytokine receptors do not have an intrinsic kinase domain. JAK tyrosine kinases associate with their cytoplasmic regions.','The receptor recognizes the extracellular signal; the associated JAK catalyzes phosphorylation. Do not classify the receptor itself as an RTK just because it becomes phosphorylated.'],
   ['Receptor rearrangement','Ligand binding brings suitable receptor chains or associated JAKs into a productive arrangement. Their kinase activity increases.','Rearrangement can activate a pre-existing receptor complex. Dimer formation from separate chains is not a universal requirement.'],
   ['Docking sites','Active JAKs phosphorylate tyrosines on receptor tails. In the classic model, STATs dock through SH2 domains that recognize particular phosphorylated regions.','A docking phosphotyrosine and an activating phosphate on STAT are different modifications on different proteins.'],
   ['STAT activation','Receptor-associated JAKs can phosphorylate recruited STATs. Activated STATs form dimers or larger complexes depending on the pathway.','STAT is a transcription factor, not the upstream kinase. Identical STAT dimers are only one possible assembly.'],
   ['Nuclear response','Activated STAT complexes accumulate in the nucleus and influence transcription at responsive DNA regions.','The membrane receptor need not move into the nucleus. The information carrier in the classic model is the STAT complex.'],
   ['Feedback and reversal','SOCS proteins can restrain signaling in several JAK–STAT pathways. Phosphatases and changes in receptor availability also affect the signal.','Negative feedback can arise from genes induced by the pathway. Dephosphorylation is not the same as removal of the original ligand.'],
   ['Compare with Ras–MAPK','JAK–STAT can directly activate a transcription factor by tyrosine phosphorylation; Ras–MAPK includes a small GTPase and a multi-kinase relay.','Pathways are not isolated in every cell. Distinguish characteristic events rather than assuming only one route runs.']
  ],
  takeaway:'JAK is the associated kinase; STAT is the phosphorylated transcription factor. Keep receptor docking, STAT phosphorylation and nuclear transcription as three separate steps.',
  reading:[['Experimental link between JAK/STAT phosphorylation and nuclear signaling','https://pubmed.ncbi.nlm.nih.gov/7504784/']],
  originalFigure:{src:'/assets/csir/unit04/original/jak-stat-signaling-biosins.webp',width:1536,height:1024,caption:'Classical route from a receptor-associated JAK to a phosphorylated STAT complex and nuclear DNA. The depiction is schematic and does not imply that all activated STAT complexes are identical dimers.'}
 }],
 A8:[{
  title:'Other second messengers: calcium, cGMP and membrane lipids',
  headers:['Messenger or example','How it relays information','Exam distinction'],
  rows:[
   ['Ca²⁺ is an ion','A rise in cytosolic Ca²⁺ can result from entry across the cell surface or release of Ca²⁺ already stored in an organelle.','Ca²⁺ is redistributed rather than synthesized as a new signaling molecule. Identify the source of the ion first.'],
   ['Calcium sensors','Calmodulin binds Ca²⁺ and then alters its interaction with other proteins. Other Ca²⁺-binding proteins decode the signal in different settings.','Calmodulin is the sensor, not the calcium source or the pump that ends the signal.'],
   ['cGMP production','Guanylyl cyclases produce cGMP from GTP. Nitric oxide can activate soluble guanylyl cyclase; natriuretic peptides use certain membrane receptor cyclases.','Do not confuse guanylyl cyclase with adenylyl cyclase, or assume that both guanylyl cyclase classes have the same ligand.'],
   ['cGMP effectors','cGMP can regulate cGMP-dependent protein kinases, certain ion channels and some phosphodiesterases.','A cyclic nucleotide can have multiple downstream targets. cGMP does not have to signal through PKG in every cell.'],
   ['NO as a diffusible signal','Nitric oxide can move locally between nearby cells and stimulate cGMP synthesis inside responding cells.','NO and cGMP are different molecules. In this example NO carries the intercellular signal and cGMP relays it intracellularly.'],
   ['PIP₃ as a membrane signal','PI3K can produce PIP₃ on the cytosolic leaflet. This lipid can recruit proteins with suitable lipid-binding domains, such as the PH domain of Akt.','Membrane recruitment by a lipid is not the same as release of soluble IP₃. Do not assume every PH domain has the same lipid preference.'],
   ['Ending each signal','Pumps and exchangers help lower cytosolic calcium, phosphodiesterases break down cyclic nucleotides, and lipid phosphatases can alter phosphoinositide levels.','Match the inactivation mechanism to the messenger’s chemistry and location.'],
  ],
  takeaway:'Compare origin, location, sensor and shutoff. Ca²⁺ moves, cGMP is synthesized from GTP, and PIP₃ stays in the membrane.',
  reading:[['Primary evidence that nitric oxide mediates endothelium-derived relaxation','https://pubmed.ncbi.nlm.nih.gov/3495737/'],['Experimental evidence for PIP₃ recognition by a PH-domain protein','https://pubmed.ncbi.nlm.nih.gov/9072969/']],
  originalFigure:{src:'/assets/csir/unit04/original/second-messenger-comparison-biosins.webp',width:1536,height:1024,caption:'Three messenger types: calcium released across a membrane, cGMP produced by a cyclase, and PIP₃ retained in the cytosolic membrane leaflet. The panels compare location rather than showing a single pathway.'}
 }],
 A9:[{
  title:'Signal integration and shutoff: where control happens',
  headers:['Control mechanism','What changes','Exam distinction'],
  rows:[
   ['Amplification','One active enzyme or receptor-linked complex can generate or activate many downstream molecules.','Amplification increases a signal at a step. It does not require a change in receptor number or ligand concentration.'],
   ['Convergence','Different receptors can affect the same kinase, transcription factor or second messenger.','A shared endpoint does not identify which input caused it. Compare upstream evidence or multiple readouts.'],
   ['Coincidence detection','Some effectors respond strongly only when two inputs occur together. Conventional PKC integrates membrane DAG and Ca²⁺ in a familiar example.','An effector requiring two inputs is not the same as two independent parallel outputs.'],
   ['Desensitization','A receptor can become less responsive during continued stimulation, for example through phosphorylation and arrestin recruitment in many GPCR systems.','A weakening response does not necessarily mean the ligand disappeared.'],
   ['Internalization and return','An internalized receptor can be sorted for recycling or degradation, and some receptors can signal from internal compartments.','Internalization does not always mean irreversible receptor loss or immediate cessation of all signaling.'],
   ['Downstream termination','GTP hydrolysis, phosphatases, messenger breakdown and ion movement can terminate signals at different levels.','Removing one type of signal does not directly remove the others. Look for the molecule targeted by the shutoff step.'],
   ['Feedback','An output can feed back onto an earlier step. Negative feedback can reduce or adapt a response; other circuit arrangements can sustain it.','Negative feedback is not limited to a receptor. A downstream gene product can act upstream.'],
   ['Timing and location','Signals of similar peak magnitude can differ in duration or subcellular location and lead to different downstream outcomes.','One time point cannot distinguish a short pulse from sustained activity. Check the time course as well as its amplitude.']
  ],
  takeaway:'Trace where the signal grows, where inputs meet and where it stops. Distinguish receptor sensitivity from messenger concentration and downstream activity.',
  reading:[['β-arrestin and receptor regulation','https://pubmed.ncbi.nlm.nih.gov/2163110/'],['Primary comparison of transient and sustained kinase activity','https://pubmed.ncbi.nlm.nih.gov/1334404/']],
  originalFigure:{src:'/assets/csir/unit04/original/signaling-shutoff-biosins.webp',width:1536,height:1024,caption:'Three different ways to limit a signal: reduced coupling at the receptor, breakdown of a second messenger, and reversal of phosphorylation on a target. The diagrams are parallel examples, not a required sequence.'}
 }],
 A10:[{
  title:'Two-component signaling: sensor kinases and response regulators',
  headers:['Element','What it does','Exam distinction'],
  rows:[
   ['Sensor histidine kinase','A sensor kinase adjusts its activity in response to an input such as a change in nutrient availability. A typical kinase places a phosphate on one of its own histidines.','The sensor can be membrane-associated or cytoplasmic. It is not a receptor tyrosine kinase.'],
   ['Response regulator','In a classical two-component system, phosphate is transferred from the sensor histidine to an aspartate on the response regulator.','The usual order is His → Asp. The regulator is not simply phosphorylated on tyrosine as in a common eukaryotic signaling example.'],
   ['Output domain','A phosphorylated response regulator can change gene expression, movement or another cellular behavior, depending on its output domain.','A response regulator does not have to be a transcription factor in every system.'],
   ['Reset','Reduction in regulator phosphorylation helps end or tune a response. Some sensors can also help remove phosphate from their response regulators.','The sensor is not always a one-way phosphate donor. Kinase and phosphatase activities can both influence the output.'],
   ['Multi-step phosphorelay','Some related systems use extra receiver and phosphotransfer steps rather than passing phosphate directly to the final regulator.','Two-component terminology describes a common design principle, not a claim that every pathway contains exactly two proteins.'],
   ['Plant cytokinin signaling','Arabidopsis cytokinin receptors can initiate a multi-step phosphorelay that communicates with response regulators.','Do not assume a plant cytokinin receptor is a GPCR or that every plant hormone uses a histidine kinase relay.'],
   ['Compare with GPCR signaling','Two-component systems communicate with protein-bound phosphate transfer; a classical heterotrimeric G protein switches state by binding GDP or GTP.','Phosphate transfer onto a protein is different from nucleotide exchange on a GTPase.']
  ],
  takeaway:'A typical bacterial route is sensor His → regulator Asp. Plant cytokinin signaling illustrates an extended relay, not a different name for a GPCR switch.',
  reading:[['Classic work on nitrogen regulatory kinase and response regulator behavior','https://pubmed.ncbi.nlm.nih.gov/2839825/'],['Identification of an Arabidopsis cytokinin receptor','https://pubmed.ncbi.nlm.nih.gov/11234017/']],
  originalFigure:{src:'/assets/csir/unit04/original/two-component-phosphorelay-biosins.webp',width:1536,height:1024,caption:'A short His-to-Asp transfer is contrasted with an extended plant phosphorelay. The arrows denote conceptual phosphate transfer, not steps for manipulating a signaling system.'}
 }],
 A11:[{
  title:'Plant light signaling: phytochromes, cryptochromes and phototropins',
  headers:['Photoreceptor or response','Typical light cue and role','Exam distinction'],
  rows:[
   ['Phytochromes','Phytochromes are photoreceptors with a bilin chromophore that respond prominently to red and far-red light. They influence germination, seedling development and shade responses.','Phytochrome is a signaling receptor, not chlorophyll in a photosystem.'],
   ['Pr and Pfr','Red light favors conversion of the red-absorbing Pr form to Pfr. Far-red light favors the reverse. Pfr is the signaling-active form in many classical responses.','Pr and Pfr are named for what each absorbs, not for the light that initially produced it. Different phytochromes show different behavior across conditions.'],
   ['Reversibility in germination','In classic light-sensitive lettuce seeds, alternating red and far-red treatments can reverse the germination response.','The last effective exposure is useful in that classic case, not a universal rule for all long-duration light responses.'],
   ['Cryptochromes','Cryptochromes commonly mediate blue-light responses, including changes in seedling growth and clock entrainment.','Blue-light absorption does not identify the receptor uniquely. Phototropins also respond to blue light.'],
   ['Phototropins','Phototropins are blue-light receptor kinases involved in directional growth, chloroplast positioning and blue-light-induced stomatal responses.','Phototropism is directional growth, not just faster growth on exposure to light.'],
   ['UVR8','UVR8 is a distinct UV-B photoreceptor that regulates acclimation to UV-B.','Do not group every short-wavelength response under cryptochrome or every light response under phytochrome.'],
   ['Shade and neighboring plants','Vegetation changes the red-to-far-red balance beneath the canopy. Phytochrome-associated signals can inform plants about nearby vegetation.','A low red-to-far-red ratio is not identical to darkness or a simple decrease in total intensity.'],
   ['Compare input and output','Photoreceptors integrate wavelength, direction, duration and context. Responses can change growth or the expression of genes.','Name both the light cue and the measured response before choosing between receptors.']
  ],
  takeaway:'Red/far-red points first to phytochrome. Blue light can point to cryptochrome or phototropin, so distinguish clock and seedling responses from directional growth.',
  reading:[['Classic reversible light response in lettuce germination','https://pmc.ncbi.nlm.nih.gov/articles/PMC1063632/'],['Early identification of a blue-light cryptochrome','https://pubmed.ncbi.nlm.nih.gov/8232555/'],['Early work on phototropin and phototropism','https://pubmed.ncbi.nlm.nih.gov/9405347/']],
  originalFigure:{src:'/assets/csir/unit04/original/plant-light-signaling-biosins.webp',width:1536,height:1024,caption:'Compare red/far-red interconversion of phytochrome, a blue-light cryptochrome response and blue-light phototropic bending. The plant drawings are illustrative and not species-specific.'}
 }],
 A12:[{
  title:'Bacterial chemotaxis: a biased random walk',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['Chemotaxis','Chemotaxis is a bias in movement in response to chemical information, such as a gradient in a nutrient.','A directional bias is not simply a change in swimming speed.'],
   ['Runs and tumbles','In the classic run-and-tumble model, a run displaces the cell and a tumble reorients it before a new run.','Tumbles do not generally point the next run exactly toward an attractant. The direction after a tumble can vary.'],
   ['Temporal comparison','A swimming cell can respond to changes in the concentration it encounters over time. Comparing recent conditions helps it detect whether a run is favorable.','In this model the cell does not need to compare concentrations continuously at opposite ends of its body.'],
   ['Bias in a favorable direction','If a run takes the cell into improving conditions, that run can be prolonged. Runs in other directions still occur.','Net progress can emerge from unequal run durations even though individual reorientation events are not targeted turns.'],
   ['Adaptation','After a constant change in stimulus, sensory adaptation can bring the response closer to baseline while keeping the system sensitive to further changes.','Adaptation is not the same as the original concentration disappearing or the cell ceasing to move.'],
   ['Sensory input and motor output','The sensing machinery controls information flow to the motility machinery. Swimming and sensory steering are experimentally distinguishable properties.','Motility can persist without a useful directional response. A nonmoving cell alone does not identify the defective step.'],
   ['Do not generalize every trajectory','Run-and-tumble is one bacterial strategy. Other organisms can show different reorientation patterns.','Use the locomotion pattern stated in the question before applying the classic model.']
  ],
  takeaway:'Biased random walk: orientation remains variable, but runs in favorable conditions tend to last longer. Do not equate chemotaxis with perfect steering or mere speed.',
  reading:[['Classic three-dimensional analysis of bacterial swimming paths','https://pubmed.ncbi.nlm.nih.gov/4563019/']],
  originalFigure:{src:'/assets/csir/unit04/original/bacterial-chemotaxis-biosins.webp',width:1536,height:1024,caption:'Illustrative random and biased trajectories in a conceptual gradient. Reorientation can point in different directions; unequal run lengths can produce net movement.'}
 }],
 A13:[{
  title:'Quorum sensing: how a population-level signal differs from chemotaxis',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['General idea','In quorum sensing, cells release signaling molecules and can respond as the local signal rises. A population can therefore change its behavior together.','The cells do not literally count neighbors. The signal concentration is an indirect cue.'],
   ['Autoinducer','An autoinducer is a signaling molecule associated with the cells producing it and capable of influencing a response in responsive cells.','It is the signal, not the receptor or the entire downstream regulatory system.'],
   ['Why local context matters','The local signal level depends on production, loss and movement through the surroundings, as well as on the number of cells.','Equal population sizes need not create identical local signals. Density and concentration are not interchangeable variables.'],
   ['Response threshold','Cells can change expression or behavior over a particular signal range. A population-level response may be gradual or heterogeneous.','A textbook threshold is a useful simplification, not a universal fixed cell count or simultaneous all-or-none response.'],
   ['Natural example','Light production in certain marine bacteria is a classic example of coordinated behavior associated with a population-derived cue.','The visible light is an output of the response, not the accumulated chemical signal itself.'],
   ['Quorum sensing versus chemotaxis','Quorum sensing typically links a population-derived cue to coordinated behavior; chemotaxis links chemical information to a bias in movement.','Both involve chemical signals, but the cue source and response being measured differ.'],
   ['Quorum sensing versus direct contact','A diffusible cue can communicate without cells physically touching. Other coordination systems can require contact.','A response shared by nearby cells does not automatically establish direct cell–cell contact.']
  ],
  takeaway:'Separate signal production, local accumulation, detection and coordinated output. A concentration cue is not a cell count or a direction cue.',
  reading:[['Classic observation of coordinated bacterial light production','https://pubmed.ncbi.nlm.nih.gov/5473898/']],
  originalFigure:{src:'/assets/csir/unit04/original/quorum-sensing-overview-biosins.webp',width:1536,height:1024,caption:'Two conceptual population states show sparse versus accumulated community signals and a possible coordinated output. Molecule and cell counts are illustrative, not thresholds.'}
 }]
};
