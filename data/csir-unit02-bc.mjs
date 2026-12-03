// BioSins original revision comparisons for organelles, cytoskeleton and chromosomes.
const t=(title, rows, takeaway, figure)=>({title,headers:['Concept','Core mechanism or organization','Exam distinction'],rows,takeaway,...(figure?{figure}:{})});
const em=['Endomembrane system diagram en.svg','Mariana Ruiz Villarreal (LadyofHats)','Public domain','https://commons.wikimedia.org/wiki/File:Endomembrane_system_diagram_en.svg#Licensing','The rough and smooth ER, Golgi, nuclear envelope and transport vesicles in spatial context.'];
export const unit02BC={
 B1:[t('Compare cellular compartments',[
 ['Nucleus','Two membranes enclose the genome. Nuclear pore complexes provide selective passage between the nucleoplasm and cytosol.','The outer nuclear membrane is continuous with the ER, but the nucleolus inside the nucleus has no membrane.'],
 ['Endoplasmic reticulum and Golgi','The ER makes many membrane and secreted proteins and helps them fold. Golgi compartments modify and sort arriving cargo.','Each Golgi cisterna and each ER segment is bounded by one membrane, even when several flattened sacs are stacked.'],
 ['Endosome and lysosome','Endosomes sort internalized material and can send selected cargo back to the surface. Lysosomes use acid hydrolases to degrade material.','Sorting is not the same as degradation: delivery to an early endosome does not commit cargo to lysosomal breakdown.'],
 ['Mitochondrion and chloroplast','Both have two envelope membranes and retain their own reduced genomes and ribosomes. Chloroplasts also have internal thylakoid membranes.','Their own genomes do not make them independent. Most of their proteins are encoded in the nucleus and imported.'],
 ['Peroxisome','A single membrane encloses enzymes for oxidative reactions. Catalase helps break down hydrogen peroxide, and there is no resident genome.','Peroxisomes can import folded matrix proteins from the cytosol; their main role is not lysosomal digestion of endocytosed material.'],
 ['Ribosome and cytoskeleton','Neither has a bounding lipid membrane. Ribosomes translate mRNA; cytoskeletal filaments support cell shape, organization and movement.','Free and ER-bound cytosolic ribosomes belong to the same pool. Binding to the ER depends on the protein being made.']
 ],'Classify by the bounding membrane first, then ask which cargo enters and what the compartment does.')],
 B2:[t('Nuclear envelope, pores and nucleolus',[
 ['Nuclear envelope','The inner and outer nuclear membranes meet around each nuclear pore, while the space between them is continuous with the ER lumen.','The outer membrane continues into the ER, but the nucleoplasm is not continuous with the ER lumen.'],
 ['Nuclear pore complex','Small solutes can diffuse through nuclear pores. Many larger proteins and RNA complexes cross selectively with transport receptors.','Unlike transport across many organelle membranes, receptor-mediated passage through a nuclear pore can carry a folded protein.'],
 ['Nuclear localization signal and importin','In classical import, importin α recognizes a nuclear localization signal (NLS) in the cargo, and importin β helps the complex cross the pore.','A classical NLS usually remains on the mature protein rather than being cleaved off during import.'],
 ['Ran and directionality','Ran–GTP is enriched in the nucleus. It promotes release from a classical import complex but favors assembly of a typical export complex.','GTP hydrolysis in the cytosol promotes export cargo release. The gradient regulates receptor binding, rather than powering a mechanical pore gate.'],
 ['Nuclear lamina','A lamin meshwork under the inner nuclear membrane supports nuclear shape and helps organize peripheral chromatin.','Lamins are intermediate filament proteins; the lamina is not a third membrane or the selective barrier of the pore.'],
 ['Nucleolus','This membrane-free compartment processes pre-rRNA and assembles early ribosomal subunits. In mammals, RNA polymerase I makes the precursor for 18S, 5.8S and 28S rRNAs.','Mammalian 5S rRNA is transcribed by RNA polymerase III outside the nucleolus, then joins the assembling large subunit.']
 ],'In the nucleus, Ran–GTP promotes classical import cargo release and typical export cargo loading.')],
 B3:[t('Rough ER, smooth ER and quality control',[
 ['Rough ER','Ribosomes on the cytosolic surface make many secreted and membrane proteins. Signal recognition particle (SRP) helps bring translating ribosomes to the ER.','A ribosome can shift between free and ER-bound states depending on the protein it is making.'],
 ['Smooth ER','Ribosome-poor ER tubules support lipid synthesis and, in specialized cells, detoxification or calcium storage.','The sarcoplasmic reticulum is specialized smooth ER that stores and releases calcium in muscle cells.'],
 ['ER lumen','This generally oxidizing compartment supports the formation of disulfide bonds as many secretory proteins fold.','The ER lumen and the more reducing cytosol are chemically distinct, even though ribosomes sit just outside the ER membrane.'],
 ['N-linked glycosylation','In the ER lumen, a preassembled carbohydrate is transferred to suitable asparagine residues of many proteins.','The initial addition occurs in the ER. The Golgi can later remodel the same N-linked carbohydrate chains.'],
 ['Quality control','Chaperones aid folding. ER-associated degradation (ERAD) sends many persistently misfolded proteins to the cytosolic proteasome.','The unfolded protein response adjusts folding capacity and incoming protein load; it does not itself digest misfolded proteins.']
 ],'Rough and smooth ER are connected regions of one membrane network, not separately sealed organelles.')],
 B4:[t('Golgi polarity and cargo sorting',[
 ['Cis face','The cis side receives newly synthesized proteins and lipids arriving from the ER. It is the entry side of the stack.','Cis and trans are defined by the direction of cargo traffic, not by the side drawn at the top.'],
 ['Medial cisternae','Different resident enzymes trim and rebuild many N-linked carbohydrate chains as cargo passes through the stack.','The ER adds the initial N-linked chain; Golgi enzymes remodel that chain in a compartment-specific sequence.'],
 ['Trans-Golgi network','This exit-side network sorts cargo into carriers for the cell surface, secretory granules in specialized cells, or endosomes.','Constitutive secretion operates without an external trigger; regulated secretion releases stored cargo when a signal arrives.'],
 ['Mannose 6-phosphate','The trans-Golgi network uses mannose 6-phosphate receptors to direct many soluble lysosomal enzymes toward endosomes and then lysosomes.','The enzyme carries the carbohydrate tag. The receptor recognizes it and can recycle after the enzyme is released.'],
 ['ER retrieval','The KDEL receptor retrieves many soluble ER proteins that escape to the Golgi and brings them back to the ER.','KDEL is a retrieval signal on a resident protein, not a signal for cargo to leave the cell.'],
 ['Cisternal maturation','A cisterna can change from early to late identity while carrying cargo. Some resident Golgi enzymes recycle back to younger cisternae.','Forward cargo movement and backward recycling are compatible; they describe the traffic of different groups of molecules.']
 ],'The cis side receives, the trans-Golgi network sorts, and selected resident proteins recycle backward.')],
 B5:[t('Endosomal maturation and lysosomal routes',[
 ['Early endosome','This first major sorting compartment receives cargo from endocytic carriers. Its mildly acidic lumen can separate some receptors from their ligands.','A receptor can return to the surface while its ligand continues to a degradative compartment.'],
 ['Recycling endosome','Selected membrane proteins and lipids can pass through recycling endosomes on their way back to the cell surface.','Some cargo returns directly from early endosomes, so the recycling endosome is not an obligatory stop.'],
 ['Late endosome','As endosomes mature, Rab5 typically gives way to Rab7, the lumen acidifies further, and internal vesicles often accumulate.','A multivesicular endosome contains vesicles inside its lumen; these are not carriers budding out into the cytosol.'],
 ['Lysosome','Acid hydrolases break down delivered material. A vacuolar H⁺-ATPase uses ATP to help maintain the acidic lumen.','Lysosomal degradation occurs inside a membrane-bound compartment, unlike degradation by proteasomes in the cytosol.'],
 ['Autophagosome','This double-membrane carrier encloses cytoplasmic material and delivers it to the late endosome–lysosome system.','The autophagosome packages the material; most breakdown occurs after fusion in the resulting degradative compartment.']
 ],'Follow the receptor and its ligand separately: sorting can send them to different destinations.')],
 B6:[t('Mitochondrial compartments and energetics',[
 ['Outer membrane','Porin channels let many small solutes cross the outer membrane, making it substantially more permeable than the inner membrane.','The proton gradient that drives ATP synthesis is across the inner membrane, not across the outer membrane.'],
 ['Inner membrane and cristae','The inner membrane houses the respiratory chain and ATP synthase. Its folds, called cristae, increase the available membrane surface.','In the canonical mammalian chain, complexes I, III and IV support net proton movement outward; complex II supplies electrons without pumping protons.'],
 ['Intermembrane space','Respiratory-chain activity moves protons out of the matrix into the intermembrane space. Crista interiors are continuous with that space.','During ATP synthesis, protons move back through ATP synthase from the intermembrane-space side toward the matrix.'],
 ['Matrix','The matrix contains mitochondrial DNA and most enzymes of the citric acid cycle. The catalytic head of ATP synthase faces the matrix.','Succinate dehydrogenase is the citric acid cycle exception: it sits in the inner membrane as respiratory complex II.'],
 ['Protein import','Most mitochondrial proteins are encoded by nuclear genes, made on cytosolic ribosomes and then imported into the organelle.','Having its own DNA and ribosomes does not give a mitochondrion an independent supply of all its proteins.'],
 ['Uncoupling','Proton return that bypasses ATP synthase dissipates the gradient and reduces ATP made per unit of electron transport.','Electron transport and oxygen consumption can continue even as ATP yield falls, unlike when the respiratory chain is blocked.']
 ],'The chain moves protons out of the matrix. Their return through ATP synthase drives ATP production.')],
 B7:[t('Peroxisomal metabolism and import',[
 ['Peroxide handling','Peroxisomal oxidases can produce hydrogen peroxide. Catalase helps break it down into water and oxygen.','Catalase is a classic marker for peroxisomes. Lysosomes instead use acid hydrolases to digest material.'],
 ['Fatty-acid shortening','Mammalian peroxisomes shorten many very-long-chain fatty acids by β-oxidation. The shortened products can undergo further metabolism elsewhere.','The first oxidation can produce peroxide rather than transfer electrons to the mitochondrial respiratory chain.'],
 ['Matrix protein import','Peroxisomal enzymes are made in the cytosol and selectively imported across one enclosing membrane. Some proteins can enter while folded.','Do not assume that protein import into every organelle requires unfolding. Many proteins enter the mitochondrial matrix unfolded.'],
 ['Biogenesis','Peroxisomes can grow and divide, and membranes from other compartments, including the ER, can contribute to new peroxisomes.','Unlike mitochondria, peroxisomes have no resident genome. Their proteins are encoded by nuclear genes.'],
 ['Glyoxysome','In germinating oil-rich seeds, specialized peroxisomes called glyoxysomes help convert carbon from stored lipids into precursors used to make sugars.','The glyoxylate cycle bypasses the two carbon dioxide-releasing steps of the citric acid cycle, conserving carbon for sugar production.']
 ],'Identify peroxisomes by their single membrane, peroxide metabolism and fatty-acid shortening, not by a resident genome.')],
 B8:[t('Chloroplast topology and plastid identities',[
 ['Envelope','Outer and inner envelope membranes surround the stroma; a narrow intermembrane space lies between the two membranes.','The thylakoid membrane is a separate internal system, not a third layer of the chloroplast envelope.'],
 ['Thylakoid membrane','Photosystems, electron carriers and ATP synthase are embedded in thylakoid membranes. Light-driven electron transport builds a proton gradient across them.','Protons accumulate in the thylakoid lumen, then return through ATP synthase to the stroma, where ATP is made.'],
 ['Stroma','The aqueous space inside the inner envelope and outside the thylakoids contains Calvin–Benson cycle enzymes, plastid DNA and ribosomes.','Carbon fixation occurs in the stroma, whereas the light reactions take place at the thylakoid membrane.'],
 ['Grana and stroma lamellae','Grana are thylakoid stacks. Unstacked stroma lamellae connect them into one continuous internal membrane system.','Photosystem II is enriched in appressed grana, while photosystem I and ATP synthase are enriched in unstacked regions.'],
 ['Chromoplast','This plastid accumulates carotenoid pigments and gives color to structures such as many flowers and ripening fruits.','Bright carotenoid pigmentation does not by itself imply active photosynthesis or a chloroplast-like thylakoid network.'],
 ['Amyloplast','This nonphotosynthetic plastid synthesizes and stores starch. Specialized amyloplasts in gravity-sensing cells can sediment and act as statoliths.','An amyloplast is a double-envelope plastid, not a starch-filled vacuole or a free starch grain.']
 ],'Locate the membrane first: light reactions use thylakoids, and carbon fixation uses the surrounding stroma.')],
 B9:[t('Vacuoles and specialized compartments',[
 ['Plant central vacuole','A large vacuole stores solutes and water and helps maintain turgor in many mature plant cells.','The tonoplast encloses the vacuole. It is distinct from the plasma membrane at the cell perimeter.'],
 ['Lytic vacuole','Its acidic lumen contains hydrolases that break down macromolecules and recycle cellular material.','A lytic vacuole is functionally analogous to a lysosome. Not all plant vacuoles have degradation as their main role.'],
 ['Protein storage vacuole','In developing seeds, these vacuoles accumulate reserve proteins that the seedling can use after germination starts.','Storage dominates at one developmental stage, but the reserves can later be mobilized by degradation.'],
 ['Contractile vacuole','In many freshwater protists, this compartment repeatedly fills and expels excess water, helping regulate cell volume.','A contractile vacuole removes excess water. Its primary role is osmoregulation, not the digestion of food.'],
 ['Food vacuole','A food vacuole encloses ingested particles. It can receive digestive enzymes, and breakdown products can then be absorbed.','It begins with ingested material and is distinct from a contractile vacuole that fills with excess water.'],
 ['Glycosome','A glycosome is a peroxisome-related compartment that houses several glycolytic enzymes in some unicellular eukaryotes.','Its contents support metabolism, so it is not a storage, digestive or water-expelling vacuole.']
 ],'Identify a specialized compartment by what it contains and whether it stores, digests, expels or metabolizes that material.')],
 B10:[t('Actin assembly and cell mechanics',[
 ['Polarity','Actin subunits assemble with a common orientation. The barbed (+) and pointed (−) ends therefore have different assembly properties.','The end labels describe molecular polarity, not electrical charge or the direction in which the cell is moving.'],
 ['Treadmilling','At appropriate free-actin concentrations, subunits add at the barbed end while others leave the pointed end at a matching rate.','Average length stays constant despite continued subunit turnover. The filament does not have to slide as a whole.'],
 ['Arp2/3 complex','Arp2/3 can nucleate a daughter filament from the side of an existing filament, typically at about 70 degrees.','The junction anchors the daughter pointed end; its barbed end can grow away from the branch.'],
 ['Formins','Many formins nucleate unbranched filaments and stay associated with the growing barbed end while new subunits are added.','This supports continued linear growth and differs from creating a branch on the side of an existing filament.'],
 ['Myosins','These ATP-powered motors generate force or move cargo along actin. Most move toward the barbed end of their track.','Myosin VI is a well-known exception: it moves toward the pointed end of the actin filament.'],
 ['Cortex and contractile ring','Cortical actin helps support animal cell shape. In cytokinesis, an actin–myosin II ring contributes to constriction of the cleavage furrow.','Animal cells typically pinch inward. Plant cells instead assemble a cell plate that expands outward.']
 ],'Track end polarity, exchange of subunits and motor direction as separate properties.')],
 B11:[t('Microtubules, motors and axonemes',[
 ['Microtubule wall','α/β-tubulin dimers form parallel protofilaments. A typical cytoplasmic microtubule has 13 protofilaments surrounding a hollow core.','β-tubulin binds exchangeable GTP that can be hydrolyzed after assembly. The GTP on α-tubulin is not exchangeable in the dimer.'],
 ['Dynamic instability','An individual microtubule end can alternate between growth and rapid shortening. Loss of a stabilizing GTP-rich cap favors shortening.','Catastrophe means growth switches to shortening. Rescue means a shortening end switches back to growth.'],
 ['Nucleation','γ-tubulin ring complexes help start microtubules. Many cytoplasmic microtubules keep their minus ends anchored at a centrosome.','γ-tubulin organizes the start of the polymer; α/β-tubulin dimers form most of the microtubule wall.'],
 ['Motor direction','Kinesin-1 typically carries cargo toward the plus end, while cytoplasmic dynein typically travels toward the minus end.','Not every kinesin behaves like kinesin-1. Axonemal dynein acts between neighboring doublets rather than carrying cytoplasmic cargo.'],
 ['Motile axoneme','A typical motile axoneme has nine outer doublets and a central pair. Axonemal dynein produces sliding between adjacent doublets.','Structural links and anchorage constrain sliding so it bends the axoneme rather than simply separating doublets.'],
 ['Primary cilium and basal body','Most primary cilia have nine outer doublets and no central pair. A basal body has nine peripheral triplets.','Count tubules per group as well as groups. Some motile cilia, including many nodal cilia, have a 9+0 axoneme.']
 ],'Separate the single microtubule, the axonemal cross section and the basal body before counting structures.')],
 B12:[t('Compare the three cytoskeletal systems',[
 ['Actin filaments','These polar filaments are about 7 nm wide. They form networks at the cell cortex and help generate contractile force.','Actin binds ATP, and actin filaments are tracks for myosin. Kinesin and dynein instead travel along microtubules.'],
 ['Intermediate filaments','These nonpolar, rope-like filaments are typically about 10 nm wide and help cells and tissues withstand stretching.','Intermediate filaments provide mechanical support rather than serving as tracks for myosin, kinesin or dynein.'],
 ['Microtubules','These polar, hollow tubes are about 25 nm wide. They help form the mitotic spindle and cilia and support long-range cargo transport.','Microtubules are built from α/β-tubulin dimers. Exchangeable GTP on β-tubulin helps regulate assembly dynamics.'],
 ['Keratins and vimentin','Keratins are common in epithelial cells. Vimentin is widespread in mesenchymal cells and many cells derived from them.','Both are intermediate filament proteins. Their expression patterns differ by cell type and can overlap.'],
 ['Lamins','Lamins form an intermediate-filament meshwork on the nuclear side of the inner nuclear membrane and help support nuclear shape.','Lamins are nuclear intermediate filament proteins, not the cytoplasmic keratins that anchor at desmosomes.'],
 ['Junction anchoring','Desmosomes connect intermediate filament networks of neighboring cells. Adherens junctions connect their actin networks through associated proteins.','Both junctions help couple cells mechanically. Their cytoskeletal attachments distinguish them even when both use cadherins.']
 ],'Match the filament to its diameter, polarity and motor or junction before deciding what it does.')],
 C1:[t('Read a gene map without mixing landmarks',[
 ['Promoter versus +1','A promoter helps position the transcription machinery. The +1 position marks the first nucleotide transcribed into RNA.','The start codon marks where translation begins. On a protein-coding transcript, it is usually downstream of +1.'],
 ['Untranslated regions','The 5′ and 3′ untranslated regions (UTRs) flank the coding sequence in mature messenger RNA.','UTRs are transcribed and can be part of exons even though they do not encode the protein.'],
 ['Exons and introns','Both appear in a typical primary transcript. Splicing removes introns and joins the exons retained in that RNA isoform.','An exon can contain coding sequence, untranslated sequence, or both. Exon does not mean protein-coding.'],
 ['Enhancers','An enhancer is a DNA region that can increase transcription from a target promoter, sometimes across a long genomic interval.','The closest gene is not necessarily the target; enhancer activity is not restricted to upstream DNA.'],
 ['Genes and transcription units','Many bacterial operons are transcribed into a single RNA that contains several coding regions for different proteins.','One RNA molecule or one transcription start site does not automatically mean one protein product.'],
 ['Genome size','Genome size counts all DNA, including coding sequence, introns, intergenic regions and repeated DNA.','A larger genome need not have more protein-coding genes or greater organismal complexity.']
 ],'Trace the start of transcription, the start and stop of translation, and the splice joins separately.')],
 C2:[t('Unique, tandem and interspersed DNA',[
 ['Unique or low-copy DNA','A sequence may occur once or only a few times per haploid genome, rather than as a large repeat family.','Copy number does not tell you whether a sequence encodes a protein. Many low-copy regions are noncoding.'],
 ['Microsatellites','A short unit repeats directly next to itself. Different alleles may carry different numbers of these units.','Changing repeat count changes the array length even when the repeated unit stays the same.'],
 ['Minisatellites and satellite DNA','Minisatellites typically have longer repeat units than microsatellites. Satellite DNA can form very large tandem arrays.','Satellite arrays occur at many centromeres, but a repeated sequence alone does not establish centromere activity.'],
 ['Interspersed repeats','Related copies occur at separated sites with other DNA in between. Many interspersed repeats descend from mobile elements.','Interspersed describes where copies are located. They need not cluster in a run of adjacent repeats.'],
 ['Segmental duplications','Related copies of a longer DNA block occur at more than one genomic position and may include several distinct features.','A duplicated block is not simply a string of identical short units. Block copies can be nearby or far apart.'],
 ['DNA reassociation','Abundant complementary sequences tend to find their partners sooner than rare ones. This underlies the early phase of a C₀t curve.','An early component indicates relatively abundant DNA under comparable conditions, not the identity or location of a repeat.']
 ],'Tandem and interspersed describe the arrangement of copies, not what the sequence does.')],
 C3:[t('Nucleosomes and chromatin states',[
 ['Core particle','About 147 base pairs of DNA wrap around a histone octamer containing two copies each of H2A, H2B, H3 and H4.','The core particle is the octamer plus wrapped DNA. Linker histone H1 is not one of the eight core histones.'],
 ['Linker DNA and H1','Linker DNA joins neighboring core particles. Histone H1 can bind near a nucleosome’s DNA entry and exit region.','Nucleosome repeat length includes the linker; it is therefore greater than the amount of DNA wrapped around one core.'],
 ['Acetylation','Acetylation neutralizes the positive charge on a modified lysine and can help recruit proteins that recognize the mark.','A more accessible region is not automatically being transcribed. Accessibility and transcription measure different things.'],
 ['Methylation','The effect of histone methylation depends on the residue, degree of methylation and chromatin context.','H3K4me3 often marks active promoters, whereas H3K9me3 is characteristic of many constitutive heterochromatin regions.'],
 ['Heterochromatin','Constitutive heterochromatin is characteristically maintained at particular regions. Facultative heterochromatin depends more on cell type or developmental state.','The inactive X chromosome is a classic facultative example. Many repeat-rich pericentromeric regions instead form constitutive heterochromatin.'],
 ['Chromatin remodeling','ATP-dependent remodeling complexes can change nucleosome position, composition or occupancy and thereby alter access to DNA.','Remodeling is distinct from covalent modification of histones. A nucleosome can change position without acquiring a new chemical mark.']
 ],'Separate the DNA wrapped around the core, chemical histone marks, and changes in nucleosome position.')],
 C4:[t('Functional landmarks of a chromosome',[
 ['Centromere','The centromere is the chromosomal region where a kinetochore forms. In the example shown, it lies at a visible constriction.','The kinetochore is the protein complex that contacts spindle microtubules; the centromere is the underlying chromosomal region.'],
 ['Sister chromatids','Replication produces two sister chromatids. Cohesion holds them together until they separate during chromosome segregation.','A joined sister pair counts as one replicated chromosome. Sisters are not the maternal and paternal homologs.'],
 ['Telomeres','Telomeres are specialized DNA–protein structures at the ends of linear chromosomes. They help protect the ends from degradation and fusion.','An intact telomere keeps a natural chromosome end from being treated like an ordinary DNA break.'],
 ['Replication origins','DNA replication starts at origins, and many eukaryotic chromosomes use multiple origins along their length.','An origin starts DNA copying; it is not defined by a chromosome end or the site of spindle attachment.'],
 ['Chromosome arms','The centromere separates the p and q arms. The p arm is the shorter arm and q is the longer arm.','The arm names describe the chromosome map, not the 5′ to 3′ direction of either DNA strand.'],
 ['Centromere position','A metacentric chromosome has nearly equal arms. Submetacentric and acrocentric chromosomes have progressively shorter p arms relative to q.','These categories describe proportions, not the underlying DNA sequence or whether genes in an arm are active.']
 ],'Separate the centromere from its kinetochore, and the two sisters from a pair of homologs.')],
 C5:[t('Transposable element classes and effects',[
 ['Class I: Retrotransposons','In this natural class, RNA is the intermediate. A typical outcome leaves the original genomic copy in place and adds another elsewhere.','The RNA intermediate defines the class. Finding several related copies does not, by itself, identify the class.'],
 ['Class II: DNA transposons','This natural class has a DNA rather than an RNA intermediate. In one common pattern, an element changes position without increasing copy number.','Changing position without gaining a copy fits many Class II elements, but it is not a rule for every family.'],
 ['Position versus copy count','A related element at a new genomic position can coexist with the original or be present instead of it.','Count positions before and after. An extra position and an increase in copy number are not always the same event.'],
 ['Recognizing past activity','Related copies at different places in a genome can reflect earlier activity over evolutionary time.','A repeated pattern is evidence of shared ancestry, not proof that any particular copy is still active.'],
 ['Inactive copies','Many copies have accumulated changes over time and are no longer able to change genomic position.','A copy can still be identified as part of a transposable-element family even when it is no longer mobile.'],
 ['Effects on genomes','A naturally occurring insertion may affect a nearby gene, alter its regulation, or have little detectable effect.','The effect depends on the genomic location and context; not all insertions are harmful or beneficial.']
 ],'Classify by the natural RNA or DNA intermediate, then consider location, copy number and effects separately.')]
};

