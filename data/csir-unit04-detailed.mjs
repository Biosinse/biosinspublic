import {unit04E} from './csir-unit04-e.mjs';
import {unit04D} from './csir-unit04-d.mjs';
import {unit04C} from './csir-unit04-c.mjs';
import {unit04B} from './csir-unit04-b.mjs';
import {unit04A} from './csir-unit04-a.mjs';

const sections = [
 ['A','Cell signaling',[
  ['Hormones and receptor location','Compare peptide and steroid signals. Ask whether the receptor meets the signal at the cell surface or inside the cell.'],
  ['Cell-surface receptor families','Tell ligand-gated channels, enzyme-linked receptors and G-protein-coupled receptors apart by their first intracellular effect.'],
  ['The GPCR G-protein switch','Distinguish receptor activation, GDP–GTP exchange, effector activation and the return to the resting state.'],
  ['Adenylyl cyclase, cAMP and PKA','Follow the pathway from receptor to cAMP and separate the roles of Gαs and Gαi, PKA and phosphodiesterase.'],
  ['PLC, IP₃, DAG and calcium','Compare where IP₃ and DAG go after phospholipase C acts, and which downstream responses each supports.'],
  ['Receptor tyrosine kinases and MAPK','Follow receptor phosphorylation, signal relay and the difference between a small GTPase and a protein kinase.'],
  ['JAK–STAT signaling','Compare a receptor-associated kinase with a receptor that has its own catalytic activity. Trace STAT from activation to the nucleus.'],
  ['Other second messengers','Compare second messengers by where they form and how a cell removes them. Keep Ca²⁺, cGMP and membrane phosphoinositides distinct.'],
  ['Signal integration and shutoff','Separate amplification, receptor desensitization, signal removal and feedback. Predict what persists when a shutoff step is missing.'],
  ['Two-component signaling','Compare the broad sensor and response-regulator roles in bacteria and plants without assuming every system uses the same relay.'],
  ['Light signaling in plants','Distinguish major plant photoreceptor families and connect the color of light with an appropriate type of response.'],
  ['Bacterial chemotaxis','Distinguish directional bias in a population from a single cell steering continuously. Focus on the input–response relationship.'],
  ['Quorum sensing','Separate cell-density-dependent signaling from chemotaxis and direct tracking of an external gradient.'],
 ]],
 ['B','Cellular communication',[
  ['Endocrine, paracrine, autocrine and contact signaling','Identify where the receiving cell is relative to the source, and whether the signal travels or needs cell contact.'],
  ['Cell adhesion molecules','Compare cadherins, selectins and immunoglobulin-superfamily adhesion molecules by the kinds of interactions they support.'],
  ['Gap junctions','Distinguish direct exchange between neighboring cells from secretion, and compare animal gap junctions with plant plasmodesmata.'],
  ['Extracellular matrix','Connect collagen, laminin, fibronectin and proteoglycans to structural or signaling roles without treating matrix as inert filler.'],
  ['Integrins and cell–matrix attachment','Compare adhesion in focal adhesions and hemidesmosomes, and distinguish outside-in from inside-out signaling.'],
  ['Chemical and electrical synapses','Track information across a synapse and compare vesicle release with direct electrical coupling.'],
  ['Neurotransmitter receptors and signal removal','Separate ionotropic and metabotropic signaling, then compare reuptake, breakdown and diffusion as ways to terminate a signal.'],
  ['Hematopoietic lineages and regulation','Distinguish a stem cell from a committed progenitor and compare blood-cell lineages and the signals that support them.'],
 ]],
 ['C','Innate and adaptive immunity',[
  ['Innate and adaptive immune cells','Compare response time, recognition and memory. Match major immune-cell types to their roles.'],
  ['Antigens, immunogens and epitopes','Distinguish binding from induction of a response and compare what B-cell and T-cell receptors recognize.'],
  ['Antibody structure and isotypes','Separate antigen binding from effector function and compare the broad roles of the major antibody isotypes.'],
  ['Antibody diversity','Separate receptor assembly before antigen exposure from affinity maturation and class switching after activation.'],
  ['Monoclonal antibodies and antibody formats','Compare monoclonal and polyclonal recognition and distinguish intact antibodies from binding fragments at a conceptual level.'],
  ['Antigen–antibody binding','Distinguish affinity from avidity, and specificity from cross-reactivity. Check what a binding result actually demonstrates.'],
  ['MHC class I and class II','Match each MHC class to its usual peptide source and T-cell partner without treating the textbook routes as exceptionless.'],
  ['Antigen processing and presentation','Distinguish breaking down an antigen from displaying its peptides, and compare conventional presentation with cross-presentation.'],
  ['B-cell receptors and activation','Compare receptor recognition with the additional signals needed for activation. Distinguish plasma cells from memory B cells.'],
  ['T-cell receptors and activation','Separate peptide–MHC recognition, co-stimulation and differentiation signals; compare helper and cytotoxic roles.'],
  ['Humoral and cell-mediated immunity','Identify whether the relevant effector is a secreted molecule or a cell. Distinguish extracellular recognition from infected-cell recognition.'],
  ['Primary and secondary responses','Compare the timing and typical features of first and repeat responses. Explain where immune memory changes the outcome.'],
  ['Complement pathways','Distinguish pathway initiation from shared outcomes such as opsonization and inflammation.'],
  ['Pattern recognition and Toll-like receptors','Compare broad innate recognition with antigen-specific adaptive recognition. Distinguish a sensor from its downstream response.'],
  ['Inflammation and cellular effectors','Compare recruitment, phagocytosis and cytotoxic clearance, and distinguish a protective response from collateral damage.'],
  ['Hypersensitivity and autoimmunity','Classify immune-mediated damage by its effector, and distinguish excessive responses from a loss of self-tolerance.'],
  ['Immunity during infection','Compare broad host responses to extracellular, intracellular and multicellular challenges without inferring that each pathogen fits a single pattern.'],
  ['Immunodeficiency and vaccines','Distinguish inherited from acquired deficits, and compare active immune memory with borrowed, temporary protection.'],
 ]],
 ['D','Host–pathogen interactions',[
  ['Recognition, entry and host barriers','Separate exposure, attachment, entry and disease as concepts. Compare the protective roles of animal and plant surfaces.'],
  ['Host responses and cell behavior','Distinguish a host protective response, tissue damage and a pathogen-associated change in cell behavior.'],
  ['Diseases in animals and plants','Compare organism-level outcomes and distinguish an infection from the symptoms and damage it can cause.'],
  ['Cell fusion and virus-associated cell changes','Distinguish normal physiological cell fusion from disease-associated multinucleation, and distinguish fusion from cell transformation.'],
 ]],
 ['E','Cancer biology',[
  ['Genetic changes and clonal selection','Compare driver and passenger changes and explain why tumors can contain multiple cell populations.'],
  ['Oncogenes and tumor suppressors','Distinguish activating changes in growth-promoting genes from loss of growth restraints, with exceptions to simple allele rules.'],
  ['Cancer, checkpoints and cell death','Compare cell-cycle restraint, DNA-damage responses, apoptosis and the consequences of disrupted control.'],
  ['Virus-associated cancer','Separate infection from transformation and distinguish a risk factor from a sufficient cause.'],
  ['Invasion and metastasis','Distinguish local invasion, movement to distant tissues and successful growth at a new site.'],
  ['The tumor microenvironment','Connect stromal cells, immune cells, extracellular matrix and blood supply to the conditions around a tumor.'],
  ['Principles of cancer treatment','Compare broad treatment classes and distinguish molecular targets, response and resistance without making treatment recommendations.'],
 ]],
];

export const unit04Sections=sections.map(([letter,title,topics])=>[letter,title,topics.map(([name])=>name)]);
export const unit04Previews=Object.fromEntries(sections.flatMap(([letter,,topics])=>topics.map(([,preview],i)=>[letter+(i+1),preview])));
export const unit04Detailed={...unit04A,...unit04B,...unit04C,...unit04D,...unit04E};
