import {advancedUnit01} from './csir-one-liners-unit01-advanced.mjs';
// Original concise recall statements aligned with revised Unit 1 A–J; not a PYQ frequency list.
const starterUnit01 = [
  {
    "slug": "atoms",
    "title": "A · Atoms, molecules and chemical bonds",
    "items": [
      [
        "Isotopes",
        "Atoms of the same element have identical proton counts but different neutron counts."
      ],
      [
        "¹⁵N labelling",
        "After one generation of semiconservative DNA replication in ¹⁴N medium, initially ¹⁵N-labelled DNA is hybrid-density."
      ],
      [
        "³²P labelling",
        "Kinases transfer the γ-phosphate of ATP, whereas DNA polymerase retains the α-phosphate of an incoming dNTP."
      ],
      [
        "¹³C tracing",
        "Undiluted [U-¹³C₆]glucose converted directly by glycolysis to lactate yields lactate with three labelled carbons."
      ],
      [
        "Hybridisation",
        "Typical sp³, sp² and sp carbon centres have tetrahedral, trigonal planar and linear geometries, respectively."
      ],
      [
        "Peptide resonance",
        "Partial C–N double-bond character makes the peptide group approximately planar."
      ],
      [
        "Covalent bond order",
        "For comparable carbon–carbon bonds, increasing bond order generally decreases bond length and increases dissociation energy."
      ],
      [
        "Metal coordination",
        "Zn²⁺ in carbonic anhydrase II is coordinated by three histidines and water or hydroxide."
      ],
      [
        "Molecular polarity",
        "The opposing C=O bond dipoles cancel in linear CO₂, but the O–H dipoles of bent water do not cancel."
      ],
      [
        "Chirality",
        "Glycine lacks a chiral α-carbon because it has two hydrogen substituents."
      ],
      [
        "Cysteine stereochemistry",
        "L-cysteine has R absolute configuration at its α-carbon, unlike most standard chiral L-amino acids."
      ],
      [
        "Epimers",
        "D-glucose and D-mannose differ at C2, whereas D-glucose and D-galactose differ at C4."
      ],
      [
        "Anomers",
        "α- and β-D-glucopyranose differ in configuration at the anomeric carbon C1."
      ],
      [
        "Optical rotation",
        "D/L and R/S nomenclature do not predict the sign of optical rotation."
      ]
    ]
  },
  {
    "slug": "composition",
    "title": "B · Biomolecule composition and function",
    "items": [
      [
        "Reducing sugars",
        "A sugar with a free anomeric hemiacetal or hemiketal can display reducing behavior under suitable assay conditions."
      ],
      [
        "Sucrose",
        "Both anomeric carbons participate in its glycosidic bond, making intact sucrose nonreducing."
      ],
      [
        "Starch",
        "Amylose is predominantly α(1→4)-linked; amylopectin additionally has α(1→6) branches."
      ],
      [
        "Glycogen",
        "More frequent α(1→6) branching than in amylopectin provides many nonreducing ends for metabolism."
      ],
      [
        "Cellulose",
        "β(1→4)-linked glucose chains form extended structural fibers."
      ],
      [
        "Chitin",
        "Its repeating units are β(1→4)-linked N-acetylglucosamine."
      ],
      [
        "Lipid unsaturation",
        "Cis double bonds usually disrupt close acyl-chain packing and lower the phase-transition temperature."
      ],
      [
        "Cholesterol",
        "In many animal membranes, cholesterol restrains lipid motion at high temperatures and inhibits tight packing at low temperatures."
      ],
      [
        "Sphingomyelin",
        "A sphingosine-derived ceramide backbone carries a phosphocholine headgroup."
      ],
      [
        "Triacylglycerol",
        "Three fatty acyl groups are esterified to glycerol; the molecule is a major neutral storage lipid."
      ],
      [
        "Nucleoside",
        "A nitrogenous base linked to a sugar becomes a nucleotide when phosphorylated."
      ],
      [
        "Purines",
        "Adenine and guanine have fused two-ring heterocyclic structures."
      ],
      [
        "Pyrimidines",
        "Cytosine, thymine and uracil have single-ring heterocyclic structures."
      ],
      [
        "Phosphodiester linkage",
        "The usual DNA and RNA backbone connects the 3′ oxygen of one sugar to the 5′ oxygen of the next through phosphate."
      ],
      [
        "Aromatic amino acids",
        "Tryptophan and tyrosine dominate protein absorbance near 280 nm; phenylalanine contributes much less."
      ],
      [
        "Disulfide",
        "Oxidation of two cysteine thiols creates a covalent disulfide linkage."
      ],
      [
        "Thiamine (B₁)",
        "Thiamine pyrophosphate participates in oxidative decarboxylation of α-keto acids and transketolase reactions."
      ],
      [
        "Riboflavin (B₂)",
        "FMN and FAD are flavin coenzymes involved in electron transfer."
      ],
      [
        "Niacin (B₃)",
        "NAD⁺ and NADP⁺ are derived from niacin."
      ],
      [
        "Pantothenate (B₅)",
        "Pantothenic acid is a component of coenzyme A and the phosphopantetheine arm of acyl carrier protein."
      ],
      [
        "Pyridoxine (B₆)",
        "Pyridoxal phosphate supports many amino acid reactions, including transamination."
      ],
      [
        "Biotin (B₇)",
        "Biotin transfers activated CO₂ in ATP-dependent carboxylation reactions."
      ],
      [
        "Folate (B₉)",
        "Tetrahydrofolate derivatives transfer one-carbon units in different oxidation states."
      ],
      [
        "Cobalamin (B₁₂)",
        "In humans, B₁₂ derivatives serve methionine synthase and methylmalonyl-CoA mutase."
      ],
      [
        "Vitamin C",
        "Ascorbate helps maintain catalytic iron in a reduced state during collagen hydroxylation."
      ],
      [
        "Vitamin K",
        "Reduced vitamin K is required for γ-carboxylation of specific glutamate residues in clotting proteins."
      ],
      [
        "Vitamin A",
        "11-cis-retinal is the light-sensitive chromophore of vertebrate rhodopsin."
      ],
      [
        "Vitamin E",
        "Tocopherols act as lipid-phase chain-breaking antioxidants."
      ],
      [
        "Vitamin D",
        "Calcitriol acts through a nuclear receptor to regulate genes involved in calcium and phosphate homeostasis."
      ]
    ]
  },
  {
    "slug": "interactions",
    "title": "C · Stabilizing molecular interactions",
    "items": [
      [
        "Hydrogen bond",
        "A conventional donor bears an O–H or N–H group, and an acceptor provides available electron density."
      ],
      [
        "Amide nitrogen",
        "The peptide amide nitrogen is not a conventional hydrogen-bond acceptor."
      ],
      [
        "Proline",
        "Internal proline lacks a backbone N–H donor but retains a carbonyl oxygen acceptor."
      ],
      [
        "Histidine",
        "Neutral imidazole can donate and accept hydrogen bonds, while protonation removes its ordinary ring-nitrogen acceptor."
      ],
      [
        "Hydrophobic effect",
        "Association of nonpolar surfaces in water is solvent-mediated rather than a new covalent bond."
      ],
      [
        "London dispersion",
        "Correlated electron-density fluctuations produce attractive dispersion interactions even between nonpolar molecules."
      ],
      [
        "Salt bridge",
        "Changing pH can disrupt a Lys–Asp interaction by neutralizing one charged group."
      ],
      [
        "Electrostatic screening",
        "Increasing ionic strength shortens the effective range of charge interactions."
      ],
      [
        "DNA salt dependence",
        "Increasing monovalent salt usually stabilizes a DNA duplex by screening phosphate repulsion."
      ],
      [
        "Cation–π interaction",
        "A positively charged group can interact favorably with an aromatic electron-rich surface."
      ],
      [
        "Noncovalent binding",
        "A favorable contact in a folded protein must be evaluated against the interactions lost with water."
      ],
      [
        "Ionic strength",
        "At complete dissociation, 10 mM MgCl₂ has ionic strength 30 mM."
      ]
    ]
  },
  {
    "slug": "biophysics",
    "title": "D · Biophysical chemistry",
    "items": [
      [
        "pH",
        "pH is the negative base-10 logarithm of hydrogen-ion activity."
      ],
      [
        "Buffer midpoint",
        "A weak acid and its conjugate base have equal activities when pH equals pKa."
      ],
      [
        "Buffer capacity",
        "For a simple buffer pair at fixed total concentration, capacity is greatest near its pKa."
      ],
      [
        "Henderson–Hasselbalch",
        "At pH one unit above pKa, the conjugate-base to acid ratio is approximately 10:1 in dilute ideal solution."
      ],
      [
        "Isoelectric point",
        "A molecule has zero average net charge at its pI, not necessarily zero charged groups."
      ],
      [
        "Osmotic pressure",
        "For an ideal dilute solution, osmotic pressure is proportional to solute-particle concentration and absolute temperature."
      ],
      [
        "Tonicity",
        "Effective nonpenetrating solutes determine sustained cell-volume changes, so equal osmolarity need not imply isotonicity."
      ],
      [
        "Colligative properties",
        "At fixed solvent and ideal dilute conditions, particle number determines freezing-point depression and related colligative effects."
      ],
      [
        "First-order kinetics",
        "A first-order reaction has concentration-independent half-life t½ = ln 2/k, where k is its rate constant."
      ],
      [
        "Zero-order kinetics",
        "A zero-order process proceeds at a constant rate over the range in which its rate law holds."
      ],
      [
        "Gibbs free energy",
        "At constant temperature and pressure, a negative reaction ΔG favors the forward direction."
      ],
      [
        "Equilibrium",
        "At equilibrium ΔG is zero even when ΔG° is nonzero."
      ],
      [
        "Reaction quotient",
        "ΔG = ΔG° + RT ln Q, with Q the activity-based reaction quotient."
      ],
      [
        "Thermodynamics versus kinetics",
        "A thermodynamically favorable reaction can remain slow if its activation barrier is high."
      ]
    ]
  },
  {
    "slug": "bioenergetics",
    "title": "E · Bioenergetics and energy transduction",
    "items": [
      [
        "Coupled reactions",
        "A favorable reaction can drive an unfavorable reaction if their coupled net ΔG is negative."
      ],
      [
        "ATP hydrolysis",
        "Its favorable free-energy change reflects the relative free energies of reactants and products, not energy released simply by breaking a bond."
      ],
      [
        "Substrate-level phosphorylation",
        "Phosphoglycerate kinase and pyruvate kinase directly produce ATP during glycolysis."
      ],
      [
        "Glycolysis balance",
        "One glucose yields two pyruvate, two net ATP and two NADH in standard glycolysis."
      ],
      [
        "Lactate formation",
        "Lactate dehydrogenase regenerates NAD⁺ so glycolysis can continue when oxidative NADH reoxidation is limited."
      ],
      [
        "Pyruvate dehydrogenase",
        "The mitochondrial complex converts pyruvate into acetyl-CoA, CO₂ and NADH."
      ],
      [
        "Respiratory complexes",
        "Complexes I, III and IV pump or translocate protons across the mitochondrial inner membrane; complex II does not pump them."
      ],
      [
        "Oxygen reduction",
        "Complex IV reduces O₂ to water at the end of the mitochondrial electron-transport chain."
      ],
      [
        "ATP synthase",
        "Proton movement down its electrochemical gradient powers rotary ATP synthesis."
      ],
      [
        "Uncoupling",
        "A proton leak can decrease ATP production while increasing respiratory oxygen consumption when substrate and respiratory capacity permit."
      ],
      [
        "Oligomycin",
        "Blocking proton flow through ATP synthase suppresses ATP synthesis and usually slows coupled respiration."
      ],
      [
        "P/O ratio",
        "Approximate mitochondrial yields are 2.5 ATP per NADH and 1.5 per succinate-linked electron pair; actual yields vary."
      ],
      [
        "Redox potential",
        "For electron transfer under specified conditions, ΔG = −nFΔE, where n is transferred electrons in moles per mole of reaction and F is Faraday’s constant."
      ]
    ]
  },
  {
    "slug": "enzymes",
    "title": "F · Enzymes, kinetics and regulation",
    "items": [
      [
        "Catalysis",
        "An enzyme accelerates approach to equilibrium without changing the reaction equilibrium constant."
      ],
      [
        "Michaelis–Menten midpoint",
        "For Michaelis–Menten kinetics, the initial velocity equals half Vmax at substrate concentration Km."
      ],
      [
        "Km interpretation",
        "Km is not generally equal to the substrate dissociation constant; equality requires particular kinetic conditions."
      ],
      [
        "Turnover number",
        "kcat is Vmax divided by the concentration of active enzyme sites."
      ],
      [
        "Catalytic efficiency",
        "At low substrate concentration, kcat/Km describes the efficiency of a simple Michaelis–Menten enzyme."
      ],
      [
        "Enzyme concentration",
        "Doubling active enzyme concentration doubles Vmax without changing Km in the simple model."
      ],
      [
        "Competitive inhibition",
        "Apparent Km increases while Vmax is unchanged in the standard reversible model."
      ],
      [
        "Uncompetitive inhibition",
        "Apparent Km and Vmax decrease by the same factor when inhibitor binds only the enzyme–substrate complex."
      ],
      [
        "Pure noncompetitive inhibition",
        "Vmax decreases and Km is unchanged when inhibitor binds free enzyme and enzyme–substrate complex equally well."
      ],
      [
        "Mixed inhibition",
        "Vmax decreases, while apparent Km can rise or fall depending on preferential inhibitor binding."
      ],
      [
        "Lineweaver–Burk plot",
        "For simple Michaelis–Menten kinetics, the y-intercept is 1/Vmax, slope Km/Vmax and x-intercept −1/Km."
      ],
      [
        "Uncompetitive plot",
        "The ideal uncompetitive inhibitor generates parallel Lineweaver–Burk lines."
      ],
      [
        "Allosteric enzymes",
        "A sigmoidal substrate-response curve can arise from positive cooperativity and need not obey simple Michaelis–Menten kinetics."
      ],
      [
        "Hill coefficient",
        "A Hill slope greater than one indicates positive cooperativity in the applicable binding model, not necessarily the number of sites."
      ],
      [
        "Feedback inhibition",
        "A pathway product can inhibit an earlier enzyme, often at the first committed step."
      ],
      [
        "Isozymes",
        "Different molecular forms catalyzing the same reaction can differ in kinetics, regulation and tissue expression."
      ],
      [
        "Serine proteases",
        "The canonical chymotrypsin catalytic triad contains Ser, His and Asp."
      ],
      [
        "Zymogen activation",
        "Limited proteolysis converts many inactive precursors into active enzymes."
      ],
      [
        "Transition-state stabilization",
        "Preferential stabilization of the transition state lowers the activation free energy."
      ],
      [
        "Irreversible inhibition",
        "Loss of active enzyme can lower observed Vmax; dilution need not restore activity."
      ]
    ]
  },
  {
    "slug": "protein-conformation",
    "title": "G · Protein conformation",
    "items": [
      [
        "Ramachandran plot",
        "The axes represent backbone φ and ψ torsion angles around N–Cα and Cα–C′ bonds."
      ],
      [
        "Glycine flexibility",
        "Its small side chain permits a wider range of backbone conformations than most amino acids."
      ],
      [
        "Proline restriction",
        "The ring linking proline’s side chain to backbone nitrogen constrains φ."
      ],
      [
        "α helix",
        "A carbonyl oxygen at residue i accepts a hydrogen bond from the N–H at i+4."
      ],
      [
        "α-helical pitch",
        "An ideal α helix has about 3.6 residues per turn and a pitch of about 5.4 Å."
      ],
      [
        "3₁₀ helix",
        "Backbone hydrogen bonds connect residue i to i+3."
      ],
      [
        "π helix",
        "Backbone hydrogen bonds connect residue i to i+5."
      ],
      [
        "β sheet",
        "Hydrogen bonds join parallel or antiparallel strands that can belong to the same or different chains."
      ],
      [
        "Protein motif",
        "A recurrent arrangement of structural elements need not fold independently."
      ],
      [
        "Protein domain",
        "A domain is a distinct structural or functional region that can often fold relatively independently."
      ],
      [
        "Quaternary structure",
        "It describes association of multiple polypeptide subunits rather than folding within one chain."
      ],
      [
        "Collagen",
        "Glycine occurs at every third residue in the characteristic Gly–X–Y sequence of the triple-helical region."
      ]
    ]
  },
  {
    "slug": "nucleic-conformation",
    "title": "H · DNA and RNA conformation",
    "items": [
      [
        "B-DNA",
        "The common hydrated duplex is right-handed with roughly 10.5 base pairs per turn under typical conditions."
      ],
      [
        "A-DNA",
        "The right-handed A form is favored at reduced hydration; RNA duplexes usually adopt A-like geometry."
      ],
      [
        "Z-DNA",
        "Z-DNA is a left-handed helix with a zigzag backbone, often favored by alternating purine–pyrimidine sequences in appropriate conditions."
      ],
      [
        "Canonical base pairs",
        "A–T and A–U form two hydrogen bonds; G–C forms three."
      ],
      [
        "RNA wobble",
        "G–U can form a two-hydrogen-bond wobble pair in RNA."
      ],
      [
        "RNA 2′ hydroxyl",
        "The 2′-OH supports diverse tertiary contacts and enables base-catalyzed phosphodiester cleavage."
      ],
      [
        "tRNA",
        "The cloverleaf secondary structure folds into an L-shaped three-dimensional structure."
      ],
      [
        "G-quadruplex",
        "Stacked guanine tetrads stabilized by suitable cations can form in G-rich nucleic acid sequences."
      ],
      [
        "DNA groove recognition",
        "Proteins can read sequence-dependent functional groups exposed in the grooves without separating strands."
      ]
    ]
  },
  {
    "slug": "stability",
    "title": "I · Stability of proteins and nucleic acids",
    "items": [
      [
        "Protein denaturation",
        "Ordinary heat or urea denaturation disrupts native folding without necessarily hydrolyzing peptide bonds."
      ],
      [
        "Disulfide reduction",
        "Dithiothreitol can break disulfide crosslinks without directly hydrolyzing the protein backbone."
      ],
      [
        "Anfinsen experiment",
        "Ribonuclease A can recover its native activity after suitable removal of denaturing and reducing conditions."
      ],
      [
        "Chaperones",
        "Molecular chaperones assist folding and help prevent inappropriate aggregation; they do not change the encoded primary sequence."
      ],
      [
        "DNA hyperchromicity",
        "DNA duplex melting increases absorbance near 260 nm, largely because base stacking is disrupted."
      ],
      [
        "DNA melting temperature",
        "For a defined duplex transition, Tm is its midpoint and depends on sequence, salt, length and concentration where applicable."
      ],
      [
        "GC and stability",
        "Higher GC content often raises duplex melting temperature, but nearest-neighbor stacking and experimental conditions also contribute."
      ],
      [
        "Renaturation",
        "Complementary nucleic acid strands can reassociate under suitable temperature and ionic conditions."
      ],
      [
        "RNA hydrolysis",
        "RNA is generally more susceptible than DNA to alkaline backbone cleavage because RNA contains a 2′-OH."
      ]
    ]
  },
  {
    "slug": "metabolism",
    "title": "J · Metabolism of carbohydrates, lipids, amino acids and nucleotides",
    "items": [
      [
        "PFK-1",
        "Phosphofructokinase-1 catalyzes a major committed step of glycolysis and is activated by fructose-2,6-bisphosphate in mammals."
      ],
      [
        "Gluconeogenesis",
        "Pyruvate carboxylase and phosphoenolpyruvate carboxykinase bypass the irreversible pyruvate kinase step."
      ],
      [
        "Pyruvate carboxylase",
        "This mitochondrial biotin-dependent enzyme uses ATP and bicarbonate to produce oxaloacetate."
      ],
      [
        "Pentose phosphate pathway",
        "Its oxidative phase yields NADPH and ribulose-5-phosphate from glucose-6-phosphate."
      ],
      [
        "Transketolase",
        "The reversible nonoxidative pentose phosphate enzyme transfers two-carbon units using thiamine pyrophosphate."
      ],
      [
        "Glycogen phosphorylase",
        "It releases glucose-1-phosphate from α(1→4)-linked glycogen chains at nonreducing ends."
      ],
      [
        "Glycogen debranching",
        "Mammalian debranching enzyme transfers residues and hydrolyzes the α(1→6) branch linkage to release free glucose."
      ],
      [
        "TCA cycle",
        "Per acetyl-CoA oxidized, the conventional cycle produces three NADH, one FADH₂ equivalent, one GTP or ATP and two CO₂."
      ],
      [
        "Succinate dehydrogenase",
        "This enzyme participates in both the TCA cycle and respiratory complex II."
      ],
      [
        "Glyoxylate cycle",
        "Isocitrate lyase and malate synthase bypass the TCA decarboxylations, allowing net conversion of acetyl units into four-carbon products."
      ],
      [
        "β-oxidation",
        "Each standard saturated fatty-acyl cycle shortens the chain by two carbons and yields NADH, FADH₂ equivalents and acetyl-CoA."
      ],
      [
        "Palmitate oxidation",
        "Seven cycles produce eight acetyl-CoA molecules from activated palmitoyl-CoA."
      ],
      [
        "Odd-chain fatty acids",
        "The final propionyl-CoA can enter metabolism as succinyl-CoA through biotin- and B₁₂-dependent steps."
      ],
      [
        "Carnitine shuttle",
        "CPT I helps transfer long-chain fatty acyl groups into mitochondria and is inhibited by malonyl-CoA."
      ],
      [
        "Fatty acid synthesis",
        "Acetyl-CoA carboxylase generates malonyl-CoA, and fatty acid synthase uses NADPH for reductive synthesis."
      ],
      [
        "Cholesterol synthesis",
        "HMG-CoA reductase produces mevalonate and is a major regulated step in cholesterol biosynthesis."
      ],
      [
        "Ketone bodies",
        "Mammalian liver produces ketone bodies but cannot use them efficiently for energy because it lacks the required SCOT transferase."
      ],
      [
        "Transamination",
        "Aminotransferases commonly transfer amino groups to α-ketoglutarate, producing glutamate."
      ],
      [
        "Glutamate dehydrogenase",
        "Oxidative deamination of glutamate produces α-ketoglutarate and ammonium."
      ],
      [
        "Urea cycle",
        "The two nitrogen atoms in urea originate from free ammonium and aspartate."
      ],
      [
        "CPS I",
        "Mitochondrial carbamoyl phosphate synthetase I requires N-acetylglutamate as an activator."
      ],
      [
        "Urea-cycle energy",
        "Synthesis of one urea consumes three ATP molecules but four high-energy phosphate-bond equivalents."
      ],
      [
        "Ketogenic amino acids",
        "Leucine and lysine are exclusively ketogenic in standard mammalian classification."
      ],
      [
        "Purine synthesis",
        "The purine ring is assembled on a ribose-phosphate scaffold to form IMP."
      ],
      [
        "Pyrimidine synthesis",
        "The pyrimidine ring is assembled before attachment to the activated ribose-phosphate scaffold."
      ],
      [
        "Ribonucleotide reductase",
        "It produces deoxyribonucleotide precursors by reducing ribonucleotides."
      ],
      [
        "Thymidylate synthase",
        "It converts dUMP to dTMP using a methylene-tetrahydrofolate derivative."
      ],
      [
        "Purine salvage",
        "HGPRT converts hypoxanthine and guanine into IMP and GMP, respectively, using PRPP."
      ],
      [
        "Folate recycling",
        "Dihydrofolate reductase regenerates tetrahydrofolate for one-carbon metabolism."
      ],
      [
        "Vitamin B₁₂ metabolism",
        "Methylmalonyl-CoA mutase converts L-methylmalonyl-CoA to succinyl-CoA using adenosylcobalamin."
      ]
    ]
  }
];

