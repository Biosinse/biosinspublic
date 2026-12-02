// Original BioSins Part B/C review. Image author and terms are from the source file pages.
const preview = {
  "Cell membrane detailed diagram en.svg": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Cell_membrane_detailed_diagram_en.svg/960px-Cell_membrane_detailed_diagram_en.svg.png",
  "Cell membrane drawing-en.svg": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Cell_membrane_drawing-en.svg/960px-Cell_membrane_drawing-en.svg.png",
  "Osmotic pressure on blood cells diagram.svg": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Osmotic_pressure_on_blood_cells_diagram.svg/960px-Osmotic_pressure_on_blood_cells_diagram.svg.png",
  "Scheme sodium-potassium pump-en.svg": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Scheme_sodium-potassium_pump-en.svg/960px-Scheme_sodium-potassium_pump-en.svg.png",
  "Ion channels.svg": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Ion_channels.svg/960px-Ion_channels.svg.png",
  "Rancycle nuclearimport nuclearexport.svg": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Rancycle_nuclearimport_nuclearexport.svg/960px-Rancycle_nuclearimport_nuclearexport.svg.png",
  "Itrafig2.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Itrafig2.jpg/960px-Itrafig2.jpg",
  "Endomembrane system diagram en.svg": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Endomembrane_system_diagram_en.svg/960px-Endomembrane_system_diagram_en.svg.png"
};
const commons = (file,author,license,licenseUrl,caption,source) => ({
  file, author, license, licenseUrl, caption, src:preview[file],
  source: source || 'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_'))
});
const pd='https://creativecommons.org/publicdomain/mark/1.0/';
const sa4='https://creativecommons.org/licenses/by-sa/4.0/';
const wallDiagram=commons('Cell membrane detailed diagram en.svg','Mariana Ruiz Villarreal (LadyofHats)','Public domain',pd,'Identify the two lipid leaflets, the membrane-spanning proteins, and the sugar groups facing the extracellular side.');
const attachments=commons('Cell membrane drawing-en.svg','William Crochot (Medium69)','CC BY-SA 4.0',sa4,'Three-dimensional membrane cross-section. Compare the span of transmembrane proteins with the shallow association of surface components.');
const osmosis=commons('Osmotic pressure on blood cells diagram.svg','Mariana Ruiz Villarreal (LadyofHats)','Public domain',pd,'Compare net water movement and final red-cell volume in hypertonic, isotonic and hypotonic media.');
const sodium=commons('Scheme sodium-potassium pump-en.svg','Mariana Ruiz Villarreal (LadyofHats)','Public domain',pd,'The sodium–potassium ATPase exchanges three sodium ions for two potassium ions over one cycle.');
const channels=commons('Ion channels.svg','Boghog','CC BY-SA 4.0',sa4,'A pore can be opened by a ligand or by a change in membrane voltage. The opening cue does not set the direction of ion movement.');
const ran=commons('Rancycle nuclearimport nuclearexport.svg','Донор','CC BY-SA 4.0',sa4,'Follow where Ran–GTP triggers cargo release during import and where Ran–GTP is part of the export complex.');
const endo=commons('Itrafig2.jpg','Barth D. Grant and Miyuki Sato, WormBook','CC BY 2.5','https://creativecommons.org/licenses/by/2.5/','Clathrin-mediated budding: the adaptor links a transmembrane cargo receptor to the coat. A coat does not itself determine fusion specificity.');
const endomembrane=commons('Endomembrane system diagram en.svg','Mariana Ruiz Villarreal (LadyofHats)','Public domain',pd,'Follow the secretory route from rough ER through the Golgi to its destinations, while keeping track of which surfaces face the lumen.');

