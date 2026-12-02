// Unit 02A1: original editorial notes; question references matched to repository archive.
export const cellWallTables = [
  {
    "title": "Prokaryotic versus eukaryotic organization",
    "headers": [
      "Feature",
      "Bacteria and archaea",
      "Eukaryotes",
      "Exam distinction"
    ],
    "rows": [
      [
        "Genome location",
        "Chromosomal DNA occupies a nucleoid, a region with no surrounding membrane.",
        "Most genomic DNA is enclosed in a nucleus with a double envelope and nuclear pores.",
        "A nucleoid is organized DNA, not a nucleus or a separate membrane-bound compartment."
      ],
      [
        "Chromosomes",
        "Many species have one circular chromosome, but some have several chromosomes or linear ones.",
        "The nuclear genome usually contains multiple linear chromosomes.",
        "Circular DNA alone is not diagnostic: some bacteria have linear chromosomes, and many organelles have circular DNA."
      ],
      [
        "Cytosolic ribosomes",
        "70S ribosomes contain 30S and 50S subunits.",
        "80S cytosolic ribosomes contain 40S and 60S subunits.",
        "S values describe sedimentation behavior and do not add arithmetically. Organellar ribosomes are not the same as cytosolic 80S particles."
      ],
      [
        "Compartments",
        "There is no nucleus, but some lineages contain specialized internal membranes or compartments.",
        "Organelles such as the ER and Golgi separate distinct functions into membrane-bound compartments.",
        "“No membrane-bound nucleus” is more reliable than “no internal membranes.”"
      ],
      [
        "Gene expression",
        "In bacteria, ribosomes can begin translating an mRNA while it is still being transcribed.",
        "Nuclear transcripts are processed and exported before cytosolic translation.",
        "The nuclear envelope separates these steps in the usual eukaryotic nuclear pathway."
      ],
      [
        "Energy conversion",
        "When present, respiratory electron transport occurs at the cell membrane or at specialized internal membranes.",
        "Mitochondria support respiration; chloroplast thylakoids carry out light-driven electron transport.",
        "Respiratory electron transport does not require a mitochondrion in every cell."
      ],
      [
        "Cell covering",
        "Most bacteria have peptidoglycan. Archaea lack true peptidoglycan and often have an S-layer.",
        "Plant walls contain cellulose; fungal walls contain chitin and glucans. Animal cells lack a wall.",
        "A wall does not identify a prokaryote, and some bacteria, such as Mycoplasma, lack one."
      ],
      [
        "Cell division",
        "Many bacteria divide by binary fission using FtsZ. Archaeal division machinery varies by lineage.",
        "Mitosis distributes nuclear chromosomes; meiosis reduces chromosome number in sexual life cycles.",
        "FtsZ is related to tubulin but does not form a eukaryotic mitotic spindle."
      ],
      [
        "Typical size",
        "Many prokaryotic cells are a few micrometres across or smaller.",
        "Many eukaryotic cells are tens of micrometres across.",
        "Size ranges overlap. Use cellular structure, not a size cutoff, to classify a cell."
      ]
    ],
    "takeaway": "Identify what surrounds the DNA first. Then use ribosomes, gene expression and energy conversion to rule out tempting but unreliable shortcuts.",
    "reading": [
      [
        "Prokaryotic cells: structure and nucleoid",
        "https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells"
      ],
      [
        "Eukaryotic cells: organelles and compartmentation",
        "https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells"
      ],
      [
        "Bacteria and archaea: cell coverings",
        "https://openstax.org/books/biology-2e/pages/22-2-structure-of-prokaryotes-bacteria-and-archaea"
      ]
    ]
  },
  {
    "title": "Gram-positive versus Gram-negative cell envelopes",
    "headers": [
      "Feature",
      "Typical Gram-positive",
      "Typical Gram-negative",
      "Exam distinction"
    ],
    "rows": [
      [
        "Membranes",
        "One cytoplasmic membrane lies beneath the thick cell wall.",
        "An inner cytoplasmic membrane and an outer membrane enclose the periplasm.",
        "Both have peptidoglycan outside the cytoplasmic membrane; only the typical Gram-negative envelope has an outer membrane."
      ],
      [
        "Peptidoglycan",
        "Multiple layers of peptidoglycan form a thick wall outside the membrane.",
        "A thin peptidoglycan layer lies within the periplasm, beneath the outer membrane.",
        "The wall material is the same in both. Its relative thickness and position distinguish the typical envelopes."
      ],
      [
        "Teichoic acids",
        "Wall teichoic acids attach to peptidoglycan; lipoteichoic acids carry a membrane lipid anchor.",
        "These two classes are not typical components of the Gram-negative envelope.",
        "The name identifies the attachment: wall teichoic acid to the wall, lipoteichoic acid to membrane lipid."
      ],
      [
        "Lipopolysaccharide (LPS)",
        "There is no LPS-bearing outer membrane in the typical envelope.",
        "LPS occupies much of the outer leaflet of the outer membrane; lipid A anchors it.",
        "Lipid A is the endotoxin-active part of LPS. O antigen is the outward-facing polysaccharide, not the membrane anchor."
      ],
      [
        "Porins",
        "A typical single-membrane envelope lacks classical outer-membrane porins.",
        "Porins in the outer membrane allow selected small solutes to diffuse across it.",
        "Porins are selective channels, not pumps. Selectivity depends on properties such as solute size and charge."
      ],
      [
        "Periplasm",
        "A narrow region may lie outside the cytoplasmic membrane beneath the wall; no outer membrane encloses it.",
        "The region between the two membranes contains peptidoglycan and soluble proteins.",
        "Look for the two membrane boundaries rather than assuming that Gram-positive cells have no extracytoplasmic space."
      ],
      [
        "Gram reaction",
        "The cells retain the crystal violet–iodine complex and appear purple.",
        "The cells lose the primary dye complex during differentiation and appear pink with the counterstain.",
        "Pink does not mean absence of peptidoglycan; the two envelope arrangements differ in dye retention."
      ],
      [
        "Lysozyme access",
        "Peptidoglycan is generally more directly exposed because there is no outer membrane.",
        "The outer membrane can limit physical access to the underlying peptidoglycan.",
        "Both walls contain lysozyme’s target bond. Access to that target is a separate question."
      ],
      [
        "Exceptions",
        "These features describe the usual Gram-positive pattern, not every member of a lineage.",
        "These features describe the usual Gram-negative pattern, not every two-membrane bacterium.",
        "A staining reaction is not a phylogenetic classification. Wall-less and acid-fast organisms need separate interpretation."
      ]
    ],
    "takeaway": "Work outward from the cytoplasmic membrane. A thick external wall contrasts with thin periplasmic peptidoglycan protected by a second, outer membrane.",
    "reading": [
      [
        "Prokaryotic cell envelopes and Gram reaction",
        "https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells"
      ],
      [
        "Bacterial membranes and cell walls",
        "https://openstax.org/books/biology-2e/pages/22-2-structure-of-prokaryotes-bacteria-and-archaea"
      ]
    ]
  },
  {
    "title": "Cell wall composition across domains and kingdoms",
    "headers": [
      "Group",
      "Structural material",
      "Bond / architecture",
      "Exam clue"
    ],
    "rows": [
      [
        "Bacteria",
        "Most bacterial walls contain peptidoglycan, also called murein.",
        "Alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) form β(1→4) chains; short peptides cross-link those chains.",
        "NAM plus peptide cross-links distinguishes peptidoglycan from chitin, which also contains NAG."
      ],
      [
        "Some methanogenic archaea",
        "Some methanogens have pseudomurein instead of peptidoglycan.",
        "NAG alternates with N-acetyltalosaminuronic acid through β(1→3) links. Cross-linking peptides use L-amino acids.",
        "Pseudomurein replaces NAM and differs in glycosidic linkage. It is not a universal archaeal wall material."
      ],
      [
        "Other archaea",
        "Many have protein or glycoprotein surface layers; some have other coverings or no rigid wall.",
        "An S-layer is a regularly arranged, two-dimensional lattice on the cell surface.",
        "An S-layer is not peptidoglycan and is not exclusive to archaea. Do not infer wall chemistry from the domain alone."
      ],
      [
        "Fungi",
        "Fungal walls commonly contain chitin, β-glucans and wall proteins, in proportions that vary.",
        "Chitin contains β(1→4)-linked NAG. Fungal glucans often have β(1→3) backbones with β(1→6) branches.",
        "Chitin is a NAG polymer without NAM. β-glucans are glucose polymers, not a second name for chitin."
      ],
      [
        "Plants",
        "Primary walls contain cellulose, hemicelluloses and pectins. Many secondary walls also contain lignin.",
        "Chains of β(1→4)-linked glucose pack into cellulose microfibrils embedded in the surrounding wall matrix.",
        "Cellulose and chitin share the β(1→4) linkage pattern but have different monomers: glucose versus NAG."
      ],
      [
        "Oomycetes",
        "Cellulose and β-glucans are common, although the wall composition varies.",
        "Cellulose microfibrils and glucans can contribute to a composite wall; the exact proportions differ by lineage.",
        "A filamentous, fungus-like body does not imply a true fungal lineage or a chitin-rich wall."
      ],
      [
        "Diatoms",
        "The protective frustule contains biologically deposited silica associated with organic material.",
        "Two overlapping silica valves, joined by girdle bands, form the characteristic mineralized covering.",
        "A silica shell is a mineralized covering, not a peptidoglycan or cellulose wall."
      ],
      [
        "Animals",
        "Animal cells lack a rigid cell wall; many are supported by extracellular matrix.",
        "Collagen and other matrix components lie outside the plasma membrane and are organized at the tissue level.",
        "Extracellular material is not automatically a cell wall. Collagen-rich matrix supports tissue without enclosing individual cells in walls."
      ]
    ],
    "takeaway": "Identify the scaffold first: peptide-linked peptidoglycan, a protein S-layer, a polymer-based eukaryotic wall, mineral silica, or extracellular matrix without a rigid cell wall.",
    "reading": [
      [
        "Prokaryotic wall structures and peptidoglycan",
        "https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells"
      ],
      [
        "Archaeal envelope diversity and S-layers (Klingl)",
        "https://doi.org/10.3389/fmicb.2014.00624"
      ],
      [
        "Eukaryotic walls and extracellular matrix",
        "https://openstax.org/books/microbiology/pages/3-4-unique-characteristics-of-eukaryotic-cells"
      ],
      [
        "Fungal cell wall architecture",
        "https://openstax.org/books/biology-2e/pages/24-1-characteristics-of-fungi"
      ]
    ]
  },
  {
    "title": "Peptidoglycan chemistry and cross-linking",
    "headers": [
      "Component or reaction",
      "Molecular detail",
      "Consequence",
      "Exam distinction"
    ],
    "rows": [
      [
        "Glycan backbone",
        "N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) alternate along each chain.",
        "β(1→4) bonds join adjacent sugars into long glycan strands.",
        "The backbone consists of carbohydrates linked by glycosidic bonds, not peptides linked by amide bonds."
      ],
      [
        "Peptide attachment",
        "Each stem attaches through the lactyl side group of a NAM residue.",
        "The lactyl group provides a point of attachment between the backbone and each peptide stem.",
        "In the standard repeating unit, NAM carries the stem; its neighboring NAG does not."
      ],
      [
        "Typical stem",
        "A common precursor runs L-Ala, D-Glu, meso-DAP or L-Lys, then D-Ala–D-Ala.",
        "Position 3 differs among wall types, and several residues have D stereochemistry.",
        "The precursor is a pentapeptide. Mature stems may be shorter after wall assembly."
      ],
      [
        "Direct 4→3 cross-link",
        "A donor D-Ala at position 4 can link directly to meso-DAP at position 3 on a neighboring stem.",
        "The covalent bond ties adjacent glycan strands together through their attached peptides.",
        "The numbers refer to amino-acid positions within separate stems, not to carbon positions within the sugars."
      ],
      [
        "Interpeptide bridge",
        "Some walls place a short peptide bridge between the donor and acceptor stems.",
        "A pentaglycine bridge is a well-known example attached through the acceptor’s L-Lys side chain.",
        "A bridge gives an indirect connection. Not all Gram-positive walls use the same bridge, and some use none."
      ],
      [
        "D,D-transpeptidation",
        "A D,D-transpeptidase can link donor position 4 to acceptor position 3 after removing terminal D-Ala at position 5.",
        "The finished cross-link retains the fourth donor residue, not the fifth.",
        "Transpeptidation forms the interstem peptide bond. Glycan polymerization extends the carbohydrate backbone instead."
      ],
      [
        "L,D-transpeptidation",
        "Some bacteria also use L,D-transpeptidases to make 3→3 cross-links between stems.",
        "A 3→3 link connects third residues rather than using the fourth donor residue.",
        "Both pathways link peptide stems; compare which donor position participates before choosing an answer."
      ],
      [
        "Lysozyme",
        "Lysozyme hydrolyzes a β(1→4) bond in the peptidoglycan sugar backbone between NAM and NAG.",
        "Breaking glycan strands reduces the continuity and mechanical integrity of the wall.",
        "Lysozyme targets a glycosidic bond; it does not directly cut the peptide cross-links."
      ],
      [
        "Autolysins",
        "Bacterial wall hydrolases cleave selected glycan or peptide bonds, depending on enzyme specificity.",
        "Controlled cleavage permits wall remodeling during elongation, division and separation of daughter cells.",
        "Wall growth needs both synthesis and regulated cleavage. Autolysins are not the enzymes that form new cross-links."
      ]
    ],
    "pyq": [
      [
        "December 2019 · Part B · Q25",
        "Wall elongation requires insertion of new peptidoglycan and controlled cleavage of old crosslinks.",
        "csir-2019-december-main"
      ]
    ],
    "takeaway": "Follow the bond. Glycosyltransferases extend the glycan backbone, transpeptidases join peptide stems, and wall hydrolases cleave specific existing bonds.",
    "reading": [
      [
        "Peptidoglycan structure and cell-wall components",
        "https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells"
      ],
      [
        "Gram-positive wall architecture and peptide bridges (NMR review)",
        "https://pubmed.ncbi.nlm.nih.gov/24915020/"
      ]
    ]
  },
  {
    "title": "Peptidoglycan biosynthesis and antibiotic targets",
    "headers": [
      "Step / location",
      "Component or target",
      "Product / function",
      "Exam distinction"
    ],
    "rows": [
      [
        "Cytoplasmic sugar preparation",
        "Cytoplasmic enzymes build activated sugar precursors before wall assembly.",
        "The precursor sugars supply the NAG and NAM units that alternate in the mature glycan chain.",
        "Soluble precursor production happens inside the cell even though the finished wall lies outside the membrane."
      ],
      [
        "Cytoplasmic stem assembly",
        "A short peptide stem is built on the activated NAM precursor.",
        "The sugar-peptide building block provides both wall carbohydrate and a future cross-linking site.",
        "The peptide belongs to NAM. NAG contributes to the carbohydrate backbone but does not carry the usual stem."
      ],
      [
        "Attachment to a lipid carrier",
        "At the cytoplasmic face, the NAM-peptide unit becomes attached to a membrane lipid carrier.",
        "This first lipid-linked intermediate is called Lipid I.",
        "The name describes a precursor carried by a membrane lipid, not a new lipid-made layer of cell wall."
      ],
      [
        "Formation of Lipid II",
        "The second sugar, NAG, is added to the carrier-linked NAM-peptide intermediate.",
        "Lipid II contains a disaccharide with a peptide stem attached to a lipid carrier.",
        "Lipid I carries NAM-peptide; Lipid II additionally carries NAG. Both still use the carrier."
      ],
      [
        "Across the plasma membrane",
        "A membrane transporter exposes the head group of Lipid II to the outer face.",
        "The glycan-peptide building block becomes accessible to wall-assembly enzymes on that side.",
        "This is movement between membrane leaflets, not secretion in a membrane-bound vesicle."
      ],
      [
        "Glycan polymerization",
        "Glycan-polymerizing enzymes incorporate the disaccharide units into carbohydrate strands.",
        "The growing chain extends through glycosidic linkages between its sugars.",
        "Extending one glycan chain is not the same reaction as connecting peptide stems on two chains."
      ],
      [
        "Peptide cross-linking",
        "Transpeptidases join peptide stems on neighboring glycan strands.",
        "The peptide connections stabilize the growing wall as a mesh.",
        "β-lactams act on susceptible penicillin-binding transpeptidases; they do not directly sever glycan strands."
      ],
      [
        "Glycopeptide target",
        "Vancomycin binds a peptide motif on susceptible wall precursors.",
        "Binding obstructs the normal incorporation of accessible building blocks into the wall.",
        "This is substrate binding rather than direct inactivation of a penicillin-binding enzyme."
      ],
      [
        "Lipid carrier reuse",
        "Once the building block is transferred, the membrane carrier returns to a usable form.",
        "Carrier reuse sustains delivery of successive wall precursors.",
        "Bacitracin interferes with carrier recycling, not with direct linking of peptide stems."
      ],
      [
        "Wall remodeling",
        "Controlled wall hydrolases cut selected bonds in the existing mesh.",
        "Localized remodeling allows expansion and division while preserving overall wall structure.",
        "Hydrolysis and synthesis are coordinated. A hydrolase cleaves a bond; it does not build a new cross-link."
      ],
      [
        "Overall sequence",
        "Soluble precursors form inside, carrier-linked units cross the membrane, and polymer assembly follows outside.",
        "The order separates precursor production, membrane transfer, and formation of the finished wall.",
        "For drug questions, ask whether the target is a precursor, a carrier, or an enzyme that assembles wall."
      ]
    ],
    "pyq": [
      [
        "December 2019 · Part B · Q25",
        "Wall expansion requires new polymer synthesis plus coordinated hydrolysis of existing wall.",
        "csir-2019-december-main"
      ]
    ],
    "takeaway": "Map the target to the stage and side of the membrane first. Then distinguish adding sugars, joining peptide stems, and reusing the carrier.",
    "reading": [
      [
        "Peptidoglycan precursor transfer and polymerization: overview (PubMed)",
        "https://pubmed.ncbi.nlm.nih.gov/35274942/"
      ],
      [
        "Cell-wall synthesis inhibitors: broad mechanisms",
        "https://openstax.org/books/microbiology/pages/14-3-mechanisms-of-antibacterial-drugs"
      ]
    ]
  },
  {
    "title": "LPS, teichoic acids, porins and mycolic acids",
    "headers": [
      "Structure",
      "Typical location",
      "Function / composition",
      "Exam distinction"
    ],
    "rows": [
      [
        "Lipid A",
        "Lipid A is embedded in the outer leaflet of the Gram-negative outer membrane.",
        "Its lipid chains anchor lipopolysaccharide (LPS), leaving the attached sugars facing outward.",
        "Lipid A is the membrane anchor. The distal O antigen is a carbohydrate extension, not another membrane lipid."
      ],
      [
        "LPS core",
        "The core oligosaccharide sits between the lipid anchor and the distal O antigen.",
        "Its relatively short sugar segment connects lipid A to the extended polysaccharide when that extension is present.",
        "The core is distinct from the repeating O antigen; a short LPS structure can still include both lipid A and core."
      ],
      [
        "O antigen",
        "When present, it extends outwards from the LPS core at the cell surface.",
        "It consists of repeating sugar units and forms the outermost portion of a full-length LPS molecule.",
        "Do not assume every LPS has O antigen. Shorter forms lack the extended repeat chain."
      ],
      [
        "Porins",
        "Classical Gram-negative porins span the outer membrane rather than the peptidoglycan layer.",
        "Many porins are barrel-shaped proteins with an aqueous path for selected small solutes.",
        "A porin is a transport channel, not the molecule that tethers the outer membrane to the wall."
      ],
      [
        "Outer membrane anchoring",
        "Some Gram-negative envelopes contain lipoprotein tethers between the outer membrane and peptidoglycan.",
        "A tether physically couples these layers without forming an outward-facing sugar extension or a channel.",
        "Braun lipoprotein is one example, not a universal component of every Gram-negative bacterium."
      ],
      [
        "Wall teichoic acid",
        "In typical Gram-positive walls, this polymer is attached to peptidoglycan.",
        "A phosphate-rich polymer projects through the wall and contributes to its surface chemistry.",
        "Its attachment is to the wall itself. The membrane-lipid anchor belongs to lipoteichoic acid."
      ],
      [
        "Lipoteichoic acid",
        "Its lipid anchor lies in the cytoplasmic membrane of many Gram-positive bacteria.",
        "The attached phosphate-rich polymer extends from the membrane toward the wall exterior.",
        "The word lipid in the name does not make it LPS; the two molecules have different architectures."
      ],
      [
        "Mycolic acids",
        "Mycolic acids contribute to the outer mycomembrane of typical mycobacterial envelopes.",
        "These very long-chain fatty acids form a lipid-rich exterior associated with the underlying wall core.",
        "An acid-fast envelope has a mycolate-rich outer layer, not the conventional LPS-bearing outer membrane."
      ],
      [
        "Arabinogalactan",
        "Arabinogalactan lies between peptidoglycan and the mycolate-rich outer layer.",
        "This carbohydrate polymer links the peptidoglycan layer to part of the outer lipid-rich structure.",
        "Arabinogalactan is a wall polymer, whereas mycolic acids are lipids. Their positions and chemistry are distinct."
      ]
    ],
    "takeaway": "Identify the role before the name: lipid A anchors LPS, a porin forms a channel, teichoic acids differ in attachment, and arabinogalactan connects wall to mycolates.",
    "reading": [
      [
        "LPS and wall teichoic acids: structural overview",
        "https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells"
      ],
      [
        "Mycolic acid and arabinogalactan: envelope architecture (PubMed)",
        "https://pubmed.ncbi.nlm.nih.gov/31267927/"
      ]
    ]
  },
  {
    "title": "Capsules, slime layers, S-layers and biofilms",
    "headers": [
      "Structure",
      "Composition / organization",
      "Function",
      "Exam distinction"
    ],
    "rows": [
      [
        "Capsule",
        "A capsule is an organized extracellular layer closely associated with an individual cell. Many contain polysaccharides, but composition varies.",
        "It creates a distinct interface between the cell envelope and the surroundings.",
        "Look for an organized, well-defined coating around one cell; a capsule is not necessarily a sugar-only structure."
      ],
      [
        "Slime layer",
        "A slime layer is a diffuse extracellular coating whose material is less firmly associated with the cell.",
        "The loose material forms a less sharply bounded interface with the surrounding environment.",
        "Capsules and slime layers can both be glycocalyces. Their degree of organization and attachment distinguishes them."
      ],
      [
        "S-layer",
        "An S-layer is a regularly ordered lattice of protein or glycoprotein subunits on the surface.",
        "The repeated subunits form a distinct, organized outer envelope layer.",
        "A periodic S-layer is not an amorphous glycocalyx. In many archaea it is a major structural surface covering."
      ],
      [
        "Biofilm matrix",
        "A microbial community can be embedded in extracellular matrix containing polysaccharides, proteins and extracellular DNA.",
        "The shared matrix occupies spaces between cells and provides community-scale structural support.",
        "A capsule surrounds an individual cell; biofilm matrix is shared across a community and can contain several cell types."
      ],
      [
        "Fimbriae and pili",
        "Fimbriae and pili are individual protein filaments projecting from the cell surface.",
        "Some of these surface appendages participate in physical attachment; their functions vary by type.",
        "Filaments are discrete appendages. They are not a continuous surface coat, a lattice sheet, or an extracellular matrix."
      ],
      [
        "Interpreting a surface halo",
        "An image can show a lighter zone surrounding a cell with a clear boundary.",
        "The halo marks a difference in visual contrast between the cell and its surroundings.",
        "A halo alone does not identify the chemical material or prove that the boundary is a membrane."
      ],
      [
        "Scale of organization",
        "A capsule and an S-layer represent individual-cell coverings; biofilm matrix surrounds groups of cells.",
        "Single-cell layers and shared matrix can coexist without being the same structure.",
        "First identify whether the feature surrounds one cell or spans many. Then distinguish a regular lattice from a diffuse polymer layer."
      ]
    ],
    "takeaway": "Sort features by scale and architecture: an organized capsule, diffuse slime, ordered S-layer, discrete filaments, or a shared multi-cell matrix.",
    "reading": [
      [
        "Glycocalyces and S-layers: general structures",
        "https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells"
      ],
      [
        "S-layers and archaeal envelope diversity",
        "https://doi.org/10.3389/fmicb.2014.00624"
      ]
    ]
  },
  {
    "title": "Primary and secondary plant cell walls",
    "headers": [
      "Component / region",
      "Composition",
      "Role and location",
      "Exam distinction"
    ],
    "rows": [
      [
        "Middle lamella",
        "It is rich in pectic polysaccharides, which can form ionic associations with calcium.",
        "It lies between the adjacent primary walls and helps neighboring cells adhere.",
        "The middle lamella is the shared interface between the walls, not a membrane enclosing either cell."
      ],
      [
        "Primary wall",
        "Cellulose microfibrils are embedded in a hydrated matrix of hemicelluloses, pectins and wall proteins.",
        "The primary wall forms as a cell grows and can extend without losing its structural role.",
        "An extending cell need not lose its wall. The primary wall combines mechanical support with extensibility."
      ],
      [
        "Secondary wall",
        "It often contains abundant cellulose and hemicelluloses; many, but not all, secondary walls are lignified.",
        "It is deposited on the inner side of the primary wall, generally as expansion slows or ceases.",
        "Inward means nearer the plasma membrane, not between two cells. A secondary wall adds layers; it does not replace the primary wall."
      ],
      [
        "Cellulose",
        "Chains of β(1→4)-linked glucose associate into load-bearing microfibrils.",
        "The microfibrils reinforce both primary and many secondary walls and resist tensile stress.",
        "Cellulose and starch both contain glucose, but starch has α linkages rather than cellulose’s β(1→4) linkage."
      ],
      [
        "Hemicelluloses",
        "These include xylans, xyloglucans, mannans and other polysaccharides, depending on wall type.",
        "They interact with the cellulose-rich framework and contribute to matrix mechanical properties.",
        "Hemicellulose is a family of wall polysaccharides, not one polymer with a universal monomer or function."
      ],
      [
        "Pectins",
        "Pectins are rich in galacturonic acid and include homogalacturonan and rhamnogalacturonans.",
        "Their hydrated matrix contributes to porosity and adhesion, especially in primary walls and the middle lamella.",
        "Calcium can bridge suitable homogalacturonan regions; borate cross-links rhamnogalacturonan II (RG-II). These examples are not interchangeable."
      ],
      [
        "Lignin",
        "Lignin is a phenolic polymer rather than a polysaccharide.",
        "It reinforces many secondary walls and contributes to the stiffness of water-conducting or supporting tissues.",
        "Lignification is not universal across secondary walls. Do not confuse phenolic reinforcement with cellulose microfibrils."
      ],
      [
        "Expansins",
        "Expansins are wall-loosening proteins associated with extensible primary walls.",
        "They can increase wall creep, or gradual extension under load, in an appropriate wall environment.",
        "Wall loosening need not mean direct hydrolysis of polysaccharides. Expansins are not cellulose-degrading enzymes."
      ],
      [
        "Cortical microtubules",
        "These cytoskeletal polymers lie on the cytoplasmic side near the plasma membrane.",
        "They can influence the paths of cellulose synthase complexes and thereby the direction of new microfibrils.",
        "Microtubules do not become cellulose. They help relate wall architecture to direction-dependent growth."
      ],
      [
        "Plasmodesmata",
        "Plasmodesmata are membrane-lined channels through walls separating neighboring plant cells.",
        "They provide routes for movement through the symplast, the interconnected cytoplasm of plant tissue.",
        "The wall itself is not a cytoplasmic continuum. The connection is through discrete channels traversing it."
      ]
    ],
    "pyq": [
      [
        "June 2020 · Shift 1 · Part B · Q43",
        "Boron associates with wall polysaccharides; a structural example is an RG-II borate cross-link.",
        "csir-2020-june-shift-1"
      ],
      [
        "December 2023 · Shift 1 · Part B · Q54",
        "Collenchyma is living support tissue with unevenly thickened, relatively flexible primary walls.",
        "csir-2023-december-shift-1"
      ]
    ],
    "takeaway": "Follow the layers from the shared middle lamella toward each cell: primary wall, then any secondary wall, then the plasma membrane. Composition helps explain why the layers have different mechanical roles.",
    "reading": [
      [
        "Plant primary-wall composition and structural roles",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC7256069/"
      ],
      [
        "Comparative cell walls and the middle lamella",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12223506/"
      ]
    ]
  },
  {
    "title": "Protoplasts, spheroplasts, L-forms and wall-less cells",
    "headers": [
      "State or feature",
      "What remains",
      "Expected behavior",
      "Exam distinction"
    ],
    "rows": [
      [
        "Bacterial protoplast",
        "The cytoplasmic membrane and cellular contents remain, but there is essentially no rigid cell wall.",
        "Without the original mechanical support, shape depends much more on the membrane and its surroundings.",
        "Protoplast refers to nearly complete wall absence, not merely a rounded cell or a less prominent wall."
      ],
      [
        "Spheroplast",
        "A rounded, wall-deficient cell may retain some wall material or other outer-envelope structures.",
        "The usual rigid shape is reduced, but the retained envelope distinguishes this state from complete wall loss.",
        "Spheroplast and protoplast are not exact synonyms; check what envelope structures still remain."
      ],
      [
        "L-form",
        "An L-form is a wall-deficient state of a normally walled bacterial lineage.",
        "Some L-forms can proliferate without a normal rigid wall. Reversion to a walled state varies.",
        "The defining distinction is a wall-deficient bacterial state with capacity for proliferation, not just the appearance of one cell."
      ],
      [
        "Naturally wall-less bacteria",
        "Naturally wall-less bacteria, including mycoplasmas, retain a cytoplasmic membrane but lack peptidoglycan walls.",
        "Without a rigid wall they can show variable shapes, rather than one shape constrained by the wall.",
        "Natural wall absence is a property of the lineage, not a derived L-form or an isolated protoplast."
      ],
      [
        "Plant protoplast",
        "The plasma membrane encloses plant cellular material, including the vacuole and cytoplasm, but no cell wall surrounds it.",
        "Without a rigid outer wall the cell body is often rounded in schematic views.",
        "A wall-free plant protoplast is different from a shrunken cell body still enclosed by its original wall."
      ],
      [
        "Plasmolysis",
        "The plant cell wall remains while the membrane-bound contents shrink away from it.",
        "Net water loss reduces cell volume and separates much of the plasma membrane from the rigid outline.",
        "Look for an intact outer wall plus an inward membrane boundary. The gap does not mean the cell wall was lost."
      ],
      [
        "Deplasmolysis",
        "The retained wall surrounds a previously retracted protoplast that can expand again.",
        "If there is net water uptake and the cell remains viable, its membrane-bound contents can approach the wall again.",
        "Reversal changes the volume of the protoplast, not whether the wall is present."
      ],
      [
        "Mechanical support",
        "A rigid wall constrains expansion; a wall-free cell lacks that external load-bearing boundary.",
        "Water entry can increase volume. A walled plant cell can develop turgor as the wall resists further expansion.",
        "Roundness or swelling alone does not identify a cell state. Check both the outer wall and the inner membrane boundary."
      ],
      [
        "Reading a comparison image",
        "A cell’s outline can represent a rigid wall, a plasma membrane, or a residual envelope layer.",
        "Where both boundaries are visible, their relative positions distinguish structural loss from simple volume change.",
        "Do not equate a pale gap with wall loss or a spherical outline with complete loss of the envelope."
      ]
    ],
    "pyq": [
      [
        "December 2024 · Shift 1 · Part C · Q110",
        "A retracted plant protoplast can remain locally attached to its intact wall.",
        "csir-2024-december-shift-1"
      ]
    ],
    "takeaway": "Read boundaries before shape. Plasmolysis leaves the wall intact; a protoplast lacks a rigid wall; a spheroplast retains part of its outer envelope; an L-form describes a wall-deficient state of a normally walled bacterium.",
    "reading": [
      [
        "Osmosis, turgor and plasmolysis",
        "https://openstax.org/books/biology-2e/pages/5-2-passive-transport"
      ],
      [
        "Bacterial L-forms: definitions and morphology (PubMed)",
        "https://pubmed.ncbi.nlm.nih.gov/19426852/"
      ]
    ]
  }
];
