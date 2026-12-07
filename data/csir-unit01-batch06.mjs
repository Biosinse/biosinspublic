// Original textbook-style comparisons; checked against IUPAC and organic chemistry references.
export const atomicBatch06 = [
  {
    "title": "Enantiomers and diastereomers",
    "headers": [
      "Property",
      "Enantiomers",
      "Diastereomers"
    ],
    "rows": [
      [
        "Relationship",
        "Nonsuperimposable mirror images",
        "Stereoisomers that are not mirror images"
      ],
      [
        "Atom connectivity",
        "Identical",
        "Identical"
      ],
      [
        "Configuration at corresponding stereocentres",
        "All ordinary stereocentres inverted for a mirror pair",
        "At least one differs but not all for a simple multicentre example; E/Z pairs also qualify"
      ],
      [
        "Single tetrahedral stereocentre as sole stereogenic element",
        "Two possible configurations form an enantiomeric pair",
        "No diastereomeric pair from that centre alone"
      ],
      [
        "Physical properties in achiral media",
        "Same melting and boiling points for pure enantiomers under equivalent conditions",
        "May differ"
      ],
      [
        "Optical rotation of pure isomers",
        "Equal magnitude and opposite sign under identical conditions",
        "No fixed relationship; one or both may be optically inactive"
      ],
      [
        "Chemical reactivity in achiral environment",
        "Same for mirror-related reactions under equivalent conditions",
        "Can differ"
      ],
      [
        "Recognition by chiral enzymes",
        "Often different substrate recognition and turnover",
        "Can also differ"
      ],
      [
        "Sugar example",
        "D-glucose and L-glucose",
        "D-glucose and D-mannose (C2 epimers); D-glucose and D-galactose (C4 epimers)"
      ],
      [
        "Amino acid example",
        "L-alanine and D-alanine",
        "L-threonine (2S,3R) and L-allothreonine (2S,3S)"
      ],
      [
        "Number of stereoisomers",
        "For n independent tetrahedral stereocentres, at most 2ⁿ configurations in total; chiral forms may occur as mirror pairs",
        "Internal symmetry may reduce the number; tartaric acid has three stereoisomers, including a meso form"
      ],
      [
        "Meso form",
        "A meso compound is not one of a pair of distinct enantiomers",
        "Meso-tartaric acid is a diastereomer of either chiral tartaric acid enantiomer"
      ],
      [
        "Separation",
        "Often requires chiral discrimination (e.g. chiral chromatography)",
        "Ordinary achiral separation can work if properties differ"
      ],
      [
        "Racemic mixture",
        "Equimolar enantiomers: net optical rotation cancels",
        "A mixture of diastereomers need not have zero rotation"
      ],
      [
        "Anomers",
        "Not necessarily enantiomeric",
        "α- and β-D-glucopyranose are diastereomers differing only at the anomeric carbon"
      ]
    ]
  },
  {
    "title": "R/S and D/L configuration systems",
    "headers": [
      "Property",
      "R/S",
      "D/L"
    ],
    "rows": [
      [
        "Purpose",
        "Specifies absolute configuration of an individual stereogenic centre using priority rules",
        "Relates configuration to glyceraldehyde in conventional families such as sugars and α-amino acids"
      ],
      [
        "Assignment rule",
        "Rank substituents by CIP sequence rules; with lowest priority away, 1→2→3 clockwise is R and anticlockwise is S",
        "In conventional Fischer projection, inspect reference stereocentre: sugar OH or α-amino acid NH₂ position"
      ],
      [
        "Priority determination",
        "Higher atomic number first; heavier isotope first for otherwise identical atoms; compare outward when tied",
        "Does not use a general atomic-number priority sequence"
      ],
      [
        "Multiple bonds in ranking",
        "Treat multiply bonded atoms using duplicate-atom conventions",
        "Not an assignment based on multiple-bond priority"
      ],
      [
        "Fischer projection",
        "Horizontal bonds towards viewer; vertical bonds away; reverse apparent direction if lowest priority is horizontal",
        "Use standard orientation: sugars have carbonyl end uppermost; amino acids have COOH at top and side chain at bottom"
      ],
      [
        "Glyceraldehyde",
        "D-glyceraldehyde is R; L-glyceraldehyde is S",
        "OH on right gives D; on left gives L"
      ],
      [
        "Ordinary open-chain monosaccharides",
        "Assign each stereocentre individually",
        "OH at stereocentre farthest from carbonyl determines D (right) or L (left)"
      ],
      [
        "D-glucose",
        "Open-chain configuration (2R,3S,4R,5R)",
        "D because C5 OH is on right"
      ],
      [
        "Alanine",
        "L-alanine is (S); D-alanine is (R)",
        "NH₂ on left for L; right for D in standard Fischer projection"
      ],
      [
        "Cysteine",
        "L-cysteine is (R) because CH₂SH outranks COOH at the α-carbon",
        "Still L; sulfur changes CIP priority, not relative configuration"
      ],
      [
        "Glycine",
        "No R/S descriptor at α-carbon; two H substituents",
        "Achiral; neither D nor L"
      ],
      [
        "Threonine and isoleucine",
        "L-threonine (2S,3R); L-isoleucine (2S,3S)",
        "L identifies the α-carbon configuration, not the second centre"
      ],
      [
        "Optical rotation",
        "R/S cannot predict (+) or (−)",
        "D/L cannot predict (+) or (−); D-fructose is levorotatory"
      ],
      [
        "Biological context",
        "Useful for precise stereochemical naming",
        "Most chiral ribosomally incorporated amino acids are L; DNA/RNA sugars are of D configuration"
      ],
      [
        "Bacterial cell wall",
        "R/S can describe each chiral amino acid",
        "D-alanine and D-glutamate occur in bacterial peptidoglycan; ribosomal protein amino acids are predominantly L"
      ]
    ],
    "abbreviations": [
      [
        "CIP",
        "Cahn–Ingold–Prelog sequence rules"
      ],
      [
        "R / S",
        "rectus (right) / sinister (left); absolute configuration descriptors"
      ]
    ]
  },
  {
    "title": "Constitutional and conformational isomerism",
    "headers": [
      "Property",
      "Constitutional isomers",
      "Conformational states / conformers"
    ],
    "rows": [
      [
        "Molecular formula",
        "Same",
        "Same"
      ],
      [
        "Atom connectivity",
        "Different",
        "Same"
      ],
      [
        "Origin",
        "Different bonding arrangements",
        "Different spatial arrangements through rotations about formally single bonds, including coordinated ring motions"
      ],
      [
        "Interconversion",
        "Requires change in constitution",
        "Usually proceeds across rotational or ring-puckering energy barriers without changing constitution"
      ],
      [
        "Energy",
        "Different structures with distinct energy landscapes",
        "Alternative conformations on the same molecular energy landscape; strict conformers correspond to local minima"
      ],
      [
        "Butane example",
        "n-Butane and 2-methylpropane",
        "Anti: methyl dihedral 180°; gauche: ±60°"
      ],
      [
        "Butane energy comparison",
        "Not defined by the same central-bond rotation coordinate",
        "Gauche is approximately 3.8 kJ/mol above anti; values depend on model and conditions"
      ],
      [
        "Carbohydrate example",
        "Open-chain glucose and fructose",
        "Chair conformers of the same glucopyranose anomer"
      ],
      [
        "Protein example",
        "Leucine and isoleucine have different side-chain connectivity",
        "Alternative side-chain rotamers; backbone φ and ψ changes"
      ],
      [
        "Effect of ring flip",
        "Does not explain constitutional differences",
        "Axial and equatorial positions exchange in cyclohexane while up/down configuration is retained"
      ],
      [
        "Distinction from configurational isomerism",
        "Different connectivity rather than different configuration",
        "Ordinary torsional changes preserve stereocentre configuration; slowly interconverting atropisomers require special treatment"
      ],
      [
        "Glucose ring conformation",
        "Glucose/fructose differ in constitution",
        "A chair flip does not convert α-D-glucopyranose into β-D-glucopyranose"
      ]
    ],
    "abbreviations": [
      [
        "φ, ψ",
        "protein backbone torsion angles about N–Cα and Cα–C′, respectively"
      ]
    ]
  }
];
