// Original BioSins textbook-style comparison tables. Node formulas refer to hydrogen-like orbitals.
export const atomicBatch03 = [
  {
    "title": "Properties of s, p, d and f orbitals",
    "headers": [
      "Property",
      "s",
      "p",
      "d",
      "f"
    ],
    "rows": [
      [
        "Orbital angular momentum quantum number (ℓ)",
        "0",
        "1",
        "2",
        "3"
      ],
      [
        "First possible principal quantum number (n)",
        "1",
        "2",
        "3",
        "4"
      ],
      [
        "Allowed magnetic quantum numbers (mℓ)",
        "0",
        "−1, 0, +1",
        "−2 to +2",
        "−3 to +3"
      ],
      [
        "Spatial orbitals per subshell (2ℓ + 1)",
        "1",
        "3",
        "5",
        "7"
      ],
      [
        "Maximum electrons per subshell [2(2ℓ + 1)]",
        "2",
        "6",
        "10",
        "14"
      ],
      [
        "Representative real orbital shapes",
        "Spherical",
        "Two lobes with a nodal plane",
        "Often four lobes; dᶻ² has two lobes and a torus",
        "More complex, multilobed"
      ],
      [
        "Angular nodes (ℓ)",
        "0",
        "1",
        "2",
        "3"
      ],
      [
        "Radial nodes (n − ℓ − 1)",
        "n − 1",
        "n − 2",
        "n − 3",
        "n − 4"
      ],
      [
        "Total nodes (hydrogen-like orbitals)",
        "n − 1",
        "n − 1",
        "n − 1",
        "n − 1"
      ],
      [
        "Lowest member; radial nodes",
        "1s; 0",
        "2p; 0",
        "3d; 0",
        "4f; 0"
      ],
      [
        "Penetration towards nucleus (same n, typical many-electron atom)",
        "Greatest",
        "Less than s",
        "Less than p",
        "Least"
      ],
      [
        "Representative chemical role",
        "H 1s bonding",
        "C, N, O valence bonding and π systems",
        "Fe, Zn and other transition-metal chemistry",
        "Lanthanide electronic structure and specialised probes"
      ],
      [
        "Parity under inversion about nucleus",
        "Even",
        "Odd",
        "Even",
        "Odd"
      ]
    ]
  },
  {
    "title": "Aufbau principle, Pauli exclusion principle and Hund’s rule",
    "headers": [
      "Property",
      "Aufbau principle",
      "Pauli exclusion principle",
      "Hund’s first rule"
    ],
    "rows": [
      [
        "Scope",
        "Ground-state electron configurations",
        "All electron states",
        "Ground term of a configuration with degenerate orbitals"
      ],
      [
        "Statement",
        "Occupy the lowest available energy orbitals first in the usual orbital model",
        "No two electrons in an atom have identical sets of all four quantum numbers",
        "For a given configuration, maximise total spin consistent with the Pauli principle"
      ],
      [
        "Orbital-box representation",
        "Fill energetically lower subshells first",
        "At most two electrons per spatial orbital; opposite spin projections",
        "Singly occupy degenerate orbitals with parallel spins before pairing in simple p/d/f examples"
      ],
      [
        "Carbon (1s² 2s² 2p²)",
        "1s and 2s filled before 2p",
        "The two 2s electrons have opposite spin projections",
        "Two 2p orbitals singly occupied"
      ],
      [
        "Nitrogen (1s² 2s² 2p³)",
        "1s², 2s², then 2p³",
        "Each 2p spatial orbital can hold at most two electrons",
        "Three singly occupied 2p orbitals"
      ],
      [
        "Oxygen (1s² 2s² 2p⁴)",
        "Four electrons in the 2p subshell",
        "One 2p orbital contains a pair",
        "Two other 2p orbitals remain singly occupied"
      ],
      [
        "Common energy-order example",
        "4s often fills before 3d in neutral atoms near K and Ca",
        "Does not prescribe which subshell fills first",
        "Does not establish relative energies of 4s and 3d"
      ],
      [
        "Transition-metal example",
        "Cr: [Ar] 3d⁵4s¹; Cu: [Ar] 3d¹⁰4s¹ are exceptions to a simple n+ℓ filling sequence",
        "These configurations still obey exclusion",
        "Five singly occupied 3d orbitals in Cr are consistent with maximum spin"
      ],
      [
        "Biological relevance",
        "Predicts valence electron configurations",
        "Explains occupancy constraints",
        "Helps interpret unpaired electrons and paramagnetism; ligand fields can modify spin states"
      ]
    ]
  },
  {
    "title": "sp, sp² and sp³ hybridisation",
    "headers": [
      "Property",
      "sp",
      "sp²",
      "sp³"
    ],
    "rows": [
      [
        "Orbitals combined on carbon",
        "One s + one p",
        "One s + two p",
        "One s + three p"
      ],
      [
        "Number of hybrid orbitals",
        "2",
        "3",
        "4"
      ],
      [
        "Nominal s character per hybrid",
        "50%",
        "33⅓%",
        "25%"
      ],
      [
        "Nominal p character per hybrid",
        "50%",
        "66⅔%",
        "75%"
      ],
      [
        "Unhybridised p orbitals",
        "2, mutually perpendicular",
        "1",
        "0"
      ],
      [
        "Ideal arrangement of hybrid orbitals",
        "Linear",
        "Trigonal planar",
        "Tetrahedral"
      ],
      [
        "Ideal angle",
        "180°",
        "120°",
        "109.47°"
      ],
      [
        "Typical carbon bonding",
        "Two σ directions; two available π directions",
        "Three σ directions; one available π direction",
        "Four σ directions"
      ],
      [
        "Representative hydrocarbon",
        "Ethynyl carbons in ethyne, HC≡CH",
        "Alkenyl carbons in ethene, H₂C=CH₂",
        "Methane carbon, CH₄"
      ],
      [
        "Representative biological functional group",
        "Alkynyl group in some natural products",
        "Carbonyl carbon of a peptide bond; aromatic carbons",
        "α-carbon of a typical amino acid"
      ],
      [
        "Rotation around representative C–C bond",
        "Triple bond is axially symmetric; not an alkene-type cis/trans restriction",
        "C=C rotation restricted by π overlap",
        "Single σ bond generally permits rotation, subject to steric and energetic barriers"
      ],
      [
        "Relative C–H acidity in comparable hydrocarbons",
        "Highest (terminal alkyne pKa ≈25)",
        "Lower (alkene pKa ≈44)",
        "Lowest (alkane pKa ≈50)"
      ],
      [
        "Protein backbone example",
        "Not typical of ordinary peptide backbone",
        "Carbonyl C; amide N is approximately planar owing to resonance",
        "Most α-carbons"
      ],
      [
        "Model limitation",
        "Idealised valence-bond description",
        "Geometry and hybrid composition can deviate from ideal",
        "Bond angles depend on substituents and lone pairs"
      ]
    ]
  }
];
