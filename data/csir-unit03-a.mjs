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
 }]
};
