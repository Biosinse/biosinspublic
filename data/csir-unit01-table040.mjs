// Unit 01, Chemical Bonds and Molecular Interactions, table 22.
export const stericRepulsionTable = {
  "title": "Steric repulsion vs attractive molecular interactions",
  "headers": [
    "Property",
    "Steric repulsion",
    "Attractive molecular interactions"
  ],
  "rows": [
    [
      "Physical origin",
      "When nonbonded atoms approach too closely, their electron distributions overlap excessively. Short-range repulsion, including effects associated with the Pauli exclusion principle, rises steeply.",
      "Favourable interactions include dispersion, hydrogen bonding and electrostatic attraction; their physical origins differ. Hydrophobic association is additionally solvent-mediated."
    ],
    [
      "Effect on potential energy",
      "Excessively close approach raises the energy sharply, making the arrangement unfavourable.",
      "An attractive contribution lowers the pair potential energy relative to separated partners under suitable conditions; association free energy also includes solvent and entropy changes."
    ],
    [
      "Distance dependence",
      "Becomes particularly important at very short separations. Effective atomic radii provide approximate guides to permissible nonbonded contacts.",
      "Attractive interactions have different distance dependences. For an isolated atom pair, long-range nonretarded dispersion varies approximately as −1/r⁶."
    ],
    [
      "Illustrative pair potential",
      "In the Lennard–Jones 12–6 model, the repulsive term is +4ε(σ/r)¹². The exponent is an empirical modelling choice, not an exact universal law.",
      "The attractive term in the same model is −4ε(σ/r)⁶. The model describes a simplified dispersion–repulsion balance, not all biological attractions."
    ],
    [
      "Equilibrium separation",
      "At very small separations repulsion dominates; at the energy minimum the net radial force is zero.",
      "The combined Lennard–Jones potential has its minimum U = −ε at r = 2¹ᐟ⁶σ. Attraction dominates the radial force beyond this minimum in this pair model."
    ],
    [
      "Protein backbone conformation",
      "Overlapping nonbonded atoms restrict combinations of backbone φ and ψ torsion angles, accounting for much of the excluded region of a Ramachandran plot.",
      "Favourable backbone hydrogen bonds and other interactions help stabilize particular accessible conformations, including α helices and β sheets."
    ],
    [
      "Glycine and proline",
      "Glycine lacks a carbon-containing side chain and generally has broader accessible backbone angles; proline's ring restricts φ rotation.",
      "Accessible conformations are not equally populated: hydrogen bonds, solvation and other interactions affect the distribution within allowed regions."
    ],
    [
      "Protein-core packing",
      "A bulky side chain introduced into a tightly packed core can cause clashes or require local rearrangement.",
      "Close, complementary packing can create numerous favourable dispersion contacts; a smaller substitution can leave a cavity and lose such contacts."
    ],
    [
      "Ligand recognition",
      "A ligand that overlaps protein atoms may bind poorly unless the pocket or ligand can rearrange.",
      "A ligand with compatible shape and chemical groups can form favourable contacts with the binding pocket; attraction alone does not guarantee high affinity."
    ],
    [
      "Nucleic-acid structure",
      "The size and placement of sugar and base groups restrict possible conformations; clashes can disfavour particular base-pair or backbone arrangements.",
      "Complementary hydrogen bonding and stacking help stabilize compatible nucleic-acid structures."
    ],
    [
      "Role in molecular specificity",
      "Excludes many unsuitable arrangements and contributes to discrimination between different molecular shapes.",
      "Selects energetically favourable arrangements among accessible structures; donor–acceptor geometry and electrostatic complementarity can contribute specificity."
    ],
    [
      "Mutation-based interpretation",
      "A small-to-large amino-acid substitution may introduce a clash, but accommodation through rearrangement is possible.",
      "Changing a favourable interacting group may weaken binding; the observed effect depends on the combined changes in packing, solvation and conformation."
    ],
    [
      "Essential distinction",
      "Avoiding clashes is necessary for most stable conformations, but a clash-free arrangement is not necessarily the most stable.",
      "Attraction cannot compensate without limit for excessive atomic overlap. Stable molecular arrangements reflect the balance of repulsion, favourable interactions and entropy."
    ]
  ],
  "abbreviations": [
    [
      "r",
      "interatomic separation"
    ],
    [
      "U",
      "pair potential energy"
    ],
    [
      "ε",
      "Lennard–Jones well depth"
    ],
    [
      "σ",
      "separation at which the Lennard–Jones potential crosses zero"
    ],
    [
      "φ, ψ",
      "protein backbone torsion angles"
    ]
  ]
};
