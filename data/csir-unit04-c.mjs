export const unit04C={
 C1:[{
  title:'Innate and adaptive immune cells: recognize the role before the lineage',
  headers:['Cell or response','Typical role','Exam distinction'],
  rows:[
   ['Innate recognition','Innate defenses respond to widely shared molecular patterns and to signs of tissue damage. The response can begin quickly.','Innate recognition is not random or nonspecific in the sense of detecting everything equally. It uses receptors with defined recognition properties.'],
   ['Adaptive recognition','B and T cells use diverse antigen receptors. Selected clones can expand and form cells that support a later response.','The initial adaptive response is often slower. Classic antigen-specific memory is not the same as every lasting change in innate activity.'],
   ['Neutrophils','Neutrophils are rapidly recruited phagocytes in many acute responses and can help remove microbes and debris.','A neutrophil is not a lymphocyte and does not secrete antigen-specific antibody.'],
   ['Macrophages','Macrophages can engulf material, release mediators and participate in tissue homeostasis and repair. Some can present antigens.','Not every tissue macrophage is continuously replaced from circulating monocytes. Their origins and functions depend on tissue context.'],
   ['Dendritic cells','Dendritic cells sample antigens and can activate naive T cells by providing antigen display and other activation cues.','They link innate sensing to adaptive responses. They do not function as antibody-secreting plasma cells.'],
   ['Natural killer cells','NK cells are innate lymphocytes. They integrate activating and inhibitory signals and can eliminate some abnormal cells.','NK cells are lymphoid but do not use the rearranged antigen receptors characteristic of B and T cells.'],
   ['B cells and plasma cells','Activated B cells can give rise to plasma cells that secrete antibodies and to memory B cells.','Antibody-secreting plasma cells are differentiated descendants, not the default state of every B cell.'],
   ['T cells','Helper T cells can coordinate aspects of immune responses; cytotoxic T cells can remove certain target cells in an antigen-specific manner.','Cytotoxic T cells and NK cells can share an effector outcome but differ in how they recognize targets.']
  ],
  takeaway:'Classify each cell by how it recognizes, what it does and whether it helps build antigen-specific memory. Lymphoid lineage is not automatically adaptive.',
  reading:[['Early experimental description of dendritic cells','https://pubmed.ncbi.nlm.nih.gov/4573839/'],['Classic demonstration of cooperation in antibody responses','https://pubmed.ncbi.nlm.nih.gov/5918139/']],
  originalFigure:{src:'/assets/csir/unit04/original/innate-adaptive-immune-cells-biosins.webp',width:1536,height:1024,caption:'Representative innate and adaptive immune cells. The drawings emphasize distinctive forms where useful; subtle color differences are illustrative rather than identifying features.'}
 }],
 C2:[{
  title:'Antigens, immunogens and epitopes: binding is not the same as activation',
  headers:['Concept','Meaning','Exam distinction'],
  rows:[
   ['Antigen','An antigen can be specifically recognized by an antibody or an antigen receptor, directly or in a presented form depending on the receptor.','Recognition alone does not prove that the substance causes a productive immune response.'],
   ['Immunogen','An immunogen can elicit an immune response in a particular biological context. The outcome depends on more than molecular binding.','All immunogens contain recognized antigenic features, but not every antigen is immunogenic on its own.'],
   ['Hapten','A hapten is a small group that can be recognized yet often requires association with a larger carrier for a substantial immune response.','This is the classic separation of antigenicity from immunogenicity. The carrier and the recognized small group are not synonymous.'],
   ['Epitope and paratope','An epitope is the part of an antigen involved in recognition; a paratope is the complementary binding region on the antibody or B-cell receptor.','The epitope belongs to the antigen. The paratope belongs to the receiving molecule.'],
   ['B-cell epitopes','Antibodies and B-cell receptors can recognize features on intact antigens. Some protein epitopes are formed by residues next to each other only after folding.','A conformational epitope can be disrupted by unfolding even when the underlying amino-acid sequence is unchanged.'],
   ['T-cell epitopes','Most conventional αβ T cells recognize a peptide in the context of an MHC molecule on another cell.','The receptor recognizes the composite peptide–MHC surface, not generally free intact protein floating in solution.'],
   ['Exceptions and context','Some T-cell populations recognize other classes of presented molecules or use different recognition strategies. Activation can also require cues beyond ligand binding.','Use the conventional αβ peptide–MHC model unless the stem identifies an alternative population or presenting molecule.']
  ],
  takeaway:'Separate the whole antigen, the epitope that is recognized, the receptor surface that recognizes it, and the context that makes recognition immunogenic.',
  reading:[['Structure of an antibody fragment bound to lysozyme','https://pubmed.ncbi.nlm.nih.gov/2426778/'],['Structure of a T-cell receptor and its orientation on peptide–MHC','https://pubmed.ncbi.nlm.nih.gov/8824178/']],
  originalFigure:{src:'/assets/csir/unit04/original/antigens-and-epitopes-biosins.webp',width:1536,height:1024,caption:'An antibody tip binds a feature of a folded antigen, whereas a conventional T-cell receptor engages a peptide displayed on an MHC molecule. The contact surfaces are simplified.'}
 }],
 C3:[{
  title:'Antibody structure and isotypes: binding arms and effector regions',
  headers:['Feature or class','Main structure or function','Exam distinction'],
  rows:[
   ['Basic immunoglobulin unit','A common antibody unit contains two heavy and two light chains. Variable regions at the ends make the binding sites; constant heavy-chain regions distinguish the classes.','Light-chain type does not determine whether an antibody is IgG, IgA or another heavy-chain class.'],
   ['Fab and Fc','Each Fab arm includes an antigen-binding site. The Fc region can interact with particular cellular receptors and, for certain antibodies, complement components.','The Fc does not determine the antigen-binding specificity. The Fab does not alone reproduce every Fc-dependent effect.'],
   ['IgG','IgG is a major serum antibody class. Some subclasses participate in opsonization or complement activation, and maternal IgG can cross the placenta.','Placental transfer differs from secretory IgA at mucosal surfaces. Properties are not uniform across IgG subclasses.'],
   ['IgM','IgM is often prominent early in a primary response. Secreted IgM is usually pentameric, whereas membrane-bound IgM on B cells is monomeric.','The membrane receptor form and secreted form differ in assembly. Many binding sites can give high avidity without high affinity at each site.'],
   ['IgA','IgA is found in blood and contributes to mucosal protection. Secretory IgA is commonly dimeric and is associated with a secretory component.','Do not call every IgA molecule a dimer. Serum and secretory forms differ.'],
   ['IgE','IgE can bind high-affinity receptors on mast cells and basophils. It is involved in immediate hypersensitivity and some responses to parasites.','IgE is not simply an enzyme or the initial released mediator. It participates in a receptor-linked cellular response.'],
   ['IgD','Membrane-associated IgD is present with IgM on many mature naive B cells.','Do not assume its principal textbook role is large-scale secretion into the circulation.'],
   ['Class switching','Changing the heavy-chain constant region can alter downstream functions while preserving the existing antigen-binding variable-region identity.','Class switching is distinct from affinity maturation, which can select cells with altered binding behavior.']
  ],
  takeaway:'Variable regions recognize; constant regions help decide what happens next. Always specify membrane versus secreted form before assigning antibody assembly.',
  reading:[['Classical separation of antibody binding and constant-region fragments','https://pubmed.ncbi.nlm.nih.gov/14434282/']],
  originalFigure:{src:'/assets/csir/unit04/original/antibody-structure-isotypes-biosins.webp',width:1536,height:1024,caption:'Structure of a representative IgG unit. It shows two heavy chains, two light chains, two antigen-binding tips, and the Fc stem. Other classes can differ in domain arrangement and assembly.'}
 }],
 C4:[{
  title:'Antibody diversity: receptor assembly, affinity maturation and class switching',
  headers:['Mechanism or stage','What changes','Exam distinction'],
  rows:[
   ['Combinatorial segment choice','During B-cell development, selection and joining of variable-region gene segments generates different receptors.','Inherited germline segments are reused in many combinations. A separate complete inherited gene is not needed for every antibody specificity.'],
   ['Heavy and light chains','The heavy-chain variable region is assembled from V, D and J segments; a light-chain variable region uses V and J.','D is included in heavy-chain assembly, not in ordinary light-chain assembly.'],
   ['Junctional diversity','The joins between gene segments can vary, adding diversity beyond simply selecting different segments.','Junctional diversity appears while the antigen receptor is assembled, not only after antigen exposure.'],
   ['Heavy–light pairing','Different heavy and light chains can combine, further diversifying the binding surface.','The variable regions of both chains contribute to a typical antibody combining site.'],
   ['Somatic hypermutation','After activation, mutational diversification can affect antibody variable regions in B cells, particularly in germinal-center responses.','Creating variants is not itself affinity maturation; selection among variants helps change the response.'],
   ['Affinity maturation','B cells with binding properties that confer an advantage in a response can be selected, raising average affinity.','The changing population of clones matters. A single antibody molecule does not improve its binding while circulating.'],
   ['Class switching','A B cell can change which heavy-chain constant region is used, altering antibody effector properties while keeping the assembled variable-region identity.','Changing isotype is not the same as generating a new antigen-binding specificity.'],
   ['Separate the timelines','Receptor assembly occurs during development; hypermutation, selection and switching can occur in activated responses.','When a question says diversity, ask which developmental stage and which domain it means.']
  ],
  takeaway:'Assemble first, diversify and select after activation, and switch the constant region to change effector function. Keep the three processes distinct.',
  reading:[['Early experimental evidence of somatic immunoglobulin rearrangement','https://pubmed.ncbi.nlm.nih.gov/824647/'],['Experimental evidence connecting AID with switching and hypermutation','https://pubmed.ncbi.nlm.nih.gov/11007474/']],
  originalFigure:{src:'/assets/csir/unit04/original/antibody-diversity-biosins.webp',width:1536,height:1024,caption:'Three conceptual stages are contrasted: variable-region assembly, variation and selection after activation, and changing the constant region. No DNA sequence is represented.'}
 }],
 C5:[{
  title:'Monoclonal antibodies and formats: recognition versus effector function',
  headers:['Category','What the term means','Exam distinction'],
  rows:[
   ['Monoclonal','A monoclonal antibody preparation is based on one selected antibody clone or defined binding specificity.','A conventional monoclonal IgG can still have two binding sites. Mono refers to clonal origin or the defined specificity, not to one arm.'],
   ['Polyclonal','A polyclonal preparation contains antibodies from multiple B-cell clones and may recognize several epitopes on an antigen.','A broader distribution of binding is different from simply having more copies of one monoclonal antibody.'],
   ['Historical hybridoma concept','A classical hybridoma combines an antibody-producing cell with an immortal partner so a selected lineage can produce antibody over time.','Long-lived production and specificity are different traits. The historical concept explains the origin of monoclonal production, not how a whole immune response works.'],
   ['Intact IgG','An intact IgG has two antigen-binding arms and an Fc region that can mediate class-dependent interactions with receptors or complement.','Two arms can bind without being two different specificities. An Fc region creates possibilities beyond ligand binding.'],
   ['Fab fragment','A Fab is one antigen-binding arm of an antibody, without the full Fc region.','An isolated Fab can recognize antigen but lacks many Fc-dependent effects and does not have the bivalent layout of intact IgG.'],
   ['F(ab′)₂ fragment','F(ab′)₂ retains two linked antigen-binding arms but lacks the intact Fc stem.','Bivalent does not mean Fc-bearing. Compare the number of binding arms and the presence of Fc separately.'],
   ['Chimeric and humanized terms','These are broad categories describing the human and nonhuman origins of antibody regions. They are distinct from monoclonal versus polyclonal classification.','Origin labels do not by themselves tell you affinity, efficacy or even whether a particular antibody format carries an Fc.']
  ],
  takeaway:'Compare source, binding-site count and Fc presence separately. Monoclonal is not monovalent, and an antigen-binding fragment is not a whole antibody.',
  reading:[['Köhler and Milstein’s historical report on monoclonal antibodies','https://pubmed.ncbi.nlm.nih.gov/1172191/'],['Porter’s classical separation of antibody fragments','https://pubmed.ncbi.nlm.nih.gov/14434282/']],
  originalFigure:{src:'/assets/csir/unit04/original/antibody-formats-biosins.webp',width:1536,height:1024,caption:'Intact IgG, a single Fab arm and a linked two-arm F(ab′)₂ fragment. Gold tips indicate potential binding sites; the purple Fc stem occurs only on the intact IgG drawing.'}
 }],
 C6:[{
  title:'Antigen–antibody binding: affinity, avidity and specificity',
  headers:['Term or readout','What it describes','Exam distinction'],
  rows:[
   ['Affinity','Affinity describes the binding strength between one binding site and one epitope. It reflects the balance between bound and free states.','For a simple one-to-one interaction, a lower dissociation constant means stronger affinity. Do not apply this interpretation blindly to multivalent binding.'],
   ['Avidity','Avidity is the combined stability of multiple simultaneous or repeatedly reformed contacts between binding partners.','High avidity can occur even when each single contact has modest affinity.'],
   ['Valency','Valency is the number of binding sites or copies of recognizable features that can take part. Arrangement and spacing affect whether multiple sites can bind together.','More arms do not necessarily increase the strength of every site. Not every possible contact can be made at once.'],
   ['Specificity','Specificity describes preferential recognition of one target over alternatives.','A highly specific interaction is not automatically the highest-affinity interaction in a comparison.'],
   ['Cross-reactivity','An antibody can recognize a different antigen that shares a sufficiently similar feature.','Cross-reactivity does not prove that two antigens are identical, or that both provoke the same biological response.'],
   ['Binding forces','Antibody recognition usually depends on multiple reversible noncovalent interactions across complementary surfaces.','A stable complex does not require covalent attachment. Many weak contacts can work together.'],
   ['Binding versus function','An antibody may bind a target without neutralizing it or triggering a particular downstream response.','A binding readout does not by itself measure neutralization, effector activity or protection.']
  ],
  takeaway:'Affinity is one contact, avidity is combined retention, and specificity is preference among targets. A binding result is not automatically a functional result.',
  reading:[['Classical work on changes in antibody affinity','https://pubmed.ncbi.nlm.nih.gov/14214095/'],['A structural example of antibody–antigen recognition','https://pubmed.ncbi.nlm.nih.gov/2426778/']],
  originalFigure:{src:'/assets/csir/unit04/original/affinity-avidity-biosins.webp',width:1536,height:1024,caption:'A single contact is contrasted with simultaneous engagement of two copies of an epitope. Shapes and separation distances are schematic.'}
 }],
 C7:[{
  title:'MHC class I and class II: structure, peptide source and T-cell partners',
  headers:['Feature','MHC class I','MHC class II or exam distinction'],
  rows:[
   ['Core structure','A membrane-anchored heavy α chain associates with β₂-microglobulin, which is not independently membrane-anchored.','Two chains, α and β, both contribute to the membrane-anchored complex. β₂-microglobulin is not the β chain of class II.'],
   ['Peptide-binding groove','The heavy chain forms a groove with relatively closed ends, commonly presenting short peptides.','The groove is open at the ends and can accommodate longer peptides that extend beyond the binding core.'],
   ['Typical peptide source','Often displays peptides derived from proteins inside the presenting cell.','Often displays peptides derived from material taken up and processed in endosomal compartments. Treat these as typical routes, not absolutes.'],
   ['T-cell coreceptor','Conventional class I presentation pairs with CD8 on appropriate T cells.','Conventional class II presentation pairs with CD4. The T-cell receptor recognizes peptide and MHC together.'],
   ['Cell distribution','Found on most nucleated cells in the classical mammalian model.','Prominent on professional antigen-presenting cells such as dendritic cells, macrophages and B cells; expression can vary by context.'],
   ['Human names','Classical human class I molecules include HLA-A, HLA-B and HLA-C.','Classical class II groups include HLA-DP, HLA-DQ and HLA-DR. HLA is the human name for the MHC system.'],
   ['Exceptions and context','Certain antigen-presenting cells can display some externally derived antigens on class I through cross-presentation.','Class II can also receive some internally derived material. Peptide source alone does not define the physical class of the MHC molecule.']
  ],
  takeaway:'Class I: α chain plus β₂-microglobulin, usually CD8. Class II: α and β chains, usually CD4. The usual source routes are helpful, but there are exceptions.',
  reading:[['Human class I MHC structure','https://pubmed.ncbi.nlm.nih.gov/3309677/'],['Human class II MHC structure','https://pubmed.ncbi.nlm.nih.gov/8316295/']],
  originalFigure:{src:'/assets/csir/unit04/original/mhc-class-i-ii-biosins.webp',width:1536,height:1024,caption:'MHC I has one membrane-anchored heavy chain and a nonanchored β₂-microglobulin partner; MHC II has two membrane-anchored chains. Peptides and domains are schematic.'}
 }],
 C8:[{
  title:'Antigen processing and presentation: how peptides reach the cell surface',
  headers:['Process or checkpoint','What happens','Exam distinction'],
  rows:[
   ['Processing vs. presentation','Processing generates peptide fragments; presentation displays an appropriate fragment in association with a cell-surface presenting molecule.','Generating a peptide does not prove that it is loaded, displayed or recognized by a T cell.'],
   ['Conventional class I route','Many cytosolic proteins are cleaved by proteasomes. Some peptides are transported into the ER and loaded onto MHC class I before display.','In this typical route, peptide generation is mainly cytosolic and loading is associated with the ER. These are distinct compartments.'],
   ['Conventional class II route','Taken-up material can be broken down in endosomal compartments. Class II molecules receive suitable peptides in the endosomal pathway.','Do not assume that both MHC classes load their peptides in the same place.'],
   ['Invariant chain and CLIP','The invariant chain helps guide class II trafficking and occupies its groove early. A remnant, CLIP, is replaced by a suitable peptide in the loading compartment.','CLIP is not an antigen-processing enzyme. It is a fragment associated with the class II groove before exchange.'],
   ['Cross-presentation','Some antigen-presenting cells display peptides derived from external material on MHC class I.','Cross-presentation describes display. Cross-priming is activation of a naive CD8 T-cell response that can follow in the right setting.'],
   ['Presentation versus activation','T-cell recognition of a displayed peptide is one signal. Other signals and the state of the presenting cell influence whether a naive T cell activates.','A peptide–MHC complex on the surface does not alone demonstrate a full T-cell response.'],
   ['Separate readouts','Peptide generation, MHC occupancy and T-cell activation can each change without identical changes in the other stages.','Locate the altered step before explaining a chart or choosing an exam answer.']
  ],
  takeaway:'Follow the source, processing compartment and final MHC class separately. Cross-presentation is the important exception to a simple inside-to-I and outside-to-II rule.',
  reading:[['Experimental distinction between class I and class II pathways','https://pubmed.ncbi.nlm.nih.gov/2234057/'],['Classical work on cross-priming','https://pubmed.ncbi.nlm.nih.gov/1083422/']],
  originalFigure:{src:'/assets/csir/unit04/original/antigen-processing-and-presentation-biosins.webp',width:1536,height:1024,caption:'Schematic comparison of conventional class I and class II presentation. Class I is shown receiving peptides via the ER and class II in an endosomal compartment. Cross-presentation is discussed separately in the table.'}
 }],
 C9:[{
  title:'B-cell recognition and activation: from receptor to plasma and memory cells',
  headers:['Step','Core idea','Exam distinction'],
  rows:[
   ['B-cell receptor','The B-cell receptor includes membrane immunoglobulin and associated signaling components. The immunoglobulin recognizes accessible features on antigen.','Membrane immunoglobulin recognizes and helps initiate signaling. It is not equivalent to soluble antibody alone.'],
   ['Antigen capture','A B cell can take up antigen it recognizes and present derived peptides on MHC class II.','Its own B-cell receptor usually binds an intact feature, but a helper T cell recognizes a displayed peptide–MHC complex.'],
   ['T-dependent help','For many protein antigens, relevant helper T cells provide contact and cytokine signals that support activation and differentiation of B cells.','B-cell antigen binding and helper-cell input are distinct. Either one alone can be insufficient for a full response.'],
   ['T-independent responses','Some antigens can stimulate B-cell responses without the standard form of cognate T-cell help. The resulting characteristics often differ from T-dependent responses.','Do not assume every antibody response requires a germinal center or produces long-lived memory of the same kind.'],
   ['Germinal-center response','Activated populations can undergo diversification, selection and differentiation. Some B cells improve average antigen affinity during the response.','A germinal center is not the developmental site where naive B-cell receptors are first assembled from gene segments.'],
   ['Plasma-cell fate','Plasma cells are specialized for antibody secretion. Some persist and maintain circulating antibody over time.','An antibody-secreting cell is not identical to a resting memory B cell.'],
   ['Memory-cell fate','Memory B cells can respond on later exposure and help produce a faster recall response.','Existing serum antibodies and memory cells can both contribute to protection, but they are distinct forms of persistence.']
  ],
  takeaway:'BCR recognition can lead to antigen capture and presentation. Helper signals, where required, guide the response; plasma cells secrete, and memory cells support recall.',
  reading:[['Historical evidence of cell cooperation in antibody production','https://pubmed.ncbi.nlm.nih.gov/5918139/'],['Early evidence of variation in affinity during responses','https://pubmed.ncbi.nlm.nih.gov/14214095/']],
  originalFigure:{src:'/assets/csir/unit04/original/b-cell-activation-fates-biosins.webp',width:1536,height:1024,caption:'A schematic T-dependent B-cell response: B-cell recognition, support from a helper T cell, and production of plasma and memory cells. It does not cover every activation route.'}
 }],
 C10:[{
  title:'T-cell activation: recognition, co-stimulation and differentiation',
  headers:['Step or cell type','What changes','Exam distinction'],
  rows:[
   ['T-cell receptor and associated complex','A conventional T-cell receptor recognizes peptide–MHC. Associated proteins, including CD3, convey intracellular signals.','Do not assign peptide specificity to CD3 itself. The receptor and the signaling machinery make distinct contributions.'],
   ['Signal 1','Peptide–MHC recognition, often with CD4 or CD8 coreceptor involvement, provides the antigen-specific input.','Contact without the relevant peptide–MHC is not the same as antigen-specific activation.'],
   ['Signal 2','Co-stimulatory input, such as interactions between B7 on an antigen-presenting cell and CD28 on a naive T cell, can support productive activation.','Co-stimulation is not a different peptide being recognized. It signals the context of the encounter.'],
   ['Signal 3 and context','Cytokines and other contextual cues influence expansion, survival and differentiation.','The textbook three-signal model organizes distinct contributions; real responses can differ in their exact requirements.'],
   ['CD4 helper T cells','Activated helper cells can shape responses through cytokines and contact with other immune cells.','Helper function should not be identified only by the ability to directly kill a target.'],
   ['CD8 cytotoxic T cells','Activated cytotoxic T cells can recognize a relevant class I peptide–MHC on target cells and promote target-cell death.','Specificity of recognition differs from much of NK-cell recognition, even when downstream target clearance resembles it.'],
   ['Regulation and memory','Inhibitory interactions, loss of stimulus and cell-state transitions can limit responses. Some activated cells form long-lived memory populations.','Priming, an effector encounter and later recall do not all have the same cellular context.']
  ],
  takeaway:'Signal 1 identifies antigen; signal 2 helps establish whether to activate; signal 3 helps shape what the cell becomes. Do not confuse priming with an effector encountering its target.',
  reading:[['Structural view of T-cell receptor recognition at peptide–MHC','https://pubmed.ncbi.nlm.nih.gov/8824178/'],['Experimental work on contextual activation and co-stimulation','https://pubmed.ncbi.nlm.nih.gov/1847722/']],
  originalFigure:{src:'/assets/csir/unit04/original/t-cell-activation-signals-biosins.webp',width:1536,height:1024,caption:'A simplified encounter of a naive T cell with an antigen-presenting cell. Peptide recognition, co-stimulation and cytokine cues are shown as distinct inputs.'}
 }],
 C11:[{
  title:'Humoral and cell-mediated immunity: compare the effector routes',
  headers:['Feature','Humoral adaptive response','Cell-mediated adaptive response'],
  rows:[
   ['Main effector','Antibodies released by plasma cells circulate or act in secretions and tissues.','T cells act directly on some target cells or communicate with other cells through contact and cytokines.'],
   ['Recognition','Antibodies recognize accessible antigen features without requiring classical MHC presentation for binding.','Most conventional T-cell receptors recognize an appropriate peptide–MHC complex on a cell.'],
   ['Typical target setting','Antibodies often act on extracellular particles, soluble antigens and accessible cell-surface features.','Cell-mediated immunity is important when the relevant target state is revealed by a cell, for example via peptide display.'],
   ['Outcome','Antibodies can block a binding event or mark material for other effectors. Some can recruit complement or cells through Fc.','CD8 effector cells can promote death of specific targets. Helper cells can enhance or coordinate other types of defense.'],
   ['Cooperation','Many robust antibody responses depend on signals from helper T cells.','Antibodies can also recruit innate cells. Humoral and cellular effector mechanisms are not sealed-off arms.'],
   ['Persistence','Antibody can persist in fluid, and memory B cells can help generate a later response.','Memory T cells can support faster or stronger responses when responding to the relevant context again.'],
   ['Interpret a readout','Antigen binding or serum antibody levels do not automatically prove a particular protective outcome.','Changes in T-cell activation or killing do not by themselves measure serum antibody levels.']
  ],
  takeaway:'Humoral describes the secreted antibody effector route; cell-mediated describes action by cells. Classify the effector, not merely the cell lineage that helped begin the response.',
  reading:[['Early experimental evidence for cooperation in antibody production','https://pubmed.ncbi.nlm.nih.gov/5918139/'],['A structure illustrating peptide–MHC recognition by a T-cell receptor','https://pubmed.ncbi.nlm.nih.gov/8824178/']],
  originalFigure:{src:'/assets/csir/unit04/original/humoral-cell-mediated-immunity-biosins.webp',width:1536,height:1024,caption:'A plasma cell releases antibodies that can bind extracellular material, while an effector T cell interacts directly with a target cell. Target recognition is simplified.'}
 }],
 C12:[{
  title:'Primary and secondary immune responses: latency, output and memory',
  headers:['Feature','Primary response','Secondary or recall response'],
  rows:[
   ['Starting populations','Naive antigen-specific lymphocytes are recruited into the first response.','Previously formed memory cells may respond, and pre-existing antibody can already be present.'],
   ['Lag','Clonal expansion and differentiation take time, so serum antibody generally rises after a detectable lag.','Recall often begins sooner, but timing depends on route, antigen, host and time since the original exposure.'],
   ['Antibody magnitude','The first response may be smaller or shorter for the same measured marker.','Recall often produces a larger measured response. This comparison is a general pattern, not a universal quantitative rule.'],
   ['Isotypes','IgM often appears prominently early, and other classes can arise during the primary response.','Class-switched antibodies are often prominent in recall. Recall does not always mean IgG only.'],
   ['Affinity','Antigen-driven selection can alter average binding affinity during a first response.','Some recalled clones already carry improved affinity from earlier selection. High affinity is distinct from high concentration.'],
   ['Long-term antibody vs. memory','Long-lived plasma cells can contribute to persistent antibody after the response.','Memory lymphocytes can support a new burst of activity even when circulating antibody has declined.'],
   ['Read the graph','Name the measured variable and the time of first exposure before explaining a response curve.','A shorter lag or higher peak is a pattern, not by itself proof of which cell population caused it.']
  ],
  takeaway:'Typical recall is faster and often stronger, but keep antibody quantity, affinity, isotype and memory-cell persistence as separate variables.',
  reading:[['Classic experimental study of affinity across the immune response','https://pubmed.ncbi.nlm.nih.gov/14214095/']],
  originalFigure:{src:'/assets/csir/unit04/original/primary-secondary-immune-response-biosins.webp',width:1536,height:1024,caption:'Illustrative antibody-response curves after first and repeat exposure. The curves are conceptual, not measured data or quantitative guarantees.'}
 }],
 C13:[{
  title:'Complement pathways: different starts and shared outcomes',
  headers:['Pathway or outcome','What it contributes','Exam distinction'],
  rows:[
   ['Classical pathway','Often begins when an appropriate antibody bound to a target is recognized by the classical initiation complex.','The antibody helps recognition; it is not itself the protease that cleaves downstream complement components.'],
   ['Lectin pathway','Recognition proteins can bind particular carbohydrate patterns and initiate the pathway through associated enzymes.','This route does not require antibody binding for its textbook initiation.'],
   ['Alternative pathway','Low-level spontaneous activation can contribute to initiation, and the alternative pathway can amplify complement deposition begun by another route.','It is not only an independent start. It can also amplify a response initiated elsewhere.'],
   ['Common C3 step','All three converge on formation of activity that cleaves C3 into fragments with different roles.','C3 cleavage is shared; the initiating recognition step differs between pathways.'],
   ['Opsonization','C3b and related deposited fragments can mark material for recognition by phagocytes.','Marking for uptake is not the same as membrane lysis, even though both can occur downstream of complement.'],
   ['Inflammatory signals','Soluble fragments such as C3a and C5a can promote inflammation; C5a also helps attract responding cells in many contexts.','Distinguish soluble signaling fragments from fragments deposited on a target surface.'],
   ['Membrane attack complex','Late complement components can assemble a membrane pore on suitable targets.','Pore formation is one possible outcome, not the definition of complement. Surface context and regulation influence what happens.'],
   ['Regulation','Host regulators act at different stages to limit excessive or misplaced complement activity.','An amplification cascade must be controlled. Loss of regulation and loss of a pathway component have different potential effects.']
  ],
  takeaway:'Recognize three starts, the shared C3 step, and three broad outputs: marking for uptake, inflammatory signals, and membrane pore formation.',
  reading:[['Early experimental work on lectin-linked complement activation','https://pubmed.ncbi.nlm.nih.gov/1460414/'],['Primary evidence for amplification of C3 cleavage','https://pubmed.ncbi.nlm.nih.gov/559720/']],
  originalFigure:{src:'/assets/csir/unit04/original/complement-convergence-biosins.webp',width:1536,height:1024,caption:'Three initiation routes converge on C3 cleavage. The three downstream symbols distinguish target marking, inflammatory signaling and membrane attack, rather than depicting a single compulsory sequence.'}
 }],
 C14:[{
  title:'Pattern recognition and Toll-like receptors: sensors versus outputs',
  headers:['Term or process','Core explanation','Exam distinction'],
  rows:[
   ['Pattern recognition receptors','Innate pattern-recognition receptors sense certain classes of molecular features. Their activity can help change the state of the responding cell.','Innate recognition is selective even though it does not use the same rearranged receptors as B and T cells.'],
   ['Microbe-associated patterns','Some recurring molecular features of microbes can be recognized by innate receptors. A microbial pattern can be present on harmless as well as harmful organisms.','The presence of a pattern is not by itself proof that an organism is causing disease.'],
   ['Damage-associated signals','Stressed or damaged host cells can release or expose changes that trigger innate signaling.','Inflammation does not prove infection. Sterile tissue injury can produce innate signals.'],
   ['Toll-like receptors','TLRs are one family of pattern-recognition receptors. Different TLRs recognize different categories of cues and occupy different cellular locations.','TLR is a receptor-family name, not a universal receptor found in only one compartment or recognizing every molecule.'],
   ['Surface and endosomal sensing','Some sensors operate at the cell surface; others can detect signals within intracellular compartments such as endosomes.','Where a cue is encountered helps determine which sensors can respond. Do not confuse compartment with signal type.'],
   ['Downstream responses','Innate receptor signaling can alter expression of cytokines and other mediators. The final response depends on the cell and stimulus.','Binding a cue and making a particular cytokine are different steps. A downstream response does not uniquely identify the upstream receptor.'],
   ['Connection to adaptive immunity','Innate sensing can influence antigen presentation and the activation context for adaptive cells.','Innate sensors do not replace the antigen recognition step of a conventional T cell or B cell.']
  ],
  takeaway:'Separate sensor, signal location and output. A pattern can be microbial or damage-associated, while its detection remains distinct from adaptive antigen recognition.',
  reading:[['Nobel Prize scientific background on innate sensing and dendritic cells','https://www.nobelprize.org/prizes/medicine/2011/press-release/']],
  originalFigure:{src:'/assets/csir/unit04/original/pattern-recognition-biosins.webp',width:1536,height:1024,caption:'Conceptual locations for innate pattern sensing: at the plasma membrane and within an endosome. The drawing represents locator examples, not a named ligand–receptor pair.'}
 }],
 C15:[{
  title:'Inflammation and cellular effectors: recruitment, clearance and resolution',
  headers:['Event or effector','What it contributes','Exam distinction'],
  rows:[
   ['Inflammatory initiation','Tissue stress, damage or infection can activate local cells and mediators. These signals can change the behavior of nearby blood vessels.','Inflammation can occur without infection, and not all inflammatory mediators arise from circulating leukocytes.'],
   ['Vascular changes','Increased local blood flow and altered permeability can help deliver components of the response to affected tissue.','Vasodilation and increased permeability are distinct processes, although both may contribute to visible signs.'],
   ['Leukocyte recruitment','A recruited leukocyte can attach transiently, adhere more stably and then pass into tissue. Local cues can bias further migration.','Rolling, firm adhesion and exit from a vessel are different events. A circulating cell and a tissue effector need not have the same state.'],
   ['Phagocytic clearance','Neutrophils and macrophages can engulf suitable particles or cellular debris. Opsonins can make some material easier to recognize.','Engulfing a particle is different from killing an intact target cell through a cytotoxic interaction.'],
   ['Cytotoxic effector cells','Cytotoxic T cells and NK cells can promote death of certain abnormal target cells, but their recognition differs.','Do not infer adaptive receptor use just because an effector can kill a target.'],
   ['Resolution','A response can diminish as signals are removed, inflammatory cells are cleared and repair programs take over.','Resolution is regulated. It is not merely a synonym for loss of blood flow or total absence of all immune cells.'],
   ['Collateral damage','Inflammatory responses can protect tissue but can also contribute to tissue injury when intense, misplaced or persistent.','Tissue damage can reflect both the initiating insult and the host response. Distinguish the two in exam reasoning.']
  ],
  takeaway:'Follow the tissue sequence: sense a problem, recruit, clear and resolve. Keep uptake, target-cell death and bystander injury distinct.',
  reading:[['Direct experimental distinction between leukocyte rolling and firm adhesion','https://pubmed.ncbi.nlm.nih.gov/1710173/']],
  originalFigure:{src:'/assets/csir/unit04/original/inflammation-and-effectors-biosins.webp',width:1536,height:1024,caption:'Representative inflammatory recruitment shows a blood vessel, rolling, stable adhesion and passage into surrounding tissue. Later clearance and resolution are described in the table.'}
 }],
 C16:[{
  title:'Hypersensitivity and autoimmunity: classify the effector and the target',
  headers:['Category','Typical mechanism','Exam distinction'],
  rows:[
   ['Type I','Allergen recognition can lead to rapid mediator release from sensitized mast cells through IgE-linked activation.','IgE involvement and rapid release are the classic pattern, not a label for every allergy-like symptom.'],
   ['Type II','Antibody recognizes a cell-associated or tissue-associated target. Effects can include cell injury, clearance or altered receptor function.','Not every type II mechanism kills a cell. An antibody can change how a receptor functions instead.'],
   ['Type III','Soluble antigen–antibody complexes can deposit in tissues and contribute to inflammation.','Distinguish deposited complexes from antibodies directed at fixed structures already in the tissue.'],
   ['Type IV','T-cell responses can drive inflammation or target-cell injury, often with a delayed time course in the classic example.','This category is cell-mediated rather than primarily antibody-mediated. Timing is helpful but not the sole criterion.'],
   ['Autoimmunity','A loss or breakdown of tolerance can allow responses to a person’s own molecules or tissues.','Autoimmunity describes target identity. Hypersensitivity describes mechanism of immune-mediated injury. The concepts can overlap.'],
   ['Tolerance','Mechanisms during lymphocyte development and in peripheral tissues help restrain harmful self-reactivity.','Self-reactive recognition does not always cause clinical autoimmune disease. Activation and regulatory context matter.'],
   ['Do not force a single label','Complex diseases can involve several immune mechanisms, and one example may change with disease stage or tissue.','Apply the named classification to the specific event in the question rather than to every feature of a disease.']
  ],
  takeaway:'Identify both the target and the effector. IgE, fixed-target antibody, deposited complexes and T cells point to different patterns of injury.',
  reading:[['Experimental identification of the immunoglobulin class associated with reaginic activity','https://pubmed.ncbi.nlm.nih.gov/4162440/']],
  originalFigure:{src:'/assets/csir/unit04/original/hypersensitivity-types-biosins.webp',width:1536,height:1024,caption:'Four textbook hypersensitivity patterns grouped by effector and target. These are mechanism categories, not clinical diagnoses.'}
 }],
 C17:[{
  title:'Immune responses during infection: location and immune outcome',
  headers:['Situation','Common host response','Exam distinction'],
  rows:[
   ['Extracellular challenge','Antibody, complement and phagocytes can contribute when relevant material is accessible outside host cells.','An extracellular location makes some mechanisms plausible but does not prove they act alone.'],
   ['Intracellular challenge','T-cell responses and activated phagocytes can contribute depending on which cells contain the material and how it is encountered.','Intracellular does not mean antibody has no role anywhere. It means antibody normally cannot reach an intracellular target in the same way as an extracellular one.'],
   ['Viral infection','Innate warning signals, adaptive antibodies and T cells can participate at different stages. Antibody can act on extracellular particles; T cells can recognize relevant infected-cell displays.','A result from one phase does not describe the entire response. Distinguish extracellular particles from infected host cells.'],
   ['Bacterial infection','Responses can include complement, phagocytes, antibodies and T cells, with differences among bacterial species and tissue contexts.','The term bacterial infection alone does not identify whether the important target material is inside or outside a host cell.'],
   ['Large multicellular parasites','Some helminth responses involve type 2 immunity, including eosinophils, mast cells and IgE-associated responses in particular contexts.','Do not generalize this pattern to every parasite. Protozoa and helminths differ greatly.'],
   ['Host-mediated injury','Inflammatory or immune responses can contribute to pathology as well as defense.','A more intense response is not automatically more protective; examine the measured endpoint.'],
   ['Interpretation','Where infection occurs, how long it has been present and the host’s immune state all affect which response predominates.','Classify the biological situation rather than trying to assign exactly one immune mechanism to every label.']
  ],
  takeaway:'Start with the location and size of the challenge. Then distinguish recognition, clearance and host tissue damage instead of choosing one universal response.',
  reading:[['Nobel scientific background on innate and adaptive immune defenses','https://www.nobelprize.org/prizes/medicine/2011/press-release/']],
  originalFigure:{src:'/assets/csir/unit04/original/infection-immune-outcomes-biosins.webp',width:1536,height:1024,caption:'Three conceptual immune contexts: accessible material outside cells, material within host cells, and a large multicellular challenge. This illustration compares immune context, not pathogen lifecycle or disease management.'}
 }],
 C18:[{
  title:'Immunodeficiency and vaccines: impaired defenses versus immune protection',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['Inborn immunodeficiency','Inherited or other inborn defects can affect different parts of immunity, including antibody, lymphocyte, phagocyte or complement function.','Inborn does not necessarily mean symptoms are obvious at birth. Clinical expression depends on the pathway and context.'],
   ['Acquired immunodeficiency','Immune impairment can arise later due to factors such as illness, malnutrition or some medical treatments.','Acquired immunodeficiency is a broad category, not a synonym for one disease.'],
   ['Which arm is affected','Different defects can alter susceptibility or response patterns depending on the impaired arm and its normal function.','A broad infection pattern can suggest an affected pathway, but it is not enough to diagnose an individual.'],
   ['Active immunity','An individual’s own immune system responds, can create effector cells or antibodies, and may form memory. Vaccination aims to establish such protection.','Active response generally takes time. It is not the same as receiving preformed antibody.'],
   ['Passive immunity','Preformed antibodies can provide more immediate but generally temporary protection. Maternal antibody transfer is a natural example.','Receiving antibody does not itself create the recipient’s antigen-specific memory.'],
   ['Vaccine categories','Different vaccine categories deliver antigenic information in different broad forms, but a common aim is to elicit a protective immune response.','A vaccine is not defined by containing a live organism. Protection does not require sterilizing immunity in every case.'],
   ['Assessing a response','Antibody binding, immune-cell activation and clinical protection are different readouts. They can be related without being interchangeable.','A higher antibody measurement is not universal proof of better protection. Use the endpoint named in the question.']
  ],
  takeaway:'Active immunity trains the recipient’s response; passive immunity supplies existing antibody. Different immune deficiencies affect different arms rather than switching immunity completely off.',
  reading:[['CDC principles of active and passive immunization','https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-1-principles-of-vaccination.html']],
  originalFigure:{src:'/assets/csir/unit04/original/active-passive-immunity-biosins.webp',width:1536,height:1024,caption:'Active immunity is contrasted with receipt of preformed antibodies. These are broad educational concepts, not instructions for vaccination or treatment.'}
 }]
};
