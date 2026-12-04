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
 }]
};