const detail=(title,headers,rows,takeaway,figure,reading=[])=>({title,headers,rows,takeaway,...(figure?{figure}:{}),reading});
const structure=['Membrane Structure — Molecular Biology of the Cell','https://www.ncbi.nlm.nih.gov/books/NBK21055/'];
const transport=['Principles of Membrane Transport — Molecular Biology of the Cell','https://www.ncbi.nlm.nih.gov/books/NBK26815/'];
const electrical=['Ion Channels and the Electrical Properties of Membranes — Molecular Biology of the Cell','https://www.ncbi.nlm.nih.gov/books/NBK26910/'];
const sorting=['Intracellular Compartments and Protein Sorting — Molecular Biology of the Cell','https://www.ncbi.nlm.nih.gov/books/NBK21053/'];
const trafficking=['Membrane Transport and Compartmental Diversity — Molecular Biology of the Cell','https://www.ncbi.nlm.nih.gov/books/NBK26859/'];

export const unit02A={
  A2:[
    detail('Membrane models, lipid asymmetry and mobility',['Comparison','What the model or feature predicts','Exam distinction'],[
      ['Davson–Danielli model','This historical proposal placed continuous protein sheets on either face of a lipid bilayer, like the covering of a sandwich.','It cannot account for a diverse mosaic of proteins embedded within the bilayer or spanning its hydrophobic core.'],
      ['Fluid mosaic model','Lipids and many proteins move within the plane of a bilayer, while individual proteins may be embedded, surface-associated or anchored.','“Fluid” means components can move, not that every component moves freely or that the membrane is compositionally uniform.'],
      ['Freeze-fracture evidence','A fracture can split the two leaflets and expose internal membrane faces. Particles on these faces indicate structures embedded within the bilayer.','A particle on a fracture face is not an external coating. Such images supported an embedded mosaic rather than continuous protein sheets.'],
      ['Leaflet asymmetry','Many mammalian plasma membranes have more sphingomyelin and phosphatidylcholine outside, and more phosphatidylserine and phosphatidylethanolamine on the cytosolic side.','These are relative enrichments. Glycolipid sugars face outward at the plasma membrane, corresponding to their lumen-facing orientation in the secretory pathway.'],
      ['Lipid movement across leaflets','Many flippases move selected lipids toward the cytosolic leaflet, some floppases move them outward, and scramblases facilitate bidirectional exchange.','Directional transport can maintain asymmetry. Scrambling tends to dissipate it; neither process is the same as sideways diffusion within one leaflet.'],
      ['Fatty-acyl chain packing','At a fixed temperature, shorter chains or cis double bonds tend to reduce lipid packing. A cis kink makes close alignment harder.','Trans unsaturation can pack more like a saturated chain. Do not use “unsaturated” alone without considering double-bond geometry and chain length.'],
      ['Cholesterol','Cholesterol can limit some chain motions in fluid bilayers and reduce the tight packing that occurs as bilayers cool.','Treat cholesterol as a buffer of temperature effects. Its influence is not always an increase or always a decrease in membrane fluidity.'],
      ['Membrane domains','Composition, protein associations and cytoskeletal barriers can organize local domains and restrict or redirect movement.','Local order does not imply the membrane is globally static. A detergent-resistant fraction alone does not establish a matching domain in a living membrane.'],
      ['FRAP: fluorescence recovery','Unbleached molecules can move into a bleached region. Recovery speed reflects mobility, and the plateau can estimate the mobile fraction under suitable assumptions.','Slow recovery and a low recovery plateau answer different questions. A standard in-plane FRAP result does not establish movement between leaflets.'],
    ],'Separate movement within a leaflet from movement across it. A membrane can support rapid lateral diffusion while maintaining different lipid compositions on its two faces.',null,[structure,['Singer and Nicolson, 1972: fluid mosaic model','https://doi.org/10.1126/science.175.4023.720']]),
  ],
  A3:[
    detail('Membrane protein attachment, orientation and experimental tests',['Protein class or observation','Expected interpretation','Exam distinction'],[
      ['Integral α-helical proteins','One or several α-helices cross the bilayer, with hydrophobic side chains facing lipid tails and more polar regions often extending into water.','The number of spans describes topology. A single helix does not by itself reveal which terminus faces outward or how the protein functions.'],
      ['Integral β-barrel proteins','Curved β-strands close into a barrel. In a pore-forming barrel, the outer surface contacts lipid and the passage can face water.','Barrels are found in organelle outer membranes such as mitochondrial and chloroplast envelopes. Do not assume every membrane pore is an α-helical bundle.'],
      ['Peripheral proteins','A peripheral protein associates with membrane surfaces or exposed regions of other proteins without crossing the hydrophobic core.','Noncovalent attachment differs from a covalently attached lipid anchor. Surface association alone does not identify which side of the membrane is involved.'],
      ['Cytosolic lipid anchors','A covalently attached lipid can tether a protein to the cytosolic leaflet while the protein body remains outside the bilayer core.','The lipid enters the membrane, not the whole protein. An anchored protein does not have to contain a transmembrane helix.'],
      ['GPI anchors','A glycosylphosphatidylinositol (GPI) anchor attaches a protein to the noncytosolic leaflet. On the plasma membrane, that protein faces the extracellular space.','The secretory lumen and the extracellular face are topologically equivalent. A GPI-linked surface protein is not displayed on the cytosolic side.'],
      ['Membrane protection','A domain enclosed by an intact membrane may be inaccessible to a molecule outside it, whereas an exposed domain can be accessible.','Protection is a readout of accessibility. A protected region alone does not reveal the complete orientation of every domain.'],
      ['Glycosylation and topology','A detected glycan installed in the endoplasmic reticulum can support prior exposure of a protein region to the lumen.','A positive marker can support a proposed orientation. Absence of a glycan does not alone prove a cytosolic location.'],
      ['Membrane association versus solubility','An integral protein normally has portions stabilized by the membrane environment. A protein associated only at the surface may not depend on that hydrophobic environment.','A membrane protein held in a soluble lipid–protein complex is not equivalent to a naturally soluble cytosolic protein.'],
    ],'Ask three separate questions: does the protein span the bilayer, which side faces water, and what holds the protein in place?',null,[structure,['Membrane protein classes and topology','https://www.ncbi.nlm.nih.gov/books/NBK26878/']]),
  ],
  A4:[
    detail('Passive transport, osmotic pressure and tonicity',['Mechanism or condition','Direction or expected response','Exam distinction'],[
      ['Simple diffusion','Uncharged permeant molecules move directly through the bilayer down their concentration gradient. At constant permeability, net movement rises with the gradient.','There is no finite set of carrier binding sites in this model. Changing membrane area affects total transport, not the direction of net flux.'],
      ['Facilitated diffusion: carrier','A carrier binds a solute and alternately exposes its binding site to the two sides. Net movement is downhill, and finite carrier occupancy can cause saturation.','Saturation alone does not prove ATP use. A passive carrier can reverse net direction if the solute’s driving force reverses.'],
      ['Facilitated diffusion: channel','An open channel forms a selective path. For an ion, the electrical and concentration effects together determine the direction of net flow.','Opening a gate controls access to the path, not the sign of net current. A channel can be open while net flow is zero.'],
      ['Osmosis and osmotic pressure','Water moves net toward lower water chemical potential. Solute differences and hydrostatic pressure can both contribute to that potential difference.','Osmotic pressure is the opposing pressure that would stop net osmosis. At equilibrium, individual water molecules still move in both directions.'],
      ['Osmolarity versus tonicity','Osmolarity counts all dissolved particles per volume. Tonicity predicts a sustained cell-volume change from solutes that remain effectively nonpenetrating on the timescale considered.','Equal osmolarity does not guarantee equal tonicity. An isosmotic solution dominated by a permeating solute can still cause sustained swelling.'],
      ['Hypotonic surroundings','An animal cell tends to gain water and swell; substantial swelling can rupture it. A plant cell generally develops turgor when the wall limits expansion.','The cell wall changes the response to water entry, not the direction of the initial osmotic tendency.'],
      ['Isotonic surroundings','A given cell has no sustained net volume change relative to its initial state once its relevant gradients are balanced.','Isotonic does not mean that water stops crossing. It also cannot be inferred from equal total osmolarity without knowing solute permeability.'],
      ['Hypertonic surroundings','An animal cell tends to lose water and shrink. In a plant cell, the protoplast may retract while the wall stays in place.','Plasmolysis describes separation of the retracted contents from the wall. The wall does not disappear or shrink with the protoplast.'],
      ['Aquaporins','Aquaporins provide a passive route for water across many membranes and can speed the approach to equilibrium.','A water channel is not a pump. By itself, increasing water permeability changes the rate, not the equilibrium set by the other conditions.'],
    ],'Predict the direction from the driving force, then ask which solutes can cross and whether the question is about the initial response or sustained volume.',null,[transport,['Passive transport and tonicity','https://openstax.org/books/biology-2e/pages/5-2-passive-transport']]),
  ],
  A5:[
    detail('Primary pumps and secondary active transport',['Transport protein','Direct energy source and net movement','Exam distinction'],[
      ['Na⁺/K⁺-ATPase','A P-type pump directly hydrolyzes ATP. A typical animal-cell cycle exports three Na⁺ ions and imports two K⁺ ions.','One net positive charge leaves per cycle. The pump also sustains the ion gradients used by other transport systems.'],
      ['SERCA and PMCA','These P-type Ca²⁺ pumps use ATP to lower cytosolic calcium. SERCA moves Ca²⁺ into ER or sarcoplasmic reticulum; PMCA moves it outside the cell.','Compare the destination of the transported calcium. Uptake into an internal store is not the same as release from it.'],
      ['H⁺/K⁺-ATPase','In gastric parietal cells, ATP hydrolysis drives H⁺ secretion and K⁺ uptake through the same pump cycle.','Opposite transport directions do not make a process secondary active. ATP acts directly in this exchanger.'],
      ['V-type H⁺-ATPase','ATP hydrolysis powers proton movement into compartments such as endosomes and lysosomes, which contributes to their acidification.','The catalytic ATPase domain faces the cytosol, while its transported protons accumulate on the luminal side.'],
      ['F-type ATP synthase','Under typical synthesis conditions, downhill proton flow drives ATP formation. Some machines can reverse and use ATP to move protons.','Identify the direction of energy conversion before naming the function. ATP synthase does not always consume ATP.'],
      ['ABC proteins','Many ABC transporters use ATP binding and hydrolysis to move substrates across a membrane. CFTR is an ATP-regulated chloride channel within this family.','Family membership and ATP binding do not prove pumping. When CFTR opens, chloride movement follows its electrochemical driving force.'],
      ['Na⁺–glucose symporter','Na⁺ can enter down its electrochemical gradient and drive glucose uptake against the glucose gradient through the same transport cycle.','Both substrates move in the same direction. The symporter uses stored gradient energy, not direct ATP hydrolysis.'],
      ['Na⁺/Ca²⁺ exchanger','In the usual calcium-extrusion mode, downhill Na⁺ entry can pay for Ca²⁺ movement outward. The exchanger can reverse if the combined driving forces change.','The substrates move in opposite directions. Antiport describes direction, not direct ATP use or an irreversible transport cycle.'],
    ],'Classify by the energy that directly powers the step. An ATP-driven pump can create the gradient that a separate cotransporter subsequently uses.',null,[transport,['Active transport and cotransport','https://openstax.org/books/biology-2e/pages/5-3-active-transport']]),
  ],
  A6:[
    detail('Ion channels, Nernst potential and membrane current',['Concept','Interpretation','Exam distinction'],[
      ['Leak channels','Some channels have appreciable open probability at rest; K⁺ permeability often dominates the resting voltage.','The resting potential is not necessarily equal to Eₖ, and depends on cell type and which channels are open.'],
      ['Voltage gating','A change in voltage shifts gating-state occupancy, as in many Na⁺ and K⁺ channels.','Voltage dependence of opening and voltage dependence of current through an already open pore are distinct.'],
      ['Ligand and mechanical gating','Ligand binding or membrane deformation can shift opening probability.','A ligand-gated receptor can itself be a pore; a GPCR instead regulates effectors indirectly.'],
      ['Nernst potential Eion','At one ion’s equilibrium potential, electrical and concentration forces cancel; Eion = RT/(zF) ln([ion]out/[ion]in) for Vm = Vin − Vout.','No net movement of that ion does not imply equal concentrations. Use the signed valence z, especially for Cl⁻.'],
      ['Driving force','For an ohmic conductance, Iion = gion(Vm − Eion), taking outward conventional current as positive.','Opening a channel pulls Vm toward its reversal potential. A negative conventional current is not always inward movement of ions: anions carry opposite charge.'],
      ['Multiple permeant ions','The reversal potential of a nonselective channel reflects combined permeabilities and gradients.','Do not substitute the Nernst potential of one member ion without evidence it dominates.'],
      ['Resting membrane voltage','Permeability-weighted gradients set the resting voltage in the usual Goldman framework.','If K⁺ dominates, increasing extracellular K⁺ usually depolarizes the cell; the argument assumes no overriding change in other permeabilities.'],
      ['Channel inactivation','A pore can become unavailable despite a continuing activating signal.','Separate activation, inactivation and deactivation. Persistent depolarization may reduce available voltage-gated Na⁺ channels.'],
      ['Patch-clamp clue','Unitary current amplitude, opening probability and number of channels can all affect recorded current.','An increase in ensemble current does not by itself distinguish more channels from higher open probability.'],
    ],'Find the channel’s reversal potential before predicting depolarization, hyperpolarization or ion flux.',channels,[electrical]),
  ],
  A7:[
    detail('Protein addresses: nucleus, ER, mitochondria, plastids and peroxisomes',['Destination','Common signal and delivery route','Exam distinction'],[
      ['Cytosol','Proteins without an effective targeting signal generally remain where cytosolic translation occurs.','A ribosome is not permanently designated as rough-ER or free; the nascent chain directs many ribosomes to ER.'],
      ['Nucleus','A classical basic NLS can be recognized by import receptors; the Ran nucleotide-state gradient biases direction.','Nuclear pores can transport folded cargo. Many NLSs remain on their proteins after import.'],
      ['ER lumen','A hydrophobic signal is often recognized by SRP during synthesis; delivery to Sec61 permits translocation.','Not every ER protein enters cotranslationally, and not every signal peptide is a permanent membrane anchor.'],
      ['ER membrane','Signal-anchor and stop-transfer sequences, plus contextual residues, influence membrane topology.','A signal-anchor can be both a targeting element and a retained helix; signal cleavage cannot be inferred merely from hydrophobicity.'],
      ['Mitochondrial matrix','Many matrix precursors bear an N-terminal amphipathic presequence and traverse TOM then TIM23.','Matrix import commonly requires unfolded precursors and inner-membrane potential; not every mitochondrial destination uses TIM23.'],
      ['Chloroplast stroma','Many nucleus-encoded proteins use transit peptides and TOC/TIC import machinery.','A separate downstream targeting signal or route may be needed to enter a thylakoid compartment.'],
      ['Peroxisomal matrix','PTS1 is commonly a C-terminal SKL-type signal recognized by Pex5; PTS2 uses a distinct receptor route.','Peroxisomes can import folded proteins. A C-terminal tag may mask a PTS1 signal.'],
      ['Lysosomal lumen','Many soluble hydrolases acquire mannose-6-phosphate in the Golgi and are captured by M6P receptors.','M6P is a carbohydrate tag, not the initial signal for ER entry. Lysosomal membrane proteins can use different sorting motifs.'],
      ['ER retrieval','KDEL can retrieve soluble ER residents from later secretory compartments; certain cytosolic C-terminal motifs retrieve ER membrane proteins.','KDEL is a retrieval address, not proof that proteins never exit the ER.'],
    ],'Ask whether the cargo crosses a membrane, passes through a pore, or travels inside a vesicle; each route predicts different timing and folding constraints.',ran,[sorting]),
  ],
  A8:[
    detail('Vesicle coats, direction and fusion specificity',['Step or coat','What it does','Exam distinction'],[
      ['COPII','Supports anterograde export from ER exit sites toward ERGIC/Golgi in many eukaryotes.','COPII is the classic outward ER route; distinguish it from COPI-mediated retrieval.'],
      ['COPI','Supports retrograde recycling from Golgi/ERGIC toward ER and contributes to intra-Golgi transport.','A Golgi resident can be maintained by recycling; do not treat organelle residence as evidence of no movement.'],
      ['Clathrin','Coats selected budding carriers, including many plasma membrane → endosome and TGN → endosomal routes.','Clathrin does not bind every cargo directly. Adaptors recognize sorting motifs or receptors; AP-2 and AP-1 typically act at different sites.'],
      ['Scission and coat loss','Dynamin contributes to scission of many clathrin-coated endocytic vesicles. Coats are usually removed before fusion.','Do not assume every vesicle budding pathway uses dynamin or the same energy source.'],
      ['Rab and tethers','Rab GTPases and their effectors help specify recognition and tethering at a destination.','Rab is not the protein that physically zips the two lipid bilayers together.'],
      ['SNAREs','Compatible SNARE complexes bring the membranes close enough to promote fusion.','NSF and SNAPs disassemble spent cis-SNARE complexes after fusion so components can be reused.'],
      ['Membrane topology','Budding and fusion preserve orientation: luminal surfaces remain luminal or become extracellular.','A cytosolic tail cannot become a luminal domain solely by ordinary vesicle budding and fusion.'],
      ['Secretion','Constitutive delivery occurs continuously; regulated secretion stores selected cargo until a signal triggers release.','Both use trafficking and fusion, but a release signal distinguishes the regulated route.'],
    ],'Use coat for departure, cargo adaptors for selection, Rab/tethers for docking and SNAREs for fusion.',endo,[trafficking]),
    detail('Endosomal decisions and recycling versus degradation',['Cargo or route','Likely destination','Exam distinction'],[
      ['Transferrin cycle','Acidification promotes iron release; apo-transferrin and its receptor recycle, and apo-transferrin dissociates at the surface.','The ligand and receptor can recycle together even though the transported iron has left the complex.'],
      ['LDL receptor pathway','LDL separates from its receptor after internalization; most receptors recycle while LDL cargo proceeds to degradation.','Receptor uptake does not imply receptor destruction. Cargo and receptor can have different destinations.'],
      ['M6P receptor cycle','Many lysosomal hydrolases dissociate from receptors in acidified endosomal compartments; receptors recycle toward the TGN.','Hydrolase and receptor need not end up in the same compartment.'],
      ['Ubiquitinated membrane cargo','ESCRT machinery helps route selected membrane proteins into intraluminal vesicles of multivesicular endosomes.','This buds away from the cytosol, moving cytosolic cargo domains inside intraluminal vesicles.'],
      ['Early to late endosome','Maturation involves altered Rab identity, more acidic conditions and different sorting capacities.','Early endosomes are major sorting stations. Late endosomes are not simply oversized early endosomes.'],
      ['Phagocytosis versus pinocytosis','Phagocytosis internalizes large particles; pinocytic routes take up fluid or smaller cargo, selectively or nonselectively.','Both are uptake, but particle size is not the only distinction: local actin reorganization and cargo selection can matter.'],
      ['Transcytosis','Polarized cells can internalize a cargo at one domain and exocytose it at the other.','This is not leakage between cells through a damaged tight junction.'],
    ],'Predict ligand release, receptor recycling and cargo degradation separately rather than treating the whole vesicle as one cargo.',endomembrane,[trafficking]),
  ],
};
