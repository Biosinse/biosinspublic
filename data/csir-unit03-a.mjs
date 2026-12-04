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
 }]
};
