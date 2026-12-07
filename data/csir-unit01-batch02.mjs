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
        "Mass spectrometry, density-gradient separation or NMR for suitable isotopes",
        "Scintillation counting, autoradiography or other emission-specific detection"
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
      ],
      [
        "Pulse–chase labelling",
        "Track labelled material by mass or density where suitable",
        "Track incorporation and subsequent movement or turnover of radiolabel; correct for physical decay if relevant"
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
        "Direct glycolytic conversion to lactate gives three ¹³C atoms per lactate (M+3); dilution and metabolic redistribution alter observed labelling"
      ],
      [
        "¹⁵N",
        "Stable",
        "¹⁵NH₄Cl; ¹⁵N-labelled glutamine",
        "Meselson–Stahl experiment: hybrid DNA after one generation in ¹⁴N; hybrid and light DNA after two generations"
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
        "Carbon fixation and metabolic tracing"
      ],
      [
        "³²P",
        "β⁻; ≈14.3 days",
        "[γ-³²P]ATP; [α-³²P]dNTP; labelled phage DNA",
        "Kinases transfer γ-phosphate; DNA polymerases retain α-phosphate; Hershey–Chase DNA label"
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
        "Subshell (s, p, d, f for ℓ=0,1,2,3)",
        "ℓ = 2"
      ],
      [
        "Magnetic orbital",
        "mℓ",
        "−ℓ, …, 0, …, +ℓ",
        "Specifies angular momentum projection; 2ℓ+1 allowed values",
        "−2, −1, 0, +1 or +2"
      ],
      [
        "Spin projection",
        "mₛ",
        "+½ or −½",
        "Two possible spin projections per spatial orbital",
        "Either +½ or −½"
      ]
    ]
  }
];
