// Original Life Sciences comparisons. Numerical bond enthalpies follow OpenStax Chemistry 2e, Tables 7.2–7.3; see linked references.
export const bondBatch08 = [
  {
    "title": "Sigma and pi bonds",
    "headers": [
      "Property",
      "Sigma (σ) bond",
      "Pi (π) bond"
    ],
    "rows": [
      [
        "Orbital overlap",
        "End-on overlap along the internuclear axis",
        "Side-by-side overlap of suitably aligned orbitals"
      ],
      [
        "Electron density",
        "Bonding density lies along the internuclear axis",
        "Bonding density lies on opposite sides of the axis; a nodal plane contains the axis"
      ],
      [
        "Orbitals involved",
        "s, p or hybrid orbitals with appropriate orientation",
        "Usually unhybridised p orbitals in organic biomolecules"
      ],
      [
        "Contribution to ordinary localised bonds",
        "One σ component in a single, double or triple bond",
        "One π component in a double bond; two in a triple bond"
      ],
      [
        "Rotation",
        "Overlap can persist during rotation about the bond axis; steric and torsional barriers may remain",
        "Twisting adjacent p orbitals reduces overlap; large rotational barrier in ordinary double bonds"
      ],
      [
        "Relative strength",
        "Usually stronger than the individual π contribution between comparable atoms",
        "Usually weaker than the σ component; a double bond as a whole is stronger than the corresponding single bond"
      ],
      [
        "Peptide linkage",
        "C–N σ framework connects adjacent residues",
        "Amide nitrogen lone pair is delocalised into the carbonyl system, giving partial C–N double-bond character"
      ],
      [
        "Fatty acid example",
        "C–C σ bonds permit chain flexibility",
        "C=C π overlap maintains cis/trans configuration and constrains local geometry"
      ],
      [
        "Nucleobases",
        "σ framework maintains ring connectivity",
        "Delocalised π electrons give aromatic character; contribute to electronic absorption and base stacking"
      ],
      [
        "Experimental and structural consequence",
        "Rotation about many protein backbone σ bonds changes conformation",
        "Peptide resonance limits rotation about the amide bond, while backbone φ and ψ angles remain variable within steric limits"
      ]
    ],
    "abbreviations": [
      [
        "φ, ψ",
        "protein backbone torsion angles about N–Cα and Cα–C′, respectively"
      ]
    ]
  },
  {
    "title": "Bond order, length and dissociation energy in biomolecules",
    "headers": [
      "Bond or linkage",
      "Formal bond order or character",
      "Representative length (Å)",
      "Representative average bond enthalpy (kJ/mol)",
      "Biological context"
    ],
    "rows": [
      [
        "C–C",
        "1",
        "1.54",
        "345",
        "Saturated carbon skeletons"
      ],
      [
        "C=C",
        "2",
        "1.34",
        "611",
        "Unsaturated fatty acids"
      ],
      [
        "C≡C",
        "3",
        "1.20",
        "837",
        "Occasional alkynyl natural products; illustrates bond-order trend"
      ],
      [
        "C–N",
        "1",
        "1.43",
        "290",
        "Aliphatic amino groups"
      ],
      [
        "C–O",
        "1",
        "1.43",
        "350",
        "Alcohol and ether groups"
      ],
      [
        "C=O",
        "2",
        "1.23",
        "741",
        "Carbonyl groups"
      ],
      [
        "Peptide C–N",
        "Partial double-bond character due to resonance",
        "≈1.33",
        "Not represented by a universal single value",
        "Planar peptide group with restricted rotation"
      ],
      [
        "S–S",
        "1",
        "≈2.05",
        "≈215",
        "Disulfide crosslinks in proteins"
      ],
      [
        "O–H",
        "1",
        "≈0.96 in water",
        "≈464",
        "Covalent O–H bond is distinct from an intermolecular hydrogen bond"
      ]
    ]
  },
  {
    "title": "Covalent bonds and noncovalent interactions in biological systems",
    "headers": [
      "Property",
      "Covalent bonds",
      "Noncovalent interactions"
    ],
    "rows": [
      [
        "Physical basis",
        "Electron sharing between bonded atoms",
        "Electrostatic attraction, dispersion and solvent-mediated association; no new ordinary covalent linkage between the partners"
      ],
      [
        "Representative types",
        "Peptide, phosphodiester, glycosidic, ester and disulfide linkages",
        "Hydrogen bonding, ionic interactions, van der Waals contacts and hydrophobic association"
      ],
      [
        "Strength",
        "Typical covalent dissociation enthalpies are hundreds of kJ/mol",
        "Individual contacts are usually weaker; collective interactions can produce high affinity"
      ],
      [
        "Reversibility",
        "Breaking or making a linkage requires a chemical reaction",
        "Binding and dissociation can occur without changing covalent connectivity"
      ],
      [
        "Protein structure",
        "Peptide backbone defines primary sequence; disulfides may crosslink distant residues",
        "Hydrogen bonds, hydrophobic association and other contacts stabilise folded conformations"
      ],
      [
        "Nucleic acid structure",
        "Phosphodiester backbone within each strand",
        "Base pairing and stacking stabilise duplexes; counterions screen phosphate repulsion"
      ],
      [
        "Membrane structure",
        "Ester or ether bonds link lipid constituents",
        "Hydrophobic association drives bilayer assembly; other contacts affect packing"
      ],
      [
        "Enzyme and receptor function",
        "Transient covalent enzyme intermediates or irreversible covalent inhibitors may form",
        "Substrate recognition and most reversible ligand binding use multiple weak contacts"
      ],
      [
        "Heating and chaotropes",
        "Ordinary nonhydrolytic denaturation generally leaves the peptide backbone intact",
        "Heating or denaturants can shift folding and association equilibria by perturbing stabilising contacts and solvation"
      ],
      [
        "Reducing agents",
        "Dithiothreitol or β-mercaptoethanol can reduce disulfide bonds under suitable conditions",
        "Reduction does not directly cleave hydrogen bonds or hydrophobic contacts; altered folding can disrupt them indirectly"
      ],
      [
        "DNA melting",
        "Backbone normally remains intact during nondegradative melting",
        "Duplex disruption involves loss of pairing and stacking; sequence, ionic strength and solvent affect melting"
      ],
      [
        "Energetic interpretation",
        "Bond dissociation enthalpy is not the same as reaction free energy in water",
        "Binding free energy includes solvent reorganisation, entropy and all interactions; individual contact energies are not simply additive in general"
      ]
    ]
  }
];
