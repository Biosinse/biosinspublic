export const unit03B={
 B1:[{
  title:'RNA polymerases and transcription: templates, products and stages',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['RNA polymerase I','In typical eukaryotic nuclei, Pol I synthesizes the large precursor that is processed into mature 18S, 5.8S and 28S rRNAs in mammals.','The 5S rRNA follows a separate route: it is usually transcribed by Pol III.'],
   ['RNA polymerase II','Pol II makes precursor mRNAs and many regulatory or other noncoding RNAs.','Pol II is not restricted to messages, and precursor mRNA is not automatically the mature cytoplasmic product.'],
   ['RNA polymerase III','Pol III transcribes tRNAs, 5S rRNA and a subset of other small RNAs in typical eukaryotes.','Do not assign all rRNAs to Pol I or all small RNAs to Pol III.'],
   ['Template strand','For a given transcription unit, RNA polymerase reads the chosen template strand 3′ to 5′ and extends the RNA 5′ to 3′.','Either chromosomal strand can be the template for different genes. This depends on the gene orientation.'],
   ['Nontemplate strand','The initial RNA generally matches the corresponding nontemplate strand in the 5′ to 3′ orientation, using U in place of T.','The RNA is complementary to the template, not complementary to the nontemplate strand. Mature processing can change the final product.'],
   ['Transcription bubble','A small region of DNA opens within the polymerase, permitting a short hybrid between RNA and its DNA template.','This moving local opening is not a replication bubble and does not produce two daughter DNA duplexes.'],
   ['Starting synthesis','RNA polymerase can begin an RNA chain without a pre-existing primer in ordinary DNA-dependent transcription.','DNA polymerase extends from an existing 3′ end; do not transfer that primer requirement to RNA polymerase.'],
   ['Stages','Initiation starts the transcript, elongation extends it, and termination ends transcript synthesis and releases the complex.','Termination concerns transcription, not a ribosome reading an mRNA stop codon.']
  ],
  takeaway:'Identify the RNA class to choose the polymerase, then orient the template antiparallel to the RNA. Do not confuse transcript processing with transcription itself.',
  reading:[['Primary identification of multiple eukaryotic RNA polymerases','https://www.nature.com/articles/224234a0'],['Primary structure: Pol II elongation complex','https://pubmed.ncbi.nlm.nih.gov/11313499/']],
  originalFigure:{src:'/assets/csir/unit03/original/transcription-bubble-biosins.webp',width:1536,height:1024,caption:'One DNA strand serves as the template while the other passes through the locally open bubble. The single nascent RNA briefly pairs with the template before exiting the polymerase. The cutaway is schematic and not to scale.'}
 }],
 B2:[{
  title:'Transcription initiation: promoters, enhancers and regulatory proteins',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['Core promoter','The core promoter is a region where basal machinery assembles around the site at which transcription starts.','A promoter is DNA, not a protein. It need not be entirely upstream of the first transcribed nucleotide.'],
   ['Transcription start site','The start site marks the first nucleotide copied into RNA for that transcript.','It is not the first translated nucleotide, and need not coincide with a start codon.'],
   ['General transcription factors','General factors help position Pol II, open promoter DNA and establish an initiation complex.','An activator can influence the complex, but does not replace the basal transcription machinery.'],
   ['Activator','An activator is a protein whose action can increase transcription from a gene in a particular cellular context.','A regulatory effect can occur through recruitment or a change in chromatin accessibility; binding alone does not quantify expression.'],
   ['Enhancer','An enhancer is a cis-regulatory DNA region that can influence transcription from a promoter on the same DNA molecule.','Enhancer and promoter are not identical. A genomic region can be linearly distant yet contact a promoter in three-dimensional chromatin.'],
   ['Repressor','A repressor is a protein that can reduce transcription by interfering with activation or recruiting factors that restrict access, depending on the context.','Repression does not necessarily remove the promoter or change the DNA sequence.'],
   ['Cis and trans','A cis-regulatory element is a site on DNA; a trans-acting factor is a diffusible product such as a regulatory protein.','The enhancer is cis; the activator that binds it acts in trans.'],
   ['Recruitment versus elongation','A polymerase can associate with the promoter without immediately producing a complete RNA. Productive elongation is a later step.','Polymerase occupancy alone does not prove the whole transcript is being made.']
  ],
  takeaway:'Identify which terms name DNA locations and which name proteins. Promoter and enhancer are DNA; polymerase, basal factors and activators are proteins.',
  reading:[['Primary structural study: human Pol II initiation','https://www.nature.com/articles/nature17970']],
  originalFigure:{src:'/assets/csir/unit03/original/transcription-regulatory-landmarks-biosins.webp',width:1536,height:1024,caption:'The simplified model places an activator on an enhancer and basal factors with Pol II near a promoter on the same DNA. Positions and distances are schematic and do not show a complete molecular complex.'}
 }],
 B3:[{
  title:'Transcription inhibition: identify the affected stage',
  headers:['Clue or example','Core explanation','Exam distinction'],
  rows:[
   ['Initiation block','A defect before productive initiation means few or no full-length transcripts begin from the affected promoter.','An initiation block does not directly explain why an already synthesized mature RNA disappears rapidly.'],
   ['Elongation block','If polymerase starts but cannot progress normally, incomplete RNA may accumulate while complete transcripts decrease.','A polymerase on DNA is not proof of successful elongation, and a short RNA is not always evidence of a block.'],
   ['Rifampicin','This textbook example acts on bacterial RNA polymerase and prevents normal extension of very short newly started RNA.','The familiar target class is bacterial RNA polymerase, not the ribosome. It does not establish how any specific organism will respond.'],
   ['α-Amanitin','This classic biochemical example inhibits eukaryotic RNA polymerase II by interfering with progression during RNA elongation.','Match it to Pol II transcription rather than DNA replication or ribosomal translocation. Polymerases do not all show the same response.'],
   ['Transcript synthesis versus RNA stability','The amount of RNA present reflects both how quickly it is synthesized and how quickly it is removed.','A lower steady-state RNA level alone cannot distinguish reduced transcription from faster RNA loss.'],
   ['Transcription versus translation','The direct product of transcription is RNA. Translation uses an RNA message to synthesize a polypeptide.','Reduced protein abundance can be a downstream effect of either process and does not by itself identify the target.']
  ],
  takeaway:'First identify the direct molecular target. Then ask whether the clue concerns starting RNA synthesis, continuing it, or losing RNA after it was made.',
  reading:[['Primary structural study: bacterial RNA polymerase inhibition','https://pubmed.ncbi.nlm.nih.gov/11290327/'],['Primary structural study: Pol II inhibition','https://pubmed.ncbi.nlm.nih.gov/11805306/']],
  originalFigure:{src:'/assets/csir/unit03/original/transcription-stage-interpretation-biosins.webp',width:1536,height:1024,caption:'The models contrast a stage before productive RNA synthesis with a polymerase stalled during elongation. They are conceptual snapshots, not tests for a particular inhibitor or experimental conditions.'}
 }],
 B4:[{
  title:'RNA maturation: 5′ capping, 3′ cleavage and polyadenylation',
  headers:['Feature','Core explanation','Exam distinction'],
  rows:[
   ['5′ cap','For many eukaryotic Pol II transcripts, an N7-methylated guanosine is attached to the 5′ end through a distinctive 5′–5′ triphosphate linkage.','The cap is not a stretch of adenines or a normal addition to the RNA 3′ end.'],
   ['Capping during transcription','Capping commonly occurs early while the nascent transcript is still being made.','Not all processing waits for the entire pre-mRNA to be completed.'],
   ['Roles of the cap','Cap-binding proteins help protect or identify the RNA and participate in processing, export and initiation of translation.','The cap is not a start codon, even though it can help a ribosome gain access to an mRNA.'],
   ['3′ cleavage','The selected cleavage site defines where the upstream RNA is cut to create a new 3′ end.','The cleavage site is not necessarily where polymerase immediately stops moving along the DNA.'],
   ['Poly(A) addition','After cleavage, poly(A) polymerase adds adenines to the new 3′ end without copying their order from the DNA template.','The signal that helps specify processing and the added tail are different things.'],
   ['Untranslated regions','UTRs occur on the mRNA before the start or after the stop of the protein-coding sequence.','The 3′ UTR belongs to the transcript; the poly(A) tail is appended beyond it in the standard model.'],
   ['Alternative 3′ ends','A gene can use different cleavage sites to produce RNA isoforms with different ends.','This can change the length of the 3′ UTR without changing the encoded protein if the coding region is unchanged.'],
   ['Exceptions','Some eukaryotic messages, such as many animal replication-dependent histone mRNAs, end without a conventional poly(A) tail.','A 3′ poly(A) tail is common but not a universal criterion for defining an mRNA.']
  ],
  takeaway:'Remember the order and positions: the cap is at the 5′ end, while 3′ cleavage creates the end to which the tail is added. Neither defines the translation start on its own.',
  reading:[['Original study: methylated 5′ ends of human cellular mRNA','https://doi.org/10.1073/pnas.72.5.1904']],
  originalFigure:{src:'/assets/csir/unit03/original/mrna-cap-and-tail-biosins.webp',width:1536,height:1024,caption:'From left to right, the mature RNA has a 5′ cap, 5′ untranslated region, coding region, 3′ untranslated region, and poly(A) tail. The illustrated cleavage boundary separates the transcript body from the added tail.'}
 }],
 B5:[{
  title:'RNA splicing and editing: distinguish the changes',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['Exon and intron','Introns are removed from the precursor in the standard splice pattern. Exons are joined in the processed RNA.','Exon does not mean entirely protein-coding: untranslated regions can also be exonic.'],
   ['Spliceosome','Small nuclear RNAs and associated proteins form the complex that recognizes and removes many eukaryotic pre-mRNA introns.','The spliceosome acts on RNA. It does not excise the corresponding segment from genomic DNA.'],
   ['First splice reaction','The branch-point adenosine participates in forming a looped intron intermediate when the upstream junction is cut.','Lariat formation involves an unusual branch linkage, not merely bending a linear intron.'],
   ['Second splice reaction','The neighboring exons join, and the intron lariat is released.','The reactions change which segments are connected in the RNA, without changing which DNA segments were present.'],
   ['Alternative splicing','Different choices of retained segments or splice junctions can produce distinct RNAs from the same precursor.','A difference in observed exon content need not imply a different gene or a DNA deletion.'],
   ['RNA editing','Editing changes an RNA nucleotide or its interpretation after transcription. In one common eukaryotic example, adenosine is converted to inosine.','A change at a position within a retained RNA segment differs from removal of an entire intron. Neither requires a DNA mutation.'],
   ['Same length, different message','A single-base editing event can leave RNA length unchanged while changing how one position is interpreted.','A mature RNA can have the same length as another isoform but a different base identity or segment choice.'],
   ['Coding versus noncoding consequences','A processing change can affect a coding region or a noncoding region. Only some changes alter amino acid identity.','Do not infer a protein change merely from a difference anywhere in a transcript.']
  ],
  takeaway:'Splicing changes which RNA segments are joined; editing changes a feature within the RNA. Neither changes the source DNA in these examples.',
  reading:[['Primary structure: catalytic spliceosome and intron lariat','https://pubmed.ncbi.nlm.nih.gov/26292705/'],['Primary example: natural RNA editing in brain transcripts','https://pubmed.ncbi.nlm.nih.gov/1717158/']],
  originalFigure:{src:'/assets/csir/unit03/original/rna-splicing-and-editing-biosins.webp',width:1536,height:1024,caption:'Splicing removes gray introns and joins the colored exons in the same order. The separate editing example changes a single represented position without changing ribbon length. Shapes denote schematic segments and bases, not real sequences.'}
 }],
 B6:[{
  title:'RNA classes and transport: messages, adaptors and ribosomes',
  headers:['RNA or process','Core explanation','Exam distinction'],
  rows:[
   ['mRNA','Messenger RNA carries a coding region and can contain untranslated regions that affect its behavior.','Coding information is not the whole molecule. The cap, UTRs and a conventional tail are separate features.'],
   ['tRNA','Transfer RNA pairs its anticodon with an mRNA codon and carries an amino acid at a different end when charged.','The anticodon does not attach the amino acid. A cloverleaf is a secondary-structure diagram; folded tRNA is roughly L-shaped.'],
   ['rRNA','Ribosomal RNA forms much of the ribosomal core. In the large subunit, rRNA forms the catalytic center for peptide bond formation.','A ribosome is not made solely of protein, and its catalytic core is distinct from the incoming mRNA template.'],
   ['snRNA','Small nuclear RNAs are components of complexes that recognize sites and carry out major steps in pre-mRNA splicing.','Their name and usual location are distinct from small nucleolar RNAs.'],
   ['snoRNA','Many small nucleolar RNAs guide steps in rRNA processing or modification.','Guiding modification does not mean they become the bulk structural rRNA of the ribosome.'],
   ['mRNA export','Many mature eukaryotic messages leave the nucleus through nuclear pores in complexes with proteins.','RNA is not simply diffusing through the lipid bilayer, and transcription and translation remain distinct processes.'],
   ['Different routes','Nuclear export machinery handles different RNA cargoes in different ways; mRNA packaging, tRNA export and ribosomal subunit export are not interchangeable.','Seeing a shared nuclear pore does not imply that each cargo uses the same adaptor or carrier.'],
   ['Localization after export','Some RNAs are directed to particular regions of the cytoplasm after leaving the nucleus.','Nuclear export and subsequent delivery within the cytoplasm answer different location questions.']
  ],
  takeaway:'Match each RNA to its role before reasoning about its transport. A message, an amino-acid adaptor and a catalytic ribosomal component are three different types.',
  reading:[['Primary structure: folded yeast tRNA','https://pubmed.ncbi.nlm.nih.gov/4525325/']],
  originalFigure:{src:'/assets/csir/unit03/original/rna-classes-biosins.webp',width:1536,height:1024,caption:'The left model shows a typical capped and tailed mRNA; the central cloverleaf is a secondary-structure drawing of a charged tRNA; the right cutaway distinguishes rRNA from ribosomal proteins. Forms are schematic and not to scale.'}
 }],
 B7:[{
  title:'Ribozymes, riboswitches and noncoding RNA',
  headers:['RNA or feature','Core explanation','Exam distinction'],
  rows:[
   ['Ribozyme','A ribozyme is an RNA whose folded structure catalyzes a chemical reaction. A group I intron from Tetrahymena is a classic example of catalytic RNA.','The defining feature is catalysis. An RNA that only binds a molecule is not necessarily a ribozyme.'],
   ['Catalytic RNA in the ribosome','Ribosomal RNA forms the core of the large subunit’s peptidyl-transferase center. The surrounding ribosomal proteins still matter for the functioning of the ribosome.','The catalytic center is not the mRNA template, and not all roles of rRNA are catalytic.'],
   ['Riboswitch','A conventional metabolite-responsive riboswitch is a regulatory region within the RNA it controls. Ligand binding changes how that RNA folds and can change gene expression.','A conventional riboswitch senses and acts on the same RNA, rather than pairing with a separate target as a typical microRNA does.'],
   ['Sensing vs. response','The aptamer is the part of a conventional riboswitch that recognizes its ligand. The expression platform connects the change in RNA structure to the regulatory outcome.','Binding the ligand is not itself activation or repression. The outcome depends on the switch.'],
   ['microRNA','A mature microRNA is a small regulatory RNA that associates with an Argonaute protein. Target recognition through RNA pairing can reduce protein output and often promotes mRNA decay in animals.','The microRNA is the guide, not a peptide. Do not assume all targets are directly cleaved.'],
   ['Classic developmental example','In C. elegans, lin-4 regulates lin-14 through the lin-14 mRNA’s 3′ untranslated region. This changes protein output after transcription.','A regulatory site in a 3′ UTR is not a promoter or a protein-coding site.'],
   ['Long noncoding RNA','Long noncoding RNAs are a diverse group of transcripts commonly distinguished by a length convention of about 200 nucleotides or more. Individual RNAs can have very different roles.','Length is a class convention, not a mechanism. It does not establish that a transcript is catalytic, regulatory or even functional.'],
   ['Compare how they work','Ask whether the RNA catalyzes a reaction, senses a ligand within the same transcript, or guides a protein complex to a separate target RNA.','These descriptions are not mutually exclusive across all biology. For example, some regulatory RNA elements combine ligand sensing and catalysis.']
  ],
  takeaway:'Think “catalyst, sensor, guide.” Those three jobs distinguish a textbook ribozyme, a conventional riboswitch and a typical microRNA.',
  reading:[['Tetrahymena RNA self-splicing','https://pubmed.ncbi.nlm.nih.gov/6297745/'],['Direct metabolite binding by a riboswitch','https://www.nature.com/articles/nature01145'],['The lin-4 microRNA discovery','https://pubmed.ncbi.nlm.nih.gov/8252621/']],
  originalFigure:{src:'/assets/csir/unit03/original/regulatory-rna-biosins.webp',width:1536,height:1024,caption:'Three schematic roles of RNA: a ribozyme’s catalytic region, a riboswitch’s ligand-binding pocket, and a short microRNA (purple) paired to a longer target RNA (blue). Argonaute is omitted; models are not to scale.'}
 }]
};
