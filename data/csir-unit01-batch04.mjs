// Original comparison tables. Approximate angles and gas-phase energetic values are labelled.
export const atomicBatch04 = [
  {
    "title": "Molecular geometry and bond angles (VSEPR)",
    "headers": [
      "Notation",
      "Electron-domain geometry",
      "Molecular geometry",
      "Bond angles",
      "Example"
    ],
    "rows": [
      [
        "AX₂",
        "Linear",
        "Linear",
        "180°",
        "CO₂"
      ],
      [
        "AX₃",
        "Trigonal planar",
        "Trigonal planar",
        "120° (ideal)",
        "BF₃; CO₃²⁻"
      ],
      [
        "AX₂E",
        "Trigonal planar",
        "Bent",
        "Typically <120°",
        "SO₂"
      ],
      [
        "AX₄",
        "Tetrahedral",
        "Tetrahedral",
        "109.47° (ideal)",
        "CH₄; NH₄⁺"
      ],
      [
        "AX₃E",
        "Tetrahedral",
        "Trigonal pyramidal",
        "≈107°",
        "NH₃"
      ],
      [
        "AX₂E₂",
        "Tetrahedral",
        "Bent",
        "≈104.5°",
        "H₂O"
      ],
      [
        "AX₅",
        "Trigonal bipyramidal",
        "Trigonal bipyramidal",
        "90°, 120°, 180° (ideal)",
        "PF₅"
      ],
      [
        "AX₄E",
        "Trigonal bipyramidal",
        "Seesaw",
        "Distorted from ideal angles",
        "SF₄"
      ],
      [
        "AX₃E₂",
        "Trigonal bipyramidal",
        "T-shaped",
        "Approximately 90°, 180°",
        "ClF₃"
      ],
      [
        "AX₂E₃",
        "Trigonal bipyramidal",
        "Linear",
        "180°",
        "XeF₂"
      ],
      [
        "AX₆",
        "Octahedral",
        "Octahedral",
        "90°, 180° (ideal)",
        "SF₆"
      ],
      [
        "AX₅E",
        "Octahedral",
        "Square pyramidal",
        "Approximately 90°, 180°",
        "BrF₅"
      ],
      [
        "AX₄E₂",
        "Octahedral",
        "Square planar",
        "90°, 180° (ideal)",
        "XeF₄"
      ]
    ]
  },
  {
    "title": "Electronegativity, electron affinity and ionisation energy",
    "headers": [
      "Property",
      "Electronegativity",
      "Electron affinity (EA)",
      "First ionisation energy (IE₁)"
    ],
    "rows": [
      [
        "Definition",
        "Relative attraction of a bonded atom for electrons",
        "Energy released upon electron attachment to an isolated gaseous atom (positive-release convention)",
        "Minimum energy to remove an electron from a gaseous ground-state neutral atom"
      ],
      [
        "Process",
        "Bond electron distribution",
        "X(g) + e⁻ → X⁻(g)",
        "X(g) → X⁺(g) + e⁻"
      ],
      [
        "Common units",
        "Dimensionless (Pauling scale)",
        "kJ/mol or eV",
        "kJ/mol or eV"
      ],
      [
        "Sign convention",
        "Scale-dependent value",
        "Positive for energetically favourable attachment; attachment energy change has opposite sign",
        "Positive for ground-state neutral atoms"
      ],
      [
        "Across a period",
        "Generally increases",
        "Often becomes more positive; many exceptions",
        "Generally increases; subshell and pairing exceptions"
      ],
      [
        "Down a group",
        "Generally decreases",
        "Irregular; often decreases",
        "Generally decreases"
      ],
      [
        "Fluorine vs chlorine",
        "F 3.98 > Cl 3.16 (Pauling)",
        "Cl ≈349 > F ≈328 kJ/mol",
        "F ≈1681 > Cl ≈1251 kJ/mol"
      ],
      [
        "Nitrogen vs oxygen",
        "O 3.44 > N 3.04 (Pauling)",
        "O ≈141 kJ/mol; attachment to N is unfavourable",
        "N ≈1402 > O ≈1314 kJ/mol; 2p³ versus 2p⁴"
      ],
      [
        "Biochemical interpretation",
        "Helps explain polar bonds and charge distribution",
        "Gas-phase attachment; not aqueous reduction potential",
        "Gas-phase removal; not aqueous oxidation potential"
      ]
    ]
  },
  {
    "title": "Biologically important elements and their functions",
    "headers": [
      "Element",
      "Biological form",
      "Function",
      "Molecular example"
    ],
    "rows": [
      [
        "C — carbon",
        "Covalent carbon skeletons",
        "Framework of organic biomolecules",
        "Glucose; amino acids"
      ],
      [
        "H — hydrogen",
        "C–H, O–H, H⁺",
        "Structure; acid–base equilibria; proton gradients",
        "Proton-driven ATP synthase"
      ],
      [
        "O — oxygen",
        "H₂O, carbonyls, O₂",
        "Solvent chemistry; terminal acceptor in aerobic respiration",
        "Cytochrome c oxidase"
      ],
      [
        "N — nitrogen",
        "Amino, amide and base groups",
        "Protein and nucleic acid structure",
        "Glutamine; adenine"
      ],
      [
        "P — phosphorus",
        "Phosphate esters and phosphoanhydrides",
        "Genetic backbone; phosphoryl transfer; membranes",
        "DNA; ATP; phospholipids"
      ],
      [
        "S — sulfur",
        "Thiols, thioethers, disulfides, Fe–S clusters",
        "Redox reactions; folding; electron transfer",
        "Cysteine; methionine; ferredoxin"
      ],
      [
        "Na — sodium",
        "Na⁺",
        "Extracellular fluid balance and coupled transport in animals",
        "Na⁺/glucose cotransporter"
      ],
      [
        "K — potassium",
        "K⁺",
        "Major intracellular cation in animal cells; membrane potential",
        "K⁺ channels"
      ],
      [
        "Ca — calcium",
        "Ca²⁺; calcium phosphate",
        "Second messenger; contraction; mineralised tissue",
        "Calmodulin; hydroxyapatite"
      ],
      [
        "Mg — magnesium",
        "Mg²⁺; Mg–ATP",
        "Phosphate coordination; enzyme catalysis; RNA stabilisation",
        "DNA polymerases; chlorophyll"
      ],
      [
        "Cl — chlorine",
        "Cl⁻",
        "Fluid and charge balance; electrical signalling",
        "GABA_A receptor channel"
      ],
      [
        "Fe — iron",
        "Heme; Fe–S centres; nonheme iron",
        "Oxygen binding; catalysis and electron transfer",
        "Hemoglobin; respiratory complexes"
      ],
      [
        "Zn — zinc",
        "Protein-bound Zn²⁺",
        "Lewis-acid catalysis; structural stabilisation",
        "Carbonic anhydrase; zinc fingers"
      ],
      [
        "Cu — copper",
        "Protein-bound Cu⁺/Cu²⁺",
        "Redox catalysis",
        "Cytochrome c oxidase; Cu/Zn SOD"
      ],
      [
        "Mn — manganese",
        "Protein-bound manganese",
        "Oxidation chemistry and catalysis",
        "Photosystem II oxygen-evolving complex; MnSOD"
      ],
      [
        "Mo — molybdenum",
        "Molybdenum cofactor; FeMo cofactor",
        "Redox catalysis; nitrogen fixation in many diazotrophs",
        "Xanthine oxidoreductase; Mo nitrogenase"
      ],
      [
        "Co — cobalt",
        "Cobalamin",
        "Methyl transfer and radical rearrangement",
        "Methionine synthase; methylmalonyl-CoA mutase"
      ],
      [
        "Se — selenium",
        "Selenocysteine",
        "Redox catalysis",
        "Glutathione peroxidases; thioredoxin reductases"
      ],
      [
        "I — iodine",
        "Iodinated tyrosine derivatives",
        "Thyroid hormone synthesis in vertebrates",
        "T₃ and T₄"
      ]
    ]
  }
];
