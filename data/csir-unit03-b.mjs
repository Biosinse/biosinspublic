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
 }]
};
