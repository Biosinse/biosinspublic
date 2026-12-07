import {table,ref} from './csir-unit09-shared.mjs';
const plants=ref('25-1-early-plant-life','Early plant life');
const bryo=ref('25-3-bryophytes','Bryophytes');
const vascular=ref('25-4-seedless-vascular-plants','Seedless vascular plants');
const gymno=ref('26-2-gymnosperms','Gymnosperms');
const angio=ref('26-3-angiosperms','Angiosperms');
const plantOrg=ref('30-1-the-plant-body','The plant body');
const repro=ref('32-2-pollination-and-fertilization','Pollination and fertilization');
export const unit09F={
 F1:table('Land-plant origins and alternation of generations',[
  ['Sporophyte (2n)','The diploid generation originates from a zygote and forms haploid spores by meiosis.','Sporophytes make spores, not haploid gametes directly.'],
  ['Gametophyte (n)','A haploid spore grows by mitosis into a gametophyte that produces gametes by mitosis.','A plant gamete is not necessarily a direct meiotic product as in the usual animal model.'],
  ['Fertilization','Two haploid gametes fuse to restore the diploid state in the zygote.','A spore can germinate without fusion; a gamete normally contributes to fusion.'],
  ['Adaptation to land','Protection from water loss, resistant spores and retention of a developing embryo helped address terrestrial challenges.','Not every land plant has vascular tissue, seeds or stomata.'],
 ],'Place meiosis between sporophyte and spore, and fertilization between gametes and zygote.','land-plant-life-cycle','A life-cycle diagram labels haploid and diploid stages, spores, gametes, meiosis and fertilization.',plants),
 F2:table('Mosses, liverworts and hornworts',[
  ['Dominant generation','In bryophytes the conspicuous free-living phase is usually the haploid gametophyte.','A small diploid sporophyte may be conspicuous but remains attached to the gametophyte.'],
  ['Mosses','Many mosses show a leafy gametophyte and a sporophyte with a capsule, often held above it by a seta.','The mature capsule releases haploid spores, rather than producing seeds.'],
  ['Liverworts','Liverwort gametophytes can be thalloid or leafy; some thalloid forms disperse gemmae asexually.','Gemma cups are not universal in liverworts and are not sexual spore capsules.'],
  ['Hornworts','The slender sporophyte often elongates from a basal meristem, maturing along its length.','Horn-like appearance is a sporophyte feature, not the shape of all gametophytes.'],
 ],'Identify the generation before naming the structure: the conspicuous green body is usually the gametophyte.','bryophyte-comparison','Representative bryophytes label gametophytes and attached sporophytes separately.',bryo),
 F3:table('Lycophytes and ferns: seedless vascular plants',[
  ['Vascular sporophyte','Both lineages contain xylem and phloem and generally have conspicuous independent sporophytes.','The mere presence of vascular tissue does not make a plant a seed plant.'],
  ['Lycophyte leaves','Representative lycophytes have microphylls, typically with a single unbranched vascular trace within the leaf blade.','Leaf size alone is not the decisive character.'],
  ['Fern leaves and sporangia','Many ferns bear groups of sporangia called sori on fronds, often on the undersurface.','A sorus is a cluster of sporangia, not a seed or a male gametophyte.'],
  ['Homospory versus heterospory','Homospory makes one spore type; heterospory produces microspores and megaspores.','Some seedless vascular plants are heterosporous, so two spore types do not prove seed formation.'],
 ],'Vascular tissue, spore type and seed formation are separate traits. Read them independently.','seedless-vascular-plants','Frond sori, lycophyte microphylls and alternative spore categories are labeled.',vascular),
 F4:table('Gymnosperms, ovules and the seed habit',[
  ['Ovules not enclosed in an ovary','Gymnosperm ovules are not borne within a closed angiosperm-style ovary.','Naked seeds need not be visually exposed at every stage; cone scales or fleshy structures can cover them.'],
  ['Pollen','A pollen grain carries the male gametophyte, including cells that give rise to male gametes.','Pollen is not a seed, embryo or mature ovule.'],
  ['Seed','A seed develops from an ovule after fertilization in the normal sexual cycle and contains an embryo with protection and provisioning.','The embryo is not the entire seed. The protective coat derives from maternal tissue.'],
  ['Water relationship','Pollen transport and development remove the requirement for free external water to carry sperm from one plant to another.','Some gymnosperms, including cycads and Ginkgo, still have motile sperm within reproductive structures.'],
 ],'The defining contrast with angiosperms is the ovary around the ovule, not whether the mature seed looks covered.','gymnosperm-seed-habit','Pollen, ovule, seed and cone-scale positions are distinguished conceptually.',gymno),
 F5:table('Angiosperm double fertilization and developmental fates',[
  ['Embryo formation','One sperm fuses with the egg to produce a diploid zygote that develops into the embryo.','The embryo does not form from the polar nuclei or the integuments.'],
  ['Endosperm formation','In the common pattern the other sperm fuses with the central cell containing two haploid polar nuclei or their fusion product.','Endosperm is normally triploid in that pattern; not every angiosperm has the same endosperm ploidy.'],
  ['Seed and seed coat','The ovule develops into the seed, and its integuments contribute the maternal seed coat.','Seed-coat tissue is not the product of either sperm fusion.'],
  ['Fruit and accessory parts','The ovary normally contributes to the fruit and its wall to the pericarp; other floral tissues contribute in accessory fruits.','The ovary is not the seed, and the ovule is not the pericarp.'],
 ],'Keep two fertilizations and four tissue fates separate: embryo, endosperm, seed coat and pericarp.','double-fertilization','Two sperm paths point separately to the egg and central cell; tissue fates are labeled.',angio,repro),
 F6:table('Identifying roots, stems and leaves',[
  ['Root','Roots commonly show a cap on growing tips and lack stem-like nodes and internodes.','Storage does not identify an organ; sweet potato is a root, while potato tuber is a stem.'],
  ['Stem','A stem has nodes and internodes; leaves or buds are borne at nodes.','An underground axis with nodes and buds, such as a rhizome, is still a stem.'],
  ['Leaf','A leaf occurs at a node and commonly has a blade with veins; an axillary bud is positioned at the base of the entire leaf.','A leaflet of a compound leaf typically does not subtend its own axillary bud.'],
  ['Modified organs','Tendrils, spines and fleshy storage structures may evolve from different organs.','Function alone cannot distinguish structurally similar modifications; look for position and connections.'],
 ],'Use nodes and buds, not above-ground position or function, to distinguish organs with similar shapes.','plant-organ-morphology','Root caps, stem nodes and leaf attachment are labeled on a representative plant.',plantOrg),
 F7:table('Plant tissues and primary versus secondary growth',[
  ['Dermal and ground tissues','Dermal tissues protect and regulate exchange; ground tissues perform functions such as support, storage and photosynthesis.','A tissue system can contain several cell types and is not equivalent to its dominant function.'],
  ['Xylem and phloem','Xylem conducts water and mineral nutrients; phloem distributes assimilates from sources to sinks.','Phloem transport is not invariably downward. Directions depend on sources and sinks.'],
  ['Primary growth','Apical meristems extend roots and shoots and generate primary tissues.','Primary growth is about development along the main growth axes, not the first year only.'],
  ['Secondary growth','Vascular cambium typically makes secondary xylem inward and secondary phloem outward; cork cambium contributes to periderm.','Not all vascular plants undergo textbook woody secondary growth.'],
 ],'For a cross section, find the vascular cambium: new wood is usually made inward and secondary phloem outward.','plant-tissues-and-growth','A stem diagram labels the cambium, secondary xylem, secondary phloem and outer protection.',plantOrg),
 F8:table('Vegetative propagation, pollination and dispersal',[
  ['Vegetative propagation','Asexual reproduction generates new shoots or plants from existing vegetative structures, such as runners.','A daughter plant can be formed without pollen transfer, gamete fusion or seed formation.'],
  ['Pollination','Pollen reaches a receptive structure, such as the stigma of an angiosperm flower.','Pollination does not guarantee compatibility, fertilization or seed set.'],
  ['Fertilization','After successful reproductive interactions, the gametes fuse to form a zygote.','In angiosperms this occurs after pollen transfer and is not the movement of pollen itself.'],
  ['Dispersal','Seeds, fruits or other propagules move away from their place of origin via wind, water, animals or other means.','A pollinator transports pollen; a disperser can transport an already formed fruit or seed.'],
 ],'Identify what moves and when. Pollen transfer, gamete fusion and movement of offspring are different stages.','plant-reproduction-and-dispersal','A branching comparison labels vegetative propagation separately from pollen, fertilization and seed dispersal.',repro),
};
