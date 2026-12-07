// Unit 01, Chemical Bonds and Molecular Interactions, table 16.
export const interactionStrengthTable = {
  "title": "Relative strengths and biological significance of molecular interactions",
  "headers": [
    "Interaction",
    "Relative strength and environmental dependence",
    "Biological significance",
    "Example or perturbation"
  ],
  "rows": [
    [
      "Covalent bonds",
      "Generally far stronger per bond than ordinary noncovalent contacts; bond dissociation enthalpies are often hundreds of kJ/mol. These values are not folding or binding free energies.",
      "Provide persistent molecular connectivity in biological polymers.",
      "Peptide and phosphodiester backbones usually remain intact during ordinary thermal denaturation."
    ],
    [
      "Disulfide linkage",
      "A covalent S–S bond; more resistant to ordinary unfolding conditions than weak contacts, but susceptible to appropriate reducing agents.",
      "Can constrain protein conformation and stabilise extracellular or secreted proteins.",
      "Reduction of cystine to two cysteine thiols removes a covalent cross-link; unfolding need not itself break that link."
    ],
    [
      "Ion–ion attraction (salt bridge)",
      "Can be strong at favourable separation in a low-permittivity environment. Water, dissolved ions and the energetic cost of desolvation modify its net stabilising effect.",
      "Contributes to folding, oligomer association and recognition of charged ligands.",
      "Changing pH or ionic strength can weaken a Lys–Glu contact; the effect on overall folding is not universal."
    ],
    [
      "Ion–dipole attraction",
      "Depends on ionic charge, dipole magnitude, orientation and distance; hydration can involve many simultaneous contacts.",
      "Stabilises dissolved ions and influences ion selectivity, hydration and binding.",
      "Water oxygen atoms orient preferentially towards cations; hydration must be considered in binding ions to proteins."
    ],
    [
      "Hydrogen bond",
      "Typically weaker than a covalent bond. Strength varies with donor and acceptor identities, charge, geometry and competition with solvent.",
      "Provides directional constraints for secondary structure and molecular recognition.",
      "Backbone N–H···O=C contacts support α helices; canonical base pairing depends partly on hydrogen-bond geometry."
    ],
    [
      "Permanent dipole–dipole attraction",
      "Depends on dipole orientation, magnitude and separation; favourable or unfavourable alignments are possible.",
      "Influences orientations of polar groups in proteins and bound ligands.",
      "Interactions between peptide carbonyl dipoles can favour particular local arrangements."
    ],
    [
      "London dispersion (van der Waals attraction)",
      "Usually very weak for an individual atom pair; many contacts can contribute appreciably. Excessively close approach causes steep repulsion.",
      "Supports close molecular packing and shape complementarity.",
      "Nonpolar side-chain packing and base stacking include dispersion contributions."
    ],
    [
      "Hydrophobic effect",
      "No universal bond energy per contact. Free energy depends on exposed nonpolar area, solute size, temperature and solvent; it may be a major collective driving force.",
      "Promotes burial of nonpolar surfaces in many soluble proteins and assembly of membranes.",
      "Lipid bilayer formation reduces exposure of hydrocarbon tails to water."
    ],
    [
      "Aromatic stacking",
      "Combines dispersion, electrostatic and other effects; net favourability depends on geometry and environment rather than a fixed strength.",
      "Contributes to nucleic-acid stacking, aromatic residue packing and ligand binding.",
      "Adjacent DNA bases interact by stacking; duplex stability cannot be inferred solely from the number of hydrogen bonds."
    ],
    [
      "Cation–π attraction",
      "Interaction of a cation with an aromatic electron distribution; strength depends on ring properties, orientation, distance and solvation.",
      "Can assist recognition of charged groups in binding sites.",
      "A positively charged side chain can interact favourably with a suitably oriented aromatic ring."
    ],
    [
      "Metal coordination",
      "Metal–ligand bonding has variable covalent and electrostatic character; affinities depend on metal identity, ligand chemistry, protonation and competition.",
      "Supports catalysis, electron transfer, structural organisation and substrate binding.",
      "Zn²⁺ coordination in carbonic anhydrase and Mg²⁺ association with nucleotides are chemically distinct examples."
    ],
    [
      "Collective noncovalent association",
      "Many individually modest contacts may yield strong overall binding; their contributions need not be independent or additive.",
      "Permits selective recognition and reversible assembly without permanent covalent attachment.",
      "Enzyme–substrate and antibody–antigen interactions depend on complementary surfaces and the total binding free energy."
    ]
  ]
};
