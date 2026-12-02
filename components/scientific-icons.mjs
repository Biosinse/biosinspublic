// Original scientific line icons; consistent 24-unit grid, no external assets.
const shapes={
 flower:'<circle cx="12" cy="9" r="2"/><path d="M12 7c-4-7-9 0-4 3-6 4 0 8 4 2 4 6 10 2 4-2 5-3 0-10-4-3ZM12 12v10m0-4-5-3m5 5 5-3"/>',
 petri:'<ellipse cx="12" cy="10" rx="10" ry="6"/><path d="M2 10v4c0 8 20 8 20 0v-4M6 9h.01m4 3h.01m5-4h.01m3 4h.01"/>',
 fingerprint:'<path d="M4 11a8 8 0 0 1 16 0v3M7 15v-4a5 5 0 0 1 10 0v5m-7 4v-9a2 2 0 0 1 4 0v9M4 15v3m3 0v3m10-2 2-2"/>',
 tube:'<path d="M7 3h10M9 3v14a3 3 0 0 0 6 0V3M9 11h6M10 7h2m-2 7h2"/>',
 nanoparticle:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v10"/>',
 poultry:'<path d="M4 15c-2-5 1-8 5-6 0-4 4-6 7-4 2 1 2 3 1 4l5 2-5 2c0 5-6 8-10 5l-3-3ZM8 19v3m5-3v3M15 8h.01"/>',
 foodtech:'<path d="M3 4h18v5H3zM5 9v11h14V9M8 15h8M12 12v6M7 2v2m10-2v2"/>',
 plantlab:'<path d="M4 2h16M7 2v15a5 5 0 0 0 10 0V2M7 13h10M12 13V6m0 3C8 9 9 5 12 6m0 4c4 0 4-4 0-3"/>',
 circuit:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v5m6-5v5M9 17v5m6-5v5M2 9h5m-5 6h5m10-6h5m-5 6h5m-11-3h2"/>',
 cross:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 7h4v3h3v4h-3v3h-4v-3H7v-4h3z"/>',
 chromosome:'<path d="M7 3c-5 0-4 5 1 9-5 4-6 9-1 9 2 0 4-4 5-6 1 2 3 6 5 6 5 0 4-5-1-9 5-4 6-9 1-9-2 0-4 4-5 6-1-2-3-6-5-6Z"/>',
 house:'<path d="m2 10 10-8 10 8M5 9v12h14V9M9 21v-7h6v7M8 10h2m4 0h2"/>',
 chem:'<path d="M12 3 4 8v8l8 5 8-5V8zM7 9l5-3m5 4v5m-5 3-5-3"/>',
 climate:'<path d="M3 16h15a4 4 0 0 0 0-8 6 6 0 0 0-11-2 5 5 0 0 0-4 10ZM5 20h11M19 20h2"/>',
 vet:'<path d="M12 21 4 13C-2 6 7 1 12 8c5-7 14-2 8 5zM12 9v7m-3-3h6"/>',

 plant:'<path d="M12 22V10M12 15C4 15 2 9 3 4c5 0 9 3 9 8M12 11c0-5 4-8 9-8 1 5-2 11-9 11M5 21h14"/>',
 animal:'<path d="M7 15c1-2 3-4 5-4s4 2 5 4c4 5-1 7-5 5-4 2-9 0-5-5Z"/><ellipse cx="5" cy="9" rx="2" ry="3" transform="rotate(-25 5 9)"/><ellipse cx="10" cy="5" rx="2" ry="3"/><ellipse cx="15" cy="5" rx="2" ry="3"/><ellipse cx="20" cy="9" rx="2" ry="3" transform="rotate(25 20 9)"/>',
 microbe:'<rect x="5" y="3" width="14" height="18" rx="7" transform="rotate(35 12 12)"/><path d="m6 5-2-2m14 16 2 2M3 13l-2 1m20-3 2-1M9 9h.01m6 6h.01M11 14h.01m3-4h.01"/>',
 molecule:'<path d="m12 5 6 4v7l-6 4-6-4V9zM12 5V2m6 7 3-2M6 16l-3 2"/><circle cx="12" cy="2" r="1"/><circle cx="21" cy="7" r="1"/><circle cx="3" cy="18" r="1"/>',
 microscope:'<path d="M9 3h5v4H9zM10 7v5h4V7M8 12h8M15 5c5 2 6 8 2 12-2 2-5 3-8 2M5 21h15M7 21v-4h5"/>',
 genome:'<path d="M6 2c0 9 12 11 12 20M18 2c0 9-12 11-12 20M7 5h10M9 9h6M9 15h6M7 19h10"/>',
 data:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M7 7h2m3 0h5M7 11h5m3 0h2M9 21h6m-3-4v4"/>',
 ecology:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-4 4-4 14 0 18M12 3c4 4 4 14 0 18M6 6l3 3 3-1 2 3-1 4 4 2"/>',
 food:'<path d="M12 8c-6-5-11 1-8 8 2 6 5 6 8 4 3 2 6 2 8-4 3-7-2-13-8-8ZM12 8V3m0 3c2-4 5-4 7-3-1 3-4 4-7 3Z"/>',
 medicine:'<path d="M8 4a5 5 0 0 1 7 0l5 5a5 5 0 0 1-7 7l-5-5a5 5 0 0 1 0-7ZM10 13l7-7"/><path d="M3 17h6m-3-3v6"/>',
 pulse:'<path d="M12 21 4 13C-2 6 7 1 12 8c5-7 14-2 8 5z"/><path d="M3 12h5l2-4 3 8 2-4h6"/>',
 farm:'<path d="M3 21h18M3 17c5-5 13-5 18 0M3 12c5-5 13-5 18 0M12 10V3M12 7c-4 0-6-2-6-5 4 0 6 2 6 5Zm0 1c4 0 6-2 6-5-4 0-6 2-6 5Z"/>',
 soil:'<path d="M2 7h20M2 12c5-3 7 3 12 0s6-2 8-1M2 18c5-3 7 3 12 0s6-2 8-1M6 3h.01M15 4h.01"/>',
 tree:'<path d="M12 22v-6M7 18h10M12 2 5 10h3l-5 6h18l-5-6h3Z"/>',
 person:'<circle cx="12" cy="4.5" r="2.5"/><path d="m3 10 9-2 9 2M12 8v7m0 0-5 7m5-7 5 7"/>',
 cell:'<ellipse cx="12" cy="12" rx="10" ry="8" transform="rotate(-20 12 12)"/><ellipse cx="12" cy="12" rx="3.5" ry="4"/><path d="M5 10h.01M17 14h.01M9 6h.01"/>',
 virus:'<circle cx="12" cy="12" r="5"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3.5 3.5m7 7L19 19M19 5l-3.5 3.5m-7 7L5 19"/><circle cx="12" cy="12" r="1"/>',
 shield:'<path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6zM8 12l3 3 5-6"/>',
 development:'<circle cx="5" cy="12" r="3"/><path d="M8 12h3m4-4 3-3m-3 11 3 3"/><circle cx="14" cy="9" r="2.5"/><circle cx="14" cy="15" r="2.5"/><circle cx="20" cy="3" r="2"/><circle cx="20" cy="21" r="2"/>',
 evolution:'<path d="M4 22V3m0 15 5-5V5m-5 10 12-8V2m-7 11 8 4v4m-1-14 5 4v5"/><circle cx="9" cy="4" r="1"/><circle cx="16" cy="2" r="1"/>',
 math:'<path d="M4 5h7M7.5 2v6m7 0 6-6M4 15h7m-7 4h7m4-4 5 5m0-5-5 5"/>',
 physics:'<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1"/>',
 engineering:'<path d="M8 3h8v4l3 3v7l-3 3H8l-3-3v-7l3-3zM9 3v4m6-4v4M5 13h14M9 16h6m-3 4v2"/>',
 cap:'<path d="m2 9 10-5 10 5-10 5zM6 11v6c4 3 8 3 12 0v-6m4-2v8"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8m-6-5 1 1 3-3"/>',
 paper:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h8"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18m-14 4h2m4 0h2m-8 3h2"/>',
 book:'<path d="M12 6C9 4 6 4 3 5v15c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v15"/>',
 spark:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
 flask:'<path d="M9 2h6m-5 0v8l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V2M7 15h10"/>',
 search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M8 10h4m-2-2v4"/>',
 insect:'<ellipse cx="12" cy="14" rx="5" ry="7"/><path d="M9 7 6 3m9 4 3-4M12 7v14M7 10 3 7m4 7H2m5 4-4 3m14-11 4-3m-4 7h5m-5 4 4 3"/>',
 signal:'<path d="M3 20V4m0 16h18M5 14l4-5 4 6 4-9 4 2"/><circle cx="9" cy="9" r="1"/>',
 water:'<path d="M12 2c-2 4-8 9-8 14a8 8 0 0 0 16 0c0-5-6-10-8-14Z"/><path d="M8 16c0 2 1 3 3 3"/>'
};
const exams={'neet-ug':'pulse',cuet:'cap','iiser-iat':'physics',nest:'microscope','gate-xl':'cell','gate-bt':'genome','gate-ey':'evolution','gate-bm':'pulse','gate-es':'ecology','iit-jam':'flask','gat-b':'engineering','csir-net':'microscope','dbt-bet':'genome',jgeebils:'search','icar-aieea-pg':'farm','icar-aice':'plant','ugc-net-biosciences':'cap','dhr-bret':'shield','aiims-msc':'medicine',kcet:'plant','icar-ug':'farm',asrb:'soil',gpat:'medicine','niper-jee':'molecule','set-slet':'award',upessc:'cap'};
const rules=[
 ['data',/bio.?informatics|computational|database|sequence alignment|programming|biostatistics/],
 ['medicine',/pharmac|medicin|pharmacy|pharmaceutical|toxicology/],
 ['microbe',/microbi|microbe|bacteri/],['virus',/virology|virus/],['shield',/immun|disease|pathogen|parasit/],
 ['soil',/soil/],['tree',/forestr|agro.?forestry/],['insect',/entomology/],['farm',/agricultur|agronomy/],
 ['food',/food|nutrition|home science/],['search',/forensic|methods|techniques|research methodology/],
 ['pulse',/human physiology|animal physiology|biomedical|haematology|anatomy and physiology|health|medical laboratory/],
 ['person',/anthropolog|human evolution|human development|human reproduction/],
 ['development',/development|reproduction/],['evolution',/evolution|phylogen|systematics|diversity of life/],
 ['genome',/genetic|genom|chromatin|inheritance|dna|molecular biology|biotechnology|breeding/],
 ['signal',/signal|communication/],['cell',/cell|membrane|organi[sz]ation|fundamental processes/],['molecule',/biochem|biomolecule|metabolism|chemistry|chemical/],
 ['plant',/botany|plant|horticultur/],['animal',/zoology|animal|veterinary|poultry|vertebrate/],
 ['ecology',/ecolog|environment|conservation|biodiversity|climate/],
 ['math',/math|quantitative/],['physics',/physics|nano/],['engineering',/engineering|bioprocess|industrial/],
 ['water',/water/],['microscope',/biology|biological|life science|bioscience/]
];
export function scientificSymbol(label){return rules.find(([,pattern])=>pattern.test(label.toLowerCase()))?.[0]||'microscope';}
export function examSymbol(slug){return exams[slug]||'cap';}
export const papers={"botany":"plant","zoology":"animal","biology":"cell","ug-biology":"cell","ug-agriculture":"farm","ug-environment":"climate","ug-anthropology":"person","ug-home-science":"house","pg-applied-microbiology":"petri","pg-biochemistry":"molecule","pg-bioinformatics":"data","pg-botany":"plant","pg-environmental-science":"ecology","pg-food-science":"foodtech","pg-forensic-science":"fingerprint","pg-horticulture":"flower","pg-life-sciences":"genome","pg-medical-laboratory":"tube","pg-integrative-biosciences":"nanoparticle","pg-pharmacy":"medicine","pg-plant-biotechnology":"plantlab","pg-zoology":"animal","pg-agricultural-science":"farm","pg-agroforestry":"tree","pg-soil-science":"soil","pg-animal-science":"poultry","chemistry":"chem","biochemistry":"molecule","microbiology":"microbe","food-technology":"foodtech","biotechnology":"genome","ecology-evolution":"evolution","biomedical":"circuit","environment":"ecology","life-sciences":"cell","agriculture":"farm","animal":"vet","agricultural-sciences":"farm","animal-sciences":"animal","environmental-sciences":"ecology","anthropology":"person","home-science":"house","biomedical-research":"cross","physiology":"pulse","agricultural-biotechnology":"plantlab","plant-breeding":"chromosome","agricultural-microbiology":"petri","plant-pathology":"shield","pharmacy":"medicine","masters":"medicine"};
export function paperSymbol(slug,name){return papers[slug]||scientificSymbol(slug.replace(/-/g,' ')+' '+name.replace(/^CUET (UG|PG) · /,''));}
const hues={flower:'green',petri:'teal',fingerprint:'blue',tube:'rose',nanoparticle:'blue',poultry:'amber',foodtech:'amber',plantlab:'green',circuit:'blue',cross:'rose',chromosome:'violet',house:'amber',chem:'violet',climate:'teal',vet:'rose',plant:'green',farm:'green',tree:'green',ecology:'teal',water:'teal',animal:'amber',insect:'amber',food:'amber',soil:'amber',genome:'violet',molecule:'violet',development:'violet',evolution:'violet',cell:'teal',microbe:'teal',virus:'teal',medicine:'rose',pulse:'rose',person:'rose',shield:'rose',data:'blue',math:'blue',physics:'blue',engineering:'blue',signal:'blue',microscope:'teal',search:'blue',cap:'green',award:'amber',book:'green',spark:'amber',paper:'blue',calendar:'blue',flask:'violet'};
export function scientificIcon(symbol){const name=Object.hasOwn(shapes,symbol)?symbol:'microscope';return '<span class="directory-icon science-icon tone-'+(hues[name]||'green')+'" data-science-icon="'+name+'" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[name]+'</svg></span>';}
