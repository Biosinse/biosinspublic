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
 }]
};
