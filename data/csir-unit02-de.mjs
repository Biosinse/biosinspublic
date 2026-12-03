// Original BioSins editorial content. Sources and media attribution are distinct.
const table = (title, headers, rows, takeaway, figure) => ({title, headers, rows, takeaway, ...(figure ? {figure} : {})});
const commons = (file,author,license,licenseUrl,caption) => ({file,author,license,licenseUrl,caption,source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_'))});
const bysa3='https://creativecommons.org/licenses/by-sa/3.0/';
const bysa4='https://creativecommons.org/licenses/by-sa/4.0/';
export const unit02DE = {
 D1: [table('Cell-cycle phases, ploidy and DNA content',['State','Events and readout','Exam distinction'],[
  ['G₀','A quiescent cell is outside the proliferating cycle but can remain metabolically active. Some quiescent cells can re-enter the cycle.','A resting diploid cell may contain 2C DNA, just like a G₁ cell. DNA content alone cannot distinguish them.'],
  ['G₁','After division and before DNA synthesis, a typical diploid cell contains two chromosome sets (2n) and 2C DNA.','A 2C DNA-content peak may include both cycling G₁ cells and noncycling G₀ cells.'],
  ['S phase','DNA synthesis raises the DNA content from 2C to 4C. Each fully copied chromosome now has two sister chromatids.','Replication doubles DNA content, not the number of homologous chromosome sets. Joined sisters are still counted as one chromosome.'],
  ['G₂','Replication is complete. The cell prepares for mitosis with 2n chromosomes made up of sister pairs and 4C DNA.','A 2n, 4C cell is still diploid. Calling it tetraploid confuses chromosome sets with DNA content.'],
  ['Mitosis','The sister chromatids separate and are partitioned into two daughter nuclei. At anaphase, each separated chromatid counts as a chromosome.','Count per future nucleus: each receives a diploid set. Counting all chromosomes in the undivided anaphase cell gives a different total.'],
  ['Cytokinesis','The cytoplasm divides. In this normal diploid example, each daughter cell ends with a 2n, 2C nucleus.','Nuclear division and cytoplasmic division are distinct. If the former occurs without the latter, one cell can contain multiple nuclei.'],
  ['Endoreduplication','Successive rounds of DNA synthesis without intervening mitosis can raise nuclear DNA content beyond the usual diploid cycle.','High DNA content alone does not prove that a cell is in mitosis; consider how the DNA accumulated.']
 ],'Track n for chromosome sets and C for DNA amount. In a typical diploid mitotic cycle only C doubles during S phase.')],
 D2: [table('Cyclin–CDK control and checkpoint logic',['Control','Effect','Exam distinction'],[
  ['Cyclin D–CDK4/6','In a typical mammalian cell, growth signals can increase cyclin D activity. Cyclin D–CDK4/6 helps relieve RB-mediated restraint of E2F.','RB is the brake in this comparison. E2F promotes expression of many genes needed for entry into S phase.'],
  ['Cyclin E–CDK2 and cyclin A–CDK2','Cyclin E–CDK2 helps the cell cross the G₁/S transition. Cyclin A–CDK2 supports events as S phase progresses.','The amount of cyclin is not the same as CDK activity, which also depends on other regulators.'],
  ['Cyclin B–CDK1','Cyclin B–CDK1 helps initiate mitosis. Wee1 adds inhibitory phosphorylation, whereas Cdc25 removes that inhibitory phosphate.','The complex can accumulate before becoming active. Read the regulatory state as well as the amount of cyclin.'],
  ['p53 and p21','DNA damage can stabilize p53, which can increase expression of the CDK inhibitor p21 and delay progression.','The p53–p21 response can give the cell time for repair. It does not mean that every damaged cell immediately dies.'],
  ['Replication licensing','Replication origins gain the capacity to initiate before S phase. The normal cycle prevents renewed licensing once replication starts.','Licensing an origin and starting DNA synthesis at that origin are separate events controlled at different times.'],
  ['Spindle assembly checkpoint','Unattached kinetochores generate a wait signal that restrains APC/C–CDC20 and delays anaphase.','This checkpoint buys time for proper attachment. It does not itself attach the chromosomes or separate sisters.'],
  ['APC/C and separase','APC/C–CDC20 promotes securin destruction. Separase is then free to cleave cohesin so the sister chromatids can separate.','APC/C marks regulators for destruction; separase is the enzyme that cuts cohesin. These are different jobs.']
 ],'For each checkpoint, identify the transition being delayed and what the cell has not yet completed.')],
 D3: [table('Mitosis: structural landmarks and segregation',['Stage or structure','What changes','Exam distinction'],[
  ['Prophase','Chromosomes condense and the mitotic spindle begins to assemble. During typical open mitosis, the nuclear envelope is still present early on.','Condensation and early spindle assembly occur before the chromosomes line up at the spindle equator.'],
  ['Prometaphase','The nuclear envelope breaks down in open mitosis, allowing spindle microtubules to contact chromosome kinetochores.','The kinetochore is the protein complex that makes the attachment. The centromere is the chromosome region under it.'],
  ['Metaphase','Duplicated chromosomes align near the spindle equator, with sister kinetochores typically attached to microtubules from opposite poles.','Alignment alone is not the signal that releases the spindle checkpoint. Attachment status matters.'],
  ['Anaphase A','After sisters separate, daughter chromosomes move toward their respective poles as kinetochore microtubules typically shorten.','Anaphase A describes the decreasing distance from each chromosome to its pole, not the increasing distance between poles.'],
  ['Anaphase B','The spindle poles move farther apart, increasing the distance between the two groups of chromosomes.','Anaphase A and B describe different movements. They can overlap, and their relative contributions vary by cell type.'],
  ['Telophase','Chromosomes begin to decondense and a nuclear envelope re-forms around each separated set in open mitosis.','Making two daughter nuclei is distinct from dividing the cytoplasm; cytokinesis can overlap with telophase.'],
  ['Cytokinesis','In many animal cells a contractile ring narrows the cleavage furrow. In plants, a cell plate grows toward the existing wall.','Animal cleavage usually progresses inward from the surface. The plant cell plate typically grows outward from the center.']
 ],'Track attachment, alignment, chromosome-to-pole distance and pole-to-pole distance as separate observations.')],
 D4: [table('Meiosis I versus meiosis II',['Event','Meiosis I','Meiosis II or exam contrast'],[
  ["DNA replication", "One premeiotic S phase leaves the starting cell diploid (2n) with 4C DNA.", "No second S phase occurs. Each nucleus starts this division at n, 2C."],
  ["Pairing and crossing over", "Homologs pair in prophase I. Crossing over between nonsister chromatids can reshuffle linked alleles without changing ploidy.", "Homolog pairing and crossing over are not normal features of the second division."],
  ["Prophase I landmarks", "Chromosome axes form in leptotene, synapsis begins in zygotene, and homologs are fully synapsed in pachytene.", "In diplotene the synaptonemal complex disassembles and chiasmata become apparent. Diakinesis brings further condensation."],
  ["Metaphase arrangement", "A homolog pair forms a bivalent. Sister kinetochores usually face the same pole, while the two homologs face opposite poles.", "Individual duplicated chromosomes align. Sister kinetochores face opposite poles so that each daughter nucleus receives one sister."],
  ["Anaphase separation", "Homologs separate as arm cohesion is released. Cohesion around each centromere keeps the two sisters together.", "The remaining centromeric cohesion is released. Sister chromatids separate and count as individual chromosomes."],
  ["Products and DNA content", "Each nucleus has one set of chromosomes (n), but each chromosome still has two chromatids (2C total DNA).", "Each final nucleus is normally n, 1C. Four nuclei do not necessarily mean four equally sized or functional gametes."],
  ["Nondisjunction", "If one homolog pair goes to one pole and everything else segregates normally, all four products are abnormal for that chromosome.", "If sisters fail to separate on just one of the two spindles, two products are unaffected and two are abnormal."],
  ["Independent assortment", "Different homolog pairs orient independently at metaphase I, producing different combinations of maternal and paternal chromosomes.", "The second division partitions sisters that may already differ because of crossing over; it does not reshuffle whole homolog pairs."]
 ],'After one premeiotic S phase, follow DNA per nucleus: 2n, 4C → n, 2C → n, 1C. Only the first division reduces the number of chromosome sets.')],
 D5: [table('Reading cell-cycle experiments',['Readout','What an observation supports','What it cannot establish alone'],[
  ["DNA-content distribution", "A typical diploid population shows a 2C peak, an intermediate range enriched for S phase, and a second peak at 4C.", "DNA amount alone cannot tell quiescent G₀ from cycling G₁, or G₂ from mitosis."],
  ["DNA-synthesis label", "Cells that take up EdU or BrdU into DNA have synthesized DNA during the labeling window.", "A labeled cell need not remain in S phase later. DNA repair synthesis may also contribute signal."],
  ["Mitotic marker", "Phosphorylated histone H3 can support identification of mitotic cells when interpreted with DNA amount and chromosome shape.", "The signal can emerge near the end of G₂ or diminish before mitosis is over; it is not an exact phase boundary."],
  ["Phase reporter", "A reporter such as FUCCI helps distinguish broad phase transitions in living cells by changes in reporter signals.", "A reporter estimates phase through protein turnover. Its colors do not directly measure DNA content."],
  ["Doublet artifact", "Two G₁ cells detected as one event can produce a combined signal similar to that of a single 4C cell.", "An apparent increase in the 4C peak does not prove that more individual cells are in G₂ or mitosis."],
  ["Sub-G₁ signal", "Cells with substantial DNA loss or fragmentation can appear below the main 2C peak; this can support an apoptosis interpretation.", "Low signal also occurs with debris, and not every apoptotic population develops a distinct sub-G₁ peak."],
  ["Population snapshot", "A larger fraction in one phase is consistent with cells spending more time in that phase.", "Entry rate, differential cell loss and sampling can also change a snapshot; one time point does not establish cause."]
 ],'When different states share the same DNA amount, combine DNA content with an independent readout, such as chromosome appearance or a mitotic marker.')],
 D6: [table('Intrinsic and extrinsic apoptosis',['Feature','Mechanism','Readout or distinction'],[
  ["Starting signal", "Internal stress can favor pro-apoptotic members of the BCL-2 family and initiate the mitochondrial route.", "A signal at a death receptor can initiate the extrinsic route. The two routes are named for how they start."],
  ["Mitochondrial step", "BAX and BAK promote mitochondrial outer membrane permeabilization (MOMP). Cytochrome c can then move into the cytosol.", "MOMP is a hallmark of the intrinsic route, but can also occur after receptor signaling when the pathways connect."],
  ["Initiator complexes", "Cytosolic cytochrome c helps APAF1 form the apoptosome, which recruits and activates caspase-9.", "In a classical Fas pathway, a receptor-associated complex called the DISC recruits and activates caspase-8."],
  ["Connection between routes", "When mitochondrial amplification is engaged, cytochrome c release feeds into the apoptosome and downstream caspase activation.", "In some cells, caspase-8 cleaves BID. The truncated BID helps relay the receptor signal to mitochondria."],
  ["Shared execution", "Caspase-9 can activate executioner caspases such as caspase-3 and caspase-7, promoting the characteristic changes of apoptosis.", "Caspase-8 can also drive executioner activation. Detecting an active executioner does not identify the original trigger."],
  ["Recognition and clearance", "Apoptotic cells often expose phosphatidylserine, which helps nearby phagocytes recognize and engulf them.", "The outer cell membrane often remains intact early. Uncleared apoptotic cells can eventually lose membrane integrity."],
  ["Reading common markers", "Annexin V binding with dye exclusion is compatible with early apoptosis; DNA fragmentation can accompany it.", "Neither observation alone establishes the initiating route. Other processes can also produce DNA breaks or expose phosphatidylserine."]
 ],'Distinguish the initiating signal and complex from shared execution and clearance. A downstream marker alone cannot separate the two routes.')],
 D7: [table('Necrotic morphology and regulated death',['Mode or observation','Core feature','Do not confuse with'],[
  ["Accidental cell death", "Severe injury can destroy essential cell structures without requiring a dedicated signaling pathway. The resulting cell may swell and rupture.", "A ruptured cell is not necessarily an example of accidental death. Several regulated routes can give a similar appearance."],
  ["Necroptosis", "This regulated route is characterized by RIPK3 signaling and activation of MLKL, which disrupts the plasma membrane.", "RIPK1 is not required in every context. Swelling or rupture on its own does not establish necroptosis."],
  ["Ferroptosis", "Iron-dependent accumulation of oxidized membrane phospholipids is central to this regulated form of cell death.", "Iron or reactive oxygen detection alone is not specific. The critical distinction is damage from phospholipid peroxidation."],
  ["Pyroptosis", "Gasdermin pores in the plasma membrane can lead to lytic cell death, often alongside inflammatory signaling.", "Inflammation alone is not diagnostic. Gasdermin pore formation distinguishes this route from other lytic forms in the comparison."],
  ["Apoptosis", "A typical apoptotic cell shrinks and condenses chromatin while retaining its outer membrane barrier early on.", "An uncleared apoptotic cell can rupture later. A late image of rupture does not identify the initial death pathway."],
  ["Barrier loss", "Entry of a normally excluded dye shows that the cell membrane barrier failed at the time observed.", "The same readout can occur across several routes. Use timing and independent pathway evidence before naming a mechanism."]
 ],'Treat swelling, rupture and dye entry as observations. Classify a death pathway using its distinguishing molecular evidence and the timing of those changes.')],
 D8: [table('Autophagy pathways and flux interpretation',['Feature','Core process','Exam distinction'],[
  ["Macroautophagy", "An open membrane cup called a phagophore encloses cytoplasmic cargo. Closing the cup produces a double-membrane autophagosome.", "An autophagosome encloses cargo but is not yet the degradative compartment formed after lysosomal fusion."],
  ["Delivery and recycling", "Following fusion with a lysosome, the delivered cargo can be broken down and its components reused.", "Finding more cargo inside vesicles does not establish that the cell is clearing or recycling it faster."],
  ["Microautophagy", "In representative forms, a lysosomal or vacuolar membrane directly takes up nearby cytoplasmic material.", "Direct uptake does not require a separate double-membrane autophagosome that travels to the lysosome."],
  ["Chaperone-mediated autophagy", "A chaperone recognizes selected soluble proteins and delivers them to the lysosomal membrane for transport through LAMP2A.", "Individual proteins cross the membrane in this route. The lysosome does not receive them inside a bulk vesicle."],
  ["Mitophagy", "Selective autophagy of mitochondria helps the cell control the number and condition of its mitochondria.", "The name describes the cargo. It does not mean that every example of macroautophagy removes mitochondria."],
  ["LC3-II or puncta", "More LC3-II or more LC3-positive puncta can reflect faster formation of autophagosomes or slower turnover.", "A single snapshot counts the accumulated material. It does not show how quickly cargo passes through the whole pathway."],
  ["SQSTM1/p62", "Turnover of the cargo receptor p62 can provide supporting information about cargo degradation alongside other observations.", "p62 abundance also depends on how much the cell makes. Its level alone does not establish autophagic flux."],
  ["Survival versus death", "Autophagy often supports survival by recycling cellular material and removing selected cargo during stress.", "Seeing autophagy in a dying cell is not enough. Autophagy-dependent death requires evidence that the process contributes causally."]
 ],'Flux is passage through the whole pathway. If an intermediate accumulates, consider both faster arrival and slower removal.')],
 E1: [table('Microbial growth, nutrition and energetic labels',['Concept','What the label describes','Exam distinction'],[
  ['Growth','Population growth often means an increase in cell number; biomass is a separate measure.','An enlarging cell or clump may increase biomass without increasing the measured count.'],
  ['Phototroph / chemotroph','Energy comes principally from light or from chemical reactions, respectively.','Energy source does not by itself identify the carbon source.'],
  ['Lithotroph / organotroph','Electrons are donated principally by inorganic or organic compounds, respectively.','Classify electron donor separately from energy and carbon source.'],
  ['Autotroph / heterotroph','Autotrophs use inorganic carbon such as CO₂ as their main carbon source; heterotrophs acquire organic carbon.','Autotrophy is not synonymous with photosynthesis.'],
  ['Respiration and fermentation','Respiration uses an electron transport chain with a terminal electron acceptor; fermentation balances redox without a respiratory acceptor.','Anaerobic respiration and fermentation are not equivalent.'],
  ['Facultative anaerobe','Can grow with or without oxygen using suitable metabolic options.','Unlike an aerotolerant anaerobe, a facultative anaerobe can use oxygen for respiration when available.'],
  ['Nutritional requirements','Macronutrients are needed in larger amounts than micronutrients; growth factors are required organic compounds the organism cannot make sufficiently.','A compound may be essential even when required only in small quantities.']
 ],'Decode nutritional terms using three independent questions: where do energy, electrons and carbon come from?')],
 E2: [table('Growth curves, doubling time and measurement',['Concept','Calculation or pattern','Interpretation trap'],[
  ['Lag','Population number may change little during adaptation.','Lag is not necessarily metabolic inactivity.'],
  ['Exponential','Under the simple model, N(t) = N₀e^(μt) and doubling time g = ln(2)/μ.','Fit μ using the slope of ln(N) versus time only over the exponential interval.'],
  ['Doubling arithmetic','If a hypothetical population rises from 100 to 800, it undergoes log₂(8) = 3 doublings.','A tenfold increase is approximately 3.32 doublings, not ten generations.'],
  ['Stationary','Net population growth approaches zero in the textbook batch curve.','Births and deaths may still occur; a flat curve is not evidence of inactivity.'],
  ['Decline','Measured viable count falls.','Not every cell loses culturability simultaneously; total biomass can decline on a different schedule.'],
  ['Optical density','Turbidity is a proxy for light scattering and, over a calibrated range, biomass.','Clumps, dead cells and changing cell size can affect the signal; OD is not a direct viable count.'],
  ['Colony-forming units','Estimates units capable of forming colonies under the observation conditions.','A clump may form one colony and some viable cells may not form colonies under the chosen conditions.']
 ],'Read the axis label first: population size, log count, turbidity and viable counts answer different questions.')],
 E3: [table('Bacterial division and alternatives',['Event or model','Conceptual role','Exam distinction'],[
  ['Binary fission','Chromosome duplication, segregation and septation produce two descendants in the common model.','Binary fission does not involve a mitotic spindle or eukaryotic mitosis.'],
  ['FtsZ','A GTPase related to tubulin, commonly assembles near the future septum.','The Z ring helps organise division; it does not duplicate DNA.'],
  ['Divisome','A coordinated set of proteins builds and remodels the division site.','Division machinery and elongation machinery can be distinct but must be coordinated.'],
  ['Min positioning','In a well-studied model, Min proteins restrict divisome assembly near the poles.','This is one solution for selecting midcell, not a universal mechanism in all bacteria.'],
  ['Nucleoid occlusion','Chromosome-associated systems can discourage division across unsegregated DNA.','Not the same system as Min and not a replacement for chromosome segregation.'],
  ['Septation and separation','A septum partitions daughter compartments; wall remodelling can then separate them.','Incomplete separation may produce chains even though division occurred.'],
  ['Across domains','Some bacteria do not use the standard fission pattern; diverse archaea use FtsZ- or ESCRT-related division machinery.','Do not infer one universal division apparatus from a single model organism.']
 ],'Distinguish positioning the division site, building a septum and physically separating daughter cells.')],
 E4: [table('Microbial stress responses: interpret the evidence',['Stress or state','General cellular response','Exam distinction'],[
  ['Heat stress','Chaperones and proteolytic systems help manage destabilised and misfolded proteins.','Chaperones do not change the primary sequence of a damaged protein.'],
  ['Osmotic upshift','Water initially tends to leave the cell; solute balance can be adjusted during adaptation.','An immediate physical effect and a later regulatory response are different stages.'],
  ['Oxidative stress','Detoxification and repair respond to oxidants and to molecular damage.','Superoxide, hydrogen peroxide and hydroxyl radicals are distinct oxidants, not interchangeable names.'],
  ['Acid or alkaline stress','Cells can adjust transport and metabolism to preserve intracellular pH homeostasis.','External pH and cytoplasmic pH are not generally equal.'],
  ['Nutrient limitation','Gene expression and metabolism can shift from rapid growth toward maintenance and resource conservation.','Reduced growth rate does not by itself establish loss of viability.'],
  ['Physiological adaptation','An existing genotype can change its temporary state after exposure.','A reversible response does not establish stable heritable resistance.'],
  ['Interpretation','Stable differences across descendants and immediate changes after exposure answer different questions.','One survival measurement cannot distinguish selection of variants from transient adaptation.']
 ],'Decide whether the observed change is immediate regulation, reversible state change or inherited change before assigning a mechanism.')],
 E5: [table('Antimicrobial resistance: terminology, evidence and prevention',['Concept','Core meaning','Common misinterpretation'],[
  ['Resistance','Reduced susceptibility judged against the relevant interpretive framework for a drug and organism.','A clinical susceptibility category cannot be assigned from a raw number without a valid breakpoint and context.'],
  ['Intrinsic versus acquired','Intrinsic resistance is a characteristic of the background organism; acquired resistance differs from its typical baseline.','“Acquired” does not by itself reveal whether mutation or transfer accounts for the change.'],
  ['MIC and breakpoint','MIC is the lowest tested concentration that prevents visible growth under defined conditions; the breakpoint interprets the result.','MIC is not a direct measure of killing, and breakpoints are not one universal number.'],
  ['Tolerance','A population can survive antimicrobial exposure longer without necessarily showing a higher MIC.','Slower killing does not automatically mean a new resistance category.'],
  ['Persistence','A subpopulation survives longer in a reversible or phenotypic state in many experimental settings.','Survivors are not proof of a resistant genotype; population heterogeneity matters.'],
  ['Selection','Antimicrobial exposure can favour organisms already different in susceptibility.','Selection does not imply every surviving cell acquired the same mutation in response to need.'],
  ['Prevention and surveillance','Infection prevention, stewardship and comparable reporting reduce avoidable exposure and track trends.','A shift in reported rates can also reflect changed sampling or interpretive rules.']
 ],'Interpret the behaviour being measured: growth inhibition, survival during exposure, or a category assigned using a breakpoint.')]
};
export const unit02DESources = {
 D6:[['Cell-death nomenclature consensus','https://pmc.ncbi.nlm.nih.gov/articles/PMC5864239/']],
 D7:[['Cell-death nomenclature consensus','https://pmc.ncbi.nlm.nih.gov/articles/PMC5864239/']],
 D8:[['Autophagy assay consensus guidelines','https://pmc.ncbi.nlm.nih.gov/articles/PMC7996087/']],
 E5:[['CDC reference antimicrobial susceptibility testing data','https://www.cdc.gov/healthcare-associated-infections/php/lab-resources/reference-ast-data.html']]
};

// Media assets remain unmodified, with author and licence credited separately.
const ccby4='https://creativecommons.org/licenses/by/4.0/';
const publicDomain='https://creativecommons.org/publicdomain/mark/1.0/';
const figureBySubsection={
 E1:{...commons('Plphys v161 3 1334 f2C.jpg','Anindita Bandyopadhyay, Thanura Elvitigala, Michelle Liberton and Himadri B. Pakrasi','CC BY 4.0',ccby4,'Published cyanobacterial micrograph: thylakoids illustrate a light-energy system and carboxysomes illustrate compartments supporting CO₂ fixation.'),source:'https://doi.org/10.1104/pp.112.208231'},
 E2:commons('Bacterial growth en.svg','M. Komorniczak','CC BY-SA 3.0',bysa3,'Conceptual batch growth curve showing lag, exponential, stationary and decline phases.'),
 E3:commons('Binary Fission 2.svg','Ecoddington14','CC BY-SA 3.0',bysa3,'Illustrated sequence of chromosome duplication, partitioning and division in a representative bacterium.'),
 E4:{...commons('Chaperonin 1AON.png','Thomas Splettstoesser','CC BY-SA 3.0',bysa3,'Structure of the GroEL–GroES folding complex, illustrating one type of cellular defence against protein misfolding.'),source:'https://www.rcsb.org/structure/1AON'},
 E5:commons('Antibiotic Resistance Spread.jpg','Centers for Disease Control and Prevention (CDC)','U.S. public domain',publicDomain,'CDC overview of how resistance can spread and why infection prevention and responsible antimicrobial use matter.')
};
for (const [subsection,figure] of Object.entries(figureBySubsection)) unit02DE[subsection][0].figure=figure;
