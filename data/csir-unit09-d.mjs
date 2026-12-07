import {table,ref} from './csir-unit09-shared.mjs';
const groups=ref('23-3-groups-of-protists','Groups of protists');
const ecology=ref('23-4-ecology-of-protists','Ecology of protists');
const origins=ref('23-1-eukaryotic-origins','Eukaryotic origins');
export const unit09D={
 D1:table('Protists in the eukaryotic tree',[
  ['Practical grouping','Protist commonly refers to diverse eukaryotes outside the familiar animal, plant and fungal groups.','It is not one natural clade containing an ancestor and every descendant.'],
  ['Cellular diversity','Members can be unicellular, colonial or multicellular, depending on the lineage.','Unicellular does not mean prokaryotic, and multicellular does not mean animal or plant.'],
  ['Feeding diversity','Photosynthesis, heterotrophic feeding and mixed modes occur across many protist lineages.','A nutritional category is not sufficient to infer shared ancestry.'],
  ['Phylogenetic reassessment','Molecular phylogenies and organelle histories have revised earlier classifications built around obvious forms or movement.','An ancestor of a plant or animal branch should not be equated to a living look-alike.'],
 ],'Read protist as a broad descriptive category; infer relatedness from a tree rather than the label.','protist-tree','A simple eukaryote tree places examples of traditionally named protists on distinct branches.',groups,origins),
 D2:table('Algae: pigments, storage products and plastid ancestry',[
  ['Green algae','Green algal plastids typically use chlorophylls a and b; starch accumulation is characteristic in many green lineages.','Green algae share ancestry with land plants; the descriptive term algae also includes unrelated groups.'],
  ['Red algae','Many red algae have phycobiliproteins and store floridean starch outside the plastid.','Lack of chlorophyll b distinguishes the usual red pigment system from the green lineage.'],
  ['Brown algae and diatoms','These groups are stramenopiles; fucoxanthin is common and their complex plastids are related to the red algal lineage.','A red-algal plastid origin does not make the host a red alga.'],
  ['Cyanobacteria','Cyanobacteria carry out oxygenic photosynthesis but are bacteria without plastids.','Blue-green algae is historical terminology, not eukaryotic algal classification.'],
 ],'Separate the evolutionary ancestry of an algal host from that of its plastid. Pigment color alone does not settle the tree.','algal-diversity','Representative green algal, red algal and stramenopile plastid evidence is compared.',groups,origins),
 D3:table('Amoeboid, flagellated and ciliated protists',[
  ['Amoeboid form','Temporary projections can support crawling or capture of food particles.','Pseudopodia evolved in more than one lineage and are not a universal ancestry marker.'],
  ['Flagellated form','One or more eukaryotic flagella can move the cell or drive nearby fluid.','The number and arrangement can be diagnostic within a group, not a definition of one broad clade.'],
  ['Ciliates','Ciliates usually have coordinated cilia and distinct macro- and micronuclear roles.','Cilia on a eukaryotic cell do not automatically mean it belongs to the ciliate clade.'],
  ['Feeding and environments','Heterotrophic protists can engulf food, absorb dissolved substances or interact symbiotically.','Neither movement nor feeding strategy alone identifies an evolutionary relationship.'],
 ],'Use movement terms descriptively. Use multiple characters and ancestry evidence to classify groups.','protist-locomotion','Educational cutaways locate pseudopodia, flagella and coordinated rows of cilia.',groups),
 D4:table('Slime molds versus water molds and fungi',[
  ['Plasmodial slime mold','The feeding stage can be a multinucleate mass of cytoplasm not partitioned into separate cells.','A plasmodium is not the same structure as a mass of separate cells that aggregate.'],
  ['Cellular slime mold','Independent amoeboid cells can assemble into a collective structure; the constituent cells remain distinct.','Aggregation differs from a multinucleate syncytial feeding mass.'],
  ['Water mold','Oomycetes are filamentous stramenopiles with a fungus-like appearance and a distinct evolutionary origin.','Hypha-like form is not sufficient to diagnose true fungi.'],
  ['True fungi','Fungal lineages belong to a different eukaryotic branch and typically have chitin-containing cell walls.','Wall chemistry and phylogeny are stronger discriminators than superficial mold-like appearance.'],
 ],'Ask whether you are looking at a multinucleate mass, a cell aggregate or filaments before assigning a label.','slime-and-water-molds','A plasmodium, a cellular aggregate and water-mold filaments are shown as distinct organizations.',groups),
 D5:table('Protists in food webs, recycling and symbiosis',[
  ['Primary producers','Photosynthetic protists convert inorganic carbon into biomass that supports many aquatic food webs.','Primary production is not restricted to land plants.'],
  ['Microbial grazers','Many heterotrophic protists consume bacteria or small eukaryotes, transferring biomass to higher trophic levels.','Grazing may redistribute or recycle nutrients; it does not mean photosynthesis.'],
  ['Symbioses','Some protists live in close association with hosts, as in photosynthetic partners of reef-building corals.','Symbiosis denotes close association and does not always imply a mutual benefit.'],
  ['Detrital pathways','Protists participate in decomposition-related food webs and recycling of dissolved or particulate material.','The direction of a food-web arrow must be defined before drawing conclusions about consumption.'],
 ],'Predict the effect of removing a group by tracing carbon through the relevant pathway rather than through the organism’s name.','protist-food-webs','An aquatic diagram labels producers, microbial grazers, larger consumers and recycled nutrients.',ecology),
};
