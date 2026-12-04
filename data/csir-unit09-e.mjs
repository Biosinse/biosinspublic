import {table,ref} from './csir-unit09-shared.mjs';
const chars=ref('24-1-characteristics-of-fungi','Characteristics of fungi');
const groups=ref('24-2-classifications-of-fungi','Classifications of fungi');
const econ=ref('24-4-fungal-parasites-and-pathogens','Fungal parasites and pathogens');
const phylo=['Spatafora et al.: phylogenetic classification of former zygomycetes','https://public.websites.umich.edu/~mycology/resources/Publications/Spatafora.Mycologia.2016.pdf'];
const fungalTree=['Hibbett et al.: phylogenetic definitions of major fungal groups','https://pubmed.ncbi.nlm.nih.gov/30622884/'];
export const unit09E={
 E1:table('Fungal bodies, growth and absorptive nutrition',[
  ['Hypha and mycelium','A hypha is an individual filament; a mycelium is a network of hyphae.','A fruiting body is a reproductive structure, not the whole fungus.'],
  ['Septa and coenocytic hyphae','Septa are cross walls that often retain pores. Coenocytic hyphae lack regular complete cross walls and may contain multiple nuclei.','A septum does not always isolate adjacent compartments completely.'],
  ['Yeast forms','Yeasts are unicellular growth forms found in several unrelated fungal lineages.','Yeast describes organization, not a single clade or a single mode of cell division.'],
  ['Absorptive nutrition','Fungi digest many substrates outside the cell and absorb the resulting soluble nutrients.','Fungi are heterotrophs; having a cell wall does not imply photosynthesis.'],
 ],'Distinguish a hyphal filament from the whole mycelium, and a growth form from a lineage.','fungal-organization','A textbook cutaway labels hyphal tips, cross walls, a mycelial network and absorptive nutrition.',chars),
 E2:table('Chytrids and the interpretation of motile fungal spores',[
  ['Representative chytrids','Chytridiomycota include fungi with motile zoospores, typically bearing a single posterior flagellum.','A flagellated stage does not place a species outside the fungi.'],
  ['Life-stage differences','The motile dispersal stage and attached feeding stage can differ sharply in appearance and organization.','One image from one life stage may omit important diagnostic structures.'],
  ['Other early branches','Flagellated stages occur in other early-diverging fungal lineages as well.','Do not equate every zoosporic fungus with Chytridiomycota.'],
  ['Reading a fungal tree','An early-diverging living lineage has continued evolving since its split.','Early branching does not mean primitive, unchanged or the direct ancestor of a later group.'],
 ],'A posterior flagellum is a useful clue for representative chytrid zoospores, not a sufficient diagnosis for every motile fungus.','chytrid-zoospores','A labeled generic zoospore shows the posterior flagellum and contrasts motile and attached forms.',groups,fungalTree),
 E3:table('Former zygomycetes and arbuscular mycorrhizae',[
  ['Historical Zygomycota','The historical group combined fungi partly by zygospore formation and other shared-looking characters.','It is not supported as a single natural clade in modern molecular analyses.'],
  ['Modern names','Many former members are discussed under major lineages such as Mucoromycota and Zoopagomycota.','Use the historical term if testing older textbook characters, but identify it as historical.'],
  ['Arbuscules','Arbuscular mycorrhizal fungi form finely branched arbuscules in root cortical cells; the plant-derived interface remains between partners.','An arbuscule is a site of exchange, not unrestricted mixing of fungal and plant cytoplasm.'],
  ['Exchange','Arbuscular mycorrhizal partners may exchange plant-fixed carbon for nutrients including phosphorus acquired by fungal hyphae.','Benefits vary with host and environment; the relationship is not a guarantee of greater growth.'],
 ],'Keep a traditional reproductive grouping distinct from a modern clade and distinguish an intracellular interface from cell fusion.','former-zygomycetes-and-arbuscules','A split diagram distinguishes historical group labels from a branched arbuscule within the root cortex.',phylo,groups),
 E4:table('Ascomycota versus Basidiomycota',[
  ['Ascus','Ascospores develop inside a sac-like ascus in sexual reproduction.','Ascus denotes the spore-bearing structure, not the entire fruiting body.'],
  ['Basidium','Basidiospores usually develop externally on a basidium.','A mushroom commonly contains many basidia; a single basidium is much smaller.'],
  ['Dikaryon','A dikaryotic stage contains paired genetically distinct haploid nuclei in a compartment before nuclear fusion.','Two separate haploid nuclei are not the same as one diploid nucleus.'],
  ['Life-cycle timing','Plasmogamy precedes karyogamy; meiosis usually follows nuclear fusion in the relevant sexual structure.','Do not infer that nuclei fuse as soon as cytoplasm joins.'],
  ['Visible exceptions','Both clades include diverse forms, including lineages not represented by a typical cup or mushroom.','Prefer the reproductive structure to a familiar fruiting-body silhouette for identification.'],
 ],'Spores are formed inside the ascus and usually outside the basidium. The dikaryon is n+n, not 2n.','asci-and-basidia','Labeled cutaways compare enclosed ascospores, external basidiospores and paired unfused nuclei.',groups,fungalTree),
 E5:table('Fungi as decomposers, mutualists and pathogens',[
  ['Saprotrophy','Many fungi recycle nutrients by decomposing dead organic material.','Decomposition of fallen leaves is not evidence of disease in a living plant.'],
  ['Mutualism','Mycorrhizae and some other fungal associations can benefit both partners under particular conditions.','Close association alone does not distinguish mutualism from parasitism.'],
  ['Plant disease','Rusts and smuts are broad examples of fungal disease in plants; visible injury is a host symptom.','A leaf spot alone is not diagnostic because abiotic stress and other organisms can cause similar injury.'],
  ['Human mycosis','Human fungal diseases range from superficial involvement to deeper or systemic involvement.','A positive detection does not by itself distinguish colonization from tissue disease.'],
 ],'Identify which host or substrate is involved and whether evidence shows decomposition, benefit or injury.','fungi-and-health','Conceptual illustrations compare a litter decomposer, a root mutualist and an affected host tissue.',econ,chars),
};
