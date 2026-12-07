// Original BioSins textbook-style comparisons. Half-lives are approximate physical half-lives.
export const atomicBatch02 = [
  {
    "title": "Stable and radioactive isotopes",
    "headers": [
      "Property",
      "Stable isotopes",
      "Radioactive isotopes"
    ],
    "rows": [
      [
        "Nuclear stability",
        "No spontaneous nuclear decay observed",
        "Spontaneously undergo nuclear decay"
      ],
      [
        "Proton and neutron counts",
        "Depend on nuclide; no universal N/Z ratio",
        "Unstable nuclear configuration or excited nuclear state"
      ],
      [
        "Nuclear change with time",
        "No observed spontaneous transformation",
        "Parent nuclides decrease; daughter nuclides form"
      ],
      [
        "Radiation from nuclear decay",
        "None",
        "α, β⁻, β⁺, γ or other emissions, depending on nuclide"
      ],
      [
        "Decay constant (λ)",
        "No measurable decay constant",
        "Probability of decay per unit time; typically constant for a nuclide under ordinary conditions"
      ],
      [
        "Physical half-life (t½)",
        "No finite measured decay half-life",
        "t½ = ln 2 / λ"
      ],
      [
        "Remaining parent nuclei",
        "Constant in a closed, nonreacting sample",
        "N(t) = N₀ exp(−λt)"
      ],
      [
        "Activity",
        "Zero for the stable nuclide itself",
        "Activity = λN; 1 Bq = 1 decay/s"
      ],
      [
        "Detection in biological studies",
        "Mass spectrometry, density separation or NMR where applicable",
        "Liquid scintillation, autoradiography or radiation detectors suited to emission"
      ],
      [
        "Hydrogen isotopes",
        "¹H, ²H (deuterium)",
        "³H (tritium) → ³He by β⁻ decay"
      ],
      [
        "Carbon isotopes",
        "¹²C, ¹³C",
        "¹⁴C → ¹⁴N by β⁻ decay"
      ],
      [
        "Nitrogen isotopes",
        "¹⁴N, ¹⁵N",
        "¹³N → ¹³C mainly by β⁺ decay"
      ],
      [
        "Oxygen isotopes",
        "¹⁶O, ¹⁷O, ¹⁸O",
        "¹⁵O → ¹⁵N mainly by β⁺ decay"
      ],
      [
        "Tracer example",
        "¹⁵N-labelled DNA separated by buoyant density",
        "³²P-labelled DNA detected by autoradiography"
      ],
      [
        "Isotope effects",
        "Mass differences can affect rates or equilibria",
        "Mass effects can occur in addition to radioactive decay"
      ],
      [
        "After three physical half-lives",
        "100% remains, if no other losses",
        "12.5% of initial parent nuclei remain"
      ]
    ]
  },
  {
    "title": "Biologically important isotopes and their applications",
    "headers": [
      "Isotope",
      "Nuclear decay / physical half-life",
      "Labelled material",
      "Biological application"
    ],
    "rows": [
      [
        "²H (deuterium)",
        "Stable",
        "D₂O; ²H-labelled substrates",
        "Body-water turnover; biosynthetic incorporation"
      ],
      [
        "¹³C",
        "Stable",
        "[U-¹³C₆]glucose",
        "Glycolysis produces M+3 lactate from fully labelled glucose, before dilution or label redistribution"
      ],
      [
        "¹⁵N",
        "Stable",
        "¹⁵NH₄Cl; ¹⁵N-labelled glutamine",
        "Meselson–Stahl DNA density labelling; nitrogen incorporation into metabolites"
      ],
      [
        "¹⁸O",
        "Stable",
        "H₂¹⁸O",
        "Tracing oxygen atoms in photosynthetic O₂ and biochemical oxygen exchange"
      ],
      [
        "³H (tritium)",
        "β⁻; ≈12.3 years",
        "[³H]thymidine",
        "DNA synthesis and autoradiographic labelling"
      ],
      [
        "¹⁴C",
        "β⁻; ≈5730 years",
        "¹⁴CO₂; ¹⁴C-labelled metabolites",
        "Carbon fixation and metabolic tracing; radiocarbon dating of suitable organic samples"
      ],
      [
        "³²P",
        "β⁻; ≈14.3 days",
        "[γ-³²P]ATP; labelled phage DNA",
        "Kinase-mediated phosphate transfer; Hershey–Chase DNA labelling"
      ],
      [
        "³⁵S",
        "β⁻; ≈87.4 days",
        "[³⁵S]methionine or cysteine",
        "New protein synthesis and pulse–chase studies; Hershey–Chase phage protein labelling"
      ],
      [
        "⁴⁵Ca",
        "β⁻; ≈163 days",
        "⁴⁵Ca²⁺",
        "Calcium uptake, exchange and transport"
      ],
      [
        "⁵¹Cr",
        "Electron capture; ≈27.7 days",
        "⁵¹Cr-labelled target cells",
        "Chromium-release cytotoxicity assays"
      ],
      [
        "¹²⁵I",
        "Electron capture; ≈59–60 days",
        "¹²⁵I-labelled hormone or ligand",
        "Radioligand binding and radioimmunoassays"
      ],
      [
        "¹⁸F",
        "Predominantly β⁺; ≈110 minutes",
        "¹⁸F-fluorodeoxyglucose (FDG)",
        "PET imaging of glucose-analogue uptake and trapping"
      ]
    ]
  },
  {
    "title": "Quantum numbers of atomic electrons",
    "headers": [
      "Quantum number",
      "Symbol",
      "Allowed values",
      "Physical meaning",
      "Example: 3d electron"
    ],
    "rows": [
      [
        "Principal",
        "n",
        "1, 2, 3, …",
        "Shell; radial scale; energy in hydrogen-like atoms depends on n",
        "n = 3"
      ],
      [
        "Orbital angular momentum (azimuthal)",
        "ℓ",
        "0, 1, …, n−1",
        "Subshell; orbital angular momentum magnitude √[ℓ(ℓ+1)]ℏ",
        "ℓ = 2"
      ],
      [
        "Magnetic orbital",
        "mℓ",
        "−ℓ, …, 0, …, +ℓ",
        "Orbital angular momentum projection mℓℏ",
        "−2, −1, 0, +1 or +2"
      ],
      [
        "Spin projection",
        "mₛ",
        "+½ or −½",
        "Electron spin angular momentum projection mₛℏ; spin quantum number s = ½",
        "Either +½ or −½"
      ]
    ]
  }
];
