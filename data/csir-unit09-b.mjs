import {table,ref} from './csir-unit09-shared.mjs';
const tree=ref('20-1-organizing-life-on-earth','Organizing life on Earth');
const traits=ref('20-2-determining-evolutionary-relationships','Determining evolutionary relationships');
const species=ref('18-2-formation-of-new-species','Formation of new species');
const animalCode=['International Commission on Zoological Nomenclature: the Code','https://www.iczn.org/the-code/the-code-online/'];
export const unit09B={
 B1:table('Species concepts: which evidence defines a species?',[
  ['Biological concept','Species are groups of actually or potentially interbreeding natural populations that are reproductively isolated from other such groups.','It is difficult to apply to fossils, strictly asexual lineages or geographically separated populations.'],
  ['Morphological concept','Taxonomists use a consistent combination of diagnosable structural traits to delimit species.','Cryptic species can look alike; sexes or life stages of one species can look quite different.'],
  ['Phylogenetic approaches','Delimitation emphasizes distinct ancestry or diagnosability, depending on the particular formulation.','A single gene tree, especially with recent divergence, need not match the species history.'],
  ['Ecological concept','A species is distinguished by a particular ecological niche or adaptive role.','Ecological differentiation supports a boundary but can occur among populations within a species.'],
  ['Integrative assessment','Evidence from reproduction, morphology, ecology and ancestry is evaluated together.','Different criteria may disagree at early stages of divergence; a label is not proof of complete isolation.'],
 ],'Select the criterion the observations actually test. A museum fossil cannot directly demonstrate interbreeding.','species-concepts','Four lenses distinguish reproductive, morphological, phylogenetic and ecological evidence.',species,tree),
 B2:table('Taxonomic ranks, clades and tree reading',[
  ['Hierarchy','Species are grouped into genera and successively broader ranks including families, orders and classes.','The same rank in two groups does not imply equal age, diversity or amount of divergence.'],
  ['Node and sister groups','A branching node represents a common ancestor. Sister groups share an immediate common ancestor in the depicted tree.','Use branching nodes rather than left-to-right order or visual distance between tips.'],
  ['Monophyletic group','A clade contains a common ancestor and all its descendants.','A clade can be nested inside another clade, regardless of assigned rank.'],
  ['Paraphyletic group','A paraphyletic group includes its common ancestor but leaves out some descendants.','Traditional reptiles without birds are a familiar example.'],
  ['Polyphyletic group','A polyphyletic grouping assembles separate branches without including their relevant common ancestor.','A group defined just by independently evolved flight can be polyphyletic.'],
 ],'Find the most recent shared node. Rotate branches around a node without changing their relationships.','clades-and-tree-reading','A schematic tree labels the root, common ancestor, sister taxa and clade boundaries.',tree,traits),
 B3:table('Biological names, nomenclatural codes and types',[
  ['Binomial','An animal or plant species name normally pairs a genus name with a specific epithet; example: Homo sapiens.','Capitalize the genus, lowercase the epithet and italicize both in print. The epithet alone is not the species name.'],
  ['Nomenclatural type','A name is anchored to a type under the applicable code; a species-level type is often a specimen.','A type is a reference for applying a name, not necessarily an average or ancestor of the species.'],
  ['Priority','Older eligible names generally take precedence subject to a code’s rules, conservation and exceptions.','The date of collection is not necessarily the date establishing nomenclatural priority.'],
  ['Synonym and homonym','Synonyms are different names applied to the same taxon; homonyms are the same name established for different taxa under a code.','Resolving competing names is not equivalent to proving that organisms are the same species.'],
  ['Different codes','Animal nomenclature is governed by the ICZN; algae, fungi and plants by the ICN; prokaryotes by the ICNP.','Always identify the group and which code applies before treating a rule as universal.'],
 ],'Classification asks who belongs together; nomenclature asks what name applies under the relevant code.','names-and-types','A specimen label, binomial and reference tag illustrate how a name is anchored to its type.',animalCode,tree),
 B4:table('Classical, phenetic and cladistic taxonomy',[
  ['Classical character assessment','Comparative morphology, anatomy and development can provide characters useful for diagnostics and classification.','A conspicuous feature can be convergent or developmentally variable.'],
  ['Phenetics','Phenetic methods cluster samples by a measure of overall similarity across recorded characters.','A distance cluster is not automatically a hypothesis of shared derived ancestry.'],
  ['Cladistics','Cladistic analysis uses shared derived characters to infer clades, often employing an outgroup for polarity.','An ancestral trait retained by many groups does not by itself unite an exclusive clade.'],
  ['Character coding','Character definitions, scaling and weighting affect a quantitative result.','Correlated characters can count much the same evidence repeatedly unless handled appropriately.'],
  ['Homoplasy','Convergence, parallel change and reversal can produce apparent similarity without a single origin of the scored state.','Map the state on the tree before treating a match as a synapomorphy.'],
 ],'Phenetics asks how similar the samples are. Cladistics asks which shared derived states diagnose common descent.','taxonomy-methods','A character matrix illustrates the difference between overall similarity and a mapped shared derived character.',traits),
 B5:table('Molecular identification versus species delimitation',[
  ['Reference-based identification','A marker can support assigning an unknown specimen to an already documented lineage.','An identification is only as good as reference coverage, label accuracy and discriminatory power.'],
  ['Species delimitation','Delimitation tests where independently evolving lineages may begin and end.','A fixed genetic-distance cutoff is not a general definition of species.'],
  ['Gene tree versus species tree','Each locus has its own history, which can disagree with lineage splits through incomplete lineage sorting or introgression.','Strong support at one locus may coexist with discordance across the rest of the genome.'],
  ['Integrative taxonomy','Independent molecular, anatomical, distributional and ecological evidence can be evaluated together.','Congruence raises confidence; disagreement is information that needs explanation, not a reason to discard data silently.'],
 ],'A close marker match is useful for identification; species delimitation usually needs evidence beyond a single locus.','integrative-taxonomy','Separate evidence lanes converge on an integrative taxonomic assessment.',traits),
};
