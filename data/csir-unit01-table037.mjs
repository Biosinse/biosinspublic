// Unit 01, Chemical Bonds and Molecular Interactions, table 19.
export const disulfideStabilityTable = {
  "title": "Disulfide bonds vs noncovalent interactions in protein stability",
  "headers": [
    "Property",
    "Disulfide bonds",
    "Noncovalent interactions"
  ],
  "rows": [
    [
      "Chemical nature",
      "Covalent sulfur–sulfur cross-links between cysteine side chains.",
      "Hydrogen bonding, electrostatic contacts, van der Waals interactions and solvent-mediated hydrophobic association collectively contribute to stability."
    ],
    [
      "Formation",
      "Oxidation of two cysteine thiol groups forms a disulfide linkage: 2 R–SH ⇌ R–S–S–R + 2 H⁺ + 2 e⁻.",
      "Arise when compatible groups approach one another in favourable orientations and environments; no new covalent cross-link is required."
    ],
    [
      "Structural levels",
      "Intrachain bonds constrain tertiary structure; interchain bonds can connect subunits in quaternary structures.",
      "Backbone hydrogen bonds support secondary structure; packing, electrostatic contacts and other interactions contribute to tertiary and quaternary structures."
    ],
    [
      "Thermodynamic contribution",
      "A cross-link can restrict the conformations accessible to the unfolded chain, lowering its conformational entropy and favouring the folded state. Strain and other energetic effects can modify this benefit.",
      "Folding reflects the combined free-energy changes of contacts, hydration and conformational entropy. Individual contact energies cannot simply be added to predict stability."
    ],
    [
      "Occurrence in cells",
      "Common in secreted proteins and extracellular domains of membrane proteins; oxidative folding often occurs in the endoplasmic reticulum lumen. Stable structural disulfides are less common in the reducing cytosol, with exceptions.",
      "Essential to proteins in both intracellular and extracellular environments, whether or not disulfide bonds are present."
    ],
    [
      "Examples",
      "Intrachain disulfides in ribonuclease A; interchain disulfides connecting antibody polypeptides.",
      "Hydrogen bonds in α helices and β sheets, hydrophobic cores of soluble proteins and salt bridges between charged side chains."
    ],
    [
      "Effect of heat or chaotropes",
      "Nonreducing heat or urea treatment can unfold a protein while leaving its disulfide connectivity intact; extreme conditions can cause additional chemical changes.",
      "Heat and chaotropes can destabilise the ensemble of native contacts and alter hydration, leading to unfolding without ordinary peptide-bond hydrolysis."
    ],
    [
      "Effect of reducing agents",
      "Dithiothreitol or β-mercaptoethanol can reduce S–S cross-links to thiols, provided the groups are accessible under suitable conditions.",
      "Reducing agents do not generally cleave hydrogen bonds or hydrophobic contacts by the same chemical mechanism. Loss of disulfides can indirectly disrupt these interactions through unfolding."
    ],
    [
      "Reversibility",
      "Can undergo reduction, oxidation and thiol–disulfide exchange; re-formation may generate correct or incorrect cysteine pairings.",
      "Contacts can dissociate and re-form during conformational changes; reversible contacts do not guarantee that a denatured protein will refold without aggregation."
    ],
    [
      "Folding fidelity",
      "Protein disulfide isomerase facilitates disulfide formation and rearrangement in the ER; incorrect cross-links may trap nonnative conformations.",
      "Favourable native interactions and the broader folding energy landscape guide conformational selection; chaperones can limit aggregation and assist folding."
    ],
    [
      "Anfinsen experiment",
      "Native ribonuclease A has four disulfide bonds. Correct reoxidation after removal of denaturant and reductant restores activity under appropriate conditions; premature oxidation in denaturant can produce scrambled disulfides.",
      "Removal of urea permits the polypeptide to regain favourable native contacts. The experiment demonstrates the importance of amino-acid sequence and appropriate folding conditions."
    ],
    [
      "Reducing vs nonreducing gel electrophoresis",
      "An interchain disulfide-linked dimer may migrate as a linked species under nonreducing SDS-PAGE and as separate chains under reducing SDS-PAGE. Intrachain disulfides can also affect mobility.",
      "SDS and heating typically disrupt many noncovalent associations in both preparations; migration differences do not by themselves establish native oligomeric state."
    ],
    [
      "Mutation-based prediction",
      "Replacing one cross-linking Cys with Ser prevents that particular disulfide; the remaining cysteine may participate in alternative contacts or exchange.",
      "Replacing a core hydrophobic residue with a polar residue or removing a hydrogen-bond donor may change folding stability, with effects dependent on local structure."
    ],
    [
      "Essential distinction",
      "A chemical cross-link is not automatically stabilising: misplaced or strained disulfides can impair folding or function.",
      "A protein can be highly stable without disulfides because its noncovalent interactions and solvent-dependent folding free energy can favour the native state."
    ]
  ],
  "abbreviations": [
    [
      "ER",
      "endoplasmic reticulum"
    ],
    [
      "SDS-PAGE",
      "sodium dodecyl sulfate–polyacrylamide gel electrophoresis"
    ]
  ]
};
