// Approved Unit 09 A1 and A2. Editorial numbering follows the 65-subsection one-liner plan, not the separate comparison-table numbering.
import {a1Figures} from './csir-one-liners-unit09-figures.mjs';
import {a1Photos} from './csir-one-liners-unit09-photos.mjs';
import {a2Groups,a2Items,unit09A2Sources} from './csir-one-liners-unit09-a2.mjs';
export {unit09A2Sources};
const groups=[
  [
    "early-earth",
    "A1.1 — Early Earth and primitive atmosphere",
    [
      [
        "Formation of Earth",
        "Earth formed approximately 4.54 billion years ago through the accretion of material in the early Solar System."
      ],
      [
        "Hadean eon",
        "Extending from Earth's formation to approximately 4.0 billion years ago, this interval witnessed the development of the early crust, atmosphere and oceans."
      ],
      [
        "Archean eon",
        "Extending from 4.0 to 2.5 billion years ago, this interval contains some of the oldest widely accepted geological evidence of microbial life.",
        "timeline"
      ],
      [
        "Primitive atmosphere",
        "Modern reconstructions favour an early atmosphere containing nitrogen, carbon dioxide, water vapour and variable quantities of reduced gases."
      ],
      [
        "Anoxic versus reducing atmosphere",
        "An anoxic atmosphere lacks appreciable free oxygen, whereas a reducing atmosphere chemically favours reduction reactions; the two conditions are not synonymous."
      ],
      [
        "Prebiotic energy sources",
        "Lightning, ultraviolet radiation, geothermal energy and geochemical gradients could drive organic synthesis before biological metabolism existed."
      ],
      [
        "Candidate environments",
        "Shallow ponds, geothermal pools and hydrothermal vents are proposed origin-of-life environments, but none has been conclusively established as the birthplace of life."
      ],
      [
        "Primitive liquid water",
        "Ancient zircon chemistry suggests that liquid water may have existed on Earth approximately 4.4 billion years ago."
      ]
    ]
  ],
  [
    "historical-theories",
    "A1.2 — Historical theories of life's origin",
    [
      [
        "Abiogenesis",
        "The natural emergence of living systems from nonliving matter through chemical and physical processes."
      ],
      [
        "Biogenesis",
        "The production of new living organisms from pre-existing life."
      ],
      [
        "Spontaneous generation",
        "The historically rejected belief, supported by Aristotle among others, that organisms routinely emerge from nonliving matter under ordinary conditions."
      ],
      [
        "Redi's experiment (1668)",
        "Francesco Redi showed that maggots appearing on meat developed from fly eggs rather than from the meat itself."
      ],
      [
        "Needham's experiment",
        "John Needham interpreted microbial growth in briefly heated nutrient broth as evidence supporting spontaneous generation."
      ],
      [
        "Spallanzani's experiment",
        "Lazzaro Spallanzani showed that sufficiently heated, sealed nutrient broth could remain free from microbial growth."
      ],
      [
        "Pasteur's experiment (1861)",
        "Swan-neck flasks demonstrated that sterilized broth remained free from microbial growth when airborne contamination was prevented, even though air could enter.",
        "pasteur"
      ],
      [
        "Panspermia",
        "The hypothesis that life could have been transported to Earth from elsewhere in space does not explain the ultimate origin of life itself."
      ]
    ]
  ],
  [
    "chemical-evolution",
    "A1.3 — Oparin–Haldane hypothesis",
    [
      [
        "Oparin's hypothesis (1924)",
        "Alexander Oparin proposed that life emerged through gradual chemical transformations and increasing molecular organization on primitive Earth."
      ],
      [
        "Haldane's hypothesis (1929)",
        "J. B. S. Haldane independently proposed that organic compounds accumulated in early aqueous environments before life originated."
      ],
      [
        "Primordial soup",
        "A hypothetical reservoir of abiotically synthesized organic compounds that could undergo further chemical reactions."
      ],
      [
        "Chemical evolution",
        "The progressive formation and organization of nonliving molecules into increasingly complex chemical systems."
      ],
      [
        "Transition to biological evolution",
        "Chemical systems become capable of Darwinian evolution when they acquire heritable variation and differential reproductive success.",
        "chemical"
      ]
    ]
  ],
  [
    "miller-urey",
    "A1.4 — Miller–Urey and related experiments",
    [
      [
        "Miller–Urey experiment (1953)",
        "Stanley Miller, working under Harold Urey, experimentally demonstrated the abiotic production of amino acids."
      ],
      [
        "Experimental atmosphere",
        "The classical Miller apparatus contained methane (CH₄), ammonia (NH₃), hydrogen (H₂) and water vapour."
      ],
      [
        "Energy source",
        "Electrical sparks simulated lightning, providing energy for chemical reactions among atmospheric gases."
      ],
      [
        "Experimental circulation",
        "Boiling water supplied vapour, the discharge chamber promoted reactions, and the condenser returned liquid products to the collection system.",
        "miller"
      ],
      [
        "Experimental products",
        "Glycine, α-alanine and β-alanine were among the amino acids identified in Miller's original experimental products."
      ],
      [
        "Volcanic Miller experiment",
        "A 2008 reanalysis of Miller's archived samples revealed a wider variety of amino acids in products from a modified volcanic spark-discharge apparatus."
      ],
      [
        "Atmospheric limitation",
        "The strongly reducing gases used by Miller represent a classical experimental model rather than a confirmed composition of Earth's entire primitive atmosphere."
      ],
      [
        "Experimental significance and limitation",
        "Miller established the possibility of abiotic organic synthesis but did not produce living cells or demonstrate the complete origin-of-life pathway."
      ]
    ]
  ],
  [
    "organic-synthesis",
    "A1.5 — Prebiotic organic molecule synthesis",
    [
      [
        "Prebiotic chemistry",
        "The study of nonbiological chemical reactions that could have generated the molecular building blocks necessary for life."
      ],
      [
        "Prebiotic feedstocks",
        "Simple compounds such as hydrogen cyanide and formaldehyde can serve as starting materials for biologically relevant organic molecules."
      ],
      [
        "Strecker synthesis",
        "Reactions involving a carbonyl compound, ammonia and cyanide, followed by hydrolysis, can produce amino acids abiotically."
      ],
      [
        "Formose reaction",
        "Catalysed reactions of formaldehyde can generate a mixture of sugars, including potential precursors of biological carbohydrates."
      ],
      [
        "Oró's experiment (1960)",
        "Joan Oró demonstrated the abiotic synthesis of adenine from hydrogen cyanide-derived chemistry."
      ],
      [
        "Powner experiment (2009)",
        "Powner and colleagues demonstrated a prebiotically plausible route to activated pyrimidine ribonucleotides."
      ],
      [
        "Cyanosulfidic protometabolism (2015)",
        "Patel and colleagues demonstrated interconnected chemical pathways generating precursors of RNA, proteins and lipids."
      ],
      [
        "Murchison meteorite",
        "Extraterrestrial amino acids identified in this carbon-rich meteorite, which fell in 1969, demonstrate that organic building blocks can form beyond Earth."
      ],
      [
        "Origin of homochirality",
        "The predominance of L-amino acids in proteins and D-sugars in nucleic acids presents an unresolved question because ordinary abiotic synthesis often produces mixtures of enantiomers."
      ]
    ]
  ],
  [
    "polymer-formation",
    "A1.6 — Formation of biological polymers",
    [
      [
        "Prebiotic polymerization",
        "The abiotic assembly of molecular building blocks into longer covalently linked chains."
      ],
      [
        "Polymerization problem",
        "Dilution and competing hydrolysis reactions can hinder the accumulation of polymers in aqueous prebiotic environments."
      ],
      [
        "Wet–dry cycles",
        "Repeated dehydration and rehydration can concentrate organic compounds, promote certain condensation reactions and redistribute the resulting polymers.",
        "wet-dry"
      ],
      [
        "Montmorillonite catalysis",
        "Montmorillonite clay can promote the oligomerization of chemically activated nucleotides under suitable experimental conditions."
      ],
      [
        "Ferris experiment (1996)",
        "Ferris and colleagues demonstrated that mineral surfaces could facilitate the synthesis of relatively long prebiotic oligomers."
      ]
    ]
  ],
  [
    "protocells",
    "A1.7 — Protocells, coacervates and microspheres",
    [
      [
        "Compartmentalization",
        "Separation of a chemical system from its surroundings allows reactants to accumulate and localized reactions to occur."
      ],
      [
        "Protobiont",
        "A proposed pre-cellular molecular assembly exhibiting some characteristics of living systems without necessarily possessing complete genetic inheritance."
      ],
      [
        "Coacervates",
        "Organic-rich droplets formed through liquid–liquid phase separation that can concentrate molecules without requiring a lipid bilayer."
      ],
      [
        "Oparin's coacervate model",
        "Oparin proposed coacervates as possible intermediates in the emergence of primitive cellular organization."
      ],
      [
        "Fox's proteinoid microspheres",
        "Sidney Fox demonstrated that thermally synthesized amino-acid polymers could assemble into spherical structures upon hydration."
      ],
      [
        "Fatty-acid vesicles",
        "Simple amphiphilic fatty acids can spontaneously form membrane-bound aqueous compartments under suitable chemical conditions.",
        "compartments"
      ],
      [
        "Protocell growth and division",
        "Experimental fatty-acid vesicles can grow through lipid incorporation and divide through physical processes such as shear forces."
      ],
      [
        "Protocell limitation",
        "Compartment formation, growth and division alone do not establish autonomous biological reproduction unless coupled to heritable molecular replication."
      ]
    ]
  ],
  [
    "rna-world",
    "A1.8 — RNA world hypothesis",
    [
      [
        "RNA world hypothesis",
        "Early biological systems may have relied on RNA for both genetic information storage and biochemical catalysis before the modern DNA–protein system evolved."
      ],
      [
        "Walter Gilbert (1986)",
        "Gilbert introduced the term RNA world to describe a hypothetical stage of early molecular evolution dominated by RNA."
      ],
      [
        "Ribozyme",
        "A catalytically active RNA molecule whose existence demonstrates that biochemical catalysis is not restricted to proteins."
      ],
      [
        "Cech's discovery (1982)",
        "Thomas Cech and colleagues demonstrated self-splicing RNA in the ciliate Tetrahymena."
      ],
      [
        "Altman's discovery (1983)",
        "Sidney Altman and colleagues demonstrated the catalytic activity of the RNA component of bacterial RNase P."
      ],
      [
        "Ribosomal evidence",
        "The RNA-based catalytic centre responsible for peptide bond formation in modern ribosomes supports the possibility of ancient RNA-mediated catalysis.",
        "rna"
      ],
      [
        "RNA self-replication",
        "Lincoln and Joyce demonstrated in 2009 that engineered RNA enzymes could catalyse each other's synthesis from supplied RNA fragments without protein enzymes."
      ],
      [
        "RNA world limitations",
        "Prebiotic nucleotide availability, RNA instability and accurate, general template-directed replication remain major challenges in explaining an ancient RNA-based system."
      ],
      [
        "Transition to DNA and proteins",
        "DNA may have become the principal genetic material because of its greater chemical stability, while proteins offered a wider range of catalytic functions."
      ]
    ]
  ],
  [
    "early-metabolism",
    "A1.9 — Origin of metabolism and self-replication",
    [
      [
        "Metabolism-first hypothesis",
        "Self-sustaining chemical reaction networks may have developed before sequence-based genetic replication."
      ],
      [
        "Replication-first hypothesis",
        "Heritable molecular replicators may have emerged before sophisticated metabolic networks."
      ],
      [
        "Autocatalysis",
        "A chemical process in which a reaction product directly or indirectly promotes its own further production."
      ],
      [
        "Iron–sulfur world hypothesis",
        "Günter Wächtershäuser proposed that mineral-associated reactions involving iron and sulfur contributed to the emergence of primitive metabolism."
      ],
      [
        "Alkaline hydrothermal vent hypothesis",
        "Mineral micropores, hydrogen-rich fluids and natural chemical gradients may have provided favourable environments for early metabolic reactions."
      ],
      [
        "Serpentinization",
        "Water–rock reactions involving certain ultramafic minerals can generate hydrogen, which provides reducing power for potential prebiotic organic synthesis.",
        "vent"
      ],
      [
        "Primitive nutritional strategies",
        "Classical heterotroph-first models propose consumption of preformed organic compounds, whereas autotroph-first models propose organic synthesis using inorganic chemical energy and carbon sources."
      ],
      [
        "Eigen's error threshold",
        "Excessive copying errors can prevent early replicating systems from maintaining genetic information, restricting the length of sequences that selection can preserve."
      ],
      [
        "Eigen–Schuster hypercycle",
        "A theoretical network in which replicating molecules cyclically promote one another's replication, potentially allowing cooperation among shorter informational sequences.",
        "hypercycle"
      ]
    ]
  ],
  [
    "luca",
    "A1.10 — LUCA and early cellular life",
    [
      [
        "LUCA",
        "The Last Universal Common Ancestor represents the ancestral population from which all known extant cellular organisms descend."
      ],
      [
        "LUCA versus first life",
        "LUCA was already a product of earlier evolution and should not be equated with the first living system."
      ],
      [
        "Age of LUCA",
        "A 2024 phylogenomic study estimated that LUCA lived approximately 4.2 billion years ago, although this remains a model-dependent estimate."
      ],
      [
        "LUCA's molecular machinery",
        "Conserved ribosomal components, translation machinery and the near-universal genetic code support a common ancestor with established genetic and protein-synthesis systems."
      ],
      [
        "LUCA's metabolism",
        "Some phylogenomic reconstructions suggest that LUCA was an anaerobic organism capable of hydrogen-dependent carbon fixation, but its precise metabolism remains debated.",
        "luca"
      ],
      [
        "Early-life biosignatures",
        "Fossil morphology, sedimentary structures and carbon isotope patterns provide complementary evidence for ancient biological activity."
      ],
      [
        "Stromatolites",
        "Layered sedimentary structures often formed through microbial mat activity, although superficially similar structures can also have nonbiological origins."
      ],
      [
        "Carbon isotope evidence",
        "Biological carbon fixation frequently favours carbon-12 over carbon-13, but isotopic fractionation alone does not conclusively establish a biological origin."
      ],
      [
        "Earliest evidence of life",
        "Widely accepted evidence indicates that life existed approximately 3.5 billion years ago, while proposed evidence from substantially older rocks remains more controversial."
      ]
    ]
  ]
];
export const unit09OneLiners=[{slug:'evolution',title:'A · Evolution of life and life forms',groups:[...groups.map(([slug,title,items])=>({slug:'a1-'+slug,title,topic:'A1 — Origin of Life and Early Evolution',items:items.map(([term,fact,figure])=>a1Photos[term]?[term,fact,figure?a1Figures[figure]:null,a1Photos[term]]:figure?[term,fact,a1Figures[figure]]:[term,fact])})),...a2Groups],items:[...groups.flatMap(g=>g[2].map(([term,fact])=>[term,fact])),...a2Items]}];
export const unit09A1Sources=[['CSIR-HRDG syllabus portal','https://csirhrdg.res.in/'],['Early Earth atmosphere and hydrosphere review','https://doi.org/10.1038/s43017-026-00803-0'],['Early Earth and origin-of-life open questions','https://pmc.ncbi.nlm.nih.gov/articles/PMC7615569/'],['Miller (1953), amino acid synthesis','https://doi.org/10.1126/science.117.3046.528'],['Johnson et al. (2008), volcanic spark discharge','https://doi.org/10.1126/science.1161527'],['Powner et al. (2009), activated pyrimidine ribonucleotides','https://doi.org/10.1038/nature08013'],['Patel et al. (2015), cyanosulfidic protometabolism','https://doi.org/10.1038/nchem.2202'],['Ferris et al. (1996), mineral-assisted oligomerization','https://doi.org/10.1038/381059a0'],['RNA-focused origin-of-life review','https://rnajournal.cshlp.org/content/29/8/1085.full'],['Lincoln and Joyce (2009), RNA cross-replication','https://doi.org/10.1126/science.1167856'],['Moody et al. (2024), LUCA reconstruction','https://doi.org/10.1038/s41559-024-02461-1'],['Geological evidence of early life','https://doi.org/10.1029/2022rg000789']];
