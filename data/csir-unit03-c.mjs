export const unit03C={
 C1:[{
  title:'Ribosomes and the genetic code: subunits, sites and codons',
  headers:['Structure or rule','Core explanation','Exam distinction'],
  rows:[
   ['70S and 80S ribosomes','Bacterial ribosomes have 30S and 50S subunits. Typical eukaryotic cytosolic ribosomes have 40S and 60S subunits.','S refers to sedimentation behavior, so the numbers are not additive. These cytosolic values should not be applied blindly to organelles.'],
   ['Small subunit','The small subunit positions mRNA and helps check whether the incoming tRNA anticodon matches the codon.','Decoding is distinct from making the peptide bond.'],
   ['Large subunit','The large subunit contains the peptidyl-transferase center and an exit tunnel for the growing polypeptide. Ribosomal RNA forms the core of the catalytic site.','The growing peptide leaves through a tunnel; the departing tRNA uses the E site. They do not leave by the same route.'],
   ['A, P and E sites','During typical elongation, A accepts an incoming aminoacyl-tRNA, P holds the peptidyl-tRNA before transfer, and E briefly holds deacylated tRNA on its way out.','The initiator tRNA is placed in P, not A. After peptide transfer the growing chain is on the A-site tRNA until translocation.'],
   ['Triplets and reading frame','A codon is a triplet in the mRNA. The start position establishes a frame; within that frame, adjacent codons are usually read as successive, nonoverlapping triplets.','The codon is in mRNA and the anticodon is in tRNA. Read the mRNA in the 5′ to 3′ direction.'],
   ['Degeneracy and specificity','In the standard code, 61 codons specify amino acids and three are stops. Multiple codons can specify the same amino acid.','Degenerate does not mean that one codon routinely specifies several different amino acids in the same coding context.'],
   ['Wobble','Some tRNAs recognize more than one codon because pairing can vary at the third base of the codon and the first base at the 5′ end of the anticodon.','Wobble does not mean that the ribosome changes reading frame, or that pairing at any codon position is equally flexible.'],
   ['Start and stop signals','AUG is the usual start codon and can also encode internal methionine. Standard stop codons are UAA, UAG and UGA; release factors recognize them in normal termination.','A start codon is not simply any AUG. Stop codons normally do not recruit an aminoacyl-tRNA.'],
   ['Code variants','The standard genetic code is highly conserved but not literally universal. For example, in vertebrate mitochondria, UGA specifies tryptophan.','Use the code specified in the question, especially if the context is mitochondrial. Do not confuse a code variant with wobble.']
  ],
  takeaway:'Locate the codon, anticodon and amino acid separately. Small subunit reads; large subunit makes the bond; tRNAs use the A, P and E sites.',
  reading:[['Ribosome with bound mRNA and tRNAs','https://pubmed.ncbi.nlm.nih.gov/11283358/'],['Structural basis of peptide bond formation','https://pubmed.ncbi.nlm.nih.gov/10937990/'],['NCBI genetic code tables','https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi']],
  originalFigure:{src:'/assets/csir/unit03/original/ribosome-genetic-code-biosins.webp',width:1536,height:1024,caption:'Ribosome cutaway showing the small and large subunits, 5′ to 3′ mRNA, and the E, P and A sites before peptide transfer. Schematic, not to scale.'}
 }],
 C2:[{
  title:'Translation mechanics: initiation, elongation and termination',
  headers:['Stage','What happens','Exam distinction'],
  rows:[
   ['Charging before decoding','An aminoacyl-tRNA synthetase uses ATP to attach an amino acid to the appropriate tRNA. Many synthetases can also reject or hydrolyze incorrect products.','The ribosome tests codon–anticodon pairing; it does not independently verify the attached amino acid.'],
   ['Bacterial initiation','In many bacterial messages, pairing between a Shine–Dalgarno region and 16S rRNA helps position the start codon. The initiator tRNA carries formylmethionine and enters the P site.','Not every bacterial message uses a Shine–Dalgarno region. Initiator tRNA is distinct from the elongator tRNA that reads internal methionine codons.'],
   ['Eukaryotic initiation','In typical cap-dependent cytosolic initiation, a small-subunit complex is recruited near the cap and scans to a suitable start codon. The initiator carries unformylated methionine.','The cap recruits the machinery; it is not the first codon translated. Local context helps select a start site.'],
   ['Delivery and selection','An elongation factor, EF-Tu in bacteria or eEF1A in eukaryotes, delivers aminoacyl-tRNA. GTP-dependent selection helps discriminate between correct and incorrect pairings.','This factor delivers a tRNA; translocation is a later event that uses a different elongation factor.'],
   ['Peptide transfer','The chain on the P-site tRNA is transferred to the amino group of the amino acid on the A-site tRNA. The chain grows at its carboxyl end.','Peptide formation uses the energy in the aminoacyl linkage. It is not driven by direct ATP hydrolysis at the catalytic center.'],
   ['Translocation','EF-G in bacteria or eEF2 in eukaryotes promotes movement by one codon using GTP. In the simplified site model, tRNAs advance from A to P and P to E.','The peptide is transferred before the translocation step. The mRNA is read 5′ to 3′ while the peptide grows from N terminus to C terminus.'],
   ['Termination','A stop codon in the A site is recognized by a release factor. Hydrolysis releases the polypeptide from the P-site tRNA.','The release factor recognizes the stop; it does not contribute another amino acid to the chain.'],
   ['Recycling','The post-termination ribosome, mRNA and leftover tRNA are separated by recycling machinery so the ribosomal subunits can be reused.','Releasing a completed protein and splitting the ribosome are distinct events.']
  ],
  takeaway:'Place initiator in P; bring the next tRNA into A; transfer the chain to A; then translocate. Termination hydrolyzes rather than extends the chain.',
  reading:[['Experimental analysis of scanning and start context','https://pubmed.ncbi.nlm.nih.gov/2601709/'],['Kinetic experiments on tRNA selection','https://pubmed.ncbi.nlm.nih.gov/10393195/'],['Ribosome structure at termination','https://www.nature.com/articles/nature07115']],
  originalFigure:{src:'/assets/csir/unit03/original/translation-mechanics-biosins.webp',width:1536,height:1024,caption:'Initiation positions the first tRNA, elongation extends the chain, and a release factor recognizes a stop codon at termination. The deacylated tRNA in the last panel is omitted for clarity.'}
 }],
 C3:[{
  title:'Translational control: how cells change protein output',
  headers:['Control point','What changes','Exam distinction'],
  rows:[
   ['Cap-dependent initiation','The cap-binding factor eIF4E works with scaffold eIF4G and other factors to recruit the initiation machinery to many cytosolic mRNAs.','Changing cap recognition can alter ribosome recruitment without changing how much mRNA is transcribed.'],
   ['4E-BP and nutrient signaling','When an active 4E-binding protein occupies eIF4E, it blocks assembly of the normal eIF4E–eIF4G complex. Growth signals through mTORC1 often relieve this block.','Active 4E-BP is a brake. More 4E-BP phosphorylation generally means less inhibition of eIF4E, not more.'],
   ['Stress and eIF2','Stress-induced phosphorylation of eIF2α can inhibit its exchange factor eIF2B. This reduces the supply of eIF2–GTP carrying initiator tRNA.','This is a shortage of initiation complexes, not a defect in the ribosome’s catalytic bond formation.'],
   ['Upstream open reading frames','An upstream open reading frame (uORF) can divert scanning ribosomes before they reach the main coding sequence. The result also depends on whether and where reinitiation occurs.','A uORF is in the leader, but can itself be translated. Its presence does not always mean repression under every condition.'],
   ['Selective expression under stress','Some transcripts can be translated more efficiently even when bulk initiation falls, because their upstream reading frames alter where ribosomes reinitiate.','An increase in one protein does not establish that total translation increased.'],
   ['Translation versus stability','RNA-binding proteins or natural regulatory RNAs can alter initiation, mRNA stability or both. These effects can coexist.','Low protein with unchanged mRNA points toward translation or protein turnover. Protein amount alone cannot distinguish them.'],
   ['Ribosome occupancy','A transcript can carry multiple ribosomes at once. Greater occupancy can reflect increased initiation or slower ribosome movement.','A heavily loaded transcript does not necessarily produce more finished protein per minute.']
  ],
  takeaway:'Ask which step changed: cap recruitment, initiator-tRNA availability, start-site choice or elongation. Then check whether the measured output is RNA, ribosome occupancy or protein.',
  reading:[['ER stress and initiation control','https://pubmed.ncbi.nlm.nih.gov/10882126/'],['4E-BP and cap-dependent initiation','https://pubmed.ncbi.nlm.nih.gov/8599949/'],['Upstream reading-frame control in yeast','https://pubmed.ncbi.nlm.nih.gov/7479046/']],
  originalFigure:{src:'/assets/csir/unit03/original/translation-control-biosins.webp',width:1536,height:1024,caption:'Left: 4E-BP bound to eIF4E prevents recruitment of eIF4G. Right: an assembled eIF2–GTP–initiator tRNA complex. The panels show separate control points, not successive reactions.'}
 }],
 C4:[{
  title:'Translation inhibitors: recognize the step that is blocked',
  headers:['Example or comparison','Effect on translation','Exam distinction'],
  rows:[
   ['Tetracycline','Acts on the bacterial 30S subunit and interferes with stable binding of an incoming aminoacyl-tRNA at the A site.','The key clue is tRNA entry. Do not confuse it with arrest at the large subunit’s catalytic center.'],
   ['Chloramphenicol','Targets the bacterial large-subunit peptidyl-transferase center; the strength of stalling can depend on the growing peptide and the incoming amino acid.','“Inhibits peptide bond formation” is the textbook association, not a claim that every peptide bond is equally affected.'],
   ['Linezolid','Acts on the bacterial large-subunit peptidyl-transferase center, where it can cause context-dependent stalling.','Sharing a broad target with chloramphenicol does not imply identical activity at every position.'],
   ['Cycloheximide','Acts on the eukaryotic cytosolic large subunit near the E site and interferes with movement of the ribosome during elongation.','The key clue is translocation, not failure to synthesize the mRNA.'],
   ['Puromycin','Resembles the amino-acid-bearing end of a tRNA. It can accept the growing peptide, and the product leaves prematurely.','The chain is released without the normal stop-codon and release-factor step.'],
   ['Stalling vs. early release','A blocked ribosome can remain on a message with an unfinished chain. Early release creates a detached, incomplete product.','A decrease in full-length protein can result from either outcome, so the fate of the incomplete chain matters.'],
   ['Read the cellular context','Bacterial and eukaryotic cytosolic ribosomes differ. Organelle ribosomes have their own properties and may not behave like cytosolic ribosomes.','A simplified bacterial-versus-eukaryotic contrast does not automatically cover mitochondria and chloroplasts.']
  ],
  takeaway:'Match the clue to tRNA entry, peptide transfer, translocation or early release. All four can reduce full-length protein, but for different reasons.',
  reading:[['Tetracycline and the small ribosomal subunit','https://pubmed.ncbi.nlm.nih.gov/11163189/'],['Context-dependent inhibition at the catalytic center','https://pubmed.ncbi.nlm.nih.gov/27791002/'],['Cycloheximide and elongation','https://pubmed.ncbi.nlm.nih.gov/20118940/'],['Classic puromycin study','https://pubmed.ncbi.nlm.nih.gov/16590564/']],
  originalFigure:{src:'/assets/csir/unit03/original/translation-inhibitors-biosins.webp',width:1536,height:1024,caption:'Conceptual checkpoints where translation can be interrupted: entry of a charged tRNA, peptide transfer, movement along mRNA, and early peptide release. Schematic, not to scale.'}
 }],
 C5:[{
  title:'Protein modifications: additions, cleavage and folding',
  headers:['Modification or event','Core explanation','Exam distinction'],
  rows:[
   ['Phosphorylation','Protein kinases add a phosphate group. Protein phosphatases remove it. Common eukaryotic protein sites include serine, threonine and tyrosine.','The same type of modification can activate one protein and inhibit another. The outcome depends on the protein and site.'],
   ['N-linked glycosylation','In the eukaryotic secretory pathway, an oligosaccharide is attached to the side-chain nitrogen of an asparagine in the ER. The glycan can be processed further in the ER and Golgi.','N-linked denotes attachment to nitrogen. An eligible local motif alone does not guarantee that a site will be glycosylated.'],
   ['O-linked glycosylation','In classical mucin-type glycosylation, sugars are added to the hydroxyl oxygen of serine or threonine, primarily in the Golgi. Other O-linked pathways have different locations.','Not all O-linked modifications occur in the Golgi. Cytosolic and nuclear O-GlcNAc is a well-known exception.'],
   ['Acetylation','Acetylation can affect a protein’s amino terminus or particular side chains, such as lysine. Lysine acetylation changes its charge and can influence interactions.','The amino terminus and a lysine side chain are different sites. Histones are prominent examples, not the only substrates.'],
   ['Ubiquitination','An enzyme cascade attaches ubiquitin to protein substrates, often on a lysine. Ubiquitin can be used singly or as a chain with different linkages.','A Lys48-linked chain commonly promotes degradation; other ubiquitin signals can mediate signaling or trafficking. Ubiquitin is not always a destruction tag.'],
   ['Proteolytic processing','A protease removes a segment or cleaves a precursor into mature products. Processing can activate a zymogen or remove a targeting peptide.','Processing is selective cleavage, not necessarily destruction of the full protein. Reversibility differs from phosphate addition and removal.'],
   ['Disulfide formation','A covalent bond between two cysteines can stabilize an extracellular or secretory protein. Many such bonds form as proteins mature in the ER lumen.','A disulfide bond is within or between protein chains, not a glycan or phosphate group attached to a residue.'],
   ['Timing and localization','Modification can occur while the protein is still being translated or afterward. Specialized enzymes and compartments influence which modifications occur.','A “post-translational modification” chapter can include events that begin cotranslationally, such as many N-linked additions.']
  ],
  takeaway:'Identify what changes: a small group, a sugar, another protein, a bond or a segment of the chain. Then use site, compartment and outcome to rule out look-alikes.',
  reading:[['N-glycosylation site occupancy','https://pubmed.ncbi.nlm.nih.gov/25029371/'],['How ubiquitin linkages differ structurally','https://pubmed.ncbi.nlm.nih.gov/14645257/']],
  originalFigure:{src:'/assets/csir/unit03/original/protein-modifications-biosins.webp',width:1536,height:1024,caption:'Four schematic examples of how a protein can change as it matures: phosphate attachment, glycan attachment, ubiquitin tagging and proteolytic processing.'}
 }],
 C6:[{
  title:'Protein trafficking: from synthesis to the right compartment',
  headers:['Destination or route','How the protein gets there','Exam distinction'],
  rows:[
   ['Cytosol','Many proteins are made on free cytosolic ribosomes and stay in the cytosol if they are not directed elsewhere.','Free and ER-bound cytosolic ribosomes are not different ribosome species. They differ in their current location and cargo.'],
   ['Entry into the ER','The signal recognition particle (SRP) can recognize an emerging signal on a nascent protein, directing that ribosome and protein to an ER translocation channel.','Many secreted and membrane proteins begin entering the ER during translation. Not every intracellular protein enters the ER first.'],
   ['Vesicular traffic','Vesicles carry proteins between ER, Golgi and other compartments. Soluble cargo inside a vesicle stays separated from the cytosol.','When a vesicle fuses with the plasma membrane, its lumen opens to the exterior. A luminal domain can become extracellular.'],
   ['Retrieval vs. export','An ER resident that escapes to the Golgi can be recognized and returned to the ER. Many newly made secretory proteins instead move forward through the pathway.','Retrieval is not failure to leave; it returns a protein that has already moved to another compartment.'],
   ['Delivery to lysosomes','Many soluble lysosomal enzymes are tagged with mannose 6-phosphate. Receptors in the Golgi sort these enzymes toward endosomes and ultimately lysosomes.','The carbohydrate tag is different from the initial signal that sent the protein to the ER.'],
   ['Nuclear import','Transport receptors recognize nuclear localization information and carry cargo through nuclear pores. The Ran system helps provide directionality.','A folded protein can pass through a nuclear pore. Nuclear import does not require entry into the ER lumen.'],
   ['Mitochondrial import','Many mitochondrial proteins are encoded in the nucleus, made in the cytosol and imported across mitochondrial membranes by dedicated translocases.','Mitochondrial membranes are not reached by vesicles from the Golgi. Import requirements differ across mitochondrial destinations.'],
   ['A useful topology check','A protein domain’s orientation is established as it enters or inserts across a membrane. Budding and fusion preserve the distinction between lumenal and cytosolic sides.','Membrane transport and vesicular transport answer different questions: crossing a membrane versus moving without crossing it.']
  ],
  takeaway:'Follow the cargo and the membrane separately. Distinguish passage through a pore, translocation across a membrane and vesicle fusion.',
  reading:[['Selective ER targeting by the signal recognition particle','https://pubmed.ncbi.nlm.nih.gov/7309796/'],['Mannose 6-phosphate receptors and lysosomal enzymes','https://pubmed.ncbi.nlm.nih.gov/2953746/']],
  originalFigure:{src:'/assets/csir/unit03/original/protein-trafficking-biosins.webp',width:1536,height:1024,caption:'A simplified eukaryotic cell showing vesicular traffic from ER to Golgi and the cell surface, contrasted with direct import at a nuclear pore and a mitochondrion.'}
 }],
 C7:[{
  title:'Protein degradation: ubiquitin, proteasomes and lysosomes',
  headers:['Part of the pathway','What it does','Exam distinction'],
  rows:[
   ['Ubiquitin tagging','E1 activates ubiquitin using ATP, E2 carries it, and E3 ligases typically help choose the substrate and promote transfer.','An E3 is a selector or transfer catalyst, not the compartment that degrades the tagged protein.'],
   ['Ubiquitin linkages','A chain can be linked through different residues of ubiquitin. Lys48-linked chains often mark proteins for the proteasome; Lys63-linked chains commonly signal in other pathways.','Linkage describes how ubiquitin units are joined, not necessarily the first attachment site on the substrate.'],
   ['26S proteasome','The 26S proteasome uses a 20S catalytic core and one or two 19S regulatory particles. The regulator recognizes eligible substrates and helps direct them into the core.','The 19S handles substrate entry; catalytic sites are inside the 20S core. Sedimentation numbers are not additive.'],
   ['Unfold and degrade','Proteasome-associated enzymes can remove and recycle ubiquitin. ATP-driven machinery can unfold the substrate and feed it into the core, where it is cut into peptides.','ATP-dependent unfolding and peptide bond hydrolysis in the core are different steps. Ubiquitin is generally recycled.'],
   ['Lysosomal degradation','Acidic lysosomes contain hydrolases that digest cargo from endocytosis, autophagy and other routes.','A lysosome can process cargo larger than individual proteins, unlike the narrow proteasomal entry channel.'],
   ['Macroautophagy','A double-membrane autophagosome packages cytoplasmic material and delivers it to lysosomes after fusion. The cargo can include damaged organelles.','The autophagosome is a carrier. Most breakdown of its cargo occurs after fusion with the lysosome.'],
   ['ER-associated degradation','Some defective ER proteins are moved or extracted into the cytosol, where ubiquitin-dependent mechanisms can target them to the proteasome.','Origin inside the ER does not imply the protein must be degraded inside the ER or in a lysosome.'],
   ['Quality control vs. processing','Degradation eliminates a protein or damaged material. Limited proteolytic processing can instead produce a functional mature protein.','A shorter protein on a diagram is not by itself proof of wholesale degradation.']
  ],
  takeaway:'Think recognition, delivery and digestion. Individual tagged proteins often go to proteasomes; larger cargo can reach lysosomes. Neither rule makes all ubiquitin signals degradative.',
  reading:[['Classic ubiquitin-conjugate degradation study','https://pubmed.ncbi.nlm.nih.gov/6324208/'],['Structures of the substrate-engaged 26S proteasome','https://pubmed.ncbi.nlm.nih.gov/30479383/'],['Autophagosome formation','https://pubmed.ncbi.nlm.nih.gov/12576635/']],
  originalFigure:{src:'/assets/csir/unit03/original/protein-degradation-biosins.webp',width:1536,height:1024,caption:'Two degradation routes: a proteasome cutaway with a regulatory cap and catalytic core, and double-membrane autophagic cargo delivery to a lysosome. Schematic, not to scale.'}
 }]
};
