// A2 follows the approved 65-subsection curriculum. A1 remains unchanged.
import {a2Figures} from './csir-one-liners-unit09-a2-figures.mjs';
import {a2Photos} from './csir-one-liners-unit09-a2-photos.mjs';
const groups=[
  [
    "cellular-divergence",
    "Early cellular divergence",
    [
      [
        "Cellular divergence",
        "Bacteria and Archaea represent deeply diverging cellular lineages with distinct evolutionary histories."
      ],
      [
        "Three-domain system",
        "Woese, Kandler and Wheelis proposed the domains Bacteria, Archaea and Eucarya in 1990."
      ],
      [
        "Two-domain hypothesis",
        "Phylogenomic evidence supports the emergence of the eukaryotic nuclear lineage from within Archaea.",
        "a2-domains"
      ],
      [
        "Lipid divide",
        "Bacterial membranes typically contain ester-linked fatty acids on glycerol-3-phosphate, whereas archaeal membranes typically contain ether-linked isoprenoids on glycerol-1-phosphate; exceptions to this distinction exist."
      ],
      [
        "Horizontal gene transfer",
        "Genetic exchange between lineages has contributed to microbial evolution and complicates the reconstruction of early cellular ancestry."
      ]
    ]
  ],
  [
    "eukaryogenesis",
    "Origin of eukaryotic cells",
    [
      [
        "Eukaryogenesis",
        "The evolutionary process through which the cellular characteristics of modern eukaryotes emerged."
      ],
      [
        "Asgard archaea",
        "Asgard archaea include the closest known living archaeal relatives of eukaryotes."
      ],
      [
        "Eukaryotic signature proteins",
        "Asgard archaea possess homologues of proteins associated with eukaryotic cytoskeletal and membrane-remodelling functions."
      ],
      [
        "Prometheoarchaeum (2020)",
        "Cultivation of Candidatus Prometheoarchaeum syntrophicum revealed syntrophic metabolism and branching cellular protrusions without visible organelle-like internal structures."
      ],
      [
        "Lokiarchaeum (2023)",
        "Microscopy and immunostaining of Candidatus Lokiarchaeum ossiferum revealed a complex actin-based cytoskeleton within its cellular body and protrusions."
      ],
      [
        "FECA",
        "The First Eukaryotic Common Ancestor denotes the early stem lineage leading exclusively to living eukaryotes after divergence from its closest archaeal sister lineage."
      ],
      [
        "LECA",
        "The Last Eukaryotic Common Ancestor represents the ancestral population from which all extant eukaryotes descend."
      ],
      [
        "LECA complexity",
        "Comparative evidence indicates that LECA already possessed mitochondria, a nucleus, a developed cytoskeleton and intracellular membrane systems.",
        "a2-stem"
      ],
      [
        "Chimeric origin",
        "Eukaryotic genomes contain genes of both archaeal and bacterial ancestry, although not every bacterial-derived gene necessarily originated from the mitochondrial ancestor."
      ]
    ]
  ],
  [
    "mitochondria",
    "Mitochondrial evolution",
    [
      [
        "Endosymbiotic theory",
        "Mitochondria and plastids evolved through the permanent integration of formerly independent bacterial organisms into ancestral host cells."
      ],
      [
        "Lynn Margulis (1967)",
        "Margulis revived and developed modern serial endosymbiotic theory, building upon earlier proposals."
      ],
      [
        "Mitochondrial ancestry",
        "Mitochondria descended from a bacterial lineage related to Alphaproteobacteria, although the precise ancestral branch remains unresolved."
      ],
      [
        "Molecular evidence",
        "Evolutionary relationships between mitochondrial genes and bacterial homologues strongly support mitochondrial bacterial ancestry."
      ],
      [
        "Structural evidence",
        "Retained genomes, bacterial-derived translation machinery, division and double membranes collectively support mitochondrial endosymbiotic origin."
      ],
      [
        "Endosymbiotic gene transfer",
        "Many genes from ancestral mitochondrial endosymbionts became incorporated into the host nuclear genome."
      ],
      [
        "Organelle integration",
        "Protein-targeting and import systems enabled nuclear-encoded proteins to function within mitochondria, increasing dependence on the host.",
        "a2-gene-transfer"
      ],
      [
        "Mitochondrion-related organelles",
        "Hydrogenosomes and mitosomes evolved through modification and reduction of ancestral mitochondria."
      ],
      [
        "Secondary mitochondrial loss",
        "Monocercomonoides, reported in 2016 to lack a mitochondrial organelle, demonstrates that complete mitochondrial loss can occur secondarily."
      ]
    ]
  ],
  [
    "plastids",
    "Plastid evolution",
    [
      [
        "Primary plastid origin",
        "Glaucophytes, red algae and the green plant lineage of Archaeplastida share an ancestral cyanobacterial endosymbiosis."
      ],
      [
        "Primary plastid membranes",
        "Typical primary plastids possess two envelope membranes."
      ],
      [
        "Glaucophyte evidence",
        "Glaucophyte plastids retain peptidoglycan between their envelope membranes, providing evidence of cyanobacterial ancestry."
      ],
      [
        "Secondary endosymbiosis",
        "A eukaryotic host acquires a plastid through the evolutionary integration of a plastid-bearing eukaryotic alga."
      ],
      [
        "Complex plastids",
        "Secondary and higher-order plastids commonly possess three or four envelope membranes, although membrane number alone cannot establish their ancestry."
      ],
      [
        "Green algal secondary plastids",
        "Photosynthetic euglenids and chlorarachniophytes acquired their plastids through separate endosymbiotic events involving green algae."
      ],
      [
        "Red algal plastid ancestry",
        "Cryptophytes, haptophytes and numerous stramenopile and alveolate lineages possess plastids ultimately derived from red algae."
      ],
      [
        "Nucleomorph",
        "A reduced nucleus of an endosymbiotic alga persists in cryptophytes and chlorarachniophytes."
      ],
      [
        "Tertiary endosymbiosis",
        "A eukaryotic host integrates an alga that already contains a secondary plastid, as observed in certain dinoflagellate lineages.",
        "a2-plastid-orders"
      ],
      [
        "Independent primary endosymbiosis",
        "The chromatophore of photosynthetic Paulinella evolved from a cyanobacterial acquisition independent of the ancestral plastid of Archaeplastida."
      ]
    ]
  ],
  [
    "cellular-organization",
    "Evolution of cellular organization",
    [
      [
        "Endomembrane evolution",
        "The development of internal membrane systems enabled ancestral eukaryotes to compartmentalize and regulate different cellular processes."
      ],
      [
        "Nuclear origin",
        "Several evolutionary models propose mechanisms for nuclear envelope formation, but the precise origin of the nucleus remains unresolved."
      ],
      [
        "Cytoskeletal evolution",
        "Diversification of ancestral cytoskeletal proteins enabled increasingly complex cellular architecture, intracellular transport and chromosome segregation."
      ],
      [
        "Membrane-trafficking evolution",
        "Duplication and specialization of ancestral protein families contributed to the development of regulated intracellular vesicular transport."
      ],
      [
        "Organelle origin distinction",
        "Mitochondria and plastids have established bacterial endosymbiotic origins, whereas comparable endosymbiotic origins have not been established for the nucleus, ER or Golgi apparatus."
      ]
    ]
  ],
  [
    "photosynthesis",
    "Evolution of photosynthesis",
    [
      [
        "Evolution of phototrophy",
        "Biological utilization of light as an energy source expanded the metabolic opportunities available to early microorganisms."
      ],
      [
        "Anoxygenic photosynthesis",
        "Photosynthesis without oxygen release can utilize electron donors such as hydrogen sulfide, hydrogen and ferrous iron, depending on the organism."
      ],
      [
        "Type I reaction centres",
        "Iron–sulfur-type reaction centres occur in green sulfur bacteria and heliobacteria and are evolutionarily related to Photosystem I."
      ],
      [
        "Type II reaction centres",
        "Quinone-type reaction centres occur in purple bacteria and certain other anoxygenic phototrophs and are evolutionarily related to Photosystem II."
      ],
      [
        "Oxygenic photosynthesis",
        "The evolutionary coupling of Type I and Type II reaction centres with water oxidation enabled cyanobacterial ancestors to release molecular oxygen.",
        "a2-photosystems"
      ],
      [
        "Oxygen-evolving complex",
        "The Mn₄CaO₅ cluster of Photosystem II catalyses water oxidation in modern oxygenic photosynthetic organisms."
      ],
      [
        "Photosynthetic evolutionary uncertainty",
        "The sequence of ancestral reaction-centre diversification and the emergence of water oxidation remains unresolved."
      ]
    ]
  ],
  [
    "oxygenation",
    "Oxygenation and aerobic metabolism",
    [
      [
        "Great Oxidation Event (GOE)",
        "A major sustained increase in atmospheric oxygen began approximately 2.4 billion years ago, transforming Earth's surface chemistry."
      ],
      [
        "Oxygen oases",
        "Local oxygenated environments may have existed around photosynthetic microbial communities before sustained atmospheric oxygen accumulation."
      ],
      [
        "Early oxygen sinks",
        "Reduced minerals, dissolved ferrous iron and reduced gases consumed biologically produced oxygen and delayed its atmospheric accumulation."
      ],
      [
        "Banded iron formations",
        "Alternating iron-rich and silica-rich sedimentary layers record ancient oceanic iron cycling and redox processes, but do not directly establish atmospheric oxygen concentrations."
      ],
      [
        "Sulfur isotope evidence",
        "The disappearance of widespread mass-independent sulfur isotope fractionation provides important geological evidence of atmospheric oxygenation."
      ],
      [
        "Evolution of oxygen tolerance",
        "Increasing environmental oxygen favoured organisms capable of protecting cellular components against oxidative damage."
      ],
      [
        "Aerobic metabolism",
        "The utilization of oxygen as a terminal electron acceptor expanded the energy-conservation possibilities of cellular metabolism."
      ]
    ]
  ]
];
export const a2Groups=groups.map(([slug,title,items],i)=>({slug:'a2-'+slug,title:'A2.'+(i+1)+' — '+title,topic:'A2 — Evolution of Cellular Structures and Functions',items:items.map(([term,fact,figure])=>a2Photos[term]?[term,fact,figure?a2Figures[figure]:null,a2Photos[term]]:figure?[term,fact,a2Figures[figure]]:[term,fact])}));
export const a2Items=groups.flatMap(g=>g[2].map(([term,fact])=>[term,fact]));
export const unit09A2Sources=[["Woese et al. (1990): three domains","https://doi.org/10.1073/pnas.87.12.4576"],["Imachi et al. (2020): cultured Asgard archaeon","https://doi.org/10.1038/s41586-019-1916-6"],["Rodrigues-Oliveira et al. (2023): Asgard actin cytoskeleton","https://doi.org/10.1038/s41586-022-05550-y"],["Eme et al. (2023): archaeal ancestry of eukaryotes","https://doi.org/10.1038/s41586-023-06186-2"],["Karnkowska et al. (2016): mitochondrial loss","https://doi.org/10.1016/j.cub.2016.03.053"],["Keeling (2013): plastid endosymbioses","https://doi.org/10.1146/annurev-arplant-050312-120144"],["Cardona (2015): reaction-centre evolution","https://doi.org/10.1007/s11120-014-0065-x"],["Oxygenation dynamics during the Great Oxidation Episode","https://doi.org/10.1038/s41467-026-76597-y"]];
