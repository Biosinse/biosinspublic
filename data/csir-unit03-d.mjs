export const unit03D={
 D1:[{
  title:'Gene expression in viruses and phages: distinguish the states',
  headers:['Concept','What it means','Exam distinction'],
  rows:[
   ['Phage vs. other viruses','Bacteriophages are viruses that infect bacteria. The broader term virus also includes viruses of other organisms.','A phage is not itself a bacterium, and the term does not describe which genome or expression pattern it has.'],
   ['Genome vs. message','A viral genome carries inherited information. A messenger RNA is the form of that information that a ribosome reads to make protein.','Do not assume that every viral RNA is a messenger or that the genome is always itself the template read by a ribosome.'],
   ['Lytic state','In the classic lytic phage case, productive development leads to new phage particles and ends with host-cell lysis.','Lysis means rupture of the host cell. It is a particular outcome of infection, not a synonym for infection itself.'],
   ['Lysogenic state','A temperate phage genome can persist in a bacterium and be inherited by its descendants without immediate production of new particles.','Viral DNA can be present even while the main lytic expression program is quiet. Lysogeny does not mean that the genome has disappeared.'],
   ['Integrated prophage','In many classic lysogens, phage DNA is part of the host chromosome. Some temperate phages maintain their genomes separately instead.','Integrated versus separate describes where the genome resides. Active versus repressed describes what is expressed.'],
   ['Early vs. late expression','In a productive infection, gene-expression patterns can change over time. In many textbook examples, some functions appear before structural components.','Early and late are relative timing terms for expression, not labels for different genetic codes or separate physical genomes.'],
   ['Latency vs. no infection','In some eukaryotic viruses, the genome can persist during a nonproductive or restricted state. The term latency refers to a state of infection, not absence of viral genetic material.','Latency and bacterial lysogeny are useful comparisons, not interchangeable terms. Neither requires all viral genes to be completely silent.']
  ],
  takeaway:'Separate genome presence, gene expression and production of new particles. These are different things and need not occur at the same time.',
  reading:[['Lwoff’s historical account of the discovery of lysogeny','https://www.nobelprize.org/prizes/medicine/1965/lwoff/lecture/'],['Basic definitions of bacteriophage states','https://pubmed.ncbi.nlm.nih.gov/29630237/']],
  originalFigure:{src:'/assets/csir/unit03/original/phage-expression-states-biosins.webp',width:1536,height:1024,caption:'Two conceptual states of a generic temperate bacteriophage: a retained genome with restricted lytic gene expression, and a productive state with prominent phage gene expression. No species-specific switch or transition is modeled.'}
 }],
 D2:[{
  title:'Bacterial gene regulation: operons, repressors and activators',
  headers:['Concept','How it works','Exam distinction'],
  rows:[
   ['Operon','Several neighboring genes can share a promoter and be transcribed as one RNA that contains multiple coding regions.','One transcript does not mean one fused protein. Separate coding regions can yield separate proteins.'],
   ['Promoter vs. operator','The promoter is recognized by the transcription machinery. The operator is a regulatory DNA region recognized by a regulator. The sites may overlap.','A DNA element acts in cis on the linked region; a diffusible regulator can act in trans.'],
   ['Negative inducible control','In the classic lac system, the repressor reduces transcription when inducer is absent. Allolactose changes repressor behavior so the operator is more often unoccupied.','The inducer acts on the repressor, not as a direct activator of RNA polymerase. Derepression is not the same as strong activation.'],
   ['Positive lac control','The CAP–cAMP system promotes strong lac transcription under common low-glucose conditions if repression is also relieved.','Low glucose alone does not remove the repressor, and lactose alone need not give maximal transcription. Think of two distinct controls.'],
   ['Negative repressible control','In the classic trp system, abundant tryptophan helps the repressor bind its regulatory DNA. This reduces expression of enzymes involved in tryptophan synthesis.','A corepressor promotes repression; an inducer in the lac example instead relieves repression.'],
   ['Attenuation','Transcription can be terminated early because alternative structures form in an emerging RNA. The trp leader is a classic example in which ongoing translation helps determine which structure forms.','Attenuation changes whether a transcript continues after initiation. A promoter-level repressor influences initiation itself.'],
   ['Compare the terminology','Positive control uses an activator, negative control uses a repressor. Inducible and repressible describe how the system responds to conditions.','These are two different axes of classification. A negatively controlled system can be inducible.'],
   ['Check the output','A regulatory change can alter RNA abundance, protein abundance or both. The location of the regulatory decision matters.','To explain a question, identify what is recognized first: DNA, RNA or a regulatory molecule.']
  ],
  takeaway:'First find the activator or repressor, then the signal it responds to, then the output. Keep the lac repressor and CAP–cAMP branches separate.',
  reading:[['Jacob and Monod’s operon model','https://pubmed.ncbi.nlm.nih.gov/13718526/'],['Positive control by catabolite activator protein','https://pubmed.ncbi.nlm.nih.gov/4320461/']],
  originalFigure:{src:'/assets/csir/unit03/original/bacterial-operons-biosins.webp',width:1536,height:1024,caption:'Compare loss of operator occupancy in an inducible example with increased operator occupancy in a repressible example. Shapes are schematic; only the repressor branch of the lac system is pictured.'}
 }],
 D3:[{
  title:'Eukaryotic gene expression: control before and after mRNA',
  headers:['Control point','How output changes','Exam distinction'],
  rows:[
   ['Promoter and transcription initiation','A core promoter organizes assembly of the transcription initiation machinery. Regulatory proteins can change how often productive initiation occurs.','Promoter DNA acts before an mRNA exists. A region in the mature RNA cannot substitute for the promoter.'],
   ['Enhancers and combinations','Enhancers bind regulators and can influence a promoter from a distance. The combination of regulators that is available differs among cell types.','Enhancer and promoter have different roles. The closest gene is not automatically the one controlled by a distant enhancer.'],
   ['Pause release','RNA polymerase II can begin transcription and pause soon after initiation. A change in release from this pause affects full-length RNA output.','Polymerase near the promoter does not prove abundant completed RNA. Recruitment and productive elongation are distinct.'],
   ['RNA processing','Alternative splicing and alternative 3′ end formation can yield different mature messages from one transcription unit.','A different isoform does not require a different DNA sequence. RNA processing can also alter untranslated regions.'],
   ['mRNA abundance and lifetime','The amount of mature mRNA reflects both its production and how quickly it is removed. Regulatory proteins and RNAs can affect either side of that balance.','More steady-state mRNA does not prove increased transcription. A longer mRNA lifetime can also raise abundance.'],
   ['Translation','Control of initiation and other translation steps can change how much protein is made per mRNA molecule.','More protein at the same mRNA level is compatible with increased translation, but also with slower protein degradation.'],
   ['Separate the measurements','Nascent RNA reports active RNA production, mature RNA reflects processing and turnover, and protein levels reflect both synthesis and destruction.','For an exam graph, name the measured species and the time point before assigning a mechanism.']
  ],
  takeaway:'Follow the readout from DNA to nascent RNA to mature RNA to protein. A change at one step does not uniquely diagnose what changed upstream.',
  reading:[['Direct evidence of promoter-proximal RNA polymerase II pausing','https://pubmed.ncbi.nlm.nih.gov/3136931/'],['Classic post-transcriptional control of lin-14','https://pubmed.ncbi.nlm.nih.gov/8252622/']],
  originalFigure:{src:'/assets/csir/unit03/original/eukaryotic-expression-biosins.webp',width:1536,height:1024,caption:'From DNA and nascent RNA to mature mRNA and a growing peptide. These products distinguish transcript production, RNA processing and translation.'}
 }],
 D4:[{
  title:'Chromatin and gene silencing: accessibility, remodeling and marks',
  headers:['Layer','Effect on chromatin','Exam distinction'],
  rows:[
   ['Nucleosome','DNA wraps around a histone octamer containing two copies each of H2A, H2B, H3 and H4. Nearby nucleosomes are linked by additional DNA.','Histone H1 is not part of the core octamer. Core DNA and linker DNA are different features.'],
   ['Accessibility','Nucleosome position and local packing affect whether proteins can reach DNA. More accessible regions can admit transcription factors more readily.','Open does not mean always expressed. The appropriate transcription machinery and other regulatory inputs are still needed.'],
   ['ATP-dependent remodeling','Remodeling complexes use ATP to reposition, restructure or remove nucleosomes in particular contexts.','Remodeling changes placement or assembly. A histone-modifying enzyme changes a chemical group instead.'],
   ['Histone acetylation','Acetylation of lysine changes its charge and can recruit particular readers. Acetyl-rich regions are often associated with active transcription.','The correlation is context dependent. Adding an acetyl mark does not automatically activate every nearby gene.'],
   ['Histone methylation','The outcome depends on the residue and methylation state. H3K9me3 and H3K27me3 are associated with distinct repressive contexts, whereas H3K4me3 often marks active promoters.','“Histone methylation equals off” is wrong. Residue identity and locally recruited readers matter.'],
   ['Repressive domains','H3K9 methylation can help recruit HP1 in heterochromatin. H3K27 methylation is associated with Polycomb-mediated repression.','Two types of repressed chromatin need not have the same proteins, locations or regulatory roles.'],
   ['DNA methylation','In mammals, dense methylation near some CpG-rich promoters is associated with repression, whereas gene-body methylation does not imply that the gene is silent.','A methyl mark on DNA is not the same as methylation of a histone tail. Name the substrate and its location.'],
   ['Interpretation','Reduced accessibility, a repressive mark and lower transcription can coincide, but the observation alone does not identify which change came first.','Distinguish association from cause. Compare measurements made at the same locus and time.']
  ],
  takeaway:'Separate DNA accessibility, nucleosome position and chemical marks. Ask where a mark sits and which proteins read it before inferring repression.',
  reading:[['Structure of the nucleosome core particle','https://pubmed.ncbi.nlm.nih.gov/9305837/'],['HP1 recognition of H3K9 methylation','https://pubmed.ncbi.nlm.nih.gov/11242054/'],['H3K27 methylation in Polycomb silencing','https://pubmed.ncbi.nlm.nih.gov/12351676/']],
  originalFigure:{src:'/assets/csir/unit03/original/chromatin-silencing-biosins.webp',width:1536,height:1024,caption:'Two illustrative chromatin arrangements: greater exposed linker DNA versus more tightly packed nucleosomes. These simplified states are not universal predictors of transcriptional output.'}
 }],
 D5:[{
  title:'Epigenetic memory: maintaining gene states without changing DNA letters',
  headers:['Concept','How memory is maintained or expressed','Exam distinction'],
  rows:[
   ['Epigenetic memory','A regulatory state can persist through cell divisions without an alteration of the DNA base sequence. DNA methylation, chromatin proteins and other regulators can help maintain it.','A transient transcriptional response is not evidence of memory. Persistence needs to be assessed after the initiating cue is gone.'],
   ['Maintenance DNA methylation','After DNA replication, some CpG sites are marked on the parental strand but not yet on the new strand. In mammals, UHRF1 and DNMT1 help restore matching methylation on the new strand.','Hemimethylated means one strand of a duplex carries the mark at that site. It does not mean every other nucleotide is methylated.'],
   ['Maintenance vs. establishment','Establishment generates a new state; maintenance preserves an existing pattern. The processes may use different predominant enzymes or regulatory systems.','DNMT1 is chiefly associated with maintenance; DNMT3A and DNMT3B are chiefly associated with de novo methylation. These are broad roles rather than absolute divisions.'],
   ['Histone-based memory','During cell division, existing and newly deposited histones contribute to chromatin restoration. Some existing marks and recruited factors can help rebuild a domain after replication.','Histone marks are not copied by simple base pairing. Not every mark persists, and marks alone need not maintain a complete gene state.'],
   ['Genomic imprinting','Some mammalian genes are expressed differently depending on whether an allele came from the mother or the father. Imprinting depends on regulatory marks established according to parental origin.','Parent of origin matters, not whether the DNA sequence is dominant. Imprinting can be tissue- or stage-specific.'],
   ['X chromosome inactivation','In many female mammalian somatic cells, XIST RNA associates with the X chromosome from which it is produced and helps establish silencing across much of that chromosome.','The inactive X is not physically absent, and some genes escape silencing. The general process is distinct from locus-specific parental imprinting.'],
   ['Resetting and inheritance','Development and germline reprogramming can erase or reshape many epigenetic states. Persistence within a cell lineage does not establish inheritance across generations.','Mitotic inheritance and transgenerational inheritance are different claims. Do not infer one from the other.']
  ],
  takeaway:'Look for a state that persists without a DNA sequence change. Ask what preserves it, when it is reset, and whether the evidence is cellular or across generations.',
  reading:[['UHRF1 and maintenance of mammalian DNA methylation','https://pubmed.ncbi.nlm.nih.gov/17673620/'],['Parent-of-origin expression of mouse Igf2','https://pubmed.ncbi.nlm.nih.gov/1997210/'],['XIST association with the inactive X chromosome','https://pubmed.ncbi.nlm.nih.gov/8636206/']],
  originalFigure:{src:'/assets/csir/unit03/original/epigenetic-memory-biosins.webp',width:1536,height:1024,caption:'One daughter DNA duplex shown just after replication and after restoration of matching methyl marks. Parental and newly synthesized strands are distinguished by color; the two marks at the illustrated CpG site sit on opposing strands at adjacent base pairs.'}
 }]
};
