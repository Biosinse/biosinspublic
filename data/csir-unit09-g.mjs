import {table,ref} from './csir-unit09-shared.mjs';
const body=ref('27-2-features-used-to-classify-animals','Features used to classify animals');
const tree=ref('27-3-animal-phylogeny','Animal phylogeny');
const sponges=ref('28-1-phylum-porifera','Porifera');
const cnid=ref('28-2-phylum-cnidaria','Cnidaria');
const spir=ref('28-chapter-summary','Spiralian diversity');
const ecdy=ref('28-5-superphylum-ecdysozoa-nematodes-and-tardigrades','Ecdysozoa');
const arth=ref('28-6-superphylum-ecdysozoa-arthropods','Arthropods');
const ech=ref('28-7-superphylum-deuterostomia','Deuterostome invertebrates');
const chords=ref('29-1-chordates','Chordates');
const fish=ref('29-2-fishes','Fishes');
const tet=ref('29-3-amphibians','Amphibians');
const reptiles=ref('29-4-reptiles','Reptiles');
const birds=ref('29-5-birds','Birds');
const mammals=ref('29-6-mammals','Mammals');
export const unit09G={
 G1:table('Early animal branches: tissues and symmetry',[
  ['Sponges','Sponges use internal water flow and specialized cells such as choanocytes; they lack the conventional germ-layer-derived tissues of most animals.','Lack of a gut does not imply lack of specialized cells or coordinated function.'],
  ['Cnidarians','Cnidarians have cnidocytes and commonly radial organization, with two principal tissue layers separated by mesoglea.','Mesoglea is not simply a third embryonic germ layer equivalent to bilaterian mesoderm.'],
  ['Ctenophores','Comb jellies use rows of ciliary comb plates and most use adhesive colloblasts in feeding.','A jelly-like body does not establish membership in Cnidaria.'],
  ['Body symmetry','Symmetry can differ across body axes, life stages and lineages.','Do not infer the deepest animal branching order from bilateral or radial symmetry alone.'],
 ],'Compare the diagnostic feeding and locomotor structures. Treat deep-branch ordering as a phylogenetic question, not an order of complexity.','early-animal-body-plans','Sponge water channels, cnidarian tentacles and ctenophore comb rows are labeled.',body,sponges,cnid),
 G2:table('Protostomes and deuterostomes: clades versus textbook patterns',[
  ['Bilateria','Members descend from an ancestor with bilateral organization and three principal germ layers.','Adult outward symmetry can change; adult echinoderms are a useful counterexample to strict bilateral appearance.'],
  ['Protostomia','The two major living branches of Protostomia are spiralians and ecdysozoans.','The familiar mouth-first description is a textbook tendency, not a rule for every member.'],
  ['Deuterostome lineages','Chordates and ambulacrarians are traditionally treated as deuterostomes; comparative phylogeny motivates the grouping.','Radial cleavage or an anus-associated blastopore does not occur in an identical form in every lineage.'],
  ['Developmental characters','Cleavage orientation, blastopore fate and coelom formation may be informative for comparisons.','Do not force all development into an invariant pair of patterns or use one character as conclusive ancestry evidence.'],
 ],'Answer a clade question with relationships and a developmental question with the observed character; they are not interchangeable.','bilaterian-relationships','An evolutionary tree separates major bilaterian groups from the developmental traits often used to teach them.',body,tree),
 G3:table('Spiralian diversity: flatworms, molluscs and annelids',[
  ['Flatworms','Platyhelminths have dorsoventrally flattened bodies in representative groups and typically lack a true coelom.','A flatworm need not be parasitic, and digestive structures differ among groups.'],
  ['Molluscs','The mantle, muscular foot and visceral mass are useful comparative landmarks.','Bivalves lack a typical radula, and not all molluscs have an external shell.'],
  ['Annelids','Many annelids show serial segmentation and chaetae; the pattern is modified in some lineages.','A segmented body alone does not place an animal in Arthropoda.'],
  ['Spiralian relationships','Spiralia includes lineages with widely divergent adult forms and developmental patterns.','Spiral cleavage is not maintained in every living spiralian lineage.'],
 ],'Look for a combination of characters. A missing radula does not rule out Mollusca, and segmentation is not unique to arthropods.','spiralian-body-plans','Flatworm, mollusc and annelid silhouettes highlight their distinguishing anatomical regions.',spir),
 G4:table('Ecdysozoans: nematodes and arthropods',[
  ['Ecdysis','Ecdysozoans periodically shed a cuticle during growth.','Molting supports the grouping; it does not mean every member has a jointed exoskeleton.'],
  ['Nematodes','Nematodes are typically elongate roundworms with an unsegmented body, a cuticle and a pseudocoel.','Do not infer parasitism from nematode body shape; many species are free living.'],
  ['Arthropods','Arthropods have jointed appendages, segmented ancestry and regional specialization of the body.','Visible tagmata differ among major arthropod groups and can obscure the original segmentation pattern.'],
  ['Representative lineages','Insects, crustaceans, chelicerates and myriapods differ in appendages and body regionalization.','Antennae are not universal among arthropods; chelicerates lack antennae.'],
 ],'Molting connects nematodes and arthropods. Jointed appendages and body regionalization identify the arthropod pattern.','ecdysozoan-body-plans','An unsegmented nematode and jointed arthropod are compared against the shared trait of ecdysis.',ecdy,arth),
 G5:table('Echinoderms and the chordate body plan',[
  ['Echinoderm symmetry','Typical echinoderm larvae are bilateral; adults often show secondary pentaradial organization.','Adult radial symmetry does not place echinoderms with cnidarians.'],
  ['Echinoderm water-vascular system','A water-vascular system operates tube feet and contributes to locomotion, feeding or exchange depending on group.','Tube feet are not chordate appendages or conventional blood vessels.'],
  ['Chordate traits','A notochord, dorsal hollow nerve cord, pharyngeal slits and post-anal tail occur at some point in chordate development.','Chordate membership does not require bony vertebrae or retention of every visible trait in the adult.'],
  ['Tunicates and lancelets','Tunicate larvae show conspicuous chordate features; adult lancelets retain many of the classical landmarks.','A sessile adult tunicate remains a chordate even when larval structures have regressed.'],
 ],'Identify life stage before using symmetry or notochord presence to interpret evolutionary relationships.','echinoderm-and-chordate-plan','A sea-star body plan and a longitudinal chordate cutaway label representative diagnostic structures.',ech,chords),
 G6:table('Jawless fishes, cartilaginous fishes and bony vertebrates',[
  ['Living jawless vertebrates','Lampreys and hagfishes lack jaws and form the living cyclostome branch.','Jawless does not mean unchanged from the common ancestor of vertebrates.'],
  ['Cartilaginous fishes','Sharks, rays and chimaeras represent the chondrichthyan lineage with a largely cartilaginous skeleton.','A cartilaginous skeleton does not imply lack of mineralization or lack of jaws.'],
  ['Ray-finned fishes','In representative actinopterygians most fin support comes from fin rays beyond the proximal skeleton.','Ray-finned fishes are a branch within bony vertebrates, not the whole group.'],
  ['Lobe-finned lineage','Lungfishes, coelacanths and tetrapods are within the sarcopterygian branch.','Tetrapods share ancestry within this branch; they did not descend from a living lungfish species.'],
 ],'A phylogenetic grouping of bony vertebrates includes tetrapods; a common-language use of fish may exclude them.','vertebrate-fish-tree','Labeled branches distinguish cyclostomes, cartilaginous fishes, ray-fins and the lobe-finned branch.',fish,chords),
 G7:table('Tetrapods and the four extraembryonic membranes',[
  ['Tetrapods and amniotes','Tetrapods include amphibian and amniote branches. Amniotes encompass reptiles including birds and mammals.','A tetrapod is not necessarily an amniote, and reduced limbs do not erase tetrapod ancestry.'],
  ['Amnion','The amnion surrounds the embryo in a fluid-filled compartment.','The amnion is a membrane, not the eggshell.'],
  ['Chorion','The chorion is an outer fetal membrane important in exchange across the embryonic interface.','In mammals its contribution is understood in the context of a placenta, not a hard shell.'],
  ['Yolk sac and allantois','The yolk sac is associated with nutrition and other early roles. The allantois supports waste handling and exchange in many shelled eggs.','Roles and degree of development vary across vertebrate amniotes; do not apply the bird egg literally to humans.'],
 ],'Amniotic development is defined by embryonic membranes, not by laying a hard-shelled egg.','amniote-membranes','A cutaway places the amnion, chorion, yolk sac and allantois around a developing embryo.',tet,reptiles),
 G8:table('Reptiles, birds and mammals in the amniote tree',[
  ['Sauropsids','Reptiles in the cladistic sense include birds. Crocodilians are more closely related to birds than to living lizards.','Birds are a living dinosaur lineage, not the sister group to all reptiles combined.'],
  ['Avian traits','Living birds share feathers and other traits inherited or modified within theropod ancestry.','Feathers arose before modern birds, and flight is not universal among living birds.'],
  ['Synapsids and mammals','Mammals sit on the synapsid branch of amniotes. Hair and mammary glands characterize living mammals.','Mammals did not evolve from living reptiles; both branches share older amniote ancestry.'],
  ['Mammalian lineages','Living mammals include monotremes, marsupials and placentals.','Egg laying in monotremes is compatible with mammalian identity; birth mode alone is not diagnostic.'],
 ],'Read the tree as two amniote lineages with a common ancestor: sauropsids include birds, and synapsids include mammals.','reptile-bird-mammal-tree','An amniote tree places birds within sauropsids and monotremes, marsupials and placentals within mammals.',reptiles,birds,mammals),
};
