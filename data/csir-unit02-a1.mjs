// Unit 02A1: original editorial notes; question references matched to repository archive.
export const cellWallTables = [
  {
    "title": "Prokaryotic versus eukaryotic organization",
    "figure": [
      "Celltypes.svg",
      "Science Primer (NCBI); vectorized by Mortadelo2005",
      "public domain",
      "https://creativecommons.org/publicdomain/mark/1.0/",
      "Compare the nucleoid with the membrane-enclosed nucleus; note the extra compartments in the eukaryote."
    ],
    "headers": [
      "Feature",
      "Bacteria and archaea",
      "Eukaryotes",
      "Exam distinction"
    ],
    "rows": [
      [
        "Genome location",
        "Nucleoid, no nuclear envelope",
        "Nucleus with double envelope and pores",
        "Nucleoid is organized, not naked unstructured DNA."
      ],
      [
        "Chromosomes",
        "Usually circular; multiple or linear chromosomes exist",
        "Typically multiple linear nuclear chromosomes",
        "Circularity alone does not diagnose a prokaryote."
      ],
      [
        "Cytosolic ribosomes",
        "70S (30S + 50S)",
        "80S (40S + 60S)",
        "Svedberg coefficients are not additive arithmetic quantities."
      ],
      [
        "Compartmentation",
        "No nucleus; some have specialized internal membranes or compartments",
        "ER, Golgi, mitochondria and other organelles",
        "Prokaryotes are not universally devoid of internal membranes."
      ],
      [
        "Transcription / translation",
        "Often coupled in bacteria",
        "Nuclear transcription; cytosolic translation",
        "Organellar gene expression is a separate case."
      ],
      [
        "Energy conversion",
        "Plasma membrane or specialized internal membranes",
        "Mitochondria; chloroplasts in photosynthetic lineages",
        "No mitochondria does not mean no respiratory electron transport."
      ],
      [
        "Cell wall",
        "Bacterial peptidoglycan common; archaea lack true peptidoglycan",
        "Plant cellulose; fungal chitin/glucans; animals lack a wall",
        "Mycoplasma is a wall-less bacterium."
      ],
      [
        "Cell division",
        "Fission common; archaeal systems vary",
        "Mitosis; meiosis in sexual cycles",
        "FtsZ is homologous to tubulin; MreB to actin."
      ],
      [
        "Typical size",
        "Often ~0.5–5 µm",
        "Often ~10–100 µm",
        "Size ranges overlap; giant bacteria and tiny eukaryotes exist."
      ]
    ],
    "takeaway": "A nucleus, not a size threshold or cell wall, is the defining contrast. Archaeal information processing often resembles eukaryotic systems.",
    "publishedFigures": [
      {
        "file": "Prokaryote cell.svg",
        "author": "Ali Zifan",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "caption": "Bacterial cell architecture: nucleoid, ribosomes and cell envelope. This is a representative bacterium, not an archaeal cell.",
        "source": "https://commons.wikimedia.org/wiki/File:Prokaryote_cell.svg"
      },
      {
        "file": "Animal cell NIH.jpg",
        "author": "National Institutes of Health (NIH)",
        "license": "Public domain (US)",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
        "caption": "Animal cell cross-section: compare the nucleus and membrane-bound organelles with the bacterial cell.",
        "source": "https://commons.wikimedia.org/wiki/File:Animal_cell_NIH.jpg"
      }
    ]
  },
  {
    "title": "Gram-positive versus Gram-negative cell envelopes",
    "figure": [
      "Bacteria cell wall.svg",
      "Franciscosp2",
      "CC BY 3.0",
      "https://creativecommons.org/licenses/by/3.0/",
      "Top: Gram-negative with an outer membrane and thin peptidoglycan; bottom: Gram-positive with thick peptidoglycan."
    ],
    "headers": [
      "Feature",
      "Typical Gram-positive",
      "Typical Gram-negative",
      "Exam distinction"
    ],
    "rows": [
      [
        "Membranes",
        "One cytoplasmic membrane",
        "Inner and outer membranes",
        "Peptidoglycan is outside the cytoplasmic membrane in both."
      ],
      [
        "Peptidoglycan",
        "Thick, multilayered",
        "Thin, within periplasm",
        "Thickness varies with species and growth conditions."
      ],
      [
        "Teichoic acids",
        "Common wall teichoic acid and lipoteichoic acid",
        "Usually absent",
        "LTA anchors to membrane; WTA covalently links to wall."
      ],
      [
        "LPS",
        "Absent in typical monoderm Gram-positive",
        "Outer leaflet of outer membrane in many species",
        "Lipid A is endotoxin, not O antigen."
      ],
      [
        "Porins",
        "No classical Gram-negative outer membrane porins",
        "Outer membrane channels",
        "Porin loss can reduce drug penetration."
      ],
      [
        "Periplasm",
        "Narrow extracellular compartment can exist",
        "Well-defined between membranes",
        "Do not claim Gram-positive has absolutely no periplasm."
      ],
      [
        "Gram staining",
        "Retains crystal violet–iodine after decolorization; purple",
        "Decolorized, then takes counterstain; pink",
        "Alcohol treatment disrupts outer membrane and differentiates retention."
      ],
      [
        "Lysozyme access",
        "Often directly accessible",
        "Outer membrane can restrict access",
        "EDTA-mediated permeabilization may increase susceptibility."
      ],
      [
        "Exceptions",
        "Wall-less Mycoplasma; acid-fast Mycobacterium",
        "Atypical envelopes and staining occur",
        "Gram reaction is not identical to evolutionary classification."
      ]
    ],
    "takeaway": "Predict susceptibility from envelope access and the drug's actual target, not Gram category alone.",
    "publishedFigures": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Cell_wall_composition_of_Gram-positive_and_Gram-negative_bacteria.jpg/960px-Cell_wall_composition_of_Gram-positive_and_Gram-negative_bacteria.jpg",
        "author": "Malihe Mehdizadeh Allaf and Hassan Peerhossaini, Microorganisms (2022), Fig. 1",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "caption": "Compare thick peptidoglycan in a typical Gram-positive envelope with thin peptidoglycan and the outer membrane of a typical Gram-negative envelope.",
        "source": "https://doi.org/10.3390/microorganisms10040696"
      }
    ]
  },
  {
    "title": "Cell wall composition across domains and kingdoms",
    "figure": [
      "Fmicb-05-00624-g001.jpg",
      "Andreas Klingl (Frontiers in Microbiology, 2014)",
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/",
      "Published comparative illustration of diverse archaeal wall architectures; the table contrasts these with bacterial and eukaryotic walls."
    ],
    "headers": [
      "Group",
      "Structural material",
      "Bond / architecture",
      "Exam clue"
    ],
    "rows": [
      [
        "Bacteria",
        "Peptidoglycan (murein)",
        "NAG–NAM β(1→4), peptide crosslinks",
        "Lysozyme targets the glycan backbone; PBPs crosslink peptides."
      ],
      [
        "Methanogenic archaea (some)",
        "Pseudomurein",
        "NAG–N-acetyltalosaminuronic acid β(1→3); L-amino acids",
        "No NAM or bacterial D-Ala–D-Ala target."
      ],
      [
        "Other archaea",
        "Protein/glycoprotein S-layer, polysaccharides or no wall",
        "Species-specific",
        "Archaeal walls are not all pseudomurein."
      ],
      [
        "Fungi",
        "Chitin, β-glucans and mannoproteins",
        "Chitin = β(1→4) NAG; glucans commonly β(1→3)/(1→6)",
        "Echinocandins inhibit β(1→3)-glucan synthesis."
      ],
      [
        "Plants",
        "Cellulose, hemicellulose, pectin; lignin in many secondary walls",
        "Cellulose = β(1→4) glucose microfibrils",
        "Cellulase and pectinase aid protoplast isolation."
      ],
      [
        "Oomycetes",
        "Cellulose and β-glucans common",
        "Composition varies by lineage",
        "Fungus-like morphology does not imply fungal chitin-dominant wall."
      ],
      [
        "Diatoms",
        "Silica frustules",
        "Mineralized wall with organic matrix",
        "Not a peptidoglycan or cellulose-only wall."
      ],
      [
        "Animals",
        "No cell wall",
        "Extracellular matrix outside membrane",
        "Collagen is ECM, not cell wall."
      ]
    ],
    "takeaway": "NAG occurs in both chitin and peptidoglycan. NAM and peptide crosslinks distinguish bacterial peptidoglycan.",
    "publishedFigures": [
      {
        "file": "Fmicb-05-00624-g001.jpg",
        "author": "Andreas Klingl (Frontiers in Microbiology, 2014)",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "caption": "Published comparative illustration of diverse archaeal wall architectures; the table contrasts these with bacterial and eukaryotic walls.",
        "source": "https://commons.wikimedia.org/wiki/File:Fmicb-05-00624-g001.jpg"
      },
      {
        "src": "https://www.frontiersin.org/files/Articles/492056/fmicb-10-02993-HTML/image_m/fmicb-10-02993-g001.jpg",
        "author": "Garcia-Rubio, de Oliveira, Rivera & Trevijano-Contador, Frontiers in Microbiology (2020), Figure 1",
        "source": "https://doi.org/10.3389/fmicb.2019.02993",
        "caption": "Compare the yeast and hyphal walls of Candida: identify the chitin and glucan scaffold and the outer mannan-rich layer. These compositions vary with morphology and fungal species.",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ]
  },
  {
    "title": "Peptidoglycan chemistry and cross-linking",
    "figure": [
      "Mureine.svg",
      "Mouagip",
      "public domain",
      "https://creativecommons.org/publicdomain/mark/1.0/",
      "Alternating NAG and NAM glycan chains; peptide stems attach to NAM and crosslink adjacent chains."
    ],
    "headers": [
      "Component or reaction",
      "Molecular detail",
      "Consequence",
      "Exam distinction"
    ],
    "rows": [
      [
        "Glycan backbone",
        "Alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM)",
        "Provides extended carbohydrate chains",
        "β(1→4) linkage, not α(1→4)."
      ],
      [
        "Peptide attachment",
        "Stem peptide attached to lactyl group of NAM",
        "Creates crosslinkable side chains",
        "Not attached to NAG."
      ],
      [
        "Typical stem",
        "L-Ala–D-Glu–meso-DAP or L-Lys–D-Ala–D-Ala",
        "Nonstandard D-amino acids and variable third residue",
        "D-Ala is not evidence of ordinary ribosomal protein synthesis."
      ],
      [
        "Direct crosslink",
        "Common 4→3 bond between donor D-Ala and acceptor meso-DAP",
        "Links adjacent glycan chains",
        "Many Gram-negative species use direct crosslinks; not universal."
      ],
      [
        "Interpeptide bridge",
        "S. aureus commonly uses pentaglycine bridge on L-Lys",
        "Indirect crosslink",
        "Not all Gram-positive bacteria use pentaglycine."
      ],
      [
        "D,D-transpeptidation",
        "PBP cleaves terminal D-Ala and joins donor stem to acceptor",
        "Net release of one D-Ala",
        "Different from glycan polymerization."
      ],
      [
        "L,D-transpeptidation",
        "Forms alternative 3→3 crosslinks in some bacteria",
        "Can contribute to distinct wall properties",
        "Not all crosslinking relies on D,D-PBPs."
      ],
      [
        "Lysozyme",
        "Hydrolyzes β(1→4) glycosidic link between NAM and NAG",
        "Weakens glycan backbone",
        "Does not directly hydrolyze peptide crosslinks."
      ],
      [
        "Autolysins",
        "Endogenous wall hydrolases cut selected bonds",
        "Remodel wall during elongation and septation",
        "Growth requires both synthesis and controlled hydrolysis."
      ]
    ],
    "pyq": [
      [
        "December 2019 · Part B · Q25",
        "Wall elongation requires insertion of new peptidoglycan and controlled cleavage of old crosslinks.",
        "csir-2019-december-main"
      ]
    ],
    "takeaway": "Glycosyltransferases extend glycan chains; transpeptidases join peptide stems; hydrolases remodel existing wall.",
    "publishedFigures": [
      {
        "src": "https://www.mdpi.com/molecules/molecules-27-06440/article_deploy/html/images/molecules-27-06440-g007.png",
        "author": "Ji, Li, Wang, Piao & Zhou, Molecules (2022), Figure 7",
        "source": "https://doi.org/10.3390/molecules27196440",
        "caption": "Staphylococcus aureus peptidoglycan: trace the alternating GlcNAc–MurNAc chains and the lysine-containing peptide stems with interpeptide bridges. Contrast this with direct cross-links in many Gram-negative bacteria.",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "file": "Peptidoglycan en.svg",
        "author": "Yikrazuul",
        "license": "Public domain",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
        "caption": "Chemical structure of alternating GlcNAc and MurNAc residues with peptide substituents. Follow the β(1→4) backbone and the peptide linkage to MurNAc.",
        "source": "https://commons.wikimedia.org/wiki/File:Peptidoglycan_en.svg"
      },
      {
        "file": "Peptidoglycan-simple.png",
        "author": "Bradleyhintze",
        "license": "CC0 1.0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
        "caption": "A simplified spatial model of the peptidoglycan mesh; use the chemical structure above for residue-level detail.",
        "source": "https://commons.wikimedia.org/wiki/File:Peptidoglycan-simple.png"
      }
    ]
  },
  {
    "title": "Peptidoglycan biosynthesis and antibiotic targets",
    "figure": [
      "Cell wall synthesis.png",
      "Bradleyhintze",
      "CC0 1.0",
      "https://creativecommons.org/publicdomain/zero/1.0/",
      "A diagram of bacterial wall assembly; follow precursor synthesis, membrane transport and incorporation into wall."
    ],
    "headers": [
      "Step / location",
      "Enzyme or substrate",
      "Product / function",
      "Inhibitor or exam distinction"
    ],
    "rows": [
      [
        "Cytoplasm",
        "MurA then MurB",
        "UDP-NAG converted toward UDP-NAM",
        "Fosfomycin inhibits MurA."
      ],
      [
        "Cytoplasm",
        "MurC, MurD, MurE, MurF",
        "Sequential addition of stem residues to UDP-NAM",
        "ATP-dependent ligases; MurF adds D-Ala–D-Ala."
      ],
      [
        "Cytoplasm",
        "Alanine racemase; D-Ala–D-Ala ligase",
        "D-Ala and D-Ala–D-Ala precursor",
        "D-cycloserine inhibits these enzymes."
      ],
      [
        "Inner membrane, cytoplasmic face",
        "MraY and undecaprenyl phosphate (C55-P)",
        "Lipid I",
        "Transfers phospho-MurNAc-pentapeptide onto lipid carrier."
      ],
      [
        "Inner membrane, cytoplasmic face",
        "MurG",
        "Lipid II, with added NAG",
        "Lipid II contains disaccharide plus peptide on lipid carrier."
      ],
      [
        "Membrane translocation",
        "MurJ in many bacteria",
        "Lipid II moved to outer face",
        "Not the same as vesicular trafficking in eukaryotes."
      ],
      [
        "Extracytoplasmic assembly",
        "SEDS proteins and/or class A PBPs",
        "Glycan polymerization",
        "Polymerization and peptide crosslinking are distinct functions."
      ],
      [
        "Extracytoplasmic assembly",
        "D,D-transpeptidase PBPs",
        "Peptide crosslinks",
        "β-lactams acylate target PBPs."
      ],
      [
        "Extracytoplasmic assembly",
        "D-Ala–D-Ala motif of lipid II",
        "Binding site for glycopeptide",
        "Vancomycin binds substrate; D-Ala–D-Lac reduces binding."
      ],
      [
        "Carrier recycling",
        "Undecaprenyl pyrophosphate dephosphorylation and recycling",
        "Regenerates lipid carrier",
        "Bacitracin binds carrier pyrophosphate and impedes recycling."
      ],
      [
        "Wall remodeling",
        "Autolysins and other hydrolases",
        "Insertion space and daughter-cell separation",
        "Unbalanced synthesis/hydrolysis can cause loss of integrity."
      ]
    ],
    "pyq": [
      [
        "December 2019 · Part B · Q25",
        "Wall expansion requires new polymer synthesis plus coordinated hydrolysis of existing wall.",
        "csir-2019-december-main"
      ]
    ],
    "takeaway": "Separate cytoplasmic precursor synthesis, membrane lipid intermediates and external polymer assembly to identify drug targets.",
    "publishedFigures": [
      {
        "src": "https://mdpi-res.com/pharmaceutics/pharmaceutics-18-00106/article_deploy/html/images/pharmaceutics-18-00106-g001-550.jpg",
        "author": "Bharat Kumar Reddy Sanapalli, Christopher R. Jones and Vidyasrilekha Sanapalli, Pharmaceutics (2026), Fig. 1",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "caption": "Published pathway showing cytoplasmic, membrane-associated and extracellular steps in wall biosynthesis, with representative inhibitor targets. The source article provides a larger view.",
        "source": "https://www.mdpi.com/1999-4923/18/1/106#fig_body_display_pharmaceutics-18-00106-f001"
      }
    ]
  },
  {
    "title": "LPS, teichoic acids, porins and mycolic acids",
    "figure": [
      "Model of the Mycobacterial Cell Envelope.png",
      "Charles L. Dulberger, Eric J. Rubin and Cara C. Boutte (2019)",
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/",
      "Published molecular illustration of the mycobacterial envelope. Distinguish the plasma membrane, peptidoglycan–arabinogalactan core and mycolate-rich outer membrane."
    ],
    "headers": [
      "Structure",
      "Typical location",
      "Function / composition",
      "Exam distinction"
    ],
    "rows": [
      [
        "Lipid A",
        "Gram-negative outer membrane",
        "Acylated glucosamine-based anchor; canonical endotoxin activity",
        "Recognized through TLR4–MD-2 in mammals; structure varies."
      ],
      [
        "LPS core",
        "Between lipid A and O antigen",
        "Often includes Kdo and heptose residues",
        "Core and O antigen are chemically distinct."
      ],
      [
        "O antigen",
        "Surface-distal LPS polysaccharide",
        "Repeating sugar units; serotype variation",
        "O antigen may be absent in rough LPS or LOS."
      ],
      [
        "Porins",
        "Gram-negative outer membrane",
        "β-barrel channels for selected small solutes",
        "Loss or altered selectivity can decrease entry."
      ],
      [
        "Braun lipoprotein",
        "Outer membrane–peptidoglycan interface of E. coli and relatives",
        "Anchors outer membrane to wall",
        "Not universal across all Gram-negative bacteria."
      ],
      [
        "Wall teichoic acid",
        "Typical Gram-positive wall",
        "Anionic polymer attached to peptidoglycan",
        "Different attachment from lipoteichoic acid."
      ],
      [
        "Lipoteichoic acid",
        "Typical Gram-positive plasma membrane",
        "Lipid-anchored anionic polymer extending into wall",
        "No lipid A or O antigen."
      ],
      [
        "Mycolic acids",
        "Mycobacterial mycomembrane",
        "Long-chain fatty acids; linked in part to arabinogalactan",
        "Acid-fast staining and low permeability; not ordinary LPS."
      ],
      [
        "Arabinogalactan",
        "Mycobacterial wall core",
        "Links peptidoglycan to mycolates",
        "Ethambutol disrupts arabinan synthesis; isoniazid targets mycolate synthesis after activation."
      ]
    ],
    "pyq": [
      [
        "December 2024 · Shift 1 · Part C · Q115",
        "Question includes altered bacterial surface molecules and innate recognition, including Helicobacter LPS.",
        "csir-2024-december-shift-1"
      ]
    ],
    "takeaway": "Differentiate recognition, permeability and structural anchoring. LPS, LTA and mycolates are not interchangeable.",
    "publishedFigures": [
      {
        "file": "Model of the Mycobacterial Cell Envelope.png",
        "author": "Charles L. Dulberger, Eric J. Rubin and Cara C. Boutte (2019)",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "caption": "Published molecular illustration of the mycobacterial envelope. Distinguish the plasma membrane, peptidoglycan–arabinogalactan core and mycolate-rich outer membrane.",
        "source": "https://commons.wikimedia.org/wiki/File:Model_of_the_Mycobacterial_Cell_Envelope.png"
      },
      {
        "src": "https://journals.plos.org/plosbiology/article/figure/image?size=large&id=10.1371%2Fjournal.pbio.2004935.g001",
        "author": "Samuel I. Miller and Nina R. Salama, PLOS Biology (2018), Figure 1; figure assistance Erik Petersen",
        "source": "https://doi.org/10.1371/journal.pbio.2004935",
        "caption": "A Gram-negative envelope with the asymmetric LPS-rich outer membrane, peptidoglycan, Braun lipoprotein and membrane-spanning protein complexes. Compare its structural organization with the mycolate-rich envelope above.",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ]
  },
  {
    "title": "Capsules, slime layers, S-layers and biofilms",
    "figure": [
      "Bacterial mucoid diagram.png",
      "Y tambe",
      "CC BY-SA 2.5",
      "https://creativecommons.org/licenses/by-sa/2.5/",
      "Compare an organized capsule, diffuse slime layer and community biofilm matrix."
    ],
    "headers": [
      "Structure",
      "Composition / organization",
      "Function",
      "Exam distinction"
    ],
    "rows": [
      [
        "Capsule",
        "Organized, firmly associated glycocalyx; often polysaccharide",
        "Adhesion, protection against desiccation and phagocytosis in some species",
        "Bacillus anthracis capsule is poly-D-glutamate, not polysaccharide."
      ],
      [
        "Slime layer",
        "Diffuse, loosely attached extracellular polymer",
        "Surface attachment and moisture retention",
        "Less sharply bounded than a capsule."
      ],
      [
        "S-layer",
        "Ordered crystalline protein or glycoprotein array",
        "Surface protection, shape and molecular sieving",
        "Can be principal wall structure of archaea."
      ],
      [
        "Biofilm matrix",
        "Extracellular polysaccharides, proteins, extracellular DNA and other material",
        "Community architecture and environmental tolerance",
        "Biofilm is a community state, not synonymous with capsule."
      ],
      [
        "Fimbriae / pili",
        "Proteinaceous appendages",
        "Adhesion; certain pili mediate conjugation or motility",
        "Not glycocalyx polymers."
      ],
      [
        "Negative staining",
        "Contrast around unstained capsule",
        "Visualizes clear halo in suitable preparations",
        "Halo is not automatically a membrane or endospore."
      ],
      [
        "Capsule-loss phenotype",
        "May reduce resistance to phagocytosis or attachment depending on strain",
        "Tests capsule-dependent function",
        "Compare isogenic strains; control growth and other envelope changes."
      ]
    ],
    "takeaway": "Capsule, slime and biofilm are related extracellular structures but have different organization; S-layers are proteinaceous arrays.",
    "publishedFigures": [
      {
        "file": "Biofilm.jpg",
        "author": "D. Davis, in D. Monroe, PLOS Biology (2007)",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5/",
        "caption": "Five stages of biofilm development paired with microscopy of Pseudomonas aeruginosa: attachment, maturation and dispersion.",
        "source": "https://doi.org/10.1371/journal.pbio.0050307"
      },
      {
        "src": "https://wwwn.cdc.gov/phil/PHIL_Images/2263/2263_lores.jpg",
        "author": "CDC / Janice Haney Carr, PHIL 2263 (2002)",
        "license": "Public domain",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
        "caption": "Scanning electron micrograph of a mixed aquatic biofilm grown on steel for one week. Note surface attachment and cell aggregation; scale bar 20 µm.",
        "source": "https://wwwn.cdc.gov/phil/Details.aspx?pid=2263"
      }
    ]
  },
  {
    "title": "Primary and secondary plant cell walls",
    "figure": [
      "Structure and composition of the primary and secondary cell wall of plants.jpg",
      "Christophe Loix, Michiel Huybrechts, Jaco Vangronsveld, Marijke Gielen, Els Keunen and Ann Cuypers (2017)",
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/",
      "Published cross-section contrasting primary and secondary walls and their polymer architecture."
    ],
    "headers": [
      "Component / region",
      "Composition",
      "Role and location",
      "Exam distinction"
    ],
    "rows": [
      [
        "Middle lamella",
        "Pectin-rich material between adjacent primary walls",
        "Cell–cell adhesion; calcium crosslinking of pectins",
        "Not a plasma membrane."
      ],
      [
        "Primary wall",
        "Cellulose, matrix polysaccharides and pectins; proteins",
        "Extensible wall formed during cell growth",
        "Growing cells retain wall while expanding."
      ],
      [
        "Secondary wall",
        "Cellulose and hemicellulose; often lignin",
        "Deposited inward of primary wall after or during cessation of expansion",
        "Not every secondary wall is equally lignified."
      ],
      [
        "Cellulose",
        "β(1→4)-glucan chains assembled into microfibrils",
        "Tensile reinforcement; cellulose synthase complexes at plasma membrane",
        "Not α-glucan starch."
      ],
      [
        "Hemicelluloses",
        "Xyloglucans, xylans, mannans and related glycans",
        "Interact with cellulose and matrix",
        "Composition differs across cell types and plant lineages."
      ],
      [
        "Pectins",
        "Galacturonic acid-rich polysaccharides; RG-I, RG-II, homogalacturonan",
        "Hydration, porosity and adhesion",
        "Boron crosslinks RG-II; calcium can crosslink de-esterified homogalacturonan."
      ],
      [
        "Lignin",
        "Phenylpropanoid-derived phenolic polymer",
        "Mechanical stiffness and reduced permeability in many secondary walls",
        "Not a carbohydrate."
      ],
      [
        "Expansins",
        "Wall-loosening proteins",
        "Promote wall creep without directly hydrolyzing polysaccharide",
        "Acid-growth model links apoplastic pH to expansion."
      ],
      [
        "Cortical microtubules",
        "Cytoskeletal tracks near plasma membrane",
        "Can guide cellulose synthase trajectories",
        "Perturbation can alter microfibril orientation and anisotropic expansion."
      ],
      [
        "Plasmodesmata",
        "Membrane-lined channels traversing wall",
        "Symplastic communication; callose regulates aperture",
        "Wall itself does not form an open cytoplasmic continuum."
      ]
    ],
    "pyq": [
      [
        "June 2020 · Shift 1 · Part B · Q43",
        "Boron associates with wall polysaccharides; modern structural example is RG-II borate crosslinks.",
        "csir-2020-june-shift-1"
      ],
      [
        "December 2023 · Shift 1 · Part B · Q54",
        "Collenchyma is living support tissue with unevenly thickened, relatively flexible primary walls.",
        "csir-2023-december-shift-1"
      ]
    ],
    "takeaway": "Cellulose supplies tensile strength; pectin contributes adhesion and hydration; lignin is phenolic reinforcement.",
    "publishedFigures": [
      {
        "file": "Structure and composition of the primary and secondary cell wall of plants.jpg",
        "author": "Christophe Loix, Michiel Huybrechts, Jaco Vangronsveld, Marijke Gielen, Els Keunen and Ann Cuypers (2017)",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "caption": "Published cross-section contrasting primary and secondary walls and their polymer architecture.",
        "source": "https://commons.wikimedia.org/wiki/File:Structure_and_composition_of_the_primary_and_secondary_cell_wall_of_plants.jpg"
      },
      {
        "src": "https://www.frontiersin.org/files/Articles/138209/xml-images/fpls-06-00288-g0001.webp",
        "author": "Nakano, Yamaguchi, Endo, Rejab & Ohtani, Frontiers in Plant Science (2015), Figure 1",
        "source": "https://doi.org/10.3389/fpls.2015.00288",
        "caption": "Compare primary and secondary wall organization with the associated tissue micrograph. Locate the cellulose synthase complex, microfibrils, matrix polysaccharides and secondary wall lignification.",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ]
  },
  {
    "title": "Protoplasts, spheroplasts, L-forms and wall-less cells",
    "figure": [
      "Plasmolysed Plant Cell.jpg",
      "Nicholas.H.Hale",
      "CC BY-SA 4.0",
      "https://creativecommons.org/licenses/by-sa/4.0/",
      "Actual micrograph of plasmolysis: a retracted protoplast inside a retained wall. Contrast this with enzymatic removal of the wall."
    ],
    "headers": [
      "State / treatment",
      "What remains",
      "Expected behavior",
      "Exam distinction"
    ],
    "rows": [
      [
        "Bacterial protoplast",
        "Cytoplasmic membrane and contents after essentially complete wall removal",
        "Osmotically fragile in hypotonic medium",
        "Classically prepared from Gram-positive cells."
      ],
      [
        "Spheroplast",
        "Partial wall and/or outer-envelope material remains",
        "Often rounded and osmotically sensitive",
        "Classically associated with Gram-negative cells; terminology varies."
      ],
      [
        "L-form",
        "Wall-deficient bacterial state capable of proliferation under suitable conditions",
        "Can arise during inhibition of wall synthesis; some revert",
        "Not equivalent to naturally wall-less Mycoplasma."
      ],
      [
        "Mycoplasma",
        "Naturally lacks peptidoglycan; many require membrane sterols",
        "Pleomorphic; intrinsically insensitive to drugs targeting absent wall synthesis",
        "Not a virus, and not an induced protoplast."
      ],
      [
        "Plant protoplast",
        "Plasma membrane and cellular contents; wall enzymatically removed",
        "Spherical in suitable osmotic stabilizer; may regenerate a wall",
        "Cellulase + pectinase commonly used."
      ],
      [
        "Plasmolysis",
        "Intact cell wall with retracted protoplast",
        "Hypertonic external medium draws water out",
        "Wall remains; plasma membrane can remain attached at Hechtian strands."
      ],
      [
        "Deplasmolysis",
        "Wall retained; protoplast re-expands on return to suitable medium",
        "Water enters if gradient favors entry",
        "Reversibility depends on cell viability."
      ],
      [
        "Hypotonic challenge",
        "Wall-free cell expands as water enters",
        "May lyse unless osmotic conditions protect it",
        "Compare with turgid intact plant cells."
      ],
      [
        "Osmotic protection control",
        "Isotonic or osmotically stabilizing medium after wall removal",
        "Distinguishes wall-loss phenotype from nonspecific lysis",
        "Use an untreated control and assess wall removal independently."
      ]
    ],
    "pyq": [
      [
        "December 2018 · Set A · Part C · Q138",
        "Protoplast isolation matches pectinase and cellulase.",
        "csir-2018-december-set-a"
      ],
      [
        "December 2024 · Shift 1 · Part C · Q110",
        "Hypertonic treatment retracts protoplasts; patches of plasma membrane can remain attached to the wall.",
        "csir-2024-december-shift-1"
      ]
    ],
    "takeaway": "A plasmolysed cell still has its wall; an isolated protoplast does not. L-forms can proliferate without the normal wall under suitable conditions.",
    "publishedFigures": [
      {
        "src": "https://media.springernature.com/lw1200/springer-static/image/art%3A10.1186%2Fs13765-024-00870-1/MediaObjects/13765_2024_870_Fig1_HTML.png",
        "author": "Yang, Kim, Lee & Koo, Applied Biological Chemistry (2024), Figure 1",
        "source": "https://doi.org/10.1186/s13765-024-00870-1",
        "caption": "Experimental workflow for isolating plant protoplasts. Identify enzymatic wall removal, osmotic stabilization, filtration and the resulting wall-free cells. Compare with plasmolysis, where the wall remains.",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "file": "Phase contrast image of L-form bacteria-Mark Leaver Newcastle University.jpeg",
        "author": "The Red Lexicon, Wikimedia Commons (2007)",
        "license": "Public domain",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
        "caption": "Phase-contrast image of wall-deficient L-forms derived from Bacillus subtilis. Compare the variable cell shapes with normally walled bacteria.",
        "source": "https://commons.wikimedia.org/wiki/File:Phase_contrast_image_of_L-form_bacteria-Mark_Leaver_Newcastle_University.jpeg"
      }
    ]
  }
];
