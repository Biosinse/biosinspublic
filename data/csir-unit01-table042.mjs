// Unit 01, Chemical Bonds and Molecular Interactions, table 24.
export const environmentalInteractionsTable = {
  "title": "Effects of pH, temperature and solvent on molecular interactions",
  "headers": [
    "Property",
    "pH",
    "Temperature",
    "Solvent composition"
  ],
  "rows": [
    [
      "Primary effect",
      "Changes protonation and charge states of ionisable groups.",
      "Changes thermal motion and the relative free energies of molecular states.",
      "Changes hydration, polarity, dielectric response and competition between solute–solvent and solute–solute contacts."
    ],
    [
      "Salt bridges and electrostatic interactions",
      "Protonation of a carboxylate at sufficiently low pH removes its negative charge; deprotonation of a basic group at sufficiently high pH can remove its positive charge.",
      "Changes permittivity, protonation equilibria and the free-energy contribution of electrostatic contacts; no universal direction of effect.",
      "Increasing ionic strength can screen both attractions and repulsions. A lower-permittivity medium can strengthen bare charge interactions but also increase the energetic cost of exposing charges."
    ],
    [
      "Hydrogen bonding",
      "Can change the availability of donors and acceptors. For example, protonation of a neutral histidine imidazole nitrogen removes that nitrogen's acceptor capacity.",
      "Thermal unfolding can disrupt ordered hydrogen-bond networks, but the stability of an individual contact depends on its environment and competing solvent contacts.",
      "Water and urea can compete for polar groups. Changes in solvent–solute hydrogen bonding can favour either folded or unfolded states."
    ],
    [
      "Hydrophobic association",
      "Nonpolar hydrocarbon groups are not directly titrated over ordinary biological pH ranges; nearby ionisable groups can change the solubility and association of the whole molecule.",
      "Hydrophobic hydration and association are temperature dependent; their enthalpic and entropic contributions vary with temperature and solute size.",
      "Water commonly favours burial of nonpolar surfaces. Changing solvent composition alters the free-energy balance of exposing those surfaces."
    ],
    [
      "Dispersion and packing",
      "Changes in protonation may alter conformation and hence packing contacts, rather than switching dispersion off.",
      "Thermal fluctuations can change contact distances and packing; dispersion remains present.",
      "Solvation and molecular rearrangement can change the effective contribution of dispersion to association."
    ],
    [
      "Covalent connectivity",
      "Ordinary pH shifts primarily affect noncovalent contacts; sufficiently extreme acid or base conditions can also cause covalent chemical reactions.",
      "Ordinary thermal denaturation need not hydrolyse the peptide or phosphodiester backbone. Prolonged or extreme heating can cause chemical damage.",
      "Urea can unfold proteins without requiring reduction of disulfides or cleavage of peptide bonds. Reducing agents specifically alter susceptible disulfide connectivity."
    ],
    [
      "Protein folding stability",
      "A shift away from a protein's stable pH range can destabilize native contacts or increase charge repulsion. The most stable pH is not necessarily its isoelectric point.",
      "Heat denaturation can occur when the unfolded ensemble becomes favoured. Some proteins also undergo cold denaturation; the stability curve is not universally monotonic.",
      "Denaturants such as urea and guanidinium chloride can favour unfolded states through differential solvation and interactions with exposed protein groups."
    ],
    [
      "Nucleic-acid stability",
      "Extreme pH can alter base protonation and disrupt ordinary pairing; alkaline conditions can promote RNA backbone cleavage through the 2′-OH group.",
      "Heating promotes duplex melting by changing the free-energy balance of pairing and stacking. Melting temperature depends on sequence, salt and, where relevant, strand concentration.",
      "Monovalent counterions often stabilize DNA duplexes by reducing phosphate repulsion. Mg²⁺ can support RNA tertiary folding through screening and specific binding."
    ],
    [
      "Enzyme function",
      "Alters the ionisation of catalytic residues and substrates; activity may fall without global unfolding.",
      "Reaction rates often increase initially with temperature, but thermal inactivation can eventually dominate. Apparent temperature optima depend on assay conditions and duration.",
      "Solvent composition, ionic strength and cofactor availability can change substrate binding, catalytic chemistry and structural stability."
    ],
    [
      "Quantitative illustration",
      "For an isolated ionisable acid group, [A⁻]/[HA] = 10^(pH − pKa). At pH = pKa, the two forms are equally abundant in the ideal model.",
      "For a reversible two-state unfolding transition, ΔGᵤ = ΔHᵤ − TΔSᵤ; at the equilibrium melting temperature ΔGᵤ = 0. The enthalpy and entropy may themselves vary with temperature.",
      "At fixed charges and separation in an ideal uniform dielectric, bare electrostatic energy is proportional to 1/εᵣ. Actual binding free energies also include hydration and other contributions."
    ],
    [
      "Experimental comparison",
      "Change pH while controlling ionic strength, temperature and buffer composition as far as possible; consider buffer-specific interactions.",
      "Measure a reversible temperature series at controlled composition; check for aggregation and time-dependent inactivation before interpreting an apparent melting transition thermodynamically.",
      "Vary one solvent component or denaturant concentration at controlled pH and temperature; account for specific-ion effects and changes in solvent activity."
    ],
    [
      "Key interpretation",
      "Loss of activity after changing pH is not proof of denaturation; altered catalytic protonation may be sufficient.",
      "A higher temperature does not weaken every molecular interaction in the same way; the relevant quantity is the net free-energy difference between states.",
      "Solvent effects cannot be explained solely by dielectric constant or by breaking hydrogen bonds. Multiple interactions and solvent reorganization contribute together."
    ]
  ],
  "abbreviations": [
    [
      "pKa",
      "negative logarithm of the acid dissociation constant"
    ],
    [
      "HA, A⁻",
      "protonated acid and its conjugate base"
    ],
    [
      "ΔGᵤ",
      "Gibbs free-energy change of unfolding"
    ],
    [
      "ΔHᵤ",
      "enthalpy change of unfolding"
    ],
    [
      "ΔSᵤ",
      "entropy change of unfolding"
    ],
    [
      "T",
      "absolute temperature"
    ],
    [
      "εᵣ",
      "relative permittivity"
    ]
  ]
};
