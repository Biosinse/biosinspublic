// Original syllabus-first Life Sciences tables. Source links and model limitations are recorded in the audit.
export const bondBatch10 = [
  {
    "title": "Hydrogen bonding in DNA, RNA and proteins",
    "headers": [
      "Property",
      "DNA",
      "RNA",
      "Proteins"
    ],
    "rows": [
      [
        "Main interacting groups",
        "Nucleobase amino, carbonyl and ring nitrogen sites",
        "Nucleobase sites; ribose 2′-OH can also donate and accept",
        "Peptide carbonyl O and N–H; suitable side-chain groups"
      ],
      [
        "Canonical pairing or backbone pattern",
        "A–T: 2; G–C: 3 hydrogen bonds",
        "A–U: 2; G–C: 3 hydrogen bonds",
        "α helix: carbonyl O of residue i accepts from N–H of i+4"
      ],
      [
        "Alternative patterns",
        "Noncanonical base pairs may form, including Hoogsteen arrangements",
        "G–U wobble typically has 2 hydrogen bonds; many other noncanonical pairs occur",
        "3₁₀ helix: i→i+3; π helix: i→i+5"
      ],
      [
        "β sheet or stem",
        "Base pairing usually between antiparallel complementary DNA strands",
        "Paired stems can occur within one RNA chain",
        "Backbone hydrogen bonds link β strands; parallel or antiparallel"
      ],
      [
        "Tertiary contacts",
        "Contacts with other DNA regions and proteins; local base-pair rearrangements",
        "Base triples and interactions involving ribose hydroxyl groups",
        "Side-chain–side-chain and side-chain–backbone hydrogen bonds"
      ],
      [
        "Structural specificity",
        "Base-pair geometry and exposed groove groups influence recognition",
        "Varied base-pair geometries and 2′-OH groups support complex folding",
        "Donor–acceptor orientation constrains folding and ligand recognition"
      ],
      [
        "Important exception",
        "GC content often correlates with higher melting temperature, but stacking, sequence, salt and length also matter",
        "G–U pairing can be a normal structural feature rather than an error",
        "Internal proline lacks backbone N–H; its carbonyl can still accept"
      ],
      [
        "Effect of denaturation",
        "Base pairing and stacking are disrupted during melting; phosphodiester backbone normally remains intact",
        "Secondary and tertiary contacts can unfold; Mg²⁺ and monovalent ions influence stability",
        "Secondary and tertiary contacts can be disrupted without peptide-bond hydrolysis"
      ],
      [
        "Biological recognition",
        "Complementary strand association; protein recognition of base edges",
        "Codon–anticodon pairing; RNA structural motifs",
        "Enzyme–substrate binding; antibody–antigen and protein–protein recognition"
      ]
    ]
  },
  {
    "title": "London dispersion, dipole–dipole and dipole-induced dipole interactions",
    "headers": [
      "Property",
      "London dispersion",
      "Permanent dipole–dipole",
      "Dipole-induced dipole"
    ],
    "rows": [
      [
        "Origin",
        "Correlated instantaneous electron-density fluctuations",
        "Interaction of permanent charge separations",
        "Electric field of a permanent dipole polarizes another electron cloud"
      ],
      [
        "Permanent dipole requirement",
        "None; occurs between all atoms and molecules",
        "Both partners have permanent dipoles",
        "At least one partner has a permanent dipole; other partner is polarizable"
      ],
      [
        "Attraction or repulsion",
        "Attractive dispersion contribution; short-range overlap also produces separate repulsion",
        "Orientation dependent; favorable alignment attracts and unfavorable alignment repels",
        "Induction contribution generally attractive"
      ],
      [
        "Distance dependence in idealized long-range models",
        "Energy approximately proportional to −1/r⁶",
        "Fixed dipole orientations: energy proportional to 1/r³ with an angular factor; freely rotating thermal average approximately −1/r⁶",
        "Energy approximately proportional to −1/r⁶ for a dipole inducing a dipole in an isotropically polarizable partner"
      ],
      [
        "Factors increasing interaction",
        "Higher polarizability and favorable close packing",
        "Larger dipoles and favorable orientation",
        "Larger permanent dipole and higher partner polarizability"
      ],
      [
        "Biological example",
        "Close packing of nonpolar side chains; contribution to nucleobase stacking",
        "Interactions among peptide carbonyl and other polar groups",
        "Polar groups near polarizable aromatic or hydrocarbon regions"
      ],
      [
        "Common misconception",
        "Dispersion also occurs between polar molecules",
        "Molecules with polar bonds may have no net permanent dipole",
        "Not the same as interaction between two fluctuating dipoles"
      ],
      [
        "Biological interpretation",
        "Many weak contacts contribute to molecular fit",
        "Local orientation can influence protein and ligand structures",
        "Often contributes together with dispersion and electrostatics; not isolated experimentally by a single structural contact"
      ]
    ],
    "abbreviations": [
      [
        "r",
        "distance between interacting partners in the idealized long-range model"
      ]
    ]
  },
  {
    "title": "Factors affecting electrostatic interactions in biological systems",
    "headers": [
      "Factor",
      "Effect on electrostatic interaction",
      "Biological example or experimental prediction"
    ],
    "rows": [
      [
        "Sign of charges",
        "Opposite charges attract; like charges repel",
        "Lys⁺–Asp⁻ attraction; phosphate–phosphate repulsion in nucleic acids"
      ],
      [
        "Charge magnitude",
        "Larger absolute charges increase bare pair interaction at fixed distance and dielectric constant",
        "Divalent ions can interact strongly with anionic groups; hydration and coordination also matter"
      ],
      [
        "Separation distance",
        "In a uniform dielectric without ionic screening, pair energy varies as 1/r and force magnitude as 1/r²",
        "Doubling separation halves magnitude of pair energy and reduces force magnitude to one-quarter in this model"
      ],
      [
        "Dielectric environment",
        "Higher relative permittivity reduces bare Coulomb interaction at fixed charges and separation",
        "Water screens charge interactions; buried charges may interact strongly but incur desolvation costs"
      ],
      [
        "pH and protonation",
        "Changes charge states of titratable groups",
        "Protonating an Asp carboxylate at sufficiently low pH can remove its negative charge and weaken a Lys–Asp salt bridge"
      ],
      [
        "Ionic strength",
        "I = ½ Σ cᵢzᵢ²; higher I usually shortens the range of charge interactions in dilute electrolyte models",
        "100 mM NaCl gives I = 100 mM; 10 mM MgCl₂ gives I = 30 mM, assuming complete dissociation"
      ],
      [
        "Screening length",
        "At fixed temperature and dielectric constant, Debye length is proportional to I⁻¹ᐟ² in dilute solutions",
        "Increasing ionic strength fourfold halves the approximate screening length"
      ],
      [
        "Salt and DNA duplexes",
        "Counterions reduce repulsion between phosphate backbones",
        "Increasing monovalent salt often raises duplex melting temperature under otherwise matched conditions"
      ],
      [
        "Salt and protein–DNA binding",
        "Screening can weaken favorable electrostatic attraction as well as unfavorable repulsion",
        "Higher salt often weakens association of positively charged DNA-binding proteins; the net response depends on the binding mechanism"
      ],
      [
        "Metal ions and RNA",
        "Screening and specific ion coordination can promote compact RNA folds",
        "Mg²⁺ can stabilize RNA tertiary structure; chelation may disrupt Mg²⁺-dependent folding"
      ],
      [
        "Desolvation",
        "Removing water from charged groups carries an energetic cost",
        "A buried salt bridge is not automatically more stabilizing than a solvent-exposed one"
      ],
      [
        "Temperature and solvent",
        "Permittivity, ion distributions, protonation and binding entropy can change",
        "Temperature or solvent changes cannot be interpreted solely as a change in Coulomb attraction"
      ]
    ],
    "abbreviations": [
      [
        "I",
        "ionic strength"
      ],
      [
        "cᵢ",
        "molar concentration of ionic species i"
      ],
      [
        "zᵢ",
        "signed charge number of ionic species i"
      ],
      [
        "r",
        "separation between charges"
      ]
    ]
  }
];
