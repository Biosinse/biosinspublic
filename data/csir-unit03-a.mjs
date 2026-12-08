const originReading=[
 ['Meselson and Stahl: evidence for semiconservative replication','https://doi.org/10.1073/pnas.44.7.671'],
 ['Bidirectional initiation at eukaryotic replication origins','https://pmc.ncbi.nlm.nih.gov/articles/PMC6344338/']
];

export const unit03A={
 A1:[{
  title:'Replicon, origin and replication bubble',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['Replicon','A replicon is a stretch of DNA whose replication is initiated from a particular origin.','A replicon is a unit of DNA duplication, not a gene, transcript or individual fork.'],
   ['Replication origin','An origin is a site or region from which DNA duplication starts.','The origin marks the start; a fork is a moving junction and does not stay at the origin.'],
   ['Replication bubble','Local opening forms a bubble bounded by two junctions when replication proceeds bidirectionally.','One bubble can contain two active forks. Two forks do not require two origins.'],
   ['Replication fork','A fork is a junction between unreplicated duplex DNA and the region undergoing replication.','Arrows showing movement of a fork do not specify the synthesis direction of every new strand.'],
   ['Bidirectional movement','In a bidirectional bubble, the two forks move away from the same starting region.','Forks moving apart do not mean one polymerase synthesizes DNA 3′ to 5′.'],
   ['Multiple chromosomal origins','Many origins can initiate on one eukaryotic chromosome during S phase, although not every potential origin fires.','A chromosome may contain many replicons; chromosome count does not measure origin count.'],
   ['Converging forks','Bubbles from neighboring active origins can enlarge until their forks meet and replication finishes between them.','Meeting forks are converging from different origins; the two forks from one bubble normally diverge.'],
   ['Semiconservative products','Each completed daughter duplex contains one strand from the parental duplex and one newly synthesized strand.','Semiconservative describes strand inheritance; bidirectional describes movement of forks.'],
   ['Density-label reasoning','In the idealized heavy-to-light labeling experiment, the first round gives hybrid DNA and the second gives hybrid and light duplexes.','A hybrid density band after one round rules out a conservative-only model, but the second round distinguishes semiconservative from classic dispersive replication.']
  ],
  takeaway:'Keep the levels separate: the origin is a starting site, a replicon is a DNA segment, a bubble contains the replicated region and its two boundaries, and a fork is one moving boundary.',
  reading:originReading,
  originalFigure:{src:'/assets/csir/unit03/original/replicon-and-origin-biosins.webp',width:1536,height:1024,caption:'Above, two forks move away from one origin in a bidirectional bubble. Below, each completed daughter duplex combines one parental strand with one new strand. Lagging-strand fragments are omitted in the simplified bubble. Not to scale.'}
 }],
 A2:[{
  title:'Replication fork: leading and lagging strands',
  headers:['Concept or enzyme','What happens at the fork','Exam distinction'],
  rows:[
   ['Polymerase direction','DNA polymerases extend an existing 3′ end, so new DNA is synthesized in the 5′ to 3′ direction on both strands.','The template is read 3′ to 5′. Do not assign a different chemical synthesis direction to the lagging strand.'],
   ['Leading strand','At an established fork, the new leading strand is extended continuously in the same direction that the fork advances.','Continuous does not mean primer-free. Extension still starts from a pre-existing 3′ end.'],
   ['Lagging strand','As the fork exposes new template, more fragments can start near it and extend away from the advancing junction.','Use direction relative to this fork, not whether a strand is drawn above or below the duplex.'],
   ['Helicase and single-strand binding','The CMG helicase separates the parental duplex; RPA binds exposed single-stranded DNA in eukaryotes.','Helicase opens the duplex. RPA binds the resulting single strands; it does not synthesize DNA.'],
   ['Pol α–primase','The primase subunits make a short RNA starter. Pol α extends it briefly with DNA before handoff.','Pol α–primase starts synthesis; it is not the principal polymerase for long-range extension.'],
   ['Pol ε and Pol δ','On a typical established eukaryotic nuclear fork, Pol ε copies most leading DNA and Pol δ most lagging DNA.','These are predominant assignments, not an absolute rule for every initiation or repair context.'],
   ['PCNA and RFC','PCNA is a ring-shaped sliding clamp that helps keep a polymerase associated with DNA. RFC loads the clamp.','The clamp is not the clamp loader: keeping the enzyme attached and placing the ring are different jobs.'],
   ['Fragment maturation','Primer material is removed and replaced with DNA; DNA ligase I seals the remaining nick.','Ligase seals a break in the backbone between adjacent nucleotides. It does not fill a missing stretch of DNA.'],
   ['Topoisomerase','Unwinding can build torsional stress ahead of a fork. Topoisomerases change DNA topology to relieve that stress.','Opening the paired strands and relieving twist ahead of the fork are distinct functions.']
  ],
  takeaway:'Find the fork movement arrow first. Leading synthesis follows it, whereas individual lagging fragments extend away from it. Both are made 5′ to 3′.',
  reading:[['Eukaryotic replisome architecture and strand assignments','https://pmc.ncbi.nlm.nih.gov/articles/PMC5800748/'],['Primary study: establishment of leading strands at origins','https://pmc.ncbi.nlm.nih.gov/articles/PMC6344338/']],
  originalFigure:{src:'/assets/csir/unit03/original/leading-and-lagging-strands-biosins.webp',width:1536,height:1024,caption:'This fork moves right. The continuous leading strand extends toward the fork, while individual lagging fragments extend left away from it. The short primers mark where fragments start. Proteins and DNA ends are omitted from the schematic.'}
 },
 {
  title:'DNA replication: E. coli versus eukaryotic nuclear chromosomes',
  headers:['Feature','E. coli','Typical eukaryotic nuclear replication'],
  rows:[
   ['Chromosomal origins','One principal origin, oriC, on the circular chromosome.','Multiple licensed origins on each linear chromosome; a subset fires during S phase.'],
   ['Initiation proteins','DnaA recognizes oriC; DnaB is loaded with assistance from DnaC.','ORC, Cdc6 and Cdt1 license MCM2–7; activation forms the CMG helicase.'],
   ['Helicase and ssDNA protection','DnaB and bacterial SSB.','CMG helicase and RPA.'],
   ['Priming','DnaG synthesizes RNA primers.','Pol α–primase makes an RNA primer followed by a short DNA extension.'],
   ['Bulk DNA synthesis','Pol III holoenzyme synthesizes leading and lagging strands.','Pol ε primarily copies leading DNA; Pol δ primarily copies lagging DNA.'],
   ['Sliding clamp','β clamp, loaded by the clamp-loader complex.','PCNA, loaded by RFC.'],
   ['Okazaki fragments','Typically about 1–2 kb.','Typically about 100–200 nucleotides.'],
   ['Primer removal','Pol I removes RNA with 5′→3′ exonuclease activity and fills gaps.','RNase H and FEN1 participate in primer processing; Pol δ fills DNA.'],
   ['Chromosome ends','Circular chromosome has no telomeres.','Linear chromosome ends require specialized maintenance; telomerase acts in many cells.']
  ],
  takeaway:'Both systems synthesize DNA 5′→3′ and use leading and lagging strands, but the proteins, origin organization and chromosome-end constraints differ.',
  reading:[['NCBI Bookshelf: DNA replication','https://www.ncbi.nlm.nih.gov/books/NBK26850/']],
  originalFigure:{src:'/assets/csir/unit03/original/leading-and-lagging-strands-biosins.webp',width:1536,height:1024,caption:'Shared fork geometry for the comparison: leading synthesis follows fork movement, and lagging synthesis occurs in fragments. Organism-specific proteins are compared in the table.'}
 },
 {
  title:'DNA polymerases: bacterial and eukaryotic functions',
  headers:['Polymerase','System','Principal function','Intrinsic 3′→5′ proofreading'],
  rows:[
   ['Pol I','E. coli','RNA-primer removal and gap filling; repair.','Yes'],
   ['Pol II','E. coli','Repair and replication restart; backup synthesis.','Yes'],
   ['Pol III','E. coli','Principal chromosomal replicase on both strands.','Yes, via ε subunit'],
   ['Pol IV (DinB)','E. coli','Translesion synthesis across selected lesions.','No'],
   ['Pol V (UmuD′₂C)','E. coli','SOS-associated translesion synthesis.','No'],
   ['Pol α','Eukaryotic nucleus','Extends RNA primers with short DNA segments.','No'],
   ['Pol δ','Eukaryotic nucleus','Predominantly lagging-strand synthesis; repair.','Yes'],
   ['Pol ε','Eukaryotic nucleus','Predominantly leading-strand synthesis.','Yes'],
   ['Pol β','Eukaryotic nucleus','Short-patch base excision repair.','No'],
   ['Pol γ','Eukaryotic mitochondria','Mitochondrial DNA replication and repair.','Yes'],
   ['Pol η','Eukaryotic nucleus','Translesion synthesis, notably across UV-induced cyclobutane pyrimidine dimers.','No']
  ],
  takeaway:'Polymerase names are organism-specific. Replication, priming, repair and lesion bypass are separate functional roles; proofreading is not universal.',
  reading:[['NCBI Bookshelf: DNA replication','https://www.ncbi.nlm.nih.gov/books/NBK26850/']],
  originalFigure:{src:'/assets/csir/unit03/original/leading-and-lagging-strands-biosins.webp',width:1536,height:1024,caption:'Reference fork geometry for the replicative polymerases. Repair and translesion polymerases are not individually depicted.'}
 }],
 A3:[{
  title:'Replication fidelity: selection, proofreading and mismatch repair',
  headers:['Safeguard or clue','Core explanation','Exam distinction'],
  rows:[
   ['Nucleotide selection','An accurate polymerase favors a nucleotide that pairs correctly with the template before it is added.','Selection reduces initial misincorporation. Proofreading acts after an incorrect nucleotide has already been incorporated.'],
   ['Terminal mismatch','A mispair at the growing 3′ end can make further extension less favorable.','A terminal mismatch is still at the active end; an internal mismatch has already been passed during synthesis.'],
   ['Proofreading direction','A proofreading exonuclease removes from the 3′ end of the new strand toward its 5′ end.','DNA synthesis remains 5′ to 3′. The 3′ to 5′ direction describes removal, not backward DNA synthesis.'],
   ['Resuming synthesis','After removal of the mispaired terminal nucleotide, the corrected 3′ end can be extended normally.','The original template is retained; proofreading does not replace the nucleotide on the opposite template strand.'],
   ['Polymerase differences','Eukaryotic Pol δ and Pol ε have proofreading exonuclease activity; the priming polymerase Pol α lacks its own.','Not every polymerase that can synthesize DNA can proofread its own products.'],
   ['Mismatch repair','A mismatch left behind after replication can be recognized in a duplex and corrected by replacing a segment of the newer strand.','Mismatch repair can correct residual errors behind a fork. This is not simply exonuclease reversal at the polymerase tip.'],
   ['Strand choice','A base mismatch identifies a disagreement, not by itself which member is wrong. Repair must preferentially use the older strand as the reference.','Do not assume the same strand-marking signal is used in every organism.'],
   ['Insertion or deletion loops','A short unpaired loop can arise when the copying strands slip out of register, especially in repetitive regions.','The problem can involve extra or missing nucleotides, not just replacement of one base by another.'],
   ['Error versus mutation','A mismatch can still be corrected. If it escapes correction and is copied into a stable altered base pair, the sequence change can become fixed.','An uncorrected lesion or mispair is not equivalent to a confirmed heritable mutation.']
  ],
  takeaway:'Choose the safeguard by the clue: selecting a nucleotide, removing a newly added terminal mismatch, or repairing an error left behind.',
  reading:[['Primary study: independent contributions to replication fidelity','https://www.nature.com/articles/s41594-021-00691-6'],['Primary study: recognition of DNA mismatches in yeast','https://pubmed.ncbi.nlm.nih.gov/10347163/']],
  originalFigure:{src:'/assets/csir/unit03/original/replication-fidelity-biosins.webp',width:1536,height:1024,caption:'The left model locates a mismatch at the tip of a new strand. The right shows a mismatch left inside copied DNA. The red shapes represent unpaired bases schematically, not particular nucleotides.'}
 },
 {
  title:'Chromosome ends: telomeres and telomerase',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['End-replication problem','Ordinary replicative polymerases need an existing 3′ end. At a linear end, removal of a terminal primer can leave no suitably positioned 3′ end from which to replace it.','This is an end geometry problem, not a claim that DNA polymerases copy one strand 3′ to 5′.'],
   ['Telomere','A telomere is a specialized terminal region made of repeated DNA and associated proteins at the end of a linear chromosome.','Telomeres are not centromeres: they protect chromosome ends rather than assembling kinetochores.'],
   ['3′ overhang','Many eukaryotic chromosome ends have a short single-stranded 3′ tail beyond the complementary strand.','The overhang is a structural feature; the end-replication problem explains a constraint on copying a linear DNA molecule.'],
   ['Telomerase','Telomerase extends the chromosome’s 3′ end by using a template in its own RNA component.','It is an RNA-dependent DNA polymerase. Unlike primase, it does not synthesize an RNA starter.'],
   ['Complementary strand','Extending one strand provides additional template for synthesis of complementary DNA by other replication machinery.','Telomerase does not synthesize both new strands. A terminal overhang can remain after processing.'],
   ['End protection','In mammals, proteins of the shelterin complex help keep natural chromosome ends from being treated as ordinary DNA breaks.','Extending the terminal DNA and shielding the end from damage signaling are distinct jobs.'],
   ['Length versus integrity','Telomeres can shorten over successive divisions in many cells, but functional end protection is not defined by an identical repeat count on every chromosome.','Distinguish loss of terminal DNA from immediate loss of all end protection.']
  ],
  takeaway:'Telomerase supplies extra DNA at the 3′ chromosome end; other machinery synthesizes complementary DNA. End protection is a separate issue from extension.',
  reading:[['Primary study: discovery of telomerase activity','https://pubmed.ncbi.nlm.nih.gov/3907856/'],['Primary study: human chromosome-end 3′ tails','https://pubmed.ncbi.nlm.nih.gov/9054505/']],
  originalFigure:{src:'/assets/csir/unit03/original/telomere-structure-biosins.webp',width:1536,height:1024,caption:'The enlarged end distinguishes the paired duplex from the unpaired 3′ overhang. The rails are schematic and represent only the end structure, not the process of telomere extension.'}
 }
 ],
 A4:[{
  title:'Extrachromosomal replicons and organelle DNA',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['Chromosomal context','Nuclear DNA is organized into chromosomes. Individual nuclear chromosomes can contain many replication origins.','The number of chromosomes is not the number of replicons.'],
   ['Extrachromosomal DNA','Extrachromosomal DNA is distinct from the main chromosomal DNA of the cell being discussed.','The term describes genetic context. It does not specify circularity, inheritance or biological function.'],
   ['Native plasmid','A naturally occurring plasmid is a separate DNA molecule that can be maintained alongside the main chromosome in certain cells.','A plasmid is not automatically a resistance determinant, and not all extrachromosomal DNA is a plasmid.'],
   ['Mitochondrial DNA','Mitochondrial DNA resides in the matrix and can be packaged with proteins into nucleoids.','A mitochondrial nucleoid is not a nucleus, and mitochondrial DNA is not part of a nuclear chromosome.'],
   ['Plastid DNA','Plastids such as chloroplasts contain their own DNA in nucleoids within the stroma.','The DNA is not housed inside the thylakoid lumen, and chloroplasts are only one kind of plastid.'],
   ['Genome shapes','A circular icon may represent a genome map or a common mitochondrial DNA form; organelle genome structures vary across organisms.','Do not assume every organelle DNA molecule in a living cell is a single closed circular chromosome.'],
   ['Semiautonomy','Organelles with DNA can retain their own genetic information while relying on many proteins encoded in the nucleus.','Having an organelle genome does not mean the organelle replicates independently of the rest of the cell.']
  ],
  takeaway:'Classify DNA by where it is maintained, not by whether a schematic draws it as a ring. Local genetic information is not the same as cellular independence.',
  reading:[['Primary study: packaging of mitochondrial DNA into nucleoids','https://www.nature.com/articles/s41594-024-01225-6']],
  originalFigure:{src:'/assets/csir/unit03/original/where-cellular-dna-resides-biosins.webp',width:1536,height:1024,caption:'The DNA markers locate nuclear, mitochondrial and plastid genetic material. The ring icons do not assert a universal in-cell DNA topology or molecule count. The three cutaways are not to scale.'}
 }],
 A5:[{
  title:'DNA damage and repair: match the lesion to the pathway',
  headers:['Lesion or pathway','Core explanation','Exam distinction'],
  rows:[
   ['Damage versus mutation','Damage is a chemical or structural abnormality in DNA. A mutation is a change in sequence that has become fixed.','A damaged base can be removed or corrected before it leads to a permanent sequence change.'],
   ['Base excision repair','A DNA glycosylase recognizes certain altered bases and removes the base, leaving an abasic site that is subsequently repaired.','This begins by removing a base, not by cutting out a whole stretch as the first recognition step.'],
   ['Nucleotide excision repair','This pathway removes a short DNA segment containing a lesion. It handles many lesions that distort the double helix.','For standard exam examples, match a bulky helix-distorting lesion to nucleotide excision repair rather than base excision repair.'],
   ['Mismatch repair','Residual base mismatches and some small insertion or deletion loops can be corrected after they escape copying safeguards.','A copying mismatch is not the same clue as a bulky covalent lesion in intact DNA.'],
   ['Single-strand break','One backbone is interrupted while the opposite backbone remains continuous at that site.','A single-strand interruption is not itself a double-strand break; distinguish the number of interrupted backbones.'],
   ['Double-strand break','Both backbones are interrupted close enough together to separate the duplex into broken ends.','The break may be repaired through different pathways. A broken end alone does not identify the pathway.'],
   ['Homology-directed repair','A matching DNA molecule, often a sister chromatid in dividing eukaryotic cells, can supply information for repair.','Having a homologous template available can matter; do not assume it is equally accessible in every cell-cycle phase.'],
   ['End joining','Broken DNA ends can be joined without using a long homologous template. Some joined ends restore the sequence; others do not.','End joining does not mean every repair must introduce a mutation, and homology-directed repair does not mean all outcomes are identical.']
  ],
  takeaway:'Identify the lesion before choosing the pathway: altered small base, bulky distortion, copying mismatch, or one or both backbones broken.',
  reading:[['Primary study: DNA glycosylase recognition of an altered base','https://doi.org/10.1038/384087a0'],['Primary study: yeast end joining and homologous repair','https://pubmed.ncbi.nlm.nih.gov/8754818/']],
  originalFigure:{src:'/assets/csir/unit03/original/dna-lesion-comparison-biosins.webp',width:1536,height:1024,caption:'The models distinguish an altered base, a bulky distortion and a break across both backbones. Colors and shapes are illustrative, not particular compounds or repair intermediates.'}
 }],
 A6:[{
  title:'Recombination: homologous exchange and site specificity',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['Homologous recombination','A homologous DNA molecule supplies matching information. The result can be repair, exchange of flanking DNA, or a local sequence change without such exchange.','Homologous means similar sequence, not automatically a crossover or two identical DNA strands.'],
   ['Meiotic crossover','A crossover can exchange matching segments between two nonsister chromatids of a paired homologous chromosome set.','The participants are neither two sister chromatids of one homolog nor entire unrelated chromosomes.'],
   ['Counting chromatids','One simple reciprocal crossover between two of the four chromatids yields two chromatids with exchanged distal segments and two without that exchange.','This is a single-event diagram, not a claim that the whole chromosome or every meiosis has exactly one crossover.'],
   ['Noncrossover outcome','Sequence information can change locally without reciprocal exchange of the DNA on either side of the recombination region.','Do not use gene conversion as a synonym for crossing-over. Conversion can accompany a crossover or occur without one.'],
   ['Chiasma','A chiasma is a cytologically visible connection between meiotic homologs associated with an earlier crossover.','The DNA-level exchange and the later visible connection are different descriptions of the same relationship.'],
   ['Site-specific recombination','Natural site-specific recombination depends on molecular recognition of defined short sites rather than a long matching DNA region.','Classify the event by what defines the site, not just by whether its outcome rearranges DNA.'],
   ['Recombination versus repair','Homology can guide repair from an intact copy, but not every repair event exchanges visible chromosome segments.','Read the evidence first: restoration, flanking exchange and an apparent change at one locus are distinct outcomes.']
  ],
  takeaway:'Do not infer mechanism from the word recombination alone. Ask whether recognition depends on extended homology or defined sites, and whether flanking sequences were exchanged.',
  reading:[['Primary evidence for chromosomal crossing-over in maize','https://doi.org/10.1073/pnas.17.8.492'],['Primary mapping of meiotic crossover and noncrossover outcomes','https://www.nature.com/articles/nature07135']],
  originalFigure:{src:'/assets/csir/unit03/original/meiotic-crossing-over-biosins.webp',width:1536,height:1024,caption:'One reciprocal exchange involves two nonsister chromatids. The middle two products carry exchanged distal segments; the outer two retain their parental arrangements. Colors mark ancestry, not DNA sequences.'}
 }]
};
