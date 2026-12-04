export const unit04E={
 E1:[{
  title:'Genetic changes and clonal selection in cancer',
  headers:['Concept','What changes','Exam distinction'],
  rows:[
   ['Somatic alteration','A change arising in a body cell can be inherited by that cell’s descendants. It may affect one base, copy number or larger chromosome structure.','A somatic change is not automatically inherited by the person’s children. Germline and somatic describe different starting contexts.'],
   ['Chromosomal rearrangement','A rearrangement can change where genes are located or how they are regulated. Some rearrangements create a fusion gene.','Not every rearrangement creates a functional fusion or has a role in cancer.'],
   ['Driver change','A driver contributes to the growth, survival or other behavior of a clone in a particular context.','Common does not automatically mean causal, and a driver may act differently in different tissues.'],
   ['Passenger change','A passenger can accumulate or be carried along with an expanding clone without providing the advantage driving that expansion.','A high frequency within a tumor can reflect shared ancestry, not a direct contribution to growth.'],
   ['Clonal expansion','One lineage can become more common when descendants persist or reproduce better than competing cells in a particular environment.','Growth can select existing variation; it need not create the advantageous change on demand.'],
   ['Subclonal diversity','New changes can arise in descendants of an expanding clone, generating populations with shared ancestors but distinct properties.','Cells from one tumor need not have identical genomes, behavior or treatment responses.'],
   ['Limits of one sample','A single sample can miss cells present in other parts of a tumor or at another time.','Absence of detection in one sample is not proof that a change never existed anywhere in the population.']
  ],
  takeaway:'Separate the change, its effect and the expansion of its lineage. A mutation seen in many cells may be a driver or may simply have traveled with that clone.',
  reading:[['Nowell’s original model of clonal evolution','https://pubmed.ncbi.nlm.nih.gov/959840/'],['NCI overview of cancer and genetic changes','https://www.cancer.gov/about-cancer/understanding/what-is-cancer']],
  originalFigure:{src:'/assets/csir/unit04/original/cancer-clonal-evolution-biosins.webp',width:1536,height:1024,caption:'A conceptual lineage splits into descendants, with one branch expanding and later diversifying. Cell color represents a lineage in this drawing, not a diagnostic feature.'}
 }],
 E2:[{
  title:'Oncogenes and tumor suppressors: activating versus removing control',
  headers:['Concept','Biological role','Exam distinction'],
  rows:[
   ['Proto-oncogene','A normal proto-oncogene can help regulate growth, survival or division. Its activity is ordinarily controlled in time and context.','A proto-oncogene is a normal gene category. Calling it an oncogene implies altered behavior that contributes to cancer.'],
   ['Oncogene','Activating changes can increase expression or activity of a growth-promoting factor. One altered allele can be sufficient for some cellular effects.','Cellular dominance of a gain of function does not automatically imply the same pattern in family pedigrees.'],
   ['Tumor suppressor','A tumor suppressor can restrain proliferation, support genome maintenance or contribute to appropriate cell death. Loss can remove a layer of protection.','Tumor suppressors have different jobs. Not every one is a direct cell-cycle inhibitor.'],
   ['Two-hit model','Loss of both functional gene copies is a classic model for certain suppressors. Retinoblastoma helped motivate this reasoning.','A hit can be more than a point mutation. The two-hit model is useful but is not an absolute rule for every suppressor.'],
   ['Exceptions to simple allele rules','In some cases one reduced copy can matter, or an altered protein can interfere with the product of the remaining functional copy.','Haploinsufficiency and dominant-negative effects are distinct explanations for a phenotype before complete loss.'],
   ['Inheritance vs. tumor genotype','An inherited predisposition can reduce the number of additional somatic changes needed in an individual cell lineage.','Inheritance of risk does not equal inheritance of a fully developed tumor.'],
   ['Classify by direction of effect','Ask whether the altered gene product gains a positive signal or loses a normal restraint. Both can favor expansion.','Increased proliferation alone does not distinguish activation of a promoter of growth from loss of a brake.']
  ],
  takeaway:'Activation of a growth-promoting function and loss of a protective function can have similar outcomes. Identify the normal role, the altered role and the level at which dominance is being discussed.',
  reading:[['Knudson’s statistical study of retinoblastoma','https://pubmed.ncbi.nlm.nih.gov/5279523/'],['NCI overview of cancer gene categories','https://www.cancer.gov/about-cancer/understanding/what-is-cancer']],
  originalFigure:{src:'/assets/csir/unit04/original/oncogenes-tumor-suppressors-biosins.webp',width:1536,height:1024,caption:'An activated growth-promoting signal is contrasted with a lost growth restraint. Both are conceptual routes to a similar cellular outcome.'}
 }],
 E3:[{
  title:'Cancer, cell-cycle checkpoints and cell death',
  headers:['Control','What it does','Exam distinction'],
  rows:[
   ['Cell-cycle checkpoints','Checkpoint systems can delay progression when DNA is damaged, replication is incomplete or chromosomes are not properly attached.','Checkpoint activation usually delays a decision. It does not necessarily imply that the cell has died.'],
   ['Cyclins and CDKs','Cyclin-dependent kinases help coordinate transitions. Cyclin abundance and inhibitory proteins can regulate their activity.','Cyclins are regulatory partners, not simply another name for CDKs.'],
   ['RB and E2F','The RB pathway helps restrain expression of genes needed for entry into S phase. E2F-dependent transcription can increase when this restraint is relieved.','Regulation of S-phase entry is distinct from checking chromosome attachment at mitosis.'],
   ['p53 and stress responses','p53 can influence genes involved in cell-cycle arrest or cell death in response to some stresses. The outcome depends on context.','A damaged cell does not always undergo apoptosis. Repair, lasting arrest and death are different possible outcomes.'],
   ['Apoptosis','Apoptosis is regulated cell death involving specific cellular changes. Cancer cells can acquire alterations that reduce susceptibility to some death signals.','Escape from death and increased division are separate contributions to cell accumulation.'],
   ['Senescence and arrest','A sustained nondividing state can follow certain stresses without immediate cell death. Cells in arrest can still have biological effects.','Nondividing, apoptotic and metabolically inactive are not interchangeable descriptions.'],
   ['Tumor population growth','Population expansion depends on production and loss of cells, not just the speed of a single cell cycle.','A larger population could reflect faster production, lower loss or both. Identify which measurement was made.']
  ],
  takeaway:'A checkpoint can pause progression, apoptosis removes cells, and lasting arrest can preserve viable nondividing cells. Cancer can change more than one of these outcomes.',
  reading:[['NCI overview of cell growth controls in cancer','https://www.cancer.gov/about-cancer/understanding/what-is-cancer']],
  originalFigure:{src:'/assets/csir/unit04/original/cancer-checkpoints-cell-fates-biosins.webp',width:1536,height:1024,caption:'A conceptual checkpoint decision distinguishes recovery, lasting arrest and programmed death. These are simplified possibilities, not a fixed sequence.'}
 }],
 E4:[{
  title:'Virus-associated cancer: risk is not the same as direct causation in every case',
  headers:['Concept','Core explanation','Exam distinction'],
  rows:[
   ['Association','A virus-associated cancer is one in which infection is linked to increased risk or has evidence of a causal contribution.','Most individuals with a relevant infection do not automatically develop a cancer.'],
   ['Persistence and context','Persistent infection, host conditions and other changes can affect risk. The relationship is not uniform across tissues or people.','Do not infer that an acute infection and long-term cell transformation are the same event.'],
   ['Direct versus indirect contribution','Some associations involve altered controls in affected cells; others can involve chronic tissue injury or inflammation as contributing context.','A causal contribution need not mean that every tumor cell follows a single mechanism.'],
   ['Examples','Persistent infection with certain HPV types is linked to several cancers. Chronic hepatitis B is associated with elevated risk of liver cancer.','These are risk associations with established evidence. A risk factor is not a diagnosis or a guaranteed outcome.'],
   ['Transformation','Cell transformation refers to sustained changes in growth or related cellular behavior. It is distinct from detection of viral material or a change in cell shape alone.','Infection, cell fusion and transformation are not interchangeable observations.'],
   ['Multiple changes','Cancer development often reflects multiple changes over time. An exposure can contribute to risk without being the only change involved.','Look for distinctions among necessary, sufficient and contributory causes.'],
   ['Population vs. individual evidence','A population association helps characterize risk across groups. It does not identify the cause of any particular lesion without context.','Do not convert a group-level risk into a prediction for a specific person.']
  ],
  takeaway:'Distinguish infection, persistent risk, altered cell behavior and established cancer. One does not automatically prove the next.',
  reading:[['NCI overview of infectious agents and cancer risk','https://www.cancer.gov/about-cancer/causes-prevention/risk/infectious-agents']],
  originalFigure:{src:'/assets/csir/unit04/original/infection-associated-cancer-risk-biosins.webp',width:1536,height:1024,caption:'A conceptual branching diagram contrasts persistence as a risk context with multiple other influences. It is not a model of viral entry, spread or manipulation.'}
 }],
 E5:[{
  title:'Invasion and metastasis: local extension versus distant growth',
  headers:['Stage','Meaning','Exam distinction'],
  rows:[
   ['Local growth','Cells can expand within a tissue without establishing a new mass elsewhere.','Tumor size and spread are different measurements. Local growth alone does not prove metastasis.'],
   ['Invasion','Invasion is extension of abnormal cells into neighboring tissue beyond their original boundaries.','Invasion is local. By itself it does not establish that cells reached or grew at a distant site.'],
   ['Movement away','Cells can detach or move into routes such as blood or lymph in some tumor settings.','Finding cells in circulation is not the same as showing a growing mass in another organ.'],
   ['Arrival and survival','A cell that reaches another tissue may not survive or grow there. The receiving tissue can affect its fate.','Arrival is distinct from successful colonization. Many steps can fail.'],
   ['Distant colonization','When cells from a primary tumor establish growth at a nonadjacent site, that growth is metastatic.','The metastatic lesion usually retains its origin-based cancer classification, rather than becoming a new primary cancer of the destination organ.'],
   ['Tumor and host context','Properties of tumor cells and the receiving tissue together influence which environments permit continued growth.','Do not assume all circulating cells or every tissue provide equivalent conditions.'],
   ['Read the evidence','Distinguish a boundary-crossing image, cells detected in circulation and evidence of an established distant lesion.','Each observation supports a different step. No one marker is sufficient for all claims about spread.']
  ],
  takeaway:'Local invasion, arrival elsewhere and established distant growth are different. Metastasis denotes growth of cells derived from the original tumor at a separate site.',
  reading:[['NCI overview of metastatic cancer','https://www.cancer.gov/about-cancer/understanding/what-is-cancer']],
  originalFigure:{src:'/assets/csir/unit04/original/invasion-and-metastasis-biosins.webp',width:1536,height:1024,caption:'Three conceptual views distinguish local extension, movement away and distant growth. The drawing does not imply that every departing cell forms a lesion.'}
 }],
 E6:[{
  title:'Tumor microenvironment: cells, matrix and local conditions',
  headers:['Component','Role in the local environment','Exam distinction'],
  rows:[
   ['Tumor cells and surrounding cells','A tumor contains altered cells and can include surrounding nonmalignant cells. Their interactions can influence growth and tissue organization.','Not every cell in a tumor sample is malignant. Cell identity matters when interpreting bulk measurements.'],
   ['Stromal cells','Fibroblasts and other stromal cells can shape matrix organization and release local mediators. Their functions vary by setting.','Stromal cells are not merely empty support. They need not have the same genetic changes as tumor cells.'],
   ['Immune cells','Immune cells in the environment can recognize altered cells or contribute to inflammation. Their states and effects differ.','Immune-cell presence does not establish effective tumor clearance or one uniform immune response.'],
   ['Blood supply','Blood vessels influence delivery of oxygen and nutrients. Tumor-associated vessels can be unevenly distributed or abnormal.','A vessel-rich image does not guarantee that every local region has good oxygen delivery.'],
   ['Extracellular matrix','Matrix composition and structure can affect adhesion, mechanical cues and movement within tissue.','Changing matrix and changing tumor-cell DNA are different potential sources of altered behavior.'],
   ['Local gradients','Oxygen and nutrient availability can differ across regions, especially when supply and cellular use are uneven.','Nearby cells can experience different conditions despite belonging to the same tumor.'],
   ['Two-way communication','Tumor cells can alter surrounding conditions; those conditions can in turn affect cell behavior and population composition.','Association does not reveal which direction of influence came first.']
  ],
  takeaway:'Separate the altered cell from its neighborhood. Matrix, immune state, stromal signals and blood supply can shape behavior without being changes in tumor DNA.',
  reading:[['NCI overview of tumors and their microenvironment','https://www.cancer.gov/about-cancer/understanding/what-is-cancer']],
  originalFigure:{src:'/assets/csir/unit04/original/tumor-microenvironment-biosins.webp',width:1536,height:1024,caption:'A conceptual tissue cutaway shows tumor cells in a neighborhood containing stromal and immune cells, extracellular matrix and a small vessel.'}
 }],
 E7:[{
  title:'Principles of cancer treatment: local and systemic approaches',
  headers:['Approach or idea','General principle','Exam distinction'],
  rows:[
   ['Surgery','Surgery removes a tissue or lesion in a defined location. It is a local approach.','Treatment of a visible lesion does not by itself mean that every distant or undetected cancer cell has been removed.'],
   ['Radiation therapy','Radiation can damage cells in a treated region. Its purpose and delivery depend on the context.','Radiation therapy and drug therapy differ in how they reach or affect tissue. Normal tissue can also be affected.'],
   ['Cytotoxic chemotherapy','Some systemic agents act on cellular processes such as division or DNA synthesis, with effects on both cancer and some normal cells.','Chemotherapy is not simply a synonym for every anticancer medicine.'],
   ['Radiation therapy','External-beam radiation is a familiar local treatment. Some other radiation approaches deliver radioactive material internally and do not fit the same simple local picture.','Do not equate all radiation with external-beam radiation. The delivery method matters.'],
   ['Targeted therapy','Targeted approaches focus on particular molecular features or processes relevant to a cancer.','Having a named target does not mean the effect is exclusive to tumor cells or that all patients respond.'],
   ['Immunotherapy','Some treatments modify or use immune responses to help recognize or act against cancer.','Immunotherapy is a category, not a single mechanism. It is different from directly removing a lesion.'],
   ['Response and resistance','Populations can differ in susceptibility, change over time or behave differently across tumor sites.','A response does not guarantee permanent disappearance. Resistance can arise through multiple mechanisms.'],
   ['Interpret endpoints independently','Tumor shrinkage, control of progression, symptoms and survival are related but distinct outcomes.','Choose the outcome the question measures. This table is for concept revision, not individual treatment choice.']
  ],
  takeaway:'Classify the approach and name its intended target or location. Keep local control, systemic response and long-term outcomes separate.',
  reading:[['National Cancer Institute: types of cancer treatment','https://www.cancer.gov/about-cancer/treatment/types']],
  originalFigure:{src:'/assets/csir/unit04/original/cancer-treatment-principles-biosins.webp',width:1536,height:1024,caption:'A conceptual contrast between local approaches and systemic approaches, with neutral icons. Radiation here means a local approach such as external-beam radiation. The categories are educational and do not recommend a treatment.'}
 }]
};
