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
 }]
};
