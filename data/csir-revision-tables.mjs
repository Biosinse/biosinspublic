// Original BioSins editorial revision tables. Sections are study groupings, not official lettered syllabus subdivisions.
// Each row: concept, core fact, exam distinction. Starter selection; no claim of PYQ frequency or exhaustive coverage.
export const revisionTables = [
  [
    [
      "Biomolecular structure",
      [
        [
          "Amino acids and proteins",
          [
            [
              "Glycine",
              "No side-chain carbon beyond H; high conformational freedom",
              "Achiral; often found in tight turns"
            ],
            [
              "Proline",
              "Cyclic side chain constrains backbone φ",
              "Internal peptide-bond nitrogen lacks H; can disrupt helices"
            ],
            [
              "Cysteine",
              "Thiol can oxidize to disulfide",
              "Disulfides stabilize many extracellular proteins"
            ],
            [
              "Histidine",
              "Imidazole pKa near 6 in solution",
              "Often acts as general acid/base near physiological pH"
            ]
          ]
        ],
        [
          "Nucleic acids and lipids",
          [
            [
              "A-DNA",
              "Right-handed; dehydrated DNA and many dsRNA helices",
              "Wider and shorter per turn than B-DNA"
            ],
            [
              "B-DNA",
              "Right-handed; common hydrated DNA form",
              "About 10.5 bp per turn"
            ],
            [
              "Z-DNA",
              "Left-handed; favored by alternating purine/pyrimidine sequences",
              "Not the usual cellular DNA conformation"
            ],
            [
              "Unsaturated fatty acids",
              "Cis double bonds introduce bends",
              "Generally lower membrane melting temperature"
            ]
          ]
        ]
      ]
    ],
    [
      "Enzymes and metabolism",
      [
        [
          "Inhibition kinetics",
          [
            [
              "Competitive",
              "Apparent Km increases; Vmax unchanged",
              "High substrate can overcome inhibition"
            ],
            [
              "Uncompetitive",
              "Apparent Km and Vmax decrease by same factor",
              "Parallel Lineweaver–Burk lines"
            ],
            [
              "Pure noncompetitive",
              "Vmax decreases; Km unchanged",
              "Special case of mixed inhibition"
            ],
            [
              "Mixed",
              "Vmax decreases; Km may increase or decrease",
              "Inhibitor affinity differs for E and ES"
            ]
          ]
        ],
        [
          "Energy and central metabolism",
          [
            [
              "PFK-1",
              "Fructose-6-P → fructose-1,6-bisP",
              "ATP and citrate inhibit; AMP and F2,6BP activate in mammals"
            ],
            [
              "Pyruvate dehydrogenase",
              "Pyruvate → acetyl-CoA + CO₂ + NADH",
              "Requires TPP, lipoate, FAD, NAD⁺, CoA"
            ],
            [
              "Complex II",
              "Succinate oxidation feeds electrons to ubiquinone",
              "Does not pump protons"
            ],
            [
              "ATP synthase",
              "Proton motive force drives ATP synthesis",
              "Uncoupling can increase respiration while reducing ATP yield"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Membranes and organelles",
      [
        [
          "Membrane transport",
          [
            [
              "Simple diffusion",
              "Down electrochemical or concentration gradient; no carrier",
              "Rate generally nonsaturating"
            ],
            [
              "Facilitated diffusion",
              "Channels or carriers; down gradient",
              "No direct energy input; carriers saturate"
            ],
            [
              "Primary active transport",
              "Direct coupling to ATP or other energy source",
              "Na⁺/K⁺ ATPase moves 3 Na⁺ out, 2 K⁺ in"
            ],
            [
              "Secondary active transport",
              "Uses preexisting ion gradient",
              "Symport same direction; antiport opposite"
            ]
          ]
        ],
        [
          "Protein sorting",
          [
            [
              "ER",
              "Signal peptide and SRP-mediated targeting for many secretory proteins",
              "Co-translational translocation is common"
            ],
            [
              "Lysosome",
              "Mannose-6-phosphate targets many soluble hydrolases",
              "Acidic lumen; receptor sorting at Golgi"
            ],
            [
              "Peroxisome",
              "PTS1 often C-terminal SKL",
              "Can import folded proteins"
            ],
            [
              "Nucleus",
              "NLS recognized by importins; Ran controls direction",
              "NLS commonly retained after import"
            ]
          ]
        ]
      ]
    ],
    [
      "Cell organization and division",
      [
        [
          "Cytoskeletal motors",
          [
            [
              "Kinesin-1",
              "Usually toward microtubule plus end",
              "Many kinesins differ in direction or function"
            ],
            [
              "Cytoplasmic dynein",
              "Toward microtubule minus end",
              "Drives retrograde transport"
            ],
            [
              "Myosin II",
              "Actin-based contractility",
              "Important in cytokinesis and muscle"
            ],
            [
              "Intermediate filaments",
              "Mechanical support",
              "Not polar tracks for conventional motor transport"
            ]
          ]
        ],
        [
          "Cell-cycle regulation",
          [
            [
              "Cyclin D–CDK4/6",
              "Promotes G1 progression and RB phosphorylation",
              "Mitogenic signaling promotes cyclin D"
            ],
            [
              "Cyclin E–CDK2",
              "Promotes G1/S transition",
              "Not the mitotic CDK"
            ],
            [
              "Cyclin B–CDK1",
              "Promotes entry into mitosis",
              "Wee1 inhibits; Cdc25 activates"
            ],
            [
              "APC/C",
              "Ubiquitin ligase targeting securin and mitotic cyclins",
              "Securin destruction permits separase activation"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "DNA transactions",
      [
        [
          "Replication machinery",
          [
            [
              "DNA polymerase",
              "Extends a preexisting 3′ OH; synthesis 5′ → 3′",
              "Reads template 3′ → 5′"
            ],
            [
              "Primase",
              "Makes primer de novo",
              "Lagging strand requires repeated priming"
            ],
            [
              "Helicase",
              "Separates parental strands",
              "Topoisomerase instead changes DNA topology"
            ],
            [
              "Ligase",
              "Seals phosphodiester backbone nicks",
              "Does not fill nucleotide gaps"
            ]
          ]
        ],
        [
          "DNA repair",
          [
            [
              "BER",
              "Small nonbulky base lesions",
              "Glycosylase removes damaged base"
            ],
            [
              "NER",
              "Bulky helix-distorting lesions",
              "Excises oligonucleotide around lesion"
            ],
            [
              "MMR",
              "Replication mismatches and small insertion/deletion loops",
              "Corrects newly synthesized strand"
            ],
            [
              "HR versus NHEJ",
              "HR uses homologous template; NHEJ joins broken ends",
              "HR favored in S/G2; NHEJ can be mutagenic"
            ]
          ]
        ]
      ]
    ],
    [
      "RNA and protein expression",
      [
        [
          "RNA polymerases",
          [
            [
              "Eukaryotic Pol I",
              "Large rRNA precursor for 18S, 5.8S, 28S in mammals",
              "5S rRNA is not its product"
            ],
            [
              "Pol II",
              "Most mRNAs and many regulatory RNAs",
              "CTD coordinates RNA processing"
            ],
            [
              "Pol III",
              "tRNAs, 5S rRNA and selected small RNAs",
              "Not the main mRNA polymerase"
            ],
            [
              "Bacterial RNA polymerase",
              "Sigma factor helps promoter recognition",
              "Core enzyme catalyzes transcription"
            ]
          ]
        ],
        [
          "Translation and regulation",
          [
            [
              "A site",
              "Accepts incoming aminoacyl-tRNA in elongation",
              "Initiator tRNA enters P site"
            ],
            [
              "P site",
              "Holds peptidyl-tRNA before peptide transfer",
              "Peptide transferred to A-site amino acid"
            ],
            [
              "Release factor",
              "Recognizes stop codon; promotes hydrolysis",
              "No normal cognate aminoacyl-tRNA for stop"
            ],
            [
              "Proteasome",
              "Degrades many polyubiquitinated cytosolic proteins",
              "Ubiquitin attachment does not always signal degradation"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Signal transduction",
      [
        [
          "Receptor classes",
          [
            [
              "GPCR–Gs",
              "Stimulates adenylyl cyclase; cAMP increases",
              "PKA is a downstream effector"
            ],
            [
              "GPCR–Gi",
              "Inhibits many adenylyl cyclases",
              "Gβγ can regulate other effectors"
            ],
            [
              "GPCR–Gq",
              "Activates PLCβ; IP₃ and DAG generated",
              "IP₃ releases Ca²⁺ from ER"
            ],
            [
              "RTK",
              "Often ligand-induced dimerization/rearrangement and phosphorylation",
              "Ras–MAPK or PI3K–Akt signaling"
            ]
          ]
        ],
        [
          "Cell death and cancer",
          [
            [
              "Intrinsic apoptosis",
              "Mitochondrial cytochrome c → apoptosome → caspase-9",
              "BAX/BAK promote MOMP; BCL-2 opposes it"
            ],
            [
              "Extrinsic apoptosis",
              "Death receptor → DISC → caspase-8",
              "Can amplify mitochondrial apoptosis via BID"
            ],
            [
              "p53",
              "DNA damage responses, arrest or apoptosis",
              "Not a constitutively active oncogene"
            ],
            [
              "RB",
              "Restrains E2F transcription factors",
              "CDK phosphorylation relieves inhibition during G1 progression"
            ]
          ]
        ]
      ]
    ],
    [
      "Immunity and host interactions",
      [
        [
          "Antigen presentation",
          [
            [
              "MHC I",
              "Endogenous peptides, typically CD8 T cells",
              "Most nucleated cells; β2-microglobulin associated"
            ],
            [
              "MHC II",
              "Endosomal peptides, typically CD4 T cells",
              "Professional APCs; invariant chain and HLA-DM assist"
            ],
            [
              "Cross-presentation",
              "Exogenous antigen presented on MHC I",
              "Important for priming CD8 cells"
            ],
            [
              "B-cell receptor",
              "Binds intact antigen directly",
              "TCR generally recognizes peptide–MHC"
            ]
          ]
        ],
        [
          "Antibody and complement",
          [
            [
              "IgM",
              "First major secreted isotype in primary response",
              "Secreted form usually pentameric"
            ],
            [
              "IgG",
              "Major serum isotype; crosses human placenta",
              "Subclass affects effector function"
            ],
            [
              "IgA",
              "Mucosal secretion; often dimer with secretory component",
              "Serum IgA mainly monomeric"
            ],
            [
              "C3b / C5a / C5b-9",
              "Opsonization / chemoattraction / membrane attack complex",
              "Do not interchange complement fragment roles"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Developmental decisions",
      [
        [
          "Potency and cell fate",
          [
            [
              "Totipotent",
              "Can generate embryonic and extraembryonic lineages sufficient for organismal development",
              "Zygote is canonical example"
            ],
            [
              "Pluripotent",
              "Can form derivatives of three germ layers",
              "Not normally sufficient alone for a complete organism"
            ],
            [
              "Multipotent",
              "Several cell types within restricted lineage",
              "Hematopoietic stem cell example"
            ],
            [
              "Determination",
              "Stable commitment under new environments",
              "Specification is often reversible before determination"
            ]
          ]
        ],
        [
          "Germ layers",
          [
            [
              "Ectoderm",
              "Epidermis and nervous system",
              "Neural crest derives from ectoderm"
            ],
            [
              "Mesoderm",
              "Muscle, blood, kidney and many connective tissues",
              "Notochord is axial mesoderm"
            ],
            [
              "Endoderm",
              "Much of digestive and respiratory epithelium",
              "Not all tissues of these organs"
            ],
            [
              "Neural crest",
              "Peripheral neurons, melanocytes, much craniofacial mesenchyme",
              "Migratory population; not a fourth germ layer"
            ]
          ]
        ]
      ]
    ],
    [
      "Pattern formation",
      [
        [
          "Drosophila patterning",
          [
            [
              "Maternal bicoid",
              "Anterior determinant; transcription factor",
              "Anterior high concentration"
            ],
            [
              "Maternal nanos",
              "Posterior determinant; represses maternal hunchback translation",
              "Not a posterior transcription factor"
            ],
            [
              "Gap genes",
              "Broad embryonic domains",
              "Loss removes contiguous segments"
            ],
            [
              "Pair-rule / segment-polarity",
              "Alternating segments / pattern within segments",
              "Hox genes specify segment identity, not initial segmentation"
            ]
          ]
        ],
        [
          "Vertebrate induction",
          [
            [
              "Organizer",
              "Dorsal signaling region induces axial/neural patterning",
              "BMP antagonists include Chordin and Noggin"
            ],
            [
              "Shh",
              "Ventral neural tube patterning; limb ZPA signal",
              "Concentration and exposure duration influence fate"
            ],
            [
              "BMP",
              "Promotes epidermal fate in classic amphibian ectoderm model",
              "Neural induction involves BMP inhibition plus contextual signals"
            ],
            [
              "Wnt",
              "Posteriorization and many context-dependent patterning roles",
              "Not universally inhibitory or activating for every fate"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Photosynthesis and carbon metabolism",
      [
        [
          "Photosynthetic pathways",
          [
            [
              "C3",
              "Rubisco fixes CO₂ into 3-PGA",
              "Photorespiration increases at high temperature/low CO₂"
            ],
            [
              "C4",
              "PEP carboxylase in mesophyll; CO₂ concentrated near bundle-sheath Rubisco in typical Kranz plants",
              "Extra ATP cost; suppresses photorespiration"
            ],
            [
              "CAM",
              "Night CO₂ fixation into organic acids; daytime decarboxylation",
              "Temporal separation conserves water"
            ],
            [
              "Cyclic electron flow",
              "PSI-associated route increases ATP relative to NADPH",
              "Does not directly evolve O₂"
            ]
          ]
        ],
        [
          "Light reactions",
          [
            [
              "PSII",
              "Water oxidation supplies electrons; O₂ released",
              "P680 reaction center"
            ],
            [
              "Cytochrome b6f",
              "Transfers electrons and contributes to proton gradient",
              "Connects plastoquinone to plastocyanin"
            ],
            [
              "PSI",
              "Reduces ferredoxin via light-driven electron transfer",
              "P700 reaction center"
            ],
            [
              "ATP synthase",
              "Uses thylakoid proton gradient",
              "Lumen is more acidic during illumination"
            ]
          ]
        ]
      ]
    ],
    [
      "Plant growth and transport",
      [
        [
          "Plant hormones",
          [
            [
              "Auxin",
              "Cell elongation, tropisms, apical dominance",
              "Polar transport important"
            ],
            [
              "Cytokinin",
              "Cell division and shoot formation in tissue culture",
              "Relative auxin/cytokinin balance matters"
            ],
            [
              "Gibberellin",
              "Stem elongation and germination",
              "Promotes α-amylase in cereal aleurone"
            ],
            [
              "ABA / ethylene",
              "Drought response and dormancy / fruit ripening and stress responses",
              "ABA commonly closes stomata; ethylene is gaseous"
            ]
          ]
        ],
        [
          "Water and mineral relations",
          [
            [
              "Water potential",
              "Ψw = Ψs + Ψp in simplified systems",
              "Water moves toward lower water potential"
            ],
            [
              "Xylem",
              "Transpiration-driven tension transports water",
              "Cohesion–tension explains bulk flow"
            ],
            [
              "Phloem",
              "Source-to-sink pressure flow",
              "Different sieve tubes may transport in opposite directions"
            ],
            [
              "Guard cells",
              "Solute accumulation promotes water uptake and opening",
              "ABA promotes anion efflux and closure under drought"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Excitable and endocrine systems",
      [
        [
          "Action potentials",
          [
            [
              "Resting potential",
              "Dominated by K⁺ permeability in many neurons",
              "Ion gradients maintained by pumps"
            ],
            [
              "Depolarization",
              "Voltage-gated Na⁺ channels open in typical axons",
              "Na⁺ influx shifts Vm positive"
            ],
            [
              "Repolarization",
              "Na⁺ inactivation and K⁺ channel opening",
              "K⁺ efflux returns Vm toward rest"
            ],
            [
              "Refractory period",
              "Absolute: Na⁺ channel inactivation; relative: incomplete recovery and K⁺ conductance",
              "Stronger stimulus may work only in relative phase"
            ]
          ]
        ],
        [
          "Hormone signaling",
          [
            [
              "Insulin",
              "Receptor tyrosine kinase; lowers blood glucose",
              "GLUT4 translocation in muscle and adipose"
            ],
            [
              "Glucagon",
              "GPCR–Gs in liver; raises glucose availability",
              "Promotes glycogenolysis and gluconeogenesis"
            ],
            [
              "Cortisol",
              "Steroid receptor; alters gene expression",
              "Derived from cholesterol"
            ],
            [
              "Thyroid hormone",
              "Nuclear receptor; regulates metabolism and development",
              "Amino-acid-derived but acts mainly via intracellular receptors"
            ]
          ]
        ]
      ]
    ],
    [
      "Circulation and homeostasis",
      [
        [
          "Hemoglobin and gas exchange",
          [
            [
              "Bohr effect",
              "Low pH/high CO₂ reduce O₂ affinity",
              "Right shift promotes tissue unloading"
            ],
            [
              "2,3-BPG",
              "Binds deoxy-Hb and reduces O₂ affinity",
              "Right shift"
            ],
            [
              "Fetal Hb",
              "Lower 2,3-BPG affinity than adult Hb",
              "Higher O₂ affinity"
            ],
            [
              "Myoglobin",
              "Single binding site; hyperbolic curve",
              "No cooperative O₂ binding"
            ]
          ]
        ],
        [
          "Nephron functions",
          [
            [
              "Proximal tubule",
              "Bulk reabsorption of Na⁺, water and nutrients",
              "Normally reabsorbs most filtered glucose"
            ],
            [
              "Descending thin limb",
              "High water permeability",
              "Tubular fluid becomes concentrated"
            ],
            [
              "Thick ascending limb",
              "NKCC2-mediated salt reabsorption; low water permeability",
              "Dilutes tubular fluid"
            ],
            [
              "Collecting duct",
              "ADH increases AQP2 insertion; aldosterone promotes Na⁺ retention in principal cells",
              "ADH and aldosterone have distinct targets"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Classical and molecular inheritance",
      [
        [
          "Gene interactions",
          [
            [
              "Incomplete dominance",
              "Heterozygote intermediate; F2 phenotype 1:2:1",
              "Genotype ratio unchanged"
            ],
            [
              "Codominance",
              "Both alleles expressed in heterozygote",
              "AB blood group example"
            ],
            [
              "Recessive epistasis",
              "Typical F2 9:3:4",
              "Requires two independently assorting loci under standard model"
            ],
            [
              "Duplicate recessive epistasis",
              "Typical F2 9:7",
              "Dominant allele needed at both loci for one phenotype"
            ]
          ]
        ],
        [
          "Linkage and mapping",
          [
            [
              "Recombination fraction",
              "Recombinant offspring / total offspring",
              "Observed fraction cannot exceed 0.5"
            ],
            [
              "Map distance",
              "1% recombination ≈ 1 cM for short intervals",
              "Multiple crossovers cause underestimation at long distances"
            ],
            [
              "Coefficient of coincidence",
              "Observed double crossovers / expected double crossovers",
              "Interference = 1 − coefficient"
            ],
            [
              "Testcross",
              "Heterozygote crossed to tester recessive genotype",
              "Offspring reveal gamete classes under standard assumptions"
            ]
          ]
        ]
      ]
    ],
    [
      "Population and non-Mendelian inheritance",
      [
        [
          "Population genetics",
          [
            [
              "Hardy–Weinberg",
              "p² + 2pq + q² = 1 for two alleles",
              "Requires random mating and idealized evolutionary assumptions"
            ],
            [
              "Genetic drift",
              "Random allele-frequency change",
              "Stronger in small effective populations"
            ],
            [
              "Inbreeding",
              "Raises homozygosity relative to random mating",
              "Does not by itself necessarily alter allele frequencies"
            ],
            [
              "Selection",
              "Differential reproductive success",
              "Dominance affects genotype-level exposure to selection"
            ]
          ]
        ],
        [
          "Inheritance exceptions",
          [
            [
              "Mitochondrial inheritance",
              "Often maternal in animals",
              "Heteroplasmy can cause variable expression"
            ],
            [
              "Genomic imprinting",
              "Expression depends on parental origin",
              "Not the same as sex linkage"
            ],
            [
              "Maternal effect",
              "Offspring phenotype depends on maternal genotype",
              "Maternal gene products can pattern embryo"
            ],
            [
              "X-linked recessive",
              "Typically more frequent in XY males for rare alleles",
              "No father-to-son transmission in ordinary XY system"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Evolutionary mechanisms",
      [
        [
          "Selection and adaptation",
          [
            [
              "Directional selection",
              "Favors one extreme of a trait",
              "Can shift mean"
            ],
            [
              "Stabilizing selection",
              "Favors intermediate phenotypes",
              "Can reduce variance"
            ],
            [
              "Disruptive selection",
              "Favors extremes over intermediate",
              "May maintain variation"
            ],
            [
              "Balancing selection",
              "Maintains multiple alleles",
              "Heterozygote advantage is one mechanism"
            ]
          ]
        ],
        [
          "Speciation and phylogeny",
          [
            [
              "Allopatric",
              "Geographic isolation reduces gene flow",
              "Isolation alone need not complete speciation"
            ],
            [
              "Sympatric",
              "Divergence without geographic separation",
              "Polyploidy is one possible plant mechanism"
            ],
            [
              "Monophyletic",
              "Ancestor plus all descendants",
              "Clade"
            ],
            [
              "Homoplasy",
              "Similarity not inherited from common ancestor of that character state",
              "Convergence or reversal can mislead tree inference"
            ]
          ]
        ]
      ]
    ],
    [
      "Diversity of life",
      [
        [
          "Major microbial groups",
          [
            [
              "Bacteria",
              "Peptidoglycan common; ester-linked membrane lipids",
              "Exceptions include wall-less bacteria"
            ],
            [
              "Archaea",
              "Ether-linked isoprenoid membrane lipids",
              "Lack bacterial peptidoglycan"
            ],
            [
              "Fungi",
              "Chitin commonly in walls; absorptive heterotrophy",
              "Ergosterol common in membranes"
            ],
            [
              "Viruses",
              "Genome in protein capsid, sometimes enveloped",
              "Depend on host cells for replication"
            ]
          ]
        ],
        [
          "Animal body plans",
          [
            [
              "Porifera",
              "Cellular organization; choanocytes",
              "Lack true tissues in classical classification"
            ],
            [
              "Cnidaria",
              "Diploblastic; cnidocytes",
              "Typically radial body organization"
            ],
            [
              "Protostomes",
              "Ecdysozoa and Spiralia are major clades",
              "Blastopore fate is variable, not absolute"
            ],
            [
              "Deuterostomes",
              "Chordates and echinoderms in classical grouping",
              "Adult echinoderms radial, larvae bilateral"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Population and community ecology",
      [
        [
          "Population growth",
          [
            [
              "Exponential",
              "dN/dt = rN",
              "Constant per-capita growth under ideal conditions"
            ],
            [
              "Logistic",
              "dN/dt = rN(1 − N/K)",
              "Maximum absolute growth at N = K/2 in simple model"
            ],
            [
              "Survivorship I",
              "Low early mortality; high late mortality",
              "Large mammals often approximate this"
            ],
            [
              "Survivorship III",
              "High early mortality; surviving adults persist",
              "Many marine invertebrates approximate this"
            ]
          ]
        ],
        [
          "Species interactions",
          [
            [
              "Competition",
              "−/−",
              "Both species experience reduced performance"
            ],
            [
              "Predation / parasitism",
              "+/−",
              "Consumer benefits; victim loses fitness"
            ],
            [
              "Mutualism",
              "+/+",
              "Benefit can depend on environment"
            ],
            [
              "Commensalism",
              "+/0",
              "Zero effect is a model assumption, difficult to demonstrate"
            ]
          ]
        ]
      ]
    ],
    [
      "Ecosystems and behavior",
      [
        [
          "Productivity and diversity",
          [
            [
              "GPP",
              "Total primary carbon fixation",
              "Before autotrophic respiration"
            ],
            [
              "NPP",
              "GPP − autotrophic respiration",
              "Not the same as net ecosystem production"
            ],
            [
              "Shannon index",
              "−Σ pᵢ ln pᵢ",
              "Responds to richness and evenness"
            ],
            [
              "Species–area relationship",
              "S = cAᶻ",
              "log S versus log A has slope z"
            ]
          ]
        ],
        [
          "Behavioral models",
          [
            [
              "Hamilton rule",
              "rB > C",
              "Relatedness-weighted benefit exceeds cost under model assumptions"
            ],
            [
              "Optimal foraging",
              "Maximizes modeled net payoff per constraint",
              "Not necessarily maximizes gross energy intake"
            ],
            [
              "Marginal value theorem",
              "Leave patch when marginal gain equals habitat-average gain",
              "Longer travel generally increases optimal residence"
            ],
            [
              "ESS",
              "Strategy resistant to invasion by rare alternatives",
              "Depends on payoff matrix and model assumptions"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Sequence informatics",
      [
        [
          "Alignment methods",
          [
            [
              "Needleman–Wunsch",
              "Global alignment",
              "Optimizes end-to-end alignment"
            ],
            [
              "Smith–Waterman",
              "Local alignment",
              "Finds best matching subsequences"
            ],
            [
              "BLAST",
              "Heuristic local similarity search",
              "Lower E-value indicates fewer chance hits under model"
            ],
            [
              "E-value",
              "Expected number of chance hits at least as good",
              "Depends on database size; not probability of homology"
            ]
          ]
        ],
        [
          "Sequence databases and scores",
          [
            [
              "GenBank",
              "Public nucleotide sequence archive",
              "Accession identifies a record"
            ],
            [
              "UniProt",
              "Protein sequence and annotation resource",
              "Swiss-Prot reviewed; TrEMBL unreviewed"
            ],
            [
              "PDB",
              "Macromolecular structures",
              "Not primarily a raw read archive"
            ],
            [
              "BLOSUM / PAM",
              "Substitution matrices for protein alignment",
              "Higher BLOSUM number favors closer sequences; higher PAM favors greater divergence"
            ]
          ]
        ]
      ]
    ],
    [
      "Computational analysis",
      [
        [
          "Phylogenetic approaches",
          [
            [
              "UPGMA",
              "Distance clustering with ultrametric assumption",
              "Assumes equal evolutionary rates"
            ],
            [
              "Neighbor joining",
              "Distance-based tree construction",
              "Does not require strict molecular clock"
            ],
            [
              "Maximum likelihood",
              "Optimizes likelihood under evolutionary model",
              "Model choice affects inference"
            ],
            [
              "Bootstrap",
              "Resamples characters to assess support",
              "Not a direct probability that a clade is true"
            ]
          ]
        ],
        [
          "Omics and prediction",
          [
            [
              "RNA-seq counts",
              "Discrete read counts used for expression analysis",
              "Library size and composition require normalization"
            ],
            [
              "Multiple testing",
              "Benjamini–Hochberg controls FDR under appropriate assumptions",
              "FDR differs from familywise error"
            ],
            [
              "PCA",
              "Orthogonal directions of maximal variance",
              "Scaling affects results"
            ],
            [
              "Cross-validation",
              "Evaluates held-out performance",
              "Preprocessing must avoid train–test leakage"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Bioprocess kinetics",
      [
        [
          "Microbial growth and reactors",
          [
            [
              "Monod model",
              "μ = μmax S/(Ks + S)",
              "Ks gives half-maximal μ under model assumptions"
            ],
            [
              "Batch",
              "No continuous medium feed/outflow during run",
              "Substrate and product concentrations change"
            ],
            [
              "Fed-batch",
              "Feed added; usually no continuous culture outflow",
              "Controls substrate inhibition and overflow metabolism"
            ],
            [
              "Chemostat",
              "Continuous feed and effluent; D = F/V",
              "At nonwashout steady state μ = D in ideal model"
            ]
          ]
        ],
        [
          "Growth yields and oxygen transfer",
          [
            [
              "Biomass yield",
              "Yx/s = biomass formed / substrate consumed",
              "Use consistent mass or molar units"
            ],
            [
              "Specific growth rate",
              "μ = (1/X)dX/dt",
              "Doubling time = ln2/μ for exponential growth"
            ],
            [
              "OTR",
              "kLa(C* − CL)",
              "Driving force falls as dissolved O₂ approaches saturation"
            ],
            [
              "OUR",
              "qO₂X",
              "At steady dissolved O₂, OTR balances OUR if other terms negligible"
            ]
          ]
        ]
      ]
    ],
    [
      "Industrial operations",
      [
        [
          "Downstream processing",
          [
            [
              "Centrifugation",
              "Separates by sedimentation properties",
              "Useful for cell harvest"
            ],
            [
              "Microfiltration",
              "Retains cells or large particles",
              "Different from molecular-scale ultrafiltration"
            ],
            [
              "Ultrafiltration",
              "Retains macromolecules according to membrane cutoff",
              "Often used for concentration and buffer exchange"
            ],
            [
              "Affinity chromatography",
              "Selective binding to immobilized ligand",
              "Elution can use competitor or change in conditions"
            ]
          ]
        ],
        [
          "Bioprocess products and control",
          [
            [
              "Primary metabolites",
              "Often associated with growth",
              "Ethanol is a common industrial example"
            ],
            [
              "Secondary metabolites",
              "Often produced during restricted growth or differentiation",
              "Many antibiotics; not universally growth-independent"
            ],
            [
              "Sterilization",
              "Removes or destroys viable microorganisms including spores",
              "Autoclave effectiveness depends on time, temperature and load"
            ],
            [
              "Immobilized enzymes",
              "Catalysts retained on/in support",
              "Can improve reuse but introduce mass-transfer limits"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Molecular biotechnology",
      [
        [
          "Cloning and editing tools",
          [
            [
              "Restriction enzyme",
              "Sequence-specific DNA cleavage",
              "Sticky or blunt ends depend on enzyme"
            ],
            [
              "DNA ligase",
              "Joins compatible DNA backbone ends",
              "Requires appropriate 5′ phosphate and 3′ OH"
            ],
            [
              "CRISPR–Cas9",
              "Guide-dependent cleavage near compatible PAM",
              "SpCas9 typically recognizes NGG PAM"
            ],
            [
              "HDR / end joining",
              "Template-directed repair / end joining",
              "Cas9 cleavage alone does not guarantee precise editing"
            ]
          ]
        ],
        [
          "Expression and detection",
          [
            [
              "Plasmid vector",
              "Origin, selectable marker, cloning/expression elements",
              "Promoter required for intended expression"
            ],
            [
              "cDNA library",
              "Reverse-transcribed RNA representation",
              "Typically lacks introns for mature mRNAs"
            ],
            [
              "Genomic library",
              "Represents genomic DNA including noncoding regions",
              "Not restricted to expressed genes"
            ],
            [
              "Reporter gene",
              "Measurable output of regulatory activity",
              "Reporter signal is indirect and context dependent"
            ]
          ]
        ]
      ]
    ],
    [
      "Applied biotechnology",
      [
        [
          "Plant and animal biotechnology",
          [
            [
              "Agrobacterium",
              "Transfers T-DNA into plant cells",
              "Disarmed vectors replace tumor-inducing genes"
            ],
            [
              "Bt crops",
              "Express selected insecticidal Cry/Vip proteins",
              "Specificity depends on toxin and target insect"
            ],
            [
              "Hybridoma",
              "Fused antibody-producing B cell and myeloma",
              "HAT selects appropriate hybrids under classic protocol"
            ],
            [
              "iPSC",
              "Somatic cell reprogrammed to pluripotency",
              "Not equivalent to totipotency"
            ]
          ]
        ],
        [
          "Medical and environmental applications",
          [
            [
              "Recombinant vaccine",
              "Uses expressed antigen or antigen component",
              "Does not necessarily contain replicating pathogen"
            ],
            [
              "Monoclonal antibody",
              "Antibody of defined clonal specificity",
              "Engineering can alter Fc functions"
            ],
            [
              "Bioremediation",
              "Organisms or enzymes transform/remove pollutants",
              "Effectiveness depends on bioavailability and conditions"
            ],
            [
              "Biosensor",
              "Recognition element coupled to transducer",
              "Analytical sensitivity and specificity are distinct"
            ]
          ]
        ]
      ]
    ]
  ],
  [
    [
      "Molecular and analytical methods",
      [
        [
          "Electrophoresis and blotting",
          [
            [
              "SDS-PAGE",
              "Separates denatured proteins mainly by size",
              "Reducing agent separately breaks disulfides"
            ],
            [
              "Native PAGE",
              "Mobility depends on size, shape and charge",
              "Can retain complexes"
            ],
            [
              "Southern / Northern",
              "DNA / RNA detection by nucleic acid probes",
              "Western instead detects protein"
            ],
            [
              "Western blot",
              "Antibody-based protein detection",
              "Signal requires suitable loading and specificity controls"
            ]
          ]
        ],
        [
          "PCR and sequencing",
          [
            [
              "PCR",
              "Amplifies defined DNA between primers",
              "Requires template, primers, polymerase, dNTPs"
            ],
            [
              "RT-PCR",
              "Reverse transcription followed by PCR",
              "RT does not necessarily mean real-time"
            ],
            [
              "qPCR",
              "Fluorescence tracks amplification",
              "Lower Cq implies more starting target only with comparable efficiency"
            ],
            [
              "Sanger sequencing",
              "Chain termination by ddNTPs",
              "ddNTP lacks 3′ OH"
            ]
          ]
        ]
      ]
    ],
    [
      "Experimental design and physical methods",
      [
        [
          "Chromatography and microscopy",
          [
            [
              "Size exclusion",
              "Large molecules elute earlier",
              "Small molecules enter more pores"
            ],
            [
              "Ion exchange",
              "Separates by net charge and interaction with resin",
              "Cation exchanger binds positive analytes"
            ],
            [
              "Confocal microscopy",
              "Pinhole rejects out-of-focus light",
              "Optical sectioning"
            ],
            [
              "TEM / SEM",
              "Internal ultrastructure / surface topography",
              "Conventional preparation generally requires nonliving specimens"
            ]
          ]
        ],
        [
          "Statistics and controls",
          [
            [
              "SD / SEM",
              "Spread of observations / uncertainty of estimated mean",
              "SEM = SD/√n for independent observations"
            ],
            [
              "Type I / II error",
              "False positive / false negative",
              "Power = 1 − β"
            ],
            [
              "t-test / ANOVA",
              "Compare means under appropriate assumptions",
              "Significant omnibus ANOVA does not identify which groups differ"
            ],
            [
              "Positive / negative control",
              "Expected signal / expected absence of signal",
              "Distinguish assay failure from nonspecific signal"
            ]
          ]
        ]
      ]
    ]
  ]
];
