// Original BioSins comparison tables, batch 01. Approximate physical values are labelled with conditions.
export const unit01Batch01 = [
  {
    "slug": "atoms-and-molecular-structure",
    "title": "Atoms and Molecular Structure",
    "tables": [
      {
        "title": "Electrons, protons and neutrons",
        "headers": [
          "Property",
          "Electron",
          "Proton",
          "Neutron"
        ],
        "rows": [
          [
            "Charge (e)",
            "−1",
            "+1",
            "0"
          ],
          [
            "Mass (u, approx.)",
            "0.000549",
            "1.00728",
            "1.00866"
          ],
          [
            "Location in atom",
            "Electron cloud",
            "Nucleus",
            "Nucleus"
          ],
          [
            "Determines",
            "Bonding and ion charge",
            "Element identity",
            "Isotope identity"
          ]
        ]
      },
      {
        "title": "Atomic number, mass number and atomic mass",
        "headers": [
          "Quantity",
          "Symbol",
          "Meaning",
          "Example: carbon-13"
        ],
        "rows": [
          [
            "Atomic number",
            "Z",
            "Proton count",
            "6"
          ],
          [
            "Mass number",
            "A",
            "Protons + neutrons",
            "13"
          ],
          [
            "Neutron count",
            "N",
            "A − Z",
            "7"
          ],
          [
            "Isotopic mass",
            "m",
            "Mass of one isotope, in u",
            "≈13.0034 u"
          ],
          [
            "Relative atomic mass",
            "Ar",
            "Abundance-weighted mean; dimensionless",
            "Natural carbon ≈12.01"
          ]
        ]
      },
      {
        "title": "Isotopes, isobars and isotones",
        "headers": [
          "Category",
          "Same",
          "Different",
          "Example"
        ],
        "rows": [
          [
            "Isotopes",
            "Z",
            "A, N",
            "¹²C and ¹³C"
          ],
          [
            "Isobars",
            "A",
            "Z, N",
            "¹⁴C and ¹⁴N"
          ],
          [
            "Isotones",
            "N",
            "Z, A",
            "¹³C and ¹⁴N (7 neutrons)"
          ],
          [
            "Ions of one isotope",
            "Z, A",
            "Electron count",
            "¹²C vs ¹²C⁺"
          ]
        ]
      },
      {
        "title": "Stable and radioactive isotopes",
        "headers": [
          "Feature",
          "Stable",
          "Radioactive"
        ],
        "rows": [
          [
            "Spontaneous nuclear decay",
            "Not observed",
            "Occurs"
          ],
          [
            "Detection",
            "Mass spectrometry, NMR where suitable",
            "Radiation counting; also mass spectrometry"
          ],
          [
            "Tracer example",
            "¹³C glucose",
            "¹⁴C glucose"
          ],
          [
            "Half-life",
            "No observed decay half-life",
            "Isotope-specific"
          ]
        ]
      },
      {
        "title": "Biologically important isotopes",
        "headers": [
          "Isotope",
          "Type",
          "Application"
        ],
        "rows": [
          [
            "²H",
            "Stable",
            "Water and metabolic tracing"
          ],
          [
            "¹³C",
            "Stable",
            "Carbon flux; ¹³C NMR"
          ],
          [
            "¹⁵N",
            "Stable",
            "Nitrogen assimilation; protein labelling"
          ],
          [
            "¹⁸O",
            "Stable",
            "Oxygen exchange; water-derived O₂ tracing"
          ],
          [
            "³H",
            "Radioactive β⁻",
            "Tracer labelling"
          ],
          [
            "¹⁴C",
            "Radioactive β⁻",
            "Carbon tracing"
          ],
          [
            "³²P",
            "Radioactive β⁻",
            "Phosphate/nucleic acid labelling"
          ],
          [
            "³⁵S",
            "Radioactive β⁻",
            "Sulfur-containing protein labelling"
          ]
        ]
      },
      {
        "title": "Quantum numbers",
        "headers": [
          "Number",
          "Symbol",
          "Allowed values",
          "Specifies"
        ],
        "rows": [
          [
            "Principal",
            "n",
            "1, 2, 3…",
            "Shell"
          ],
          [
            "Angular momentum",
            "l",
            "0 to n−1",
            "Subshell"
          ],
          [
            "Magnetic",
            "mₗ",
            "−l to +l",
            "Orbital orientation"
          ],
          [
            "Spin",
            "mₛ",
            "+½, −½",
            "Spin projection"
          ]
        ]
      },
      {
        "title": "Orbital types",
        "headers": [
          "Feature",
          "s",
          "p",
          "d",
          "f"
        ],
        "rows": [
          [
            "l",
            "0",
            "1",
            "2",
            "3"
          ],
          [
            "Orbitals per subshell",
            "1",
            "3",
            "5",
            "7"
          ],
          [
            "Maximum electrons",
            "2",
            "6",
            "10",
            "14"
          ],
          [
            "Typical shape",
            "Spherical",
            "Two lobes",
            "Varied; often four lobes",
            "Complex"
          ],
          [
            "First shell possible",
            "n=1",
            "n=2",
            "n=3",
            "n=4"
          ]
        ]
      },
      {
        "title": "Electron filling rules",
        "headers": [
          "Rule",
          "Principle",
          "Example"
        ],
        "rows": [
          [
            "Aufbau",
            "Lower-energy orbitals generally fill first",
            "1s before 2s"
          ],
          [
            "Pauli exclusion",
            "No two electrons share all four quantum numbers",
            "Two per orbital; opposite spin"
          ],
          [
            "Hund",
            "Degenerate orbitals singly occupied with parallel spins before pairing",
            "Nitrogen: three singly occupied 2p orbitals"
          ],
          [
            "Configuration exception",
            "Relative subshell energies may vary",
            "Cr: [Ar] 3d⁵4s¹"
          ]
        ]
      },
      {
        "title": "Carbon hybridisation",
        "headers": [
          "Feature",
          "sp",
          "sp²",
          "sp³"
        ],
        "rows": [
          [
            "Hybrid orbitals",
            "2",
            "3",
            "4"
          ],
          [
            "Unhybridised p orbitals",
            "2",
            "1",
            "0"
          ],
          [
            "Ideal geometry",
            "Linear",
            "Trigonal planar",
            "Tetrahedral"
          ],
          [
            "Ideal angle",
            "180°",
            "120°",
            "109.5°"
          ],
          [
            "Example",
            "Ethynyl carbon",
            "Carbonyl carbon",
            "Methyl carbon"
          ]
        ]
      },
      {
        "title": "Molecular geometry",
        "headers": [
          "Electron domains (bonding,lone pairs)",
          "Shape",
          "Approximate angle",
          "Example"
        ],
        "rows": [
          [
            "2 (2,0)",
            "Linear",
            "180°",
            "CO₂"
          ],
          [
            "3 (3,0)",
            "Trigonal planar",
            "120°",
            "BF₃"
          ],
          [
            "4 (4,0)",
            "Tetrahedral",
            "109.5°",
            "CH₄"
          ],
          [
            "4 (3,1)",
            "Trigonal pyramidal",
            "107°",
            "NH₃"
          ],
          [
            "4 (2,2)",
            "Bent",
            "104.5°",
            "H₂O"
          ]
        ]
      },
      {
        "title": "Periodic properties",
        "headers": [
          "Property",
          "Definition",
          "Typical trend across period"
        ],
        "rows": [
          [
            "Electronegativity",
            "Attraction for shared electrons",
            "Increases"
          ],
          [
            "First ionisation energy",
            "Energy to remove electron from gaseous atom",
            "Generally increases"
          ],
          [
            "Electron affinity",
            "Energy change on adding electron to gaseous atom",
            "Often more favourable; exceptions"
          ],
          [
            "Atomic radius",
            "Measure of atomic size",
            "Generally decreases"
          ]
        ]
      },
      {
        "title": "Biologically important elements",
        "headers": [
          "Element",
          "Representative form",
          "Major role"
        ],
        "rows": [
          [
            "C",
            "Organic carbon",
            "Biomolecular skeleton"
          ],
          [
            "H",
            "C–H, H₂O, H⁺",
            "Structure, proton gradients"
          ],
          [
            "O",
            "Water, O₂, carbonyls",
            "Solvent, respiration"
          ],
          [
            "N",
            "Amino and nitrogenous groups",
            "Proteins and nucleic acids"
          ],
          [
            "P",
            "Phosphate",
            "ATP, nucleic acids, phospholipids"
          ],
          [
            "S",
            "Thiols, thioethers",
            "Protein chemistry and Fe–S centres"
          ]
        ]
      },
      {
        "title": "Major and trace mineral elements",
        "headers": [
          "Element",
          "Human nutritional class",
          "Representative function"
        ],
        "rows": [
          [
            "Na, K",
            "Major",
            "Membrane potentials"
          ],
          [
            "Ca",
            "Major",
            "Bone, signalling"
          ],
          [
            "Mg",
            "Major",
            "ATP coordination, enzyme activity"
          ],
          [
            "Cl",
            "Major",
            "Fluid balance"
          ],
          [
            "Fe",
            "Trace",
            "Heme, electron transfer"
          ],
          [
            "Zn",
            "Trace",
            "Catalysis, protein structure"
          ],
          [
            "Cu",
            "Trace",
            "Redox enzymes"
          ],
          [
            "I",
            "Trace",
            "Thyroid hormones"
          ],
          [
            "Se",
            "Trace",
            "Selenoproteins"
          ],
          [
            "Mo",
            "Trace",
            "Molybdoenzymes"
          ]
        ]
      },
      {
        "title": "Biological functional groups",
        "headers": [
          "Group",
          "Representative structure",
          "Chemical feature"
        ],
        "rows": [
          [
            "Hydroxyl",
            "R–OH",
            "Polar; H-bond donor/acceptor"
          ],
          [
            "Carbonyl",
            "C=O",
            "Electrophilic carbon"
          ],
          [
            "Carboxyl",
            "R–COOH",
            "Often anionic near neutral pH"
          ],
          [
            "Amino",
            "R–NH₂",
            "Often protonated near neutral pH"
          ],
          [
            "Thiol",
            "R–SH",
            "Nucleophile; disulfide precursor"
          ],
          [
            "Phosphate",
            "R–O–PO₃H₂",
            "Acidic; often negatively charged"
          ],
          [
            "Methyl",
            "R–CH₃",
            "Nonpolar"
          ],
          [
            "Amide",
            "R–CO–NH₂",
            "Resonance; generally neutral"
          ]
        ]
      },
      {
        "title": "Structural isomers and stereoisomers",
        "headers": [
          "Feature",
          "Constitutional isomers",
          "Stereoisomers"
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
            "Spatial arrangement",
            "May differ",
            "Different"
          ],
          [
            "Example",
            "Glucose vs fructose (open chain)",
            "D-glucose vs D-galactose"
          ]
        ]
      },
      {
        "title": "Enantiomers and diastereomers",
        "headers": [
          "Feature",
          "Enantiomers",
          "Diastereomers"
        ],
        "rows": [
          [
            "Mirror relationship",
            "Nonsuperimposable mirror images",
            "Not mirror images"
          ],
          [
            "Configuration",
            "All corresponding stereocentres inverted",
            "Some but not all inverted in typical cases"
          ],
          [
            "Achiral-environment properties",
            "Often identical except optical rotation",
            "May differ"
          ],
          [
            "Example",
            "D- vs L-alanine",
            "D-glucose vs D-mannose"
          ]
        ]
      },
      {
        "title": "R/S and D/L configuration",
        "headers": [
          "Feature",
          "R/S",
          "D/L"
        ],
        "rows": [
          [
            "Basis",
            "Cahn–Ingold–Prelog priorities",
            "Relative reference to glyceraldehyde"
          ],
          [
            "Describes",
            "Absolute stereocentre configuration",
            "Relative configuration family"
          ],
          [
            "Optical rotation sign",
            "Not specified",
            "Not specified"
          ],
          [
            "Typical L-amino acid",
            "S except cysteine; glycine achiral",
            "L"
          ]
        ]
      },
      {
        "title": "Constitutional and conformational isomerism",
        "headers": [
          "Feature",
          "Constitutional",
          "Conformational"
        ],
        "rows": [
          [
            "Connectivity",
            "Different",
            "Same"
          ],
          [
            "Interconversion",
            "Requires connectivity change",
            "Rotation or other conformational motion"
          ],
          [
            "Example",
            "Ethanol vs dimethyl ether",
            "Anti vs gauche butane"
          ],
          [
            "Biological relevance",
            "Different metabolite identity",
            "Flexible side-chain/backbone arrangements"
          ]
        ]
      }
    ]
  },
  {
    "slug": "chemical-bonds",
    "title": "Chemical Bonds and Molecular Interactions",
    "tables": [
      {
        "title": "Covalent, ionic and coordinate bonds",
        "headers": [
          "Feature",
          "Covalent",
          "Ionic",
          "Coordinate covalent"
        ],
        "rows": [
          [
            "Basis",
            "Shared electron pair",
            "Electrostatic attraction of ions",
            "Both shared electrons initially from donor"
          ],
          [
            "Example",
            "C–C",
            "Na⁺···Cl⁻",
            "Histidine N → Zn²⁺"
          ],
          [
            "Biological context",
            "Molecular skeleton",
            "Salt interactions",
            "Metalloproteins"
          ]
        ]
      },
      {
        "title": "Polar and nonpolar covalent bonds",
        "headers": [
          "Feature",
          "Polar",
          "Nonpolar"
        ],
        "rows": [
          [
            "Electron sharing",
            "Unequal",
            "Equal or nearly equal"
          ],
          [
            "Dipole",
            "Present",
            "Absent or small"
          ],
          [
            "Example",
            "O–H",
            "C–C"
          ],
          [
            "Molecular caveat",
            "Bond dipoles may cancel",
            "Does not guarantee whole molecule nonpolar"
          ]
        ]
      },
      {
        "title": "Single, double and triple bonds",
        "headers": [
          "Feature",
          "Single",
          "Double",
          "Triple"
        ],
        "rows": [
          [
            "Bond order",
            "1",
            "2",
            "3"
          ],
          [
            "σ/π components",
            "1σ",
            "1σ + 1π",
            "1σ + 2π"
          ],
          [
            "Typical C–C length",
            "154 pm",
            "134 pm",
            "120 pm"
          ],
          [
            "Rotation",
            "Often possible",
            "Restricted",
            "Linear alkyne geometry"
          ]
        ]
      },
      {
        "title": "Sigma and pi bonds",
        "headers": [
          "Feature",
          "σ",
          "π"
        ],
        "rows": [
          [
            "Overlap",
            "Along internuclear axis",
            "Side-by-side orbitals"
          ],
          [
            "Electron density",
            "Along axis",
            "Above/below axis"
          ],
          [
            "First bond between atoms",
            "Typically σ",
            "Additional component"
          ],
          [
            "Rotation",
            "Often compatible",
            "Disrupts overlap"
          ]
        ]
      },
      {
        "title": "Bond order, length and energy",
        "headers": [
          "Bond",
          "Approximate length",
          "Typical gas-phase average bond enthalpy"
        ],
        "rows": [
          [
            "C–C",
            "154 pm",
            "≈350 kJ/mol"
          ],
          [
            "C=C",
            "134 pm",
            "≈610 kJ/mol"
          ],
          [
            "C≡C",
            "120 pm",
            "≈840 kJ/mol"
          ],
          [
            "C–H",
            "109 pm",
            "≈410 kJ/mol"
          ],
          [
            "O–H",
            "96 pm",
            "≈460 kJ/mol"
          ],
          [
            "Trend for comparable atom pairs",
            "Higher order → shorter",
            "Usually stronger"
          ],
          [
            "Context",
            "Values depend on molecule",
            "Not solution binding free energies"
          ]
        ]
      },
      {
        "title": "Covalent and noncovalent interactions",
        "headers": [
          "Feature",
          "Covalent bonds",
          "Noncovalent associations"
        ],
        "rows": [
          [
            "Basis",
            "Shared electrons",
            "Electrostatic, dispersion or solvent effects"
          ],
          [
            "Typical stability",
            "Persistent molecular connectivity",
            "Often reversible"
          ],
          [
            "Biological role",
            "Backbones and crosslinks",
            "Folding, recognition, assembly"
          ],
          [
            "Example",
            "Peptide bond",
            "Antigen–antibody association"
          ]
        ]
      },
      {
        "title": "Noncovalent interaction types",
        "headers": [
          "Interaction",
          "Participants",
          "Representative role"
        ],
        "rows": [
          [
            "Hydrogen bond",
            "Donor X–H, acceptor Y",
            "Base pairing"
          ],
          [
            "Ion–ion",
            "Charged groups",
            "Salt bridge"
          ],
          [
            "Ion–dipole",
            "Ion and polar molecule",
            "Ion hydration"
          ],
          [
            "Dipole–dipole",
            "Permanent dipoles",
            "Carbonyl interactions"
          ],
          [
            "Dispersion",
            "Fluctuating electron distributions",
            "Close packing"
          ],
          [
            "Hydrophobic effect",
            "Nonpolar surface in water",
            "Membrane assembly"
          ]
        ]
      },
      {
        "title": "Hydrogen-bond donors and acceptors",
        "headers": [
          "Group",
          "Donor",
          "Acceptor"
        ],
        "rows": [
          [
            "Hydroxyl (neutral)",
            "Yes",
            "Yes"
          ],
          [
            "Carbonyl oxygen",
            "No",
            "Yes"
          ],
          [
            "Amide N–H",
            "Yes",
            "No at amide nitrogen"
          ],
          [
            "Neutral amine",
            "Yes if N–H",
            "Yes"
          ],
          [
            "Protonated amine (NH₃⁺)",
            "Yes",
            "No"
          ],
          [
            "Carboxylate oxygen",
            "No",
            "Yes"
          ],
          [
            "Water",
            "Yes",
            "Yes"
          ]
        ]
      },
      {
        "title": "Intramolecular and intermolecular hydrogen bonds",
        "headers": [
          "Feature",
          "Intramolecular",
          "Intermolecular"
        ],
        "rows": [
          [
            "Location",
            "Within one molecule",
            "Between molecules"
          ],
          [
            "Example",
            "α-helical backbone",
            "Water–water"
          ],
          [
            "Role",
            "Conformation",
            "Association/solvation"
          ],
          [
            "Competition",
            "May mask polar groups",
            "Solvent can compete"
          ]
        ]
      },
      {
        "title": "Hydrogen bonds in nucleic acids and proteins",
        "headers": [
          "Structure",
          "Donor/acceptor pattern",
          "Role"
        ],
        "rows": [
          [
            "A–T Watson–Crick pair",
            "2 H-bonds",
            "Complementary pairing"
          ],
          [
            "G–C Watson–Crick pair",
            "3 H-bonds",
            "Complementary pairing"
          ],
          [
            "A–U Watson–Crick pair",
            "2 H-bonds",
            "RNA pairing"
          ],
          [
            "α-helix",
            "Backbone C=O···H–N at i and i+4",
            "Local folding"
          ],
          [
            "β-sheet",
            "Backbone H-bonds across strands",
            "Sheet organisation"
          ],
          [
            "Note",
            "Base stacking also stabilises helices",
            "H-bond count alone does not predict melting"
          ]
        ]
      },
      {
        "title": "London, dipole–dipole and induced-dipole interactions",
        "headers": [
          "Feature",
          "London dispersion",
          "Dipole–dipole",
          "Dipole-induced dipole"
        ],
        "rows": [
          [
            "Origin",
            "Correlated instantaneous dipoles",
            "Permanent dipoles",
            "Permanent dipole polarises neighbour"
          ],
          [
            "Requires permanent dipole",
            "No",
            "Both partners",
            "One partner"
          ],
          [
            "Occurs between",
            "All polarisable species",
            "Polar molecules",
            "Polar and polarisable molecules"
          ],
          [
            "Example",
            "Alkyl groups",
            "Carbonyl groups",
            "Water and O₂"
          ]
        ]
      },
      {
        "title": "Electrostatic interactions",
        "headers": [
          "Condition",
          "Effect on charge interaction"
        ],
        "rows": [
          [
            "Greater charge magnitude",
            "Stronger attraction or repulsion"
          ],
          [
            "Greater separation",
            "Weaker interaction"
          ],
          [
            "Higher dielectric permittivity",
            "Weaker Coulomb interaction"
          ],
          [
            "Higher ionic strength in solution",
            "Greater screening at relevant distances"
          ],
          [
            "Changed protonation",
            "May alter or reverse interaction"
          ]
        ]
      },
      {
        "title": "Salt bridges and hydrogen bonds",
        "headers": [
          "Feature",
          "Salt bridge",
          "Hydrogen bond"
        ],
        "rows": [
          [
            "Participants",
            "Oppositely charged groups",
            "Donor X–H and acceptor"
          ],
          [
            "Directionality",
            "Depends on charge geometry",
            "Often strongly directional"
          ],
          [
            "Example",
            "Lys⁺···Asp⁻",
            "Backbone N–H···O=C"
          ],
          [
            "Overlap",
            "Can contain hydrogen bonding",
            "Can involve charged groups"
          ]
        ]
      },
      {
        "title": "Hydrophobic, hydrophilic and amphipathic behaviour",
        "headers": [
          "Feature",
          "Hydrophobic",
          "Hydrophilic",
          "Amphipathic"
        ],
        "rows": [
          [
            "Water interaction",
            "Unfavourable exposure",
            "Favourable solvation",
            "Both types of region"
          ],
          [
            "Example",
            "Hydrocarbon chain",
            "Carboxylate",
            "Phospholipid"
          ],
          [
            "Biological outcome",
            "Burial or clustering",
            "Aqueous exposure",
            "Interfaces and assemblies"
          ]
        ]
      },
      {
        "title": "Hydrophobic effect and dispersion",
        "headers": [
          "Feature",
          "Hydrophobic effect",
          "Dispersion"
        ],
        "rows": [
          [
            "Origin",
            "Solvent-mediated free-energy change",
            "Correlated electron fluctuations"
          ],
          [
            "Requires water",
            "For aqueous hydrophobic effect",
            "No"
          ],
          [
            "Role",
            "Burial of nonpolar surface",
            "Close molecular packing"
          ],
          [
            "Temperature dependence",
            "Often complex",
            "Not equivalent to hydrophobic effect"
          ]
        ]
      },
      {
        "title": "Aromatic interactions",
        "headers": [
          "Feature",
          "π–π interaction",
          "Cation–π interaction"
        ],
        "rows": [
          [
            "Partners",
            "Two aromatic π systems",
            "Cation and aromatic π system"
          ],
          [
            "Typical example",
            "DNA base stacking",
            "Arg⁺ near Trp"
          ],
          [
            "Geometry",
            "Stacked or edge-to-face arrangements",
            "Cation above aromatic surface"
          ],
          [
            "Driving factors",
            "Dispersion and electrostatics",
            "Electrostatics and polarisation"
          ]
        ]
      },
      {
        "title": "Metal coordination in biology",
        "headers": [
          "Metal",
          "Typical biological ligands",
          "Role/example"
        ],
        "rows": [
          [
            "Fe",
            "Porphyrin N, His, Cys",
            "Heme; Fe–S centres"
          ],
          [
            "Zn",
            "His, Cys, Asp/Glu",
            "Zinc fingers; carbonic anhydrase"
          ],
          [
            "Mg",
            "Phosphate O, water",
            "Mg–ATP complexes"
          ],
          [
            "Ca",
            "Carboxylate O, backbone O",
            "EF-hand proteins"
          ],
          [
            "Cu",
            "His, Cys",
            "Electron transfer; oxidases"
          ]
        ]
      },
      {
        "title": "Disulfides and noncovalent protein interactions",
        "headers": [
          "Feature",
          "Disulfide",
          "Noncovalent interactions"
        ],
        "rows": [
          [
            "Chemistry",
            "Cys–S–S–Cys covalent link",
            "H-bonds, ionic, dispersion, hydrophobic effect"
          ],
          [
            "Redox sensitivity",
            "Reduced by appropriate reductants",
            "Not directly a redox bond"
          ],
          [
            "Role",
            "Crosslinks stabilise selected folds",
            "Packing and folding"
          ],
          [
            "Example",
            "Secreted proteins",
            "Hydrophobic globular core"
          ]
        ]
      },
      {
        "title": "Approximate interaction energy scales",
        "headers": [
          "Interaction",
          "Representative scale",
          "Interpretation"
        ],
        "rows": [
          [
            "Covalent C–C bond",
            "Hundreds of kJ/mol",
            "Gas-phase bond dissociation"
          ],
          [
            "Individual H-bond",
            "Often several to tens of kJ/mol",
            "Strongly environment-dependent"
          ],
          [
            "Individual dispersion contact",
            "Often small, few kJ/mol or less",
            "Many contacts can accumulate"
          ],
          [
            "Salt bridge",
            "Highly variable",
            "Desolvation and screening matter"
          ],
          [
            "Hydrophobic association",
            "No universal per-bond energy",
            "Depends on solvent and exposed area"
          ],
          [
            "Caution",
            "Not directly interchangeable",
            "Bond enthalpy ≠ binding ΔG"
          ]
        ]
      },
      {
        "title": "Distance dependence of idealised interactions",
        "headers": [
          "Interaction",
          "Energy scaling",
          "Assumption"
        ],
        "rows": [
          [
            "Charge–charge",
            "1/r",
            "Point charges, unscreened medium"
          ],
          [
            "Charge–dipole",
            "1/r²",
            "Fixed orientation"
          ],
          [
            "Dipole–dipole",
            "1/r³",
            "Fixed orientation"
          ],
          [
            "London dispersion",
            "−C₆/r⁶",
            "Long-range nonretarded limit"
          ],
          [
            "Short-range repulsion",
            "Very steep with decreasing r",
            "Electron cloud overlap"
          ]
        ]
      },
      {
        "title": "Macromolecular covalent linkages",
        "headers": [
          "Linkage",
          "Groups joined",
          "Example"
        ],
        "rows": [
          [
            "Peptide",
            "Carboxyl and amino",
            "Polypeptide"
          ],
          [
            "O-glycosidic",
            "Anomeric carbon and O",
            "Polysaccharide"
          ],
          [
            "Phosphodiester",
            "Phosphate between two alcohol groups",
            "Nucleic acid backbone"
          ],
          [
            "Carboxylic ester",
            "Carboxyl and alcohol",
            "Triacylglycerol"
          ],
          [
            "Disulfide",
            "Two sulfur atoms",
            "Protein crosslink"
          ]
        ]
      },
      {
        "title": "Bonds in biological macromolecules",
        "headers": [
          "Macromolecule",
          "Main covalent scaffold",
          "Common additional feature"
        ],
        "rows": [
          [
            "Protein",
            "Peptide backbone",
            "Disulfide crosslinks in some proteins"
          ],
          [
            "DNA/RNA",
            "Phosphodiester backbone",
            "N-glycosidic base–sugar link"
          ],
          [
            "Polysaccharide",
            "Glycosidic linkages",
            "Branch-specific linkages"
          ],
          [
            "Glycerolipid",
            "Ester or ether-linked chains",
            "Phosphate ester in phospholipids"
          ]
        ]
      },
      {
        "title": "Effects of environment on molecular interactions",
        "headers": [
          "Change",
          "Likely consequence",
          "Qualification"
        ],
        "rows": [
          [
            "pH changes",
            "Changes ionisation",
            "Depends on pKa"
          ],
          [
            "Ionic strength rises",
            "Screens charge interactions",
            "Can also alter solubility"
          ],
          [
            "Temperature rises",
            "Changes thermal motion and equilibria",
            "Hydrophobic effect is not uniformly weakened"
          ],
          [
            "Reduced solvent polarity",
            "May favour charge pairing",
            "Desolvation matters"
          ],
          [
            "Reducing agent",
            "May break disulfides",
            "Does not hydrolyse peptide bonds under usual conditions"
          ]
        ]
      },
      {
        "title": "Stabilisation across biological structures",
        "headers": [
          "Structure",
          "Covalent scaffold",
          "Major noncovalent contributors"
        ],
        "rows": [
          [
            "Protein",
            "Peptide chain",
            "Hydrophobic effect, H-bonds, packing, electrostatics"
          ],
          [
            "DNA duplex",
            "Phosphodiester chains",
            "Base stacking, pairing, ion screening"
          ],
          [
            "RNA fold",
            "Phosphodiester chain",
            "Pairing, stacking, metal-ion interactions"
          ],
          [
            "Lipid bilayer",
            "Individual lipid molecules",
            "Hydrophobic effect, chain packing, headgroup interactions"
          ]
        ]
      }
    ]
  },
  {
    "slug": "water-ph-buffers",
    "title": "Water, pH and Buffers",
    "tables": [
      {
        "title": "Properties of water",
        "headers": [
          "Property",
          "Approximate value or feature",
          "Biological significance"
        ],
        "rows": [
          [
            "Molecular geometry",
            "Bent; 104.5°",
            "Polar solvent"
          ],
          [
            "Specific heat capacity",
            "4.18 J g⁻¹ K⁻¹ near room temperature",
            "Thermal buffering"
          ],
          [
            "Heat of vaporisation",
            "≈2.4 kJ/g near room temperature",
            "Evaporative cooling"
          ],
          [
            "Density maximum",
            "≈4 °C at ordinary pressure",
            "Ice floats on liquid water"
          ],
          [
            "Relative permittivity",
            "≈78 at 25 °C",
            "Solvates ions; screens charges"
          ],
          [
            "Surface tension",
            "Relatively high",
            "Cohesion and interfaces"
          ]
        ]
      },
      {
        "title": "Hydrogen bonding and water properties",
        "headers": [
          "Property",
          "Molecular basis",
          "Consequence"
        ],
        "rows": [
          [
            "Cohesion",
            "Dynamic H-bond network",
            "Continuous water columns"
          ],
          [
            "Surface tension",
            "Unbalanced attractions at interface",
            "Resistance to surface expansion"
          ],
          [
            "High heat capacity",
            "Energy needed to rearrange network",
            "Moderated temperature changes"
          ],
          [
            "Ice expansion",
            "Open crystalline H-bond network",
            "Lower density than liquid"
          ],
          [
            "Solvation",
            "Water dipoles and H-bonds",
            "Hydrates many polar solutes"
          ]
        ]
      },
      {
        "title": "Hydration shells",
        "headers": [
          "Solute",
          "Preferred water orientation",
          "Example"
        ],
        "rows": [
          [
            "Cation",
            "Oxygen end towards ion",
            "Na⁺"
          ],
          [
            "Anion",
            "Hydrogen ends towards ion",
            "Cl⁻"
          ],
          [
            "Polar neutral group",
            "H-bond donors/acceptors aligned",
            "Glucose"
          ],
          [
            "Nonpolar solute",
            "Water reorganises around exposed surface",
            "Hydrocarbon"
          ]
        ]
      },
      {
        "title": "Molecular solubility classes",
        "headers": [
          "Feature",
          "Hydrophilic",
          "Hydrophobic",
          "Amphipathic"
        ],
        "rows": [
          [
            "Representative group",
            "Charged or polar",
            "Hydrocarbon",
            "Polar head + nonpolar tail"
          ],
          [
            "Example",
            "Glucose",
            "Hexane",
            "Phospholipid"
          ],
          [
            "Water behaviour",
            "Often soluble",
            "Poorly soluble",
            "May self-assemble"
          ],
          [
            "Caveat",
            "Depends on entire molecule",
            "Not identical to insolubility",
            "Assembly depends on concentration and geometry"
          ]
        ]
      },
      {
        "title": "Acid–base theories",
        "headers": [
          "Theory",
          "Acid",
          "Base",
          "Example"
        ],
        "rows": [
          [
            "Arrhenius",
            "Increases aqueous H₃O⁺",
            "Increases aqueous OH⁻",
            "HCl / NaOH"
          ],
          [
            "Brønsted–Lowry",
            "Proton donor",
            "Proton acceptor",
            "NH₄⁺ / NH₃"
          ],
          [
            "Lewis",
            "Electron-pair acceptor",
            "Electron-pair donor",
            "BF₃ / NH₃"
          ]
        ]
      },
      {
        "title": "Strong and weak acids",
        "headers": [
          "Feature",
          "Strong acid",
          "Weak acid"
        ],
        "rows": [
          [
            "Dissociation in dilute water",
            "Essentially complete",
            "Partial"
          ],
          [
            "Ka",
            "Large",
            "Smaller"
          ],
          [
            "Conjugate base",
            "Very weak",
            "Relatively stronger"
          ],
          [
            "Example",
            "HCl",
            "Acetic acid"
          ],
          [
            "pH comparison",
            "Usually lower at same formal concentration",
            "Usually higher"
          ]
        ]
      },
      {
        "title": "Strong and weak bases",
        "headers": [
          "Feature",
          "Strong base",
          "Weak base"
        ],
        "rows": [
          [
            "Behaviour in dilute water",
            "Effectively supplies OH⁻",
            "Partial protonation/hydrolysis"
          ],
          [
            "Example",
            "NaOH",
            "NH₃"
          ],
          [
            "Conjugate acid",
            "Very weak for OH⁻",
            "Relatively stronger"
          ],
          [
            "pH comparison",
            "Usually higher at same formal concentration",
            "Usually lower"
          ]
        ]
      },
      {
        "title": "Conjugate acid–base pairs",
        "headers": [
          "Acid",
          "Conjugate base",
          "Difference"
        ],
        "rows": [
          [
            "H₃O⁺",
            "H₂O",
            "One H⁺"
          ],
          [
            "H₂O",
            "OH⁻",
            "One H⁺"
          ],
          [
            "CH₃COOH",
            "CH₃COO⁻",
            "One H⁺"
          ],
          [
            "NH₄⁺",
            "NH₃",
            "One H⁺"
          ],
          [
            "H₂PO₄⁻",
            "HPO₄²⁻",
            "One H⁺"
          ],
          [
            "H₂CO₃",
            "HCO₃⁻",
            "One H⁺"
          ]
        ]
      },
      {
        "title": "pH, pOH, pKa and pKb",
        "headers": [
          "Quantity",
          "Definition",
          "Meaning"
        ],
        "rows": [
          [
            "pH",
            "−log₁₀ a(H⁺)",
            "Hydrogen-ion activity"
          ],
          [
            "pOH",
            "−log₁₀ a(OH⁻)",
            "Hydroxide-ion activity"
          ],
          [
            "pKa",
            "−log₁₀ Ka",
            "Lower value: stronger acid"
          ],
          [
            "pKb",
            "−log₁₀ Kb",
            "Lower value: stronger base"
          ],
          [
            "Relationship",
            "pH + pOH = pKw",
            "≈14 at 25 °C"
          ]
        ]
      },
      {
        "title": "Acid and base equilibrium constants",
        "headers": [
          "Constant",
          "Activity expression",
          "Interpretation"
        ],
        "rows": [
          [
            "Ka",
            "a(H⁺)a(A⁻)/a(HA)",
            "Acid dissociation"
          ],
          [
            "Kb",
            "a(BH⁺)a(OH⁻)/a(B)",
            "Base reaction with water"
          ],
          [
            "Kw",
            "a(H⁺)a(OH⁻)",
            "Water ion product; ≈10⁻¹⁴ at 25 °C"
          ],
          [
            "Conjugate pair",
            "Ka × Kb = Kw",
            "Same temperature and medium convention"
          ]
        ]
      },
      {
        "title": "Typical pKa values",
        "headers": [
          "Group or acid",
          "Approximate pKa",
          "Predominant form near pH 7"
        ],
        "rows": [
          [
            "Asp/Glu side-chain carboxyl",
            "≈4",
            "Carboxylate (−)"
          ],
          [
            "Histidine imidazolium",
            "≈6",
            "Mostly neutral"
          ],
          [
            "Cysteine thiol",
            "≈8.3",
            "Mostly thiol"
          ],
          [
            "Tyrosine phenol",
            "≈10.1",
            "Mostly phenol"
          ],
          [
            "Lysine ε-ammonium",
            "≈10.5",
            "Positive"
          ],
          [
            "Arginine guanidinium",
            "≈12.5",
            "Positive"
          ],
          [
            "Acetic acid",
            "4.76",
            "Acetate"
          ],
          [
            "Caution",
            "Representative free-residue values",
            "Protein microenvironment shifts pKa"
          ]
        ]
      },
      {
        "title": "Protonation relative to pH and pKa",
        "headers": [
          "Condition",
          "Acid pair HA/A⁻",
          "Base pair BH⁺/B"
        ],
        "rows": [
          [
            "pH = pKa − 1",
            "≈91% HA",
            "≈91% BH⁺"
          ],
          [
            "pH = pKa",
            "50% HA",
            "50% BH⁺"
          ],
          [
            "pH = pKa + 1",
            "≈91% A⁻",
            "≈91% B"
          ],
          [
            "pH = pKa + 2",
            "≈99% A⁻",
            "≈99% B"
          ],
          [
            "Assumption",
            "Ideal activity ratio",
            "Single independent ionisation"
          ]
        ]
      },
      {
        "title": "Acidic and basic buffers",
        "headers": [
          "Feature",
          "Acidic example",
          "Basic example"
        ],
        "rows": [
          [
            "Pair",
            "Acetic acid/acetate",
            "NH₄⁺/NH₃"
          ],
          [
            "Working centre",
            "pH ≈4.76",
            "pH ≈9.25"
          ],
          [
            "Added H⁺",
            "Consumed by acetate",
            "Consumed by NH₃"
          ],
          [
            "Added OH⁻",
            "Consumed by acetic acid",
            "Consumed by NH₄⁺"
          ],
          [
            "Typical range",
            "pKa ±1",
            "pKa ±1"
          ]
        ]
      },
      {
        "title": "Biological buffer systems",
        "headers": [
          "System",
          "Conjugate pair or groups",
          "Primary role"
        ],
        "rows": [
          [
            "Bicarbonate",
            "CO₂/HCO₃⁻ (apparent pair)",
            "Extracellular pH"
          ],
          [
            "Phosphate",
            "H₂PO₄⁻/HPO₄²⁻",
            "Intracellular and urinary buffering"
          ],
          [
            "Proteins",
            "Ionisable side chains",
            "Cellular and plasma buffering"
          ],
          [
            "Hemoglobin",
            "Histidines and other ionisable groups",
            "Erythrocyte buffering"
          ]
        ]
      },
      {
        "title": "Bicarbonate, phosphate and protein buffers",
        "headers": [
          "Feature",
          "Bicarbonate",
          "Phosphate",
          "Protein"
        ],
        "rows": [
          [
            "Typical context",
            "Blood extracellular fluid",
            "Cells and urine",
            "Cells and blood"
          ],
          [
            "pKa near physiological conditions",
            "Apparent ≈6.1",
            "Second pKa ≈6.8–7.2 depending medium",
            "Varies by residue"
          ],
          [
            "Regulation",
            "Lungs and kidneys",
            "Renal handling and cellular metabolism",
            "Protein concentration and protonation"
          ],
          [
            "Open system effect",
            "CO₂ exchange",
            "No comparable gas exchange",
            "No comparable gas exchange"
          ]
        ]
      },
      {
        "title": "Laboratory buffers",
        "headers": [
          "Buffer",
          "Approximate pKa at 25 °C",
          "Typical usable pH range"
        ],
        "rows": [
          [
            "Acetate",
            "4.76",
            "3.8–5.8"
          ],
          [
            "MES",
            "6.1",
            "5.1–7.1"
          ],
          [
            "Phosphate (second)",
            "≈7.2",
            "6.2–8.2"
          ],
          [
            "MOPS",
            "7.2",
            "6.2–8.2"
          ],
          [
            "HEPES",
            "7.5",
            "6.5–8.5"
          ],
          [
            "Tris",
            "8.1",
            "7.1–9.1"
          ],
          [
            "Borate",
            "9.2",
            "8.2–10.2"
          ],
          [
            "Note",
            "Values depend on ionic strength",
            "Ranges approximate pKa ±1"
          ]
        ]
      },
      {
        "title": "Choosing a laboratory buffer",
        "headers": [
          "Buffer",
          "Useful feature",
          "Potential limitation"
        ],
        "rows": [
          [
            "Tris",
            "Widely used around pH 8",
            "Strong temperature-dependent pKa"
          ],
          [
            "HEPES",
            "Near physiological pH",
            "Can participate in light-driven side reactions"
          ],
          [
            "MOPS",
            "Near neutral pH",
            "Check assay compatibility"
          ],
          [
            "MES",
            "Mildly acidic range",
            "Not optimal at pH 8"
          ],
          [
            "Phosphate",
            "Common and inexpensive",
            "May precipitate with divalent ions; interacts with phosphate assays"
          ]
        ]
      },
      {
        "title": "Factors affecting buffer capacity",
        "headers": [
          "Factor",
          "Effect"
        ],
        "rows": [
          [
            "Total buffer concentration increases",
            "Capacity generally increases"
          ],
          [
            "pH approaches pKa",
            "Capacity approaches maximum for simple monoprotic pair"
          ],
          [
            "Large acid/base addition",
            "Buffer components depleted"
          ],
          [
            "Dilution",
            "Capacity per volume decreases"
          ],
          [
            "Temperature changes",
            "pKa and measured pH can shift"
          ]
        ]
      },
      {
        "title": "Buffer concentration and capacity",
        "headers": [
          "Feature",
          "10 mM total buffer",
          "100 mM total buffer"
        ],
        "rows": [
          [
            "Acid/base ratio",
            "1:1",
            "1:1"
          ],
          [
            "Initial ideal pH",
            "pKa",
            "pKa"
          ],
          [
            "After 1 mM strong acid",
            "pKa + log(4/6) ≈ pKa −0.176",
            "pKa + log(49/51) ≈ pKa −0.017"
          ],
          [
            "Relative capacity",
            "Lower",
            "About 10× higher near pKa"
          ],
          [
            "Assumption",
            "Negligible volume change",
            "Same temperature and ideal solution"
          ]
        ]
      },
      {
        "title": "Strong and weak acid titration",
        "headers": [
          "Feature",
          "Strong acid + strong base",
          "Weak acid + strong base"
        ],
        "rows": [
          [
            "Initial pH",
            "Lower at same concentration",
            "Higher"
          ],
          [
            "Buffer region",
            "No distinct weak-acid buffer region",
            "Present"
          ],
          [
            "Half-equivalence",
            "Not a pKa reading",
            "pH ≈ pKa"
          ],
          [
            "Equivalence pH at 25 °C",
            "≈7",
            "Typically >7"
          ],
          [
            "After excess base",
            "Excess OH⁻ dominates",
            "Excess OH⁻ dominates"
          ]
        ]
      },
      {
        "title": "Monoprotic and polyprotic acid titration",
        "headers": [
          "Feature",
          "Monoprotic",
          "Diprotic",
          "Triprotic"
        ],
        "rows": [
          [
            "Ionisable protons",
            "1",
            "2",
            "3"
          ],
          [
            "Example",
            "Acetic acid",
            "Carbonic acid",
            "Phosphoric acid"
          ],
          [
            "Possible equivalence steps",
            "1",
            "2",
            "3"
          ],
          [
            "Distinct observed steps",
            "Usually 1",
            "Depends on Ka separation",
            "Depends on Ka separation"
          ],
          [
            "Half-equivalence",
            "pH ≈ pKa",
            "Individual pKa when steps resolved",
            "Individual pKa when steps resolved"
          ]
        ]
      },
      {
        "title": "Temperature effects on buffer pH",
        "headers": [
          "Buffer or system",
          "Typical behaviour when temperature rises at fixed ratio"
        ],
        "rows": [
          [
            "Tris",
            "pKa decreases ≈0.028 per °C"
          ],
          [
            "HEPES",
            "pKa decreases ≈0.014 per °C"
          ],
          [
            "Phosphate",
            "Smaller temperature dependence than Tris near neutral pH"
          ],
          [
            "Pure water",
            "pKw decreases near ambient temperature; neutral pH decreases"
          ],
          [
            "Practical rule",
            "Adjust and measure pH at intended assay temperature"
          ]
        ]
      },
      {
        "title": "Acid–base equations",
        "headers": [
          "Quantity",
          "Equation",
          "Conditions"
        ],
        "rows": [
          [
            "pH",
            "−log₁₀ a(H⁺)",
            "Activity-based definition"
          ],
          [
            "pOH",
            "−log₁₀ a(OH⁻)",
            "Activity-based definition"
          ],
          [
            "pKa",
            "−log₁₀ Ka",
            "Dimensionless equilibrium constant"
          ],
          [
            "Henderson–Hasselbalch",
            "pH = pKa + log₁₀[a(A⁻)/a(HA)]",
            "Use concentrations as dilute approximation"
          ],
          [
            "Neutral pH",
            "pKw/2",
            "Pure water at stated temperature"
          ],
          [
            "Conjugate pair",
            "pKa + pKb = pKw",
            "Same temperature"
          ],
          [
            "Bicarbonate blood buffer",
            "pH ≈6.1 + log₁₀([HCO₃⁻]/(0.03 × PCO₂))",
            "37 °C; mM and mmHg"
          ]
        ]
      }
    ]
  }
];
