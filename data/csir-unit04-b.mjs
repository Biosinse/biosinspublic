export const unit04B={
 B1:[{
  title:'Communication modes: endocrine, paracrine, autocrine and contact-dependent',
  headers:['Mode','How the signal reaches the target','Exam distinction'],
  rows:[
   ['Endocrine','A secreted signal travels via circulation to distant target cells. Insulin acting on a distant insulin-responsive tissue is a familiar example.','Distance and delivery define the route. Not every cell reached by the blood can respond.'],
   ['Paracrine','A released signal acts locally on neighboring cells. Diffusion, capture and degradation can limit its range.','A nearby responding cell is not necessarily the one that released the signal. That distinction separates paracrine from autocrine.'],
   ['Autocrine','A cell can respond to a signal it releases, and nearby cells of the same type may also respond.','Autocrine does not mean intracellular only. The ligand can be released outside and then activate a surface receptor.'],
   ['Contact-dependent','A ligand attached to one cell can interact with the receptor on an adjacent cell. The Notch–Delta interaction is a textbook example.','Here the ligand remains membrane-associated. Direct contact is different from a secreted cue crossing a small gap.'],
   ['Synaptic signaling','A neuron can transmit an electrical change along a long axon and release a chemical transmitter across a very short cleft.','Overall travel along an axon does not make transmitter release endocrine. Classify the route at the step being discussed.'],
   ['Junction-mediated communication','Gap junctions can directly connect adjacent cytoplasms and allow selected ions or small molecules to pass.','Both contact-dependent receptors and gap junctions require nearby cells, but only a junction provides a direct passage between the cytoplasms.'],
   ['Multiple routes for one signal type','The same molecular class can act by different routes when produced, carried or received in different places.','Do not classify a molecule from its name alone. Locate its source, delivery path and responding cell.']
  ],
  takeaway:'Ask three questions: Who releases the cue? How does it travel? Which cell responds? Use those answers rather than memorizing a list of molecules.',
  reading:[['Experimental evidence for Notch and Delta interactions','https://pubmed.ncbi.nlm.nih.gov/2185893/'],['The early formulation of autocrine signaling','https://pubmed.ncbi.nlm.nih.gov/7412807/']],
  originalFigure:{src:'/assets/csir/unit04/original/cellular-communication-modes-biosins.webp',width:1536,height:1024,caption:'Four schematic delivery routes: distant through blood, local to another cell, back to the releasing cell, and membrane-to-membrane contact. Arrows denote signal direction.'}
 }],
 B2:[{
  title:'Cell adhesion molecules: selectins, cadherins and Ig-superfamily proteins',
  headers:['Family or process','Typical binding and role','Exam distinction'],
  rows:[
   ['Cadherins','Classical cadherins mediate calcium-dependent cell–cell adhesion, commonly binding the same cadherin on another cell. Cadherins help form adherens junctions.','Calcium is important for extracellular cadherin structure. Classical cadherins do not act as integrin receptors for extracellular matrix.'],
   ['Cadherin connections','Adherens junctions link cadherins to actin through associated proteins. Desmosomal cadherins are part of junctions that connect to intermediate filaments.','Do not confuse a desmosome between cells with a hemidesmosome that anchors a cell to a basement membrane.'],
   ['Selectins','Selectins recognize carbohydrate features on opposing cell surfaces and can support transient interactions, such as leukocyte rolling.','Rolling is not firm adhesion. The classic first tether and later stable arrest involve different dominant molecules.'],
   ['Ig-superfamily adhesion molecules','Ig-superfamily cell adhesion molecules have immunoglobulin-like domains. Some bind the same molecule; others have distinct ligands, including integrins in some contexts.','An Ig-like domain does not make the protein a circulating antibody. This family includes different binding modes.'],
   ['Integrins','Integrins are α/β heterodimers. They bind extracellular matrix in many contexts and can also bind cell-surface ligands, as in leukocyte adhesion.','Cell–matrix is a common integrin role, not the only one. Many examples depend on divalent cations.'],
   ['Homophilic vs. heterophilic','Homophilic interactions use corresponding proteins on both surfaces; heterophilic interactions use different partners.','The classification describes partners meeting across surfaces, not whether a receptor contains one or two chains.'],
   ['Recruitment example','Selectin-mediated rolling can precede integrin-mediated stable attachment as leukocytes interact with endothelium.','Order and outcome help distinguish an initial tether from a stronger arrest.']
  ],
  takeaway:'Identify the binding partner, whether the cells roll or remain attached, and which compartment or cytoskeleton is linked. Distinguish cadherins, selectins and integrins by role rather than by name alone.',
  reading:[['Early experiments on calcium-dependent cell adhesion','https://pubmed.ncbi.nlm.nih.gov/264120/'],['Experimental distinction between selectin rolling and integrin adhesion','https://pubmed.ncbi.nlm.nih.gov/1710173/']],
  originalFigure:{src:'/assets/csir/unit04/original/cell-adhesion-families-biosins.webp',width:1536,height:1024,caption:'Three distinct adhesion situations: cadherins across neighboring membranes, selectin-mediated rolling and integrin-mediated firm attachment. Shapes represent classes of interactions, not atomic structures.'}
 }],
 B3:[{
  title:'Gap junctions and plasmodesmata: direct communication between cells',
  headers:['Feature','What it does','Exam distinction'],
  rows:[
   ['Gap-junction assembly','In vertebrates, six connexin subunits can form a connexon. Two connexons, one from each adjacent cell, dock to make a channel across both membranes.','One connexon is a hemichannel; a complete gap-junction channel is made from two opposed hemichannels.'],
   ['Selective passage','Open gap junctions can pass certain ions and small molecules directly between the cytosols. Permeability depends on the channel and solute.','This does not imply unrestricted exchange of proteins or organelles, and it is not secretion into extracellular space.'],
   ['Electrical coupling','Ion movement through gap junctions can allow adjacent cells to influence each other’s membrane voltage rapidly.','Unlike a chemical synapse, direct electrical coupling does not require transmitter release for that passage.'],
   ['Channel regulation','Channel permeability can change with voltage, intracellular conditions and the connexins forming the channel.','Docked junctions need not be open all the time. Structure and channel state are different properties.'],
   ['Plasmodesmata','Plant plasmodesmata are plasma-membrane-lined channels through cell walls. A central desmotubule is derived from the ER and leaves a route for exchange around it.','Plasmodesmata are not built from connexons. Compare architecture as well as shared function.'],
   ['Symplastic regulation','Movement through plasmodesmata can be regulated, including by plant callose deposition near their openings.','A plant cell wall does not eliminate direct cytoplasmic exchange, and the connecting channel is not always equally permeable.'],
   ['Not every junction is a channel','Tight junctions limit movement between cells; anchoring junctions mechanically connect cells or the matrix.','An adhesion junction or extracellular seal is not automatically an intercellular communication pore.']
  ],
  takeaway:'Animal gap junctions dock two hemichannels. Plant plasmodesmata cross a cell wall and include an ER-derived core. Both can provide direct but regulated connectivity.',
  reading:[['Structure of the connexin-26 gap-junction channel','https://pubmed.ncbi.nlm.nih.gov/19340074/'],['Callose and symplastic traffic during plant root development','https://pubmed.ncbi.nlm.nih.gov/22172675/']],
  originalFigure:{src:'/assets/csir/unit04/original/gap-junctions-plasmodesmata-biosins.webp',width:1536,height:1024,caption:'A docked pair of animal connexons and a plant plasmodesma with an ER-derived desmotubule. Structures are simplified; the central plant ER strand is not the same as the surrounding route for cytoplasmic passage.'}
 }],
 B4:[{
  title:'Extracellular matrix: fibers, hydrated gels and basement membranes',
  headers:['Component or structure','Main role','Exam distinction'],
  rows:[
   ['Fibrillar collagens','Type I collagen and other fibrillar collagens form fibers that resist tensile loading in many tissues.','Not all collagen forms the same structures. Type IV collagen makes networks rather than the typical long type I fibrils.'],
   ['Elastic fibers','Elastin contributes to stretch and recoil, with other components helping organize elastic fibers.','Elastic recoil is not the same as collagen’s resistance to tensile stress. Many tissues use both fiber systems.'],
   ['Proteoglycans and GAGs','Proteoglycans carry negatively charged glycosaminoglycan chains, which help retain water and can support resistance to compression.','Hyaluronan is a GAG but is not a standard covalently attached GAG chain on a proteoglycan core protein.'],
   ['Fibronectin','Fibronectin is an adhesive matrix glycoprotein that can connect particular matrix components with cell-surface integrins.','Fibronectin is in the extracellular matrix. Integrins are membrane receptors; they are not interchangeable.'],
   ['Laminin','Laminins are major basement-membrane glycoproteins. They help organize cell attachment and matrix assembly.','Laminin and fibronectin are distinct adhesive proteins. Basement membrane is a specialized matrix, not a cell membrane.'],
   ['Basement-membrane networks','Laminin and type IV collagen form associated networks in many basement membranes, together with other components such as proteoglycans.','A basement membrane has a specific molecular organization and does not simply equal dense fibrillar collagen.'],
   ['Matrix feedback','Matrix composition and mechanical properties can affect cell polarity, migration and signaling as well as physical support.','The extracellular matrix is not inert. An adhesion-dependent change can affect intracellular signaling.']
  ],
  takeaway:'Match each material to its job: tensile fibers, elastic recoil, hydrated gel, adhesive connectors and basement-membrane networks.',
  reading:[['Early identification of laminin in basement membranes','https://pubmed.ncbi.nlm.nih.gov/114518/'],['Early mapping of fibronectin’s collagen interaction','https://pubmed.ncbi.nlm.nih.gov/286301/']],
  originalFigure:{src:'/assets/csir/unit04/original/extracellular-matrix-biosins.webp',width:1536,height:1024,caption:'Schematic fibrous and gel-like elements of an interstitial matrix, alongside a specialized basement membrane. Molecular forms and spaces are not to scale.'}
 }],
 B5:[{
  title:'Integrins: focal adhesions, hemidesmosomes and two-way signaling',
  headers:['Feature','What it does','Exam distinction'],
  rows:[
   ['Integrin heterodimer','A functional integrin has an α and a β subunit. Different pairs recognize different ligands, including proteins of the extracellular matrix.','An integrin is not simply an adhesion protein in the matrix; it crosses the cell membrane.'],
   ['Focal adhesions','Clusters of integrins can connect an extracellular ligand to actin through adaptors such as talin and vinculin. These assemblies also organize signaling proteins.','Integrins do not generally bind actin directly. Several adaptors form the linkage.'],
   ['Hemidesmosomes','In a common epithelial example, α6β4 integrin links basement-membrane laminin to a keratin intermediate-filament network through adaptor proteins.','Hemidesmosomes connect cell to matrix, whereas desmosomes join neighboring cells. Both can involve intermediate filaments through different receptors.'],
   ['Inside-out signaling','Signals inside the cell can change integrin conformation or organization and thereby alter binding to outside ligands.','Inside-out describes the direction of regulation, not physical movement of the receptor from the cytosol to the matrix.'],
   ['Outside-in signaling','Ligand binding and forces at integrins can reorganize cytoskeleton and influence intracellular signaling.','The receptor complements adhesion with signaling even though it is not a typical receptor tyrosine kinase.'],
   ['Affinity and clustering','Ligand binding can change through individual receptor affinity or through organization of multiple contacts into clusters.','Stronger overall attachment does not prove that each separate receptor has higher affinity.'],
   ['Mechanical coupling','Force can be transmitted through ligands, integrins and cytoskeletal connections. Adhesions can remodel as forces and cell behavior change.','Mechanical support and signaling are linked, not mutually exclusive outcomes.']
  ],
  takeaway:'Focal adhesion: actin. Hemidesmosome: keratin intermediate filaments. Inside-out changes ligand binding; outside-in changes intracellular behavior.',
  reading:[['Talin and integrin activation','https://pubmed.ncbi.nlm.nih.gov/14526080/'],['Integrin α6β4 at hemidesmosomes','https://pubmed.ncbi.nlm.nih.gov/2026654/']],
  originalFigure:{src:'/assets/csir/unit04/original/integrins-matrix-attachment-biosins.webp',width:1536,height:1024,caption:'Two cell–matrix attachments are compared: a focal adhesion connecting to actin and a hemidesmosome connecting to keratin. Integrins span the cell membrane; adaptors link them to cytoskeletal structures.'}
 }],
 B6:[{
  title:'Chemical and electrical synapses: compare their routes and timing',
  headers:['Feature','Chemical synapse','Electrical synapse or exam distinction'],
  rows:[
   ['Physical pathway','A signal crosses an extracellular cleft as released neurotransmitter. The transmitter binds receptors on a responding cell.','An electrical synapse directly connects cells through gap-junction channels that can pass ions.'],
   ['Presynaptic event','An arriving action potential can open voltage-gated calcium channels in the terminal. Calcium entry can trigger vesicle fusion.','At an electrical synapse, transmitter-containing vesicles are not needed for current to pass through the junction.'],
   ['Quantal release','Individual vesicle-fusion events can produce discrete contributions to the postsynaptic response.','Quantal release describes packaged transmitter, not the propagation of an electrical impulse down the axon.'],
   ['Postsynaptic effect','The transmitter can open ion channels directly or signal through a metabotropic receptor. An effect can be excitatory or inhibitory.','A current through an electrical junction usually reflects voltage differences and channel properties, not activation of a transmitter receptor by release.'],
   ['Delay','Several steps separate depolarization from the postsynaptic response, so chemical transmission usually has a measurable synaptic delay.','Direct electrical coupling is generally rapid. It still depends on channel conductance and the electrical properties of the cells.'],
   ['Direction','Most familiar chemical synapses have distinct release and reception sides, creating a usual direction of transmission.','Many electrical synapses pass current in both directions, but some rectify. Do not treat bidirectionality as universal.'],
   ['Functional advantages','Chemical synapses offer multiple receptor types, diverse responses and many forms of plasticity.','Electrical coupling can help synchronize activity. These are typical advantages, not claims of exclusivity.']
  ],
  takeaway:'Chemical: calcium entry, vesicle fusion, transmitter, receptor. Electrical: ion current through a channel already connecting two cells.',
  reading:[['Classical quantal analysis at the motor end plate','https://pubmed.ncbi.nlm.nih.gov/13175199/'],['Classical work on an electrical synapse','https://pubmed.ncbi.nlm.nih.gov/13642302/']],
  originalFigure:{src:'/assets/csir/unit04/original/chemical-electrical-synapses-biosins.webp',width:1536,height:1024,caption:'Chemical transmission uses vesicle release into a cleft; electrical transmission uses channels joining adjacent cytosols. The drawings are schematic and the cleft widths are not to scale.'}
 }],
 B7:[{
  title:'Neurotransmitter receptors and clearance: how synaptic signals end',
  headers:['Concept','Action at or near the synapse','Exam distinction'],
  rows:[
   ['Ionotropic receptors','A neurotransmitter binds a receptor that itself forms an ion channel. The resulting current can change membrane voltage rapidly.','A rapid effect is consistent with a direct channel. The sign depends on the ions and driving forces, not simply on speed.'],
   ['Metabotropic receptors','A neurotransmitter can act through an intracellular relay, commonly via a GPCR. The relay can change ion-channel activity or other cell functions.','A metabotropic receptor can still change membrane voltage; it does not do so by being the pore itself.'],
   ['One transmitter, different receptors','Acetylcholine can activate ionotropic nicotinic receptors or metabotropic muscarinic receptors, depending on the target cell.','The transmitter name alone does not determine the receptor family or physiological response.'],
   ['Reuptake','Transporters remove some transmitter into presynaptic cells, neighboring glia or other cells. Transmitter can then be recycled or metabolized.','A transporter clears the ligand. It is not the postsynaptic receptor that detects it.'],
   ['Enzymatic breakdown','Acetylcholinesterase hydrolyzes acetylcholine in the extracellular space. In the motor end-plate example, choline can be taken back up.','Uptake of a breakdown product differs from reuptake of intact acetylcholine.'],
   ['Diffusion away','Free transmitter can disperse from the cleft, lowering local occupancy of receptors.','Signal termination does not always involve an enzyme acting on every released molecule.'],
   ['Presynaptic feedback','Receptors on a release terminal can respond to a released transmitter and change subsequent release.','An autoreceptor changes future release; a transporter removes transmitter already present.'],
   ['Combine the possibilities','Real synapses often use more than one clearance route, and receptor desensitization can also reduce a response during continued exposure.','A decaying postsynaptic response does not prove that all transmitter was removed.']
  ],
  takeaway:'Keep three jobs separate: detect the transmitter, clear it, and control the next release. Receptors, transporters and degradative enzymes do not do the same work.',
  reading:[['Nicotinic transmitter receptor as an example of an ion channel','https://pubmed.ncbi.nlm.nih.gov/15701510/'],['Molecular characterization of a transmitter uptake transporter','https://pubmed.ncbi.nlm.nih.gov/2008212/']],
  originalFigure:{src:'/assets/csir/unit04/original/neurotransmitter-receptors-clearance-biosins.webp',width:1536,height:1024,caption:'A representative cleft distinguishes receptor binding, uptake into a cell and enzymatic breakdown. The three processes shown are comparison examples and do not imply that every neurotransmitter follows all of them.'}
 }],
 B8:[{
  title:'Hematopoiesis: stem cells, blood lineages and regulatory signals',
  headers:['Stage or signal','Main role','Exam distinction'],
  rows:[
   ['Hematopoietic stem cell','A hematopoietic stem cell can sustain blood formation over time and generate several blood-cell lineages.','Self-renewal is not the same as rapid division. A fast-dividing progenitor may still lack long-term self-renewal.'],
   ['Committed progenitors','As development proceeds, progenitors usually acquire more restricted sets of possible mature fates.','The classic tree organizes the process but does not imply that every cell crosses identical discrete branch points.'],
   ['Myeloid-associated fates','The conventional teaching model places red cells, megakaryocytes, granulocytes and monocytes in the broad myeloid arm.','Platelets are fragments released by megakaryocytes, not full nucleated white blood cells.'],
   ['Lymphoid-associated fates','B cells, T cells and natural killer cells group in the broad lymphoid arm of the classic diagram.','Natural killer cells are lymphocytes but are usually classed as innate rather than antigen-specific adaptive effectors.'],
   ['Erythropoietin','Erythropoietin supports survival and maturation of erythroid progenitors; in adults its production is principally associated with the kidney’s response to reduced oxygen availability.','The organ that supplies a hormone need not be the site where the corresponding blood cells mature.'],
   ['Thrombopoietin and other cytokines','Thrombopoietin supports the megakaryocyte lineage and has roles in stem-cell maintenance. Other cytokines help regulate distinct populations.','A cytokine is not always restricted to exactly one stage or one cell type. Context changes the response.'],
   ['Bone marrow and other sites','Bone marrow is a major site of blood formation in adults. Some cell types complete important maturation steps elsewhere; T-cell maturation in the thymus is a classic example.','Place of origin and place of maturation are not always identical.']
  ],
  takeaway:'Read the lineage tree as an exam map, not a rigid itinerary. Separate long-term stem-cell function, restricted progenitors and mature blood-cell roles.',
  reading:[['Classical evidence on marrow colony-forming cells','https://pubmed.ncbi.nlm.nih.gov/13776896/'],['Experimental definition of a common myeloid progenitor','https://pubmed.ncbi.nlm.nih.gov/10724173/']],
  originalFigure:{src:'/assets/csir/unit04/original/hematopoietic-lineages-biosins.webp',width:1536,height:1024,caption:'A simplified teaching map of broad myeloid and lymphoid outputs from hematopoietic stem cells. The diagram does not imply that every mature cell passes through identical intermediate stages.'}
 }]
};
