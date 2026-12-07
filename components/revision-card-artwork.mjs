// Presentation only: existing BioSins artwork plus three isolated, scalable original molecular models.
const root="/exams/csir-net/life-sciences/quick-revision/high-yield-tables/";
const artwork={
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/": "/assets/csir/unit02/original/membrane-architecture.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-01/atoms-and-molecular-structure/": "/assets/revision-art/atomic-structure.svg",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-01/chemical-bonds/": "/assets/revision-art/hydrogen-bond.svg",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-01/": "/assets/revision-art/biomolecule.svg",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-02/": "/assets/csir/unit02/original/mitochondrial-compartments.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-03/": "/assets/csir/unit03/original/leading-and-lagging-strands-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-04/": "/assets/csir/unit04/original/antibody-structure-isotypes-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-05/": "/assets/csir/unit09/original/amniote-membranes-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-06/": "/assets/csir/unit02/original/chloroplast-topology-and-plastids-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-07/": "/assets/csir/unit04/original/chemical-electrical-synapses-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-08/": "/assets/csir/unit03/original/meiotic-crossing-over-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-09/": "/assets/biosins-explore-fern.png",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-10/": "/assets/ecology-a1/ecosystem.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-11/": "/assets/csir/unit09/original/clades-and-tree-reading-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-12/": "/assets/csir/unit02/original/microbial-nutrition-classification-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-13/": "/assets/csir/unit03/original/protein-modifications-biosins.webp",
  "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-14/": "/assets/biosins-research-phd.webp"
};
export function revisionCardArtwork(href){return artwork[href]??null;}
export function simplifyRevisionCard(href,body){
 if(!href.startsWith(root))return body;
 // Counts are internal editorial metadata, not navigation copy. Preserve the title and unit/section label.
 return body.replace(/<p>([\\s\\S]*?)<\\/p>/g,(whole,copy)=>/\\b\\d+\\s+(?:(?:of\\s+\\d+|detailed|starter|preliminary|planned|conceptual|study)\\s+)*(?:tables?|subsections?|sections?|comparisons?|rows?|pages?)\\b/i.test(copy)?(/In preparation/i.test(copy)?'<p>In preparation</p>':''):whole);
}
