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
        "A hydrogen bond is an attractive interaction involving hydrogen attached to a donor group and an electron-rich acceptor. Its strength depends on geometry and the surrounding medium."
      ],
      [
        "Amide nitrogen",
        "The peptide amide nitrogen generally cannot accept a hydrogen bond because its lone pair is delocalised into the carbonyl. An amide N–H can act as a donor."
      ],
      [
        "Proline",
        "An internal proline residue lacks a peptide N–H hydrogen-bond donor, but its backbone carbonyl oxygen remains an acceptor."
      ],
      [
        "Histidine",
        "Neutral histidine imidazole has a donor N–H and an acceptor nitrogen. Protonation removes its usual ring-nitrogen acceptor ability."
      ],
      [
        "Hydrogen-bond directionality",
        "Conventional hydrogen bonds are often strongest with a nearly linear donor–H–acceptor arrangement, although geometry and energy depend on the interacting groups."
      ],
      [
        "Water hydrogen bonding",
        "Water molecules can each donate two hydrogen bonds and accept two. The dynamic hydrogen-bond network contributes to water's unusual physical properties."
      ],
      [
        "Hydrophobic effect",
        "The hydrophobic effect is the solvent-mediated tendency for nonpolar surfaces to associate in water. It is not a separate attractive bond between nonpolar groups."
      ],
      [
        "Hydrophobic hydration",
        "Water near a small nonpolar solute reorganises without forming ordinary hydrogen bonds to the solute. The free-energy cost of hydration depends on solute size, shape and temperature."
      ],
      [
        "Hydrophobic burial",
        "Protein folding frequently buries nonpolar side chains away from water, but the net folding free energy also depends on packing, polar-group solvation and conformational entropy."
      ],
      [
        "Amphipathic self-assembly",
        "Amphipathic molecules can assemble into micelles or bilayers with hydrophobic regions shielded from water and polar headgroups exposed."
      ],
      [
        "London dispersion",
        "Correlated fluctuations of electron density generate attractive dispersion interactions between atoms and molecules, including those with no permanent dipoles."
      ],
      [
        "Dispersion distance dependence",
        "For two isolated neutral atoms at suitable separations, the leading nonretarded dispersion attraction varies approximately as −C₆/r⁶."
      ],
      [
        "Pauli repulsion",
        "Strong overlap of occupied electron clouds at very short separation leads to repulsion associated with the Pauli exclusion principle."
      ],
      [
        "Lennard–Jones potential",
        "The Lennard–Jones 12–6 model combines a steep short-range repulsive term proportional to r⁻¹² and an attractive term proportional to −r⁻⁶."
      ],
      [
        "van der Waals contact",
        "Atoms at favourable nonbonded contact distances can gain dispersion stabilisation. Excessively close approach causes a rapid increase in repulsive energy."
      ],
      [
        "Dipole–dipole interaction",
        "Permanent molecular dipoles interact through orientation-dependent electrostatic forces. Their interaction may be attractive or repulsive depending on geometry."
      ],
      [
        "Ion–dipole interaction",
        "An ion interacts electrostatically with a polar molecule. Ion–dipole attractions contribute to hydration of charged species in water."
      ],
      [
        "Dipole-induced dipole interaction",
        "A permanent dipole can distort the electron distribution of a neighbouring species and induce a dipole, producing an attractive contribution."
      ],
      [
        "Salt bridge",
        "A salt bridge is an interaction between oppositely charged groups, such as lysine ammonium and aspartate carboxylate. Its contribution to stability depends on solvation and local geometry."
      ],
      [
        "Coulomb interaction",
        "For point charges in a uniform dielectric medium, electrostatic interaction energy is proportional to q₁q₂/(εᵣr). Opposite charges attract and like charges repel."
      ],
      [
        "Dielectric shielding",
        "A polar dielectric medium reduces electrostatic interactions relative to vacuum. Water's high relative permittivity weakens interactions between dissolved charges."
      ],
      [
        "Electrostatic screening",
        "Mobile ions redistribute around charged molecules, reducing the effective range of electrostatic interactions. Increasing ionic strength generally enhances this screening."
      ],
      [
        "Ionic strength",
        "Ionic strength equals ½Σcᵢzᵢ², where cᵢ is ion concentration and zᵢ its charge number. Fully dissociated 10 mM MgCl₂ has ionic strength 30 mM."
      ],
      [
        "Debye length",
        "The Debye screening length decreases approximately with the inverse square root of ionic strength in the dilute-solution limit at fixed temperature and solvent."
      ],
      [
        "DNA salt dependence",
        "Increasing monovalent salt often stabilises a DNA duplex by screening electrostatic repulsion between its negatively charged phosphate groups."
      ],
      [
        "Cation–π interaction",
        "A positively charged group can interact favourably with the electron distribution of an aromatic ring. Lysine or arginine can make such contacts with aromatic residues."
      ],
      [
        "π–π interaction",
        "Aromatic rings can associate in several geometries, including offset face-to-face and edge-to-face arrangements. Dispersion, electrostatics and the environment determine their stability."
      ],
      [
        "Nucleobase stacking",
        "Adjacent nucleobases can stabilise nucleic-acid helices through stacking interactions involving dispersion, electrostatics and solvation effects."
      ],
      [
        "Base pairing versus stacking",
        "Hydrogen-bond patterns contribute to base-pair recognition, while stacking contributes strongly to helix stability. Neither alone completely determines duplex stability."
      ],
      [
        "Noncovalent binding",
        "A favourable contact between a ligand and receptor must be compared with the interactions each loses with solvent. Counting contacts alone cannot predict binding affinity."
      ],
      [
        "Desolvation penalty",
        "Burial of charged or polar groups can be energetically costly when hydration interactions are lost and are not replaced by suitable contacts."
      ],
      [
        "Binding entropy",
        "Association may reduce translational, rotational and conformational freedom, while release of water or counterions can increase entropy. The net entropy change depends on the system."
      ],
      [
        "Dissociation constant",
        "For a simple equilibrium A + B ⇌ AB, Kd = [A][B]/[AB] in the dilute concentration convention. A smaller Kd indicates stronger equilibrium affinity under comparable conditions."
      ],
      [
        "Affinity versus avidity",
        "Affinity describes an individual binding interaction, whereas avidity describes the overall strength of multivalent association, influenced by geometry and rebinding."
      ],
      [
        "Multivalent recognition",
        "Multiple simultaneous contacts can enhance overall binding and specificity. Lectin–glycan and antibody–antigen systems often exploit multivalent recognition."
      ],
      [
        "Covalent crosslink versus weak contact",
        "A disulfide crosslink changes covalent connectivity, whereas an ordinary hydrogen bond or dispersion contact does not. These interactions respond differently to reducing conditions."
      ],
      [
        "pH-dependent contacts",
        "Changes in pH can alter the protonation of interacting groups and disrupt or create salt bridges and hydrogen bonds."
      ],
      [
        "Temperature-dependent interactions",
        "Temperature changes the balance of enthalpic and entropic contributions to folding and association. It does not affect all types of noncovalent interactions in the same way."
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
    "Chemical bond",
    "A chemical bond is a stabilising interaction between atoms or groups of atoms that permits them to form a chemically connected structure."
  ],
  [
    "Covalent bond",
    "A covalent bond involves electron sharing between atoms. Covalent linkages define the backbone connectivity of proteins, nucleic acids and polysaccharides."
  ],
  [
    "Ionic bond",
    "Ionic bonding arises from electrostatic attraction between oppositely charged ions. In aqueous biological systems, hydration and other ions influence the strength of these attractions."
  ],
  [
    "Polar covalent bond",
    "Unequal sharing of electrons produces partial charges on the bonded atoms. The O–H bond of water is polar because oxygen attracts bonding electrons more strongly than hydrogen."
  ],
  [
    "Nonpolar covalent bond",
    "A bond is nonpolar when its electron distribution produces no appreciable bond dipole. Bonds between identical atoms, such as the C–C bond in ethane, are nonpolar."
  ],
  [
    "Bond dipole",
    "A bond dipole arises from spatial separation of partial charges. Its magnitude depends on both the amount of charge separation and the distance between the charges."
  ],
  [
    "Molecular polarity",
    "Molecular polarity depends on the vector sum of contributions to charge separation. Carbon dioxide has polar C=O bonds but no net permanent dipole, whereas bent water has a net dipole."
  ],
  [
    "Lewis structure",
    "A Lewis structure represents valence electrons as bonding pairs and lone pairs, helping predict connectivity and formal charges without giving a full quantum-mechanical description."
  ],
  [
    "Formal charge",
    "Formal charge equals the neutral atom's valence electron count minus its nonbonding electrons and half its bonding electrons. It is a bookkeeping quantity, not a measured partial charge."
  ],
  [
    "Coordinate bond",
    "In the Lewis description of a coordinate covalent bond, both shared electrons originate from the same donor. Once formed, the bond is not necessarily distinguishable from other covalent bonds."
  ],
  [
    "Metal coordination",
    "A metal centre can accept electron density from ligands. In human carbonic anhydrase II, Zn²⁺ is coordinated by three histidine residues and a water or hydroxide ligand."
  ],
  [
    "Coordination number",
    "Coordination number counts the donor atoms directly attached to a metal centre. It is not necessarily equal to the number of ligand molecules when multidentate ligands bind."
  ],
  [
    "Chelation",
    "A chelating ligand attaches to a metal through multiple donor atoms. Porphyrin binds iron through four nitrogen donors in heme."
  ],
  [
    "Valence bond theory",
    "Valence bond theory describes many covalent bonds using overlap of atomic or hybrid orbitals. It provides a useful localised picture of molecular connectivity."
  ],
  [
    "Sigma overlap",
    "A sigma bond has electron density along the internuclear axis and cylindrical symmetry about that axis in the idealised case. Ordinary single covalent bonds are sigma bonds."
  ],
  [
    "Pi overlap",
    "A pi bond commonly results from lateral overlap of parallel p orbitals. A double bond typically contains one sigma and one pi bond, limiting free rotation."
  ],
  [
    "Hybridisation",
    "Hybridisation is a model in which atomic orbitals on the same atom combine into directed hybrid orbitals. Carbon commonly exhibits sp³, sp² and sp arrangements."
  ],
  [
    "sp³ carbon geometry",
    "An ideal sp³ carbon with four bonding groups has tetrahedral geometry and bond angles near 109.5°, as in methane and many saturated carbon centres."
  ],
  [
    "sp² carbon geometry",
    "An sp² carbon commonly has three coplanar sigma-bond directions separated by approximately 120°. An unhybridised p orbital remains available for pi bonding."
  ],
  [
    "sp carbon geometry",
    "An sp-hybridised carbon has two sigma-bond directions separated by approximately 180°. Two unhybridised p orbitals can participate in pi bonding."
  ],
  [
    "Electron-pair geometry",
    "The VSEPR model predicts molecular geometry from arrangements of valence electron domains. Lone pairs influence bond angles and can make molecular geometry differ from electron-domain geometry."
  ],
  [
    "Water bond angle",
    "Water has a bent molecular shape with an H–O–H angle of approximately 104.5°, smaller than the ideal tetrahedral angle."
  ],
  [
    "Bond length",
    "Bond length is the characteristic internuclear separation for a bonded pair. It depends on atom identity, bonding environment and bond order."
  ],
  [
    "Covalent bond order",
    "Increasing bond order for comparable bonds between the same elements usually produces shorter, stronger bonds. Electron delocalisation can yield fractional bond orders."
  ],
  [
    "Bond dissociation enthalpy",
    "Bond dissociation enthalpy is the enthalpy required to break a specified bond homolytically in the gas phase. Its value depends on the molecular environment."
  ],
  [
    "Homolytic cleavage",
    "Homolytic bond cleavage assigns one electron from the broken bond to each fragment, often generating radicals."
  ],
  [
    "Heterolytic cleavage",
    "Heterolytic cleavage transfers both bonding electrons to one fragment. Enzymatic reactions frequently use heterolytic electron-pair rearrangements."
  ],
  [
    "Molecular orbital theory",
    "Molecular orbital theory describes electrons using orbitals that can extend over multiple nuclei. It can explain properties not captured by simple localised Lewis structures."
  ],
  [
    "Bonding molecular orbital",
    "Constructive overlap of compatible atomic orbitals can generate a lower-energy bonding molecular orbital with enhanced electron density between nuclei."
  ],
  [
    "Antibonding molecular orbital",
    "An antibonding orbital has a node between the bonded nuclei and generally reduces bond stability when occupied."
  ],
  [
    "Molecular orbital bond order",
    "In the elementary molecular orbital model, bond order is half the difference between bonding and antibonding electron counts."
  ],
  [
    "Oxygen paramagnetism",
    "Ground-state O₂ has two unpaired electrons in degenerate π* antibonding orbitals, accounting for its paramagnetism."
  ],
  [
    "Resonance drawings",
    "Resonance contributors are alternative electron-bookkeeping representations of one delocalised structure. The molecule does not oscillate between these drawings."
  ],
  [
    "Conjugation",
    "A sequence of appropriately aligned p orbitals permits pi-electron delocalisation. Conjugation in retinal and other chromophores influences light absorption."
  ],
  [
    "Aromaticity",
    "A cyclic, planar, continuously conjugated system with 4n+2 pi electrons satisfies Hückel's aromaticity criterion. Aromatic stabilisation is important in many nucleobases and amino-acid side chains."
  ],
  [
    "Antiaromaticity",
    "A planar, cyclic, fully conjugated system with 4n pi electrons is antiaromatic. A molecule can avoid this destabilisation by losing planarity or continuous conjugation."
  ],
  [
    "Pyridine nitrogen",
    "The pyridine nitrogen lone pair occupies an orbital outside the aromatic pi system, so it can accept a proton without destroying the ring's aromatic sextet."
  ],
  [
    "Pyrrole nitrogen",
    "The pyrrole nitrogen lone pair contributes two electrons to its aromatic pi system. It is consequently a poor conventional hydrogen-bond acceptor and much less basic than pyridine."
  ],
  [
    "Peptide resonance",
    "Electron delocalisation between the amide nitrogen and carbonyl produces partial C–N double-bond character. The peptide group is approximately planar and C–N rotation is restricted."
  ],
  [
    "Peptide bond geometry",
    "Most peptide bonds adopt a trans configuration, reducing steric crowding between adjacent α-carbons. Cis peptide bonds occur more frequently before proline than before most other residues."
  ]
];
import {functionalGroupTopics} from './csir-one-liners-functional-groups.mjs';
import {stereochemistryTopics} from './csir-one-liners-stereochemistry.mjs';
import {stereochemistryDiagrams} from './csir-one-liners-stereochemistry-diagrams.mjs';
const a3Groups=stereochemistryTopics.map(g=>({...g,items:g.items.map(([term,fact])=>Object.hasOwn(stereochemistryDiagrams,term)?[term,fact,stereochemistryDiagrams[term]]:[term,fact])}));
import {molecularBondingGroups} from './csir-one-liners-molecular-bonding.mjs';
const sectionAGroups = [...atomicStructureGroups.map(g=>({...g,topic:'Atomic Structure'})),...functionalGroupTopics,...a3Groups,{slug:'other-chemistry',title:'Chemical Bonds',topic:'Chemical Bonds',items:remainingAtomicDivision},...molecularBondingGroups];
export const unit01OneLiners = starterUnit01.map(section => section.slug==='atoms'?{...section,groups:sectionAGroups,items:sectionAGroups.flatMap(g=>g.items)}:{...section,items:[...section.items,...(advancedUnit01[section.slug]??[])]});
