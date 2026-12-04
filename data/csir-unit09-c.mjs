import {table,ref} from './csir-unit09-shared.mjs';
const prok=ref('22-2-structure-of-prokaryotes-bacteria-and-archaea','Structure of prokaryotes');
const met=ref('22-3-prokaryotic-metabolism','Prokaryotic metabolism');
const helpful=ref('22-5-beneficial-prokaryotes','Beneficial prokaryotes');
const viral=['ICTV: Virus Taxonomy','https://ictv.global/taxonomy'];
export const unit09C={
 C1:table('Bacteria and archaea: envelope and cell organization',[
  ['Shared prokaryotic organization','Bacteria and archaea generally do not enclose their chromosomes inside a eukaryote-like nucleus.','Prokaryotic is descriptive of organization, not a single evolutionary domain.'],
  ['Bacterial membrane lipids','Typical bacterial membranes contain ester-linked fatty acids on glycerol-3-phosphate.','The textbook chemistry describes a broad pattern, not one uniform membrane composition.'],
  ['Archaeal membrane lipids','Archaeal core lipids typically have ether-linked isoprenoids on glycerol-1-phosphate.','Some form bilayers and some contain tetraether monolayers; not all archaea have monolayers.'],
  ['Cell coverings','Peptidoglycan occurs in many bacteria. Archaea lack bacterial peptidoglycan but can have protein surface layers or other wall polymers.','A wall or a staining result does not identify the domain on its own.'],
  ['Information machinery','Multiple aspects of archaeal transcription and replication resemble those in eukaryotes.','A bacterium-shaped cell need not have bacterial ancestry or machinery.'],
 ],'Compare several independent traits. Neither habitat nor cell shape identifies a domain reliably.','bacteria-and-archaea','Membrane chemistry and representative cell coverings distinguish bacteria and archaea.',prok),
 C2:table('Microbial metabolism: energy, carbon and ecosystem roles',[
  ['Phototrophy','Phototrophs use light as an energy source.','The light source does not specify whether cell carbon comes from CO₂ or organic compounds.'],
  ['Chemotrophy','Chemotrophs obtain energy from chemical reactions involving organic or inorganic electron donors.','Do not equate chemotrophy with heterotrophy; energy and carbon are separate axes.'],
  ['Autotrophy and heterotrophy','Autotrophs build biomass predominantly from inorganic carbon; heterotrophs take organic compounds as their carbon source.','A photoheterotroph combines light energy with organic carbon.'],
  ['Nitrogen cycling','Fixation makes atmospheric nitrogen biologically available; nitrification oxidizes reduced nitrogen; denitrification can return nitrogen to gas.','Read reactant and product before labeling a process. Nitrogen fixation is not nitrate formation.'],
  ['Carbon cycling','Primary producers fix carbon; decomposers return organic carbon to other pools. Various anaerobic metabolisms also influence greenhouse gas fluxes.','A microbial group can contain organisms with different ecosystem roles.'],
 ],'Answer the energy-source question and the carbon-source question separately before naming a nutritional strategy.','microbial-metabolism','An energy-by-carbon matrix separates light versus chemical energy and inorganic versus organic carbon.',met),
 C3:table('Viruses: architecture and conceptual genome classes',[
  ['Genome and capsid','A virion contains genetic material enclosed by a protein capsid.','The capsid is protein, not a lipid membrane or a free-living cell wall.'],
  ['Enveloped particle','Some virions carry an outer lipid envelope around the capsid or nucleocapsid.','An envelope is distinct from the capsid; not all viruses have it.'],
  ['Genome categories','Viral genomes can be DNA or RNA, single- or double-stranded, and segmented or unsegmented.','Genome chemistry, strand arrangement and segmentation are separate descriptors.'],
  ['Conceptual classification','The Baltimore scheme groups viruses by how genome information ultimately becomes readable as messenger RNA.','A Baltimore class is not a taxonomic rank and does not by itself determine ancestry.'],
  ['Taxonomy versus appearance','Formal viral taxa use evidence about relationships and defining features.','Similar silhouettes can occur in unrelated groups; a diagram is not a classification test.'],
 ],'Label the genome, capsid and optional envelope separately. Keep the genome-to-message grouping distinct from formal taxonomy.','virus-architecture','Generic cutaways identify a genome, protein capsid and optional outer lipid envelope; no named pathogen is shown.',viral),
 C4:table('Viral dependence and ecosystem effects',[
  ['Viral dependence','Viruses lack self-sufficient cellular reproduction and depend on living cells to make progeny.','A virion outside a host cell is not an independently metabolizing cell.'],
  ['Productive infection','In a productive state an infected cell gives rise to new virus particles.','A positive signal for viral genetic material does not by itself demonstrate a productive state.'],
  ['Persistence','In some virus–host systems viral genetic material can persist without continual production of progeny.','Persistent presence and immediate cell destruction are not synonymous.'],
  ['Ecological turnover','In aquatic communities, infection of abundant microbes can alter population composition and return cellular material to dissolved pools.','A virus can affect ecosystem nutrient cycling even when it is not a human pathogen.'],
 ],'Separate a particle, evidence of viral genetic material, and evidence that the infected system produced progeny.','viral-ecology','A conceptual aquatic food-web figure shows microbial turnover and recycling into dissolved organic matter.',viral),
 C5:table('Economically and medically important microbial roles',[
  ['Food fermentation','Selected harmless bacteria and yeasts change sugars and other substrates, affecting acidity, aroma and texture.','Fermentation is a metabolic process; a fermented product is not necessarily rich in viable organisms.'],
  ['Industrial bioproducts','Benign microbial processes contribute enzymes, organic acids and other useful products.','Industrial usefulness describes a process or product, not an entire genus by default.'],
  ['Waste treatment','Microbial communities transform organic matter and help remove or cycle nutrients in engineered or natural environments.','Community function can reflect partnerships among multiple organisms rather than one species alone.'],
  ['Health and disease','Resident communities can support normal host functions; other associations damage the host or become problematic in some contexts.','A detected microbe does not by itself establish the cause of symptoms.'],
 ],'Separate microbial identity, biological function and evidence of causation. No single label applies to all members of the group.','microbial-roles','Food, industry, waste treatment and health panels distinguish four contexts of microbial activity.',helpful,met),
};