import {atomicPart01} from './csir-one-liners-atomic-part01.mjs';
import {atomicPart02} from './csir-one-liners-atomic-part02.mjs';
export const atomicStructureGroups = [...atomicPart01,...atomicPart02];
const remainingAtomicDivision = [
  [
    "Hybridisation",
    "Hybridisation is the mixing of atomic orbitals of the same atom to form new orbitals with specific shapes and orientations. In carbon, sp³, sp² and sp hybridisation generally produce tetrahedral, trigonal planar and linear arrangements, respectively."
  ],
  [
    "Peptide resonance",
    "Peptide resonance refers to electron delocalisation between the carbonyl group and the amide nitrogen of the peptide bond. This gives the C–N bond partial double-bond character and restricts rotation."
  ],
  [
    "Covalent bond order",
    "Bond order is a numerical measure of bonding between two atoms. For comparable carbon–carbon bonds, increasing bond order generally shortens and strengthens the bond."
  ],
  [
    "Metal coordination",
    "Metal coordination involves the formation of bonds between a metal centre and surrounding electron-pair-donating ligands. For example, zinc in carbonic anhydrase II is coordinated by three histidines and water or hydroxide."
  ],
  [
    "Molecular polarity",
    "Molecular polarity arises from an asymmetric distribution of electric charge that produces a net dipole moment. The dipoles cancel in linear CO₂ but not in bent water."
  ],
  [
    "Chirality",
    "Chirality is the property of a molecule that cannot be superimposed on its mirror image, similar to the relationship between left and right hands. Most standard amino acids are chiral because their α-carbon is attached to four different groups; glycine is an exception."
  ],
  [
    "Cysteine stereochemistry",
    "L-cysteine has R absolute configuration at its α-carbon, unlike most standard chiral L-amino acids."
  ],
  [
    "Epimers",
    "Epimers are diastereomers that differ in configuration at only one of their multiple stereogenic centres. Glucose and mannose are C2 epimers, whereas glucose and galactose are C4 epimers."
  ],
  [
    "Anomers",
    "Anomers are stereoisomers of a cyclic sugar that differ in configuration at the carbonyl-derived anomeric carbon. In D-glucopyranose, α and β forms differ at C1."
  ],
  [
    "Optical rotation",
    "Optical rotation is the angular rotation of plane-polarised light as it passes through an optically active substance. D/L and R/S notation alone cannot predict its direction."
  ],
  [
    "Coordinate bond",
    "In the Lewis description, a ligand supplies both electrons in a donor–acceptor bond to a metal."
  ],
  [
    "Sigma overlap",
    "Head-on orbital overlap gives bonding electron density along the internuclear axis."
  ],
  [
    "Pi overlap",
    "Side-on orbital overlap generates π bonding and restricts rotation."
  ],
  [
    "Resonance drawings",
    "Resonance contributors describe one electronic structure rather than distinct interconverting molecules."
  ],
  [
    "Conjugation",
    "Adjacent p orbitals permit electron delocalization."
  ],
  [
    "Aromaticity",
    "A planar cyclic conjugated system with 4n+2 π electrons meets Hückel’s criterion."
  ],
  [
    "Pyridine nitrogen",
    "Its lone pair is outside the aromatic π system and can accept a proton."
  ],
  [
    "Pyrrole nitrogen",
    "Its lone pair participates in aromaticity, making it a poor conventional base."
  ],
  [
    "Enantiomers",
    "Nonsuperimposable mirror-image stereoisomers rotate plane-polarized light oppositely under identical conditions."
  ],
  [
    "Diastereomers",
    "Stereoisomers that are not mirror images can differ in ordinary physical properties."
  ],
  [
    "Chiral enzyme recognition",
    "An enzyme’s chiral active site can distinguish substrate enantiomers."
  ],
  [
    "Racemate",
    "An equimolar enantiomer mixture has zero net optical rotation."
  ],
  [
    "Meso compound",
    "Internal molecular symmetry can make a molecule with stereocentres achiral."
  ],
  [
    "Stereoisomer maximum",
    "n independent tetrahedral stereocentres permit up to 2ⁿ configurations; symmetry can reduce the count."
  ],
  [
    "Fischer projection",
    "Horizontal bonds point toward the observer and vertical bonds away."
  ],
  [
    "Fischer rotation",
    "A 180° rotation of an entire Fischer projection preserves configuration."
  ],
  [
    "CIP priority",
    "Higher atomic number wins at the first point of difference; among isotopes, higher mass number wins."
  ],
  [
    "Absolute configuration",
    "With priority four facing away, a clockwise 1→2→3 sequence denotes R."
  ],
  [
    "D-sugar assignment",
    "The highest-numbered stereocentre determines D or L in a standard sugar Fischer projection."
  ],
  [
    "E/Z configuration",
    "E places the higher-priority groups opposite across an alkene; Z places them together."
  ],
  [
    "Conformation",
    "Rotation about a single bond can alter molecular shape without changing connectivity."
  ],
  [
    "Newman projection",
    "Looking down a bond distinguishes staggered from eclipsed conformations."
  ],
  [
    "Torsional strain",
    "Eclipsed conformations generally have higher torsional energy than staggered conformations."
  ],
  [
    "Steric strain",
    "Unfavorable close contacts between nonbonded atoms raise conformational energy."
  ],
  [
    "Chair flip",
    "Cyclohexane inversion exchanges axial and equatorial sites while retaining up/down relationships."
  ],
  [
    "Bulky substituents",
    "Large groups generally prefer equatorial positions to avoid unfavorable 1,3-diaxial contacts."
  ],
  [
    "Prochirality",
    "A suitable achiral molecule becomes chiral after a single stereoselective transformation."
  ],
  [
    "Enantiotopic groups",
    "Separate replacement of two enantiotopic groups yields enantiomeric products."
  ],
  [
    "Diastereotopic groups",
    "Separate replacement of diastereotopic groups yields diastereomers."
  ],
  [
    "Aconitase specificity",
    "Asymmetric binding allows aconitase to distinguish citrate’s chemically equivalent arms."
  ],
  [
    "Re and Si faces",
    "For a trigonal centre, clockwise priority order viewed from a face defines Re; anticlockwise defines Si."
  ],
  [
    "NADH stereospecificity",
    "Different dehydrogenases transfer different stereotopic hydrogens from the reduced nicotinamide C4."
  ],
  [
    "Constitutional isomers",
    "Open-chain glucose and fructose share a formula but differ in carbonyl connectivity."
  ],
  [
    "Tautomerism",
    "Keto–enol tautomers differ in proton position and bond arrangement; they are not resonance contributors."
  ],
  [
    "Nucleobase tautomerism",
    "Rare tautomeric states can facilitate noncanonical pairing during DNA replication."
  ]
];
export const biologicalFunctionalGroups = {slug:'functional-groups',title:'Biological Functional Groups',items:[
  [
    "Functional group",
    "A functional group is a recurring arrangement of atoms that gives a molecule characteristic chemical behaviour. It helps predict polarity, ionisation and the types of reactions a biomolecule can undergo."
  ],
  [
    "Methyl group",
    "The methyl group (–CH₃) is usually nonpolar and contributes to hydrophobic surfaces. Enzymatic methyl transfer can modify DNA, RNA and proteins."
  ],
  [
    "Hydroxyl group",
    "A hydroxyl group (–OH) attached to carbon increases polarity and usually acts as both a hydrogen-bond donor and acceptor. It occurs in sugars, glycerol and serine."
  ],
  [
    "Phenolic hydroxyl",
    "Tyrosine has a hydroxyl group attached directly to an aromatic ring. Its conjugate base is resonance-stabilised, making it more acidic than a typical aliphatic alcohol."
  ],
  [
    "Alcohol oxygen",
    "The oxygen of a neutral alcohol normally forms two bonds and carries two lone pairs, allowing it to accept hydrogen bonds as well as donate through its O–H bond."
  ],
  [
    "Primary and secondary alcohols",
    "A primary alcohol has its OH-bearing carbon bonded to one other carbon (or none in methanol), while a secondary alcohol has two. Oxidation commonly yields an aldehyde and a ketone, respectively."
  ],
  [
    "Carbonyl group",
    "A carbonyl group contains a carbon–oxygen double bond (C=O). Its polar oxygen can accept hydrogen bonds and its carbon can be attacked by nucleophiles."
  ],
  [
    "Carbonyl reactivity",
    "Because oxygen attracts bonding electrons, the carbonyl carbon is partially positive. This electrophilic centre participates in reactions such as sugar cyclisation and imine formation."
  ],
  [
    "Aldehyde group",
    "An aldehyde has a carbonyl carbon bonded to at least one hydrogen (–CHO). Open-chain glucose and glyceraldehyde contain aldehyde groups."
  ],
  [
    "Ketone group",
    "A ketone contains a carbonyl carbon bonded to two carbon atoms. Fructose in its open-chain form and pyruvate contain ketone groups."
  ],
  [
    "Carboxyl group",
    "A carboxyl group (–COOH) combines a carbonyl and hydroxyl on the same carbon. It can release a proton to form a negatively charged carboxylate."
  ],
  [
    "Carboxylate resonance",
    "The negative charge of a carboxylate (–COO⁻) is delocalised across its two oxygens. In an ideal symmetric environment, the two C–O bonds are equivalent."
  ],
  [
    "Amino group",
    "An amino group contains nitrogen that can accept a proton when its lone pair is available. Free amino groups and lysine side chains are commonly protonated near neutral pH."
  ],
  [
    "Ammonium",
    "The nitrogen of NH₄⁺ has four N–H bonds and no available lone pair. Protonated amines likewise have a positive charge and lose their ordinary nitrogen acceptor ability."
  ],
  [
    "Amide group",
    "An amide contains a carbonyl directly bonded to nitrogen (–C(=O)–N–). Peptide bonds and the side chains of asparagine and glutamine are biological examples."
  ],
  [
    "Amide basicity",
    "Delocalisation of an amide nitrogen lone pair into the carbonyl makes it much less basic than an ordinary amine and restricts rotation about the C–N bond."
  ],
  [
    "Ester group",
    "An ester of a carboxylic acid contains –C(=O)–O–. Ester bonds attach fatty acids to glycerol in triacylglycerols."
  ],
  [
    "Lactone",
    "A lactone is a cyclic carboxylic ester. Biological examples include ascorbic acid and the gluconolactone intermediate of the oxidative pentose phosphate pathway."
  ],
  [
    "Ether group",
    "An ether contains an oxygen linking two carbon groups (R–O–R′). Ether linkages attach hydrocarbon chains to glycerol in many archaeal membrane lipids."
  ],
  [
    "Hemiacetal",
    "A hemiacetal has an OH and an OR group on the same carbon, which also bears hydrogen. Intramolecular reaction of an aldose carbonyl with a hydroxyl creates its cyclic hemiacetal."
  ],
  [
    "Hemiketal",
    "A hemiketal has OH and OR groups on the same carbon, which is also bonded to two carbon groups. Cyclic fructose is formed by this type of reaction."
  ],
  [
    "Acetal and glycosidic linkage",
    "An acetal has two OR groups on the same carbon. When the anomeric hydroxyl of a cyclic aldose forms an O-glycosidic linkage, its hemiacetal becomes an acetal."
  ],
  [
    "Sulfhydryl group",
    "The sulfhydryl or thiol group (–SH) occurs in cysteine and coenzyme A. It can undergo oxidation or participate in nucleophilic reactions."
  ],
  [
    "Thiolate reactivity",
    "Removal of the thiol proton gives a thiolate (–S⁻), which is often a stronger nucleophile than the neutral thiol. Enzymes can favour thiolate formation in active sites."
  ],
  [
    "Thioether",
    "A thioether has sulfur bonded to two carbon groups (R–S–R′). Methionine contains a thioether rather than a free thiol."
  ],
  [
    "Thioester reactivity",
    "A thioester has an acyl carbon bonded to sulfur (–C(=O)–S–). Acetyl-CoA uses this linkage, which generally has greater acyl-transfer potential than an analogous oxygen ester."
  ],
  [
    "Disulfide functional linkage",
    "A disulfide links two sulfur atoms (R–S–S–R′). Oxidation of cysteine thiols forms this covalent linkage; reduction can restore thiols."
  ],
  [
    "Phosphate group",
    "Organic phosphate groups contain a phosphorus centre bonded to oxygen atoms and are often negatively charged near physiological pH. They contribute to nucleotide structure and reversible protein modification."
  ],
  [
    "Phosphate ester types",
    "A phosphate monoester has one organic oxygen substituent on phosphorus, while a phosphate diester has two. Glucose-6-phosphate is a monoester and the DNA backbone contains diesters."
  ],
  [
    "Phosphoanhydride linkage",
    "A phosphoanhydride connects two phosphate centres through oxygen (P–O–P). ATP contains two such linkages and one phosphate ester to ribose."
  ],
  [
    "Acyl phosphate",
    "An acyl phosphate is a mixed anhydride of a carboxylic acid and phosphoric acid. The C1 phosphate of 1,3-bisphosphoglycerate is an acyl phosphate that supports ATP formation."
  ],
  [
    "Schiff base",
    "A Schiff base is an imine formed when a primary amine reacts with an aldehyde or ketone, eliminating water. Retinal forms such a linkage with lysine in rhodopsin."
  ],
  [
    "Imidazole group",
    "Histidine contains an imidazole ring with a protonation equilibrium near physiological pH in many protein environments, allowing it to act as an acid or base during catalysis."
  ],
  [
    "Guanidinium group",
    "Arginine contains a guanidinium side chain whose positive charge is resonance-delocalised. It generally remains protonated near physiological pH."
  ],
  [
    "Indole group",
    "Tryptophan contains an aromatic indole ring. Its N–H can donate a hydrogen bond, but the nitrogen lone pair participates in aromaticity and is not an ordinary hydrogen-bond acceptor."
  ],
  [
    "Functional-group ionisation",
    "At a pH above a group's pKa, its deprotonated form predominates; below that pKa, its protonated form predominates. Local protein environments can shift pKa values."
  ]
]};
export const unit01OneLiners = starterUnit01.map(section => section.slug==='atoms'?{...section,groups:[...atomicStructureGroups,biologicalFunctionalGroups,{slug:'other-chemistry',title:'Chemical bonding and stereochemistry (earlier notes, pending full rewrite)',items:remainingAtomicDivision}],items:[...atomicStructureGroups.flatMap(group=>group.items),...biologicalFunctionalGroups.items,...remainingAtomicDivision]}:{...section,items:[...section.items,...(advancedUnit01[section.slug]??[])]});
