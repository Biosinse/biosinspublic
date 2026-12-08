// Original Life Sciences comparison tables; conventional hydrogen-bond assignments are protonation dependent.
export const bondBatch09 = [
  {
    "title": "Major noncovalent interactions in biomolecules",
    "headers": [
      "Interaction",
      "Physical origin and participating groups",
      "Biological examples",
      "Factors affecting stability"
    ],
    "rows": [
      [
        "Hydrogen bonding",
        "Directional attraction involving a donor X–H and an acceptor with available electron density; typically O or N in biomolecules",
        "DNA base pairs; protein backbone; enzyme–substrate contacts",
        "Geometry, donor/acceptor protonation, solvent competition"
      ],
      [
        "Ion–ion attraction / repulsion",
        "Electrostatic interaction between groups carrying net charge",
        "Lys–Asp salt bridge; repulsion between DNA phosphates",
        "Distance, dielectric environment, ionic strength and pH"
      ],
      [
        "Ion–dipole interaction",
        "Interaction of a charged ion with a permanent molecular dipole",
        "Hydration of Na⁺ and Cl⁻; hydration of metal ions",
        "Ion charge, orientation, distance and competing ligands"
      ],
      [
        "Dipole–dipole interaction",
        "Interaction between permanent dipoles",
        "Carbonyl-containing groups in proteins and ligands",
        "Relative orientation and distance; dielectric environment"
      ],
      [
        "Dipole-induced dipole interaction",
        "A permanent dipole distorts a neighbouring polarizable electron cloud",
        "Polar group contacting a nonpolar or aromatic ligand",
        "Polarizability, distance and orientation"
      ],
      [
        "London dispersion",
        "Correlated fluctuations of electron density; present between all atoms",
        "Close packing of amino acid side chains; contribution to nucleobase stacking",
        "Polarizability, contact area and distance; very short contacts become repulsive"
      ],
      [
        "Hydrophobic association",
        "Solvent-mediated association reducing exposure of nonpolar surface to water",
        "Lipid bilayers; hydrophobic protein cores",
        "Temperature, exposed surface, shape and solvent composition"
      ],
      [
        "Aromatic stacking (π–π)",
        "Combined dispersion, electrostatics and other contributions between aromatic groups",
        "Stacked nucleobases; aromatic amino acid contacts",
        "Offset, orientation, distance and local environment"
      ],
      [
        "Cation–π interaction",
        "Attraction between a cation and the electron-rich region of an aromatic system",
        "Lys or Arg near Trp, Tyr or Phe; recognition of cationic ligands",
        "Cation position, ring identity, hydration and competing interactions"
      ]
    ]
  },
  {
    "title": "Hydrogen-bond donors and acceptors in biological molecules",
    "headers": [
      "Group or residue",
      "Conventional donor?",
      "Conventional acceptor?",
      "Biological context and important conditions"
    ],
    "rows": [
      [
        "Water (H₂O)",
        "Yes, through O–H",
        "Yes, through O lone pairs",
        "Can form both donor and acceptor contacts in hydration networks"
      ],
      [
        "Alcohol hydroxyl (Ser, Thr, sugar –OH)",
        "Yes",
        "Yes",
        "Side-chain and carbohydrate recognition"
      ],
      [
        "Phenolic hydroxyl (Tyr)",
        "Yes",
        "Yes, generally weaker than an aliphatic alcohol",
        "Depends on protonation; phenolate is an acceptor but has no O–H to donate"
      ],
      [
        "Carbonyl oxygen (C=O)",
        "No",
        "Yes",
        "Peptide backbone, aldehydes and ketones"
      ],
      [
        "Backbone amide N–H",
        "Yes",
        "No",
        "Amide lone pair is delocalised; internal proline lacks backbone N–H"
      ],
      [
        "Side-chain amide (Asn, Gln)",
        "Yes, through N–H",
        "Yes, through carbonyl O; not through amide N",
        "Two distinct interaction sites"
      ],
      [
        "Carboxylate (Asp, Glu, C terminus)",
        "No when deprotonated",
        "Yes, through carboxylate O atoms",
        "At lower pH the neutral acid has an O–H donor and carbonyl O acceptor"
      ],
      [
        "Lys side-chain ammonium / protonated N terminus",
        "Yes",
        "No in protonated form",
        "Neutral amine can both donate and accept"
      ],
      [
        "Arg guanidinium",
        "Yes",
        "No in ordinary protonated form",
        "Often interacts with carboxylates or phosphate groups"
      ],
      [
        "Histidine imidazole",
        "Yes at the N–H site",
        "Yes at the other ring N in neutral imidazole",
        "Tautomer determines which N has H; protonated imidazolium loses the ordinary N acceptor"
      ],
      [
        "Trp indole N–H",
        "Yes",
        "No",
        "Nitrogen lone pair participates in aromaticity"
      ],
      [
        "Cys thiol / Met thioether",
        "Thiol can be a weak donor; thioether is not an ordinary donor",
        "Sulfur can act as a weaker, context-dependent acceptor",
        "Thiolate formation changes interaction strength and reactivity"
      ],
      [
        "Phosphate groups",
        "Only if a protonated O–H is present",
        "Yes, through suitable nonbridging oxygens",
        "Phosphodiesters are predominantly anionic near neutral pH"
      ],
      [
        "Nucleobase exocyclic amino N–H",
        "Yes",
        "Not an ordinary acceptor",
        "Watson–Crick recognition in A, C and G"
      ],
      [
        "Nucleobase ring N",
        "N–H sites may donate",
        "Unprotonated pyridine-like N can accept; pyrrole-like N cannot",
        "Availability depends on tautomer, protonation and position"
      ],
      [
        "Nucleobase carbonyl O",
        "No",
        "Yes",
        "Guanine, cytosine, thymine and uracil"
      ],
      [
        "Hydrocarbon C–H",
        "Not an ordinary strong donor",
        "No",
        "Weak C–H···O interactions can occur; not counted as conventional donors in routine questions"
      ]
    ]
  },
  {
    "title": "Intramolecular and intermolecular hydrogen bonding",
    "headers": [
      "Property",
      "Intramolecular hydrogen bonding",
      "Intermolecular hydrogen bonding"
    ],
    "rows": [
      [
        "Location",
        "Donor and acceptor belong to the same covalently connected molecule",
        "Donor and acceptor belong to distinct molecules or chains"
      ],
      [
        "Structural role",
        "Stabilises selected conformations and local folds",
        "Stabilises molecular association, interfaces and assemblies"
      ],
      [
        "Protein α helix",
        "Backbone carbonyl at residue i accepts from N–H at i+4 within a chain",
        "Not the defining interaction of a single-chain α helix"
      ],
      [
        "Protein β sheet",
        "Can connect distant segments of one polypeptide",
        "Can connect β strands from separate polypeptides"
      ],
      [
        "Nucleic acids",
        "Base pairing in a single RNA hairpin or other single-chain fold",
        "Base pairing between two complementary DNA or RNA strands"
      ],
      [
        "Hydration and solubility",
        "May shield polar groups from solvent; effect depends on whole molecule",
        "Water–solute hydrogen bonds can favour hydration"
      ],
      [
        "Concentration dependence",
        "Single-molecule folding need not depend directly on solute concentration in dilute ideal solution",
        "Association equilibrium depends on concentration and stoichiometry"
      ],
      [
        "Competition with water",
        "Internal contacts replace some donor/acceptor interactions with water during folding",
        "Binding partners compete with solvent for their contact sites"
      ],
      [
        "Experimental prediction",
        "Disrupting an internal donor or acceptor may change conformation or stability",
        "Disrupting an interface donor or acceptor may change binding affinity or association"
      ],
      [
        "Geometry and energetics",
        "Favoured geometry depends on conformational accessibility and local environment",
        "Favoured geometry depends on relative orientation, solvent and interface packing"
      ],
      [
        "Important distinction",
        "A hairpin or intrachain β sheet is intramolecular even though sequence positions are distant",
        "Two separate chains in an oligomer remain intermolecular even when assembled into a stable complex"
      ]
    ]
  }
];
