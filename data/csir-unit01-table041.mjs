// Unit 01, Chemical Bonds and Molecular Interactions, table 23.
export const enzymeBindingTable = {
  "title": "Covalent vs noncovalent binding in enzyme–substrate interactions",
  "headers": [
    "Property",
    "Noncovalent enzyme–substrate association",
    "Transient covalent enzyme–substrate intermediate"
  ],
  "rows": [
    [
      "Nature of interaction",
      "Substrate associates with an active site through complementary molecular contacts without creating a new covalent enzyme–substrate bond.",
      "A chemical step creates a temporary covalent linkage between the enzyme and the substrate or a substrate-derived group."
    ],
    [
      "Typical role in catalysis",
      "Recognizes, orients and positions the substrate. Contacts can favour the transition state relative to the ground state.",
      "Provides an alternative reaction pathway through a chemically distinct intermediate; the covalent linkage must subsequently be resolved for catalytic turnover."
    ],
    [
      "Participating groups",
      "Hydrogen-bond donors and acceptors, charged groups, aromatic surfaces and nonpolar regions can contribute to substrate association.",
      "A suitable enzyme nucleophile, such as an activated serine hydroxyl, cysteine thiolate or lysine amino group, can react with a substrate electrophile."
    ],
    [
      "Reaction sequence",
      "In a simple scheme E + S ⇌ ES → E + P, ES represents a reversible encounter or bound complex; additional noncovalent catalytic states may occur.",
      "A representative acyl-transfer sequence is E + S ⇌ ES → E–Ac + P₁ → E + P₂. E–Ac is the covalent acyl-enzyme intermediate; water participates in deacylation during hydrolysis."
    ],
    [
      "Selectivity",
      "Depends on the three-dimensional arrangement and chemical complementarity of the active site and substrate.",
      "Depends on initial recognition as well as positioning and chemical reactivity of the catalytic group and the substrate. Noncovalent contacts remain important."
    ],
    [
      "Energy and reaction rate",
      "Binding alone does not ensure catalysis; preferential transition-state stabilization and productive substrate positioning can lower the activation free energy.",
      "Creating an intermediate can lower the overall kinetic barrier through an alternative pathway. Merely forming a strong covalent bond does not guarantee rapid catalysis; its resolution must also be feasible."
    ],
    [
      "Reversibility and regeneration",
      "The substrate can often dissociate before reacting, and the product is released after chemistry.",
      "The transient enzyme–substrate bond is chemically broken or transferred during the catalytic cycle, restoring the enzyme. Covalent catalysis is not equivalent to irreversible inhibition."
    ],
    [
      "Protease example",
      "Aspartic proteases such as pepsin use catalytic aspartates and water to hydrolyse peptide bonds without a required covalent acyl-enzyme intermediate.",
      "Chymotrypsin forms an acyl-enzyme ester through its catalytic Ser195. Hydrolysis of the ester releases the remaining product and regenerates the serine hydroxyl."
    ],
    [
      "Other biochemical example",
      "Substrate binding in many dehydrogenases positions the substrate and cofactor for hydride transfer without requiring a covalent enzyme–substrate adduct.",
      "Class I fructose-bisphosphate aldolase forms a temporary imine (Schiff base) between an active-site lysine and the substrate-derived carbonyl group."
    ],
    [
      "Effect of active-site mutation",
      "Removing a favourable binding contact may alter substrate affinity, productive orientation or catalytic rate; effects depend on the local structure.",
      "Replacing a catalytic nucleophile, for example Ser195 with Ala in chymotrypsin, disrupts the normal covalent reaction pathway even if substrate recognition is partly retained."
    ],
    [
      "Experimental evidence",
      "Equilibrium binding measurements can estimate affinity when the reaction is prevented or appropriately modelled. A measured Michaelis constant is not generally equal to the equilibrium dissociation constant.",
      "Trapping and identifying a substrate-derived enzyme adduct can provide evidence of a covalent intermediate. Pre-steady-state product bursts may support a multistep mechanism but are not conclusive evidence of covalent bonding by themselves."
    ],
    [
      "Distinction from inhibition",
      "A reversible noncovalent inhibitor can occupy a substrate-binding site without being transformed by the normal catalytic reaction.",
      "An irreversible covalent inhibitor may produce a persistent inactive enzyme adduct, whereas a productive covalent catalytic intermediate is processed during turnover. Reversible covalent inhibitors also exist."
    ],
    [
      "Essential relationship",
      "Noncovalent recognition is a fundamental part of most enzyme–substrate interactions, including those involving covalent catalysis.",
      "Transient covalent catalysis is one of several catalytic strategies, not a universal requirement for enzyme activity. Both forms of interaction can occur in one catalytic cycle."
    ]
  ],
  "abbreviations": [
    [
      "E",
      "free enzyme"
    ],
    [
      "S",
      "substrate"
    ],
    [
      "ES",
      "noncovalent enzyme–substrate complex in the illustrated scheme"
    ],
    [
      "P, P₁, P₂",
      "reaction products"
    ],
    [
      "E–Ac",
      "acyl-enzyme intermediate"
    ]
  ]
};