// Individually attributed supporting media; never branded as BioSins originals.
const p='https://creativecommons.org/publicdomain/mark/1.0/';
const by=v=>'https://creativecommons.org/licenses/by/'+v+'/';
const sa=v=>'https://creativecommons.org/licenses/by-sa/'+v+'/';
const kelvin='Kelvinsong', lady='Mariana Ruiz Villarreal (LadyofHats)';
const visuals={
};
for(const [code,figure] of Object.entries(visuals))unit02BC[code][0].figure=figure;
const connections={
 B2:['June 2024 Shift 1 · Q73','Ran-dependent directionality at nuclear pores','csir-2024-june-shift-1'],
 B3:['December 2024 Shift 2 · Q109','Secretory-protein targeting and ER-dependent processing','csir-2024-december-shift-2'],
 B5:['December 2024 Shift 2 · Q110','Ligand and receptor sorting in early endosomes','csir-2024-december-shift-2'],
 B6:['December 2017 Booklet A · Q75','Separate electron transport, gradient dissipation and ATP synthase','csir-2017-december-set-a'],
 B7:['December 2023 Shift 1 · Q74','Use marker enzymes to identify organelle fractions','csir-2023-december-shift-1'],
 B8:['December 2024 Shift 2 · Q98','Link chloroplast positioning to illumination','csir-2024-december-shift-2'],
 B10:['June 2024 Shift 2 · Q109','Myosin lever-arm structure and motility','csir-2024-june-shift-2'],
 B11:['December 2018 Booklet A · Q80','Microtubule elongation rates and catastrophe','csir-2018-december-set-a'],
 C2:['June 2020 Shift 2 · Q26','Relate a Cot component to repeat abundance','csir-2020-june-shift-2'],
 C3:['June 2024 Shift 1 · Q36','Distinguish nucleosome remodeling from histone modification','csir-2024-june-shift-1'],
 C4:['June 2023 Shift 1 · Q84','Protective roles of chromosome ends','csir-2023-december-2022-june-2023-shift-1'],
 C5:['June 2022 Shift 2 · Q118','Compare classes of retroelements','csir-2022-june-shift-2']
};
for(const [code,row] of Object.entries(connections))unit02BC[code][0].pyq=[row];
