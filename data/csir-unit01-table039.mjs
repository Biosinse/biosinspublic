// Unit 01, Chemical Bonds and Molecular Interactions, table 21.
export const electrostaticScreeningTable = {
  "title": "Electrostatic screening vs dielectric shielding in biomolecules",
  "headers": [
    "Property",
    "Electrostatic screening by mobile ions",
    "Dielectric shielding by medium polarization"
  ],
  "rows": [
    [
      "Physical origin",
      "Mobile counterions accumulate preferentially near charged groups, while similarly charged ions tend to be depleted. This redistribution reduces the range of the electrostatic potential.",
      "Electric fields polarize the surrounding material, for example by preferentially orienting water dipoles. Polarization reduces the electrostatic interaction compared with vacuum in a uniform linear dielectric."
    ],
    [
      "Requirement",
      "Requires mobile charged species, such as dissolved electrolyte ions.",
      "Does not require dissolved ions; a polarizable medium can reduce electrostatic interactions even without added electrolyte."
    ],
    [
      "Principal controlling variable",
      "Ionic strength, I = ½ Σ cᵢzᵢ², where cᵢ is the molar concentration and zᵢ the charge number of ionic species i.",
      "Relative permittivity εᵣ, often called the dielectric constant in a static continuum model. It describes the medium's response to an electric field."
    ],
    [
      "Effect on pair interaction energy",
      "For weak potentials in a dilute homogeneous electrolyte, the Debye–Hückel model multiplies the dielectric Coulomb energy by exp(−r/λᴅ).",
      "Without mobile-ion screening, the pair energy of point charges in a homogeneous linear dielectric is U = q₁q₂/(4πε₀εᵣr). At fixed separation and charges, increasing εᵣ reduces its magnitude."
    ],
    [
      "Distance dependence",
      "In the idealized model, the screened interaction has an exponential attenuation factor in addition to the 1/r Coulomb dependence.",
      "For a uniform dielectric alone, energy retains the 1/r dependence; force magnitude retains the 1/r² dependence. The dielectric factor changes their magnitude."
    ],
    [
      "Characteristic length",
      "Debye length λᴅ characterizes the exponential decay of the screened potential. At fixed temperature and permittivity, λᴅ ∝ 1/√I.",
      "A uniform, ion-free dielectric does not by itself introduce a Debye screening length. Dielectric boundaries and spatially varying polarization can alter the field in more complex ways."
    ],
    [
      "Quantitative example",
      "In dilute aqueous solution near 25 °C, λᴅ ≈ 0.304/√I nm when I is expressed in mol/L. Increasing I from 0.010 to 0.040 mol/L reduces the estimated length from 3.04 to 1.52 nm.",
      "Water has a relative static permittivity of about 78 at 25 °C. In an ideal homogeneous water continuum, bare pair energy is therefore about 1/78 of the vacuum value at the same separation."
    ],
    [
      "Effect of charge sign",
      "Screens both attractive and repulsive charge–charge interactions. Added salt does not invariably stabilize or destabilize a biomolecular complex.",
      "In a uniform dielectric with higher εᵣ, both attraction and repulsion are reduced in magnitude relative to the corresponding lower-permittivity medium."
    ],
    [
      "DNA and RNA",
      "Counterion redistribution reduces repulsion between negatively charged phosphate groups. Specific Mg²⁺ binding and counterion condensation are additional phenomena not fully described by the simple dilute screening model.",
      "Water polarization reduces electrostatic interactions between exposed charged groups. Local hydration and dielectric heterogeneity near nucleic acids complicate a uniform-solvent description."
    ],
    [
      "Protein folding and binding",
      "Added salt may weaken exposed favourable salt bridges or reduce unfavourable charge repulsion. Mobile ions need not penetrate a buried protein interior.",
      "In a less polar protein interior, local charge interactions may be stronger than in water. However, removing hydration from a charged group can be energetically costly; a buried salt bridge is not automatically stabilizing."
    ],
    [
      "Experimental interpretation",
      "Varying electrolyte concentration at controlled pH changes ionic screening. At high concentrations, specific-ion effects, activity changes and altered hydration may also be important.",
      "Changing solvent composition may change dielectric response, but it can also alter protein conformation, protonation and solvation. A change in binding cannot automatically be attributed only to εᵣ."
    ],
    [
      "Relationship between mechanisms",
      "Ionic screening operates in a dielectric medium; its characteristic length also depends on the permittivity and temperature.",
      "Dielectric polarization and ionic redistribution coexist in aqueous electrolytes. Distinguishing their physical origins does not imply they are independent in all conditions."
    ],
    [
      "Model limitations",
      "Linear Debye–Hückel theory is an approximation for weak electrostatic potentials in dilute solutions; strong local fields and correlated multivalent ions can violate its assumptions.",
      "A single uniform permittivity is often insufficient for proteins, membranes and hydrated nucleic acids. Effective dielectric values depend on the model and molecular response."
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
      "εᵣ",
      "relative permittivity"
    ],
    [
      "ε₀",
      "vacuum permittivity"
    ],
    [
      "q₁, q₂",
      "interacting point charges"
    ],
    [
      "r",
      "separation distance"
    ],
    [
      "U",
      "electrostatic pair potential energy"
    ],
    [
      "λᴅ",
      "Debye screening length"
    ]
  ]
};
