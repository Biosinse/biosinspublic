import {unit09G} from './csir-unit09-g.mjs';
import {unit09F} from './csir-unit09-f.mjs';
import {unit09E} from './csir-unit09-e.mjs';
import {unit09D} from './csir-unit09-d.mjs';
import {unit09C} from './csir-unit09-c.mjs';
import {unit09B} from './csir-unit09-b.mjs';
import {unit09A} from './csir-unit09-a.mjs';

const sections=[
 ['A','Evolution of life and life forms',[
  ['Chemical evolution and origin-of-life hypotheses','Distinguish abiotic synthesis, compartment formation, replication and inheritance. Compare what each line of evidence can actually establish.'],
  ['Early life and the oxygenation of Earth','Connect the early fossil record, oxygenic photosynthesis and atmospheric oxygenation without treating them as simultaneous events.'],
  ['Endosymbiosis and eukaryotic cells','Evaluate the evidence for bacterial ancestry of mitochondria and plastids. Distinguish primary from secondary plastid acquisition.'],
  ['Independent origins of multicellularity','Distinguish aggregation from clonal development. Link adhesion, communication and differentiation to multicellular organization.'],
  ['Natural selection and fitness','Compare relative fitness and selection patterns. Read traits and fitness on the correct axes, and distinguish selection from acclimation.'],
  ['Genetic drift, founder effects and bottlenecks','Identify sampling effects and predict their strength as effective population size changes. Compare two routes to reduced diversity.'],
  ['Gene flow, mutation and evolutionary forces','Distinguish the origin of genetic variants from their movement or frequency changes. Predict what migration does to population differences.'],
  ['Speciation and reproductive barriers','Compare geographic models of divergence and separate barriers before fertilization from barriers after fertilization.'],
  ['Mass extinction and recovery','Interpret disproportionate losses, fossil-record gaps and recovery. Distinguish a mass extinction from ordinary turnover.'],
  ['Adaptive radiation and convergent evolution','Read evolutionary trees to distinguish diversification from independent resemblance. Compare homology and analogy with the trait defined explicitly.'],
  ['Coevolution and evolutionary arms races','Identify reciprocal selection and distinguish it from one-sided adaptation, using nonpathogenic ecological examples.'],
  ['Human evolution and the fossil record','Read human evolution as a branching history. Separate evidence for bipedalism, brain expansion and admixture.'],
 ]],
 ['B','Principles and methods of taxonomy',[
  ['Species concepts and their limits','Compare biological, morphological and phylogenetic approaches with fossils, asexual organisms and hybridizing populations.'],
  ['Hierarchical classification and tree reading','Read nodes, sister groups and clades. Distinguish taxonomic ranks from ancestry, and avoid interpreting tip order as relatedness.'],
  ['Biological nomenclature and types','Distinguish names from taxonomic hypotheses. Compare type specimens, priority, binomials and the major nomenclatural codes.'],
  ['Classical and quantitative taxonomy','Separate diagnostic characters, phenetic clustering and cladistic inference. Recognize the effect of character selection and weighting.'],
  ['Molecular and integrative taxonomy','Compare marker-based identification with species delimitation. Treat agreement across morphology, ecology and genetic evidence as stronger than a lone threshold.'],
 ]],
 ['C','Microbial life',[
  ['Bacteria and archaea: structural diversity','Compare membrane chemistry, cell coverings and information machinery using representative differences rather than absolute rules.'],
  ['Microbial metabolism and ecological roles','Separate energy source from carbon source. Trace carbon and nitrogen through natural microbial communities.'],
  ['Virus architecture and genome classes','Distinguish capsid and envelope, and classify conceptual genome-to-mRNA strategies without laboratory or engineering methods.'],
  ['Viral replication concepts and ecological effects','Distinguish viral dependence on living cells, productive infection and persistent genome states conceptually. Connect viruses to ecosystem turnover.'],
  ['Microbes in food, industry and health','Contrast benign fermentation, ecological services and broad categories of disease, focusing on conceptual significance rather than propagation or manipulation.'],
 ]],
 ['D','Protists',[
  ['Protist diversity and eukaryotic relationships','Recognize that protists are a practical grouping rather than a single natural clade. Compare major forms using useful traits.'],
  ['Algal diversity and plastid histories','Compare representative algal groups by pigments, storage products and plastid ancestry. Distinguish algae from cyanobacteria.'],
  ['Protozoan forms and locomotion','Compare representative amoeboid, flagellated and ciliated forms. Separate descriptive labels from statements of ancestry.'],
  ['Slime molds and water molds','Distinguish multinucleate plasmodia, cellular aggregation and filamentous oomycetes without treating them as true fungi.'],
  ['Protists in food webs and symbioses','Connect primary production, grazing, symbiosis and decomposition to the ecological roles of different protists.'],
 ]],
 ['E','Fungi',[
  ['Fungal organization and nutrition','Compare yeasts, hyphae and mycelia. Distinguish absorption after external digestion from ingestion and photosynthesis.'],
  ['Chytrids and early-diverging fungal groups','Recognize flagellated zoospores in representative chytrids and avoid portraying modern groups as unchanged ancestors.'],
  ['Former zygomycetes and glomeromycetes','Treat zygomycetes as a historical grouping and distinguish arbuscular mycorrhizae from other fungal associations.'],
  ['Ascomycetes and basidiomycetes','Compare spore-bearing structures, dikaryotic stages and representative fruiting bodies without overgeneralizing from familiar examples.'],
  ['Fungi in plants and human health','Distinguish mutualists, decomposers and pathogens, and compare representative plant symptoms and categories of human mycosis descriptively.'],
 ]],
 ['F','Plant life',[
  ['Land-plant origins and alternation of generations','Trace meiosis, fertilization and generation transitions. Link terrestrial adaptations to the selective problems they address.'],
  ['Bryophytes and their life cycles','Compare mosses, liverworts and hornworts with emphasis on gametophyte dominance and sporophyte dependence.'],
  ['Seedless vascular plants','Compare lycophytes and ferns. Distinguish vascular tissue, free-living sporophytes, homospory and heterospory.'],
  ['Gymnosperms and the seed habit','Distinguish pollen from seed, ovule from ovary, and seed reproduction from water-dependent movement of sperm in seedless plants.'],
  ['Angiosperms and double fertilization','Track the two fertilization events in the common angiosperm pattern. Separate embryo, endosperm, seed coat and fruit origins.'],
  ['Root, stem and leaf morphology','Use nodes, buds, veins and position to identify organs, including modified structures that can look alike.'],
  ['Plant tissues and primary versus secondary growth','Compare dermal, ground and vascular tissues. Distinguish tissue transport functions from cambial contributions to thickness.'],
  ['Plant reproduction and dispersal','Contrast vegetative propagation, pollination, fertilization and seed dispersal as distinct events.'],
 ]],
 ['G','Animal life',[
  ['Animal body plans and early branches','Compare tissues, symmetry and embryonic layers in representative early animal branches. Separate traits from unsettled deep branching relationships.'],
  ['Bilaterians, protostomes and deuterostomes','Use phylogenetic groups to interpret developmental patterns. Distinguish typical traits from strict diagnostic rules.'],
  ['Spiralian invertebrates','Compare flatworms, molluscs and annelids using body organization, feeding structures, segmentation and representative adaptations.'],
  ['Ecdysozoans and arthropod diversity','Compare nematodes and arthropods through molting, body plan, appendages and representative lineages.'],
  ['Echinoderms and chordates','Distinguish echinoderm larval and adult symmetry and identify core chordate features across tunicates, lancelets and vertebrates.'],
  ['Vertebrate origins and fish lineages','Trace jaws, paired appendages and bony versus cartilaginous skeletons. Place tetrapods within the lobe-finned vertebrate branch.'],
  ['Tetrapods and the amniotic egg','Compare amphibian and amniote reproduction. Match fetal membranes to their broad functions and separate amniotic development from shell presence.'],
  ['Reptiles, birds and mammals','Use branching relationships and diagnostic traits. Recognize birds within reptiles and mammals within the synapsid lineage.'],
 ]],
];
export const unit09Sections=sections.map(([letter,title,topics])=>[letter,title,topics.map(([name])=>name)]);
export const unit09Previews=Object.fromEntries(sections.flatMap(([letter,,topics])=>topics.map(([,preview],i)=>[letter+(i+1),preview])));
export const unit09Detailed={...unit09A,...unit09B,...unit09C,...unit09D,...unit09E,...unit09F,...unit09G};
