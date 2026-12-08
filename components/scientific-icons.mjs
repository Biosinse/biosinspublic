// Original scientific line icons; consistent 24-unit grid, no external assets.
const shapes={
 alphabet:'<rect x="2" y="3" width="20" height="18" rx="3" fill="currentColor" fill-opacity=".12"/><path d="m5 15 4-8 4 8M6.5 12h5M14 9h4m-2-2v8m-2 0h4"/>',
 grammar:'<rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" fill-opacity=".1"/><path d="M7 7h10M7 11h7m-7 4h3m3 2 2 2 4-5"/>',
 punctuation:'<path d="M7 4h3v9H7zM14 4h3v9h-3zM7 15h3v3H7zM14 15h3v3h-3z" fill="currentColor" fill-opacity=".2"/><path d="m17 18-2 3"/>',
 language:'<path d="M3 4h12v11H9l-4 4v-4H3zM16 9h5v11h-3l-4 2v-5" fill="currentColor" fill-opacity=".12"/><path d="M6 7h6m-3 0v5m-2 0h4"/>',
 history:'<path d="M3 8 12 3l9 5M3 10h18M5 12v7m5-7v7m4-7v7m5-7v7M3 21h18" fill="currentColor" fill-opacity=".1"/>',

 practice:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="m12 12 9-9m-5 0h5v5"/>',
 certificate:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M7 7h10M7 11h5m2 4v7l3-2 3 2v-7"/><circle cx="17" cy="15" r="3" fill="currentColor" fill-opacity=".12"/>',

stethoscope:'<path d="M5 3v6a5 5 0 0 0 10 0V3M3 3h4m6 0h4M10 14v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11.5" r="2.5" fill="currentColor" fill-opacity=".18"/>',
telescope:'<path d="m3 9 13-6 3 5-13 6z" fill="currentColor" fill-opacity=".12"/><path d="m16 3 3-1 3 5-3 1M11 12v4m0 0-6 6m6-6 6 6M11 16v6"/>',
plasmid:'<path d="M18 5a8.5 8.5 0 1 0 2.5 7.5"/><path d="M15 3h6v6m0-6-6 6"/><circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity=".15"/><path d="m9 12 2 2 4-4"/>',
chalkboard:'<rect x="3" y="3" width="18" height="14" rx="2" fill="currentColor" fill-opacity=".09"/><path d="M8 21h8m-4-4v4M6 12l3-4 3 3 5-5m-1 7h2"/>',
clipboard:'<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1" fill="currentColor" fill-opacity=".18"/><path d="m8 12 2 2 4-4m-6 8h8"/>',
mortar:'<path d="M3 12h18c0 5-4 8-9 8s-9-3-9-8Z" fill="currentColor" fill-opacity=".12"/><path d="M8 22h8M11 12l6-9a2 2 0 0 1 3 2l-5 7M4 12h16"/>',
lectern:'<path d="m3 8 9-4 9 4-9 4z" fill="currentColor" fill-opacity=".14"/><path d="M7 10v7h10v-7M12 17v5m-5 0h10M16 5l2-3"/>',
membrane:'<g fill="currentColor" fill-opacity=".14"><circle cx="4" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="20" cy="19" r="2"/></g><path d="m3 7 1 4m1-4 1 4m5-4 1 4m1-4 1 4m5-4 1 4m1-4 1 4M3 17l1-4m1 4 1-4m5 4 1-4m1 4 1-4m5 4 1-4m1 4 1-4"/>',
mitochondrion:'<ellipse cx="12" cy="12" rx="10" ry="6.5" transform="rotate(-30 12 12)" fill="currentColor" fill-opacity=".10"/><path d="M4 14c3-7 5 5 8-2s5 2 8-4"/>',
antibody:'<path d="m4 3 6 8v10h4V11l6-8-3-2-5 7-5-7z" fill="currentColor" fill-opacity=".12"/><path d="M7 5 5 7m12-2 2 2M10 16h4"/>',
brain:'<path d="M12 6C9 1 4 3 5 7c-4 1-4 7 0 8-1 5 5 7 7 3 2 4 8 2 7-3 4-1 4-7 0-8 1-4-4-6-7-1Z" fill="currentColor" fill-opacity=".10"/><path d="M12 6v12M5 7l3 2m-3 6 3-2m11-6-3 2m3 6-3-2"/>',
enzyme:'<path d="M3 7c0-4 5-5 9-2l-4 5 5 3 4-4c6 5 3 12-5 12C6 21 2 15 3 7Z" fill="currentColor" fill-opacity=".13"/><path d="m15 2 5 2-2 5-5-2z"/><path d="M14 7l-1 2"/>',
root:'<path d="M12 3v8m0-4C7 7 5 5 5 2c4 0 7 2 7 5Zm0 1c5 0 7-2 7-5-4 0-7 2-7 5ZM3 11h18M12 11v11m0-7-5 5m5-4 5 4m-9-5-4 1m11-2 4 2"/>',
bone:'<path d="M6 4a3 3 0 1 0-2 5l11 11a3 3 0 1 0 5-2 3 3 0 1 0-2-5L7 2a3 3 0 0 0-1 2Z" fill="currentColor" fill-opacity=".12"/>',
blood:'<path d="M12 2c-3 5-8 10-8 14a8 8 0 0 0 16 0c0-4-5-9-8-14Z" fill="currentColor" fill-opacity=".14"/><ellipse cx="12" cy="16" rx="4" ry="2.5"/><path d="M10 16h4"/>',
chart:'<path d="M3 3v18h18M7 17v-4m4 4V9m4 8V6m4 11V3" stroke-width="2"/><path d="m7 8 4-3 4 1 4-4" opacity=".5"/>',
tissue:'<g fill="currentColor" fill-opacity=".11"><rect x="2" y="2" width="9" height="9" rx="3"/><rect x="13" y="2" width="9" height="9" rx="3"/><rect x="2" y="13" width="9" height="9" rx="3"/><rect x="13" y="13" width="9" height="9" rx="3"/></g><path d="M6.5 6.5h.01m11 0h.01m-11 11h.01m11 0h.01" stroke-width="3"/>',
sequences:'<path d="M3 5h18M3 12h18M3 19h18"/><g fill="currentColor" fill-opacity=".2"><rect x="4" y="3" width="4" height="4" rx="1"/><rect x="11" y="10" width="4" height="4" rx="1"/><rect x="17" y="17" width="4" height="4" rx="1"/></g>',
battery:'<rect x="4" y="5" width="16" height="15" rx="2" fill="currentColor" fill-opacity=".1"/><path d="M9 2v3m6-3v3m-7 7h4m-2-2v4m5-2h3"/>',
textile:'<path d="M4 3v18M9 3v18M14 3v18M19 3v18M2 6h20M2 12h20M2 18h20"/><path d="M4 6h5m5 6h5M4 18h5" stroke-width="3"/>',
factory:'<path d="M3 21V11l6 3V9l6 3V3h4l2 18z" fill="currentColor" fill-opacity=".10"/><path d="M6 18h2m4 0h2m4 0h1"/>',
lung:'<path d="M11 3v7l-3-4c-4 0-6 7-6 11s6 5 9 1V10m2-7v7l3-4c4 0 6 7 6 11s-6 5-9 1V10" fill="currentColor" fill-opacity=".12"/>',
pollution:'<path d="M3 21V11h5V7h4v14M2 21h20M16 21v-9h4v9M6 4c0-3 4-3 4 0m5 3c0-3 4-3 4 0" fill="currentColor" fill-opacity=".08"/>',
hand:'<path d="M5 12V7a1.5 1.5 0 0 1 3 0v4-7a1.5 1.5 0 0 1 3 0v7-8a1.5 1.5 0 0 1 3 0v8-5a1.5 1.5 0 0 1 3 0v8l2-3a2 2 0 0 1 3 2l-5 7H8z" fill="currentColor" fill-opacity=".1"/>',
crop:'<path d="M12 22V3M12 7C7 7 5 4 6 2c4 0 6 2 6 5Zm0 5c5 0 7-3 6-5-4 0-6 2-6 5Zm0 5c-5 0-7-3-6-5 4 0 6 2 6 5ZM3 22h18"/>',
 flower:'<circle cx="12" cy="9" r="2"/><path d="M12 7c-4-7-9 0-4 3-6 4 0 8 4 2 4 6 10 2 4-2 5-3 0-10-4-3ZM12 12v10m0-4-5-3m5 5 5-3"/>',
 petri:'<ellipse cx="12" cy="9" rx="10" ry="6" fill="currentColor" fill-opacity=".11"/><path d="M2 9v5c0 8 20 8 20 0V9"/><g fill="currentColor" fill-opacity=".3"><circle cx="7" cy="8" r="1.3"/><circle cx="12" cy="11" r="1.5"/><circle cx="16" cy="7" r="1"/><circle cx="18" cy="11" r=".7"/></g>',
 fingerprint:'<path d="M4 11a8 8 0 0 1 16 0v3M7 15v-4a5 5 0 0 1 10 0v5m-7 4v-9a2 2 0 0 1 4 0v9M4 15v3m3 0v3m10-2 2-2"/>',
 tube:'<path d="M7 3h10M9 3v14a3 3 0 0 0 6 0V3M9 11h6M10 7h2m-2 7h2"/>',
 nanoparticle:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v10"/>',
 poultry:'<path d="M4 15c-2-5 1-8 5-6 0-4 4-6 7-4 2 1 2 3 1 4l5 2-5 2c0 5-6 8-10 5l-3-3ZM8 19v3m5-3v3M15 8h.01"/>',
 foodtech:'<rect x="3" y="5" width="18" height="16" rx="2" fill="currentColor" fill-opacity=".10"/><path d="M3 9h18M7 5V2m10 3V2"/><circle cx="12" cy="15" r="4"/><path d="m9 15 2 2 4-4"/>',
 plantlab:'<path d="M4 2h16M7 2v15a5 5 0 0 0 10 0V2M7 13h10M12 13V6m0 3C8 9 9 5 12 6m0 4c4 0 4-4 0-3"/>',
 circuit:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v5m6-5v5M9 17v5m6-5v5M2 9h5m-5 6h5m10-6h5m-5 6h5m-11-3h2"/>',
 cross:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 7h4v3h3v4h-3v3h-4v-3H7v-4h3z"/>',
 chromosome:'<path d="M7 3c-5 0-4 5 1 9-5 4-6 9-1 9 2 0 4-4 5-6 1 2 3 6 5 6 5 0 4-5-1-9 5-4 6-9 1-9-2 0-4 4-5 6-1-2-3-6-5-6Z"/>',
 house:'<path d="m2 10 10-8 10 8M5 9v12h14V9M9 21v-7h6v7M8 10h2m4 0h2"/>',
 chem:'<path d="M12 3 4 8v8l8 5 8-5V8zM7 9l5-3m5 4v5m-5 3-5-3"/>',
 climate:'<path d="M3 16h15a4 4 0 0 0 0-8 6 6 0 0 0-11-2 5 5 0 0 0-4 10ZM5 20h11M19 20h2"/>',
 vet:'<path d="M12 21 4 13C-2 6 7 1 12 8c5-7 14-2 8 5zM12 9v7m-3-3h6"/>',

 plant:'<path d="M12 21V9M12 15C5 15 2 10 3 4c5 0 9 3 9 8M12 11c0-5 4-8 9-8 1 5-2 11-9 11" fill="currentColor" fill-opacity=".13"/><path d="m6 7 6 6m6-7-6 5M5 21h14"/>',
 animal:'<path d="M7 15c1-2 3-4 5-4s4 2 5 4c4 5-1 7-5 5-4 2-9 0-5-5Z" fill="currentColor" fill-opacity=".16"/><g fill="currentColor" fill-opacity=".16"><ellipse cx="5" cy="9" rx="2" ry="3" transform="rotate(-25 5 9)"/><ellipse cx="10" cy="5" rx="2" ry="3"/><ellipse cx="15" cy="5" rx="2" ry="3"/><ellipse cx="20" cy="9" rx="2" ry="3" transform="rotate(25 20 9)"/></g>',
 microbe:'<rect x="6" y="3" width="12" height="18" rx="6" transform="rotate(35 12 12)" fill="currentColor" fill-opacity=".13"/><path d="m7 5-2-2m12 16 2 2M3 13l-2 1m20-3 2-1M9 9h.01m6 6h.01M11 14h.01m3-4h.01"/><path d="M10 10c3-3 5 3 2 4" opacity=".7"/>',
 molecule:'<path d="m12 5 6 4v7l-6 4-6-4V9z" fill="currentColor" fill-opacity=".10"/><path d="M12 5V2m6 7 3-2M6 16l-3 2"/><g fill="currentColor" fill-opacity=".28"><circle cx="12" cy="2" r="1.5"/><circle cx="21" cy="7" r="1.5"/><circle cx="3" cy="18" r="1.5"/></g>',
 microscope:'<path d="M9 3h5v4H9zM10 7v5h4V7M8 12h8M15 5c5 2 6 8 2 12-2 2-5 3-8 2M5 21h15M7 21v-4h5"/>',
 genome:'<path d="M6 2c0 9 12 11 12 20M18 2c0 9-12 11-12 20" stroke-width="2"/><path d="M7 5h10M9 9h6M9 15h6M7 19h10" stroke-opacity=".65"/>',
 data:'<rect x="2" y="3" width="20" height="15" rx="2" fill="currentColor" fill-opacity=".09"/><path d="M6 6c0 3 5 5 5 8M11 6c0 3-5 5-5 8M7 8h3m-3 4h3M14 7h5m-5 3h3m-3 3h5M8 22h8m-4-4v4"/>',
 ecology:'<circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity=".08"/><path d="m5 5 4 1 1 3-3 3 1 4-3 1m8-14 2 5 4 1 2 4M13 20l-1-4 4-3 3 2"/><path d="M13 19c-2-5 1-7 7-7 0 5-2 8-7 7Z" fill="currentColor" fill-opacity=".24"/>',
 food:'<path d="M12 8c-6-5-11 1-8 8 2 6 5 6 8 4 3 2 6 2 8-4 3-7-2-13-8-8ZM12 8V3m0 3c2-4 5-4 7-3-1 3-4 4-7 3Z"/>',
 medicine:'<path d="M8 4a5 5 0 0 1 7 0l5 5a5 5 0 0 1-7 7l-5-5a5 5 0 0 1 0-7ZM10 13l7-7"/><path d="M3 17h6m-3-3v6"/>',
 pulse:'<path d="M12 21 4 13C-2 6 7 1 12 8c5-7 14-2 8 5z" fill="currentColor" fill-opacity=".11"/><path d="M3 12h5l2-4 3 8 2-4h6"/>',
 farm:'<path d="M3 21h18M3 17c5-5 13-5 18 0M3 12c5-5 13-5 18 0M12 10V3M12 7c-4 0-6-2-6-5 4 0 6 2 6 5Zm0 1c4 0 6-2 6-5-4 0-6 2-6 5Z"/>',
 soil:'<path d="M2 7h20M2 12c5-3 7 3 12 0s6-2 8-1M2 18c5-3 7 3 12 0s6-2 8-1M6 3h.01M15 4h.01"/>',
 tree:'<path d="M12 22v-6M7 18h10M12 2 5 10h3l-5 6h18l-5-6h3Z"/>',
 person:'<circle cx="12" cy="4.5" r="2.5"/><path d="m3 10 9-2 9 2M12 8v7m0 0-5 7m5-7 5 7"/>',
 cell:'<ellipse cx="12" cy="12" rx="10" ry="8" transform="rotate(-20 12 12)" fill="currentColor" fill-opacity=".08"/><ellipse cx="12" cy="12" rx="3.5" ry="4" fill="currentColor" fill-opacity=".22"/><path d="M5 10h.01M17 14h.01M9 6h.01M7 15c2-2 4-2 4 0m5-7 3 1"/>',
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
export const exams={"neet-ug":"stethoscope","cuet":"cap","iiser-iat":"physics","nest":"telescope","gate-xl":"cell","gate-bt":"genome","gate-ey":"evolution","gate-bm":"circuit","gate-es":"ecology","iit-jam":"flask","gat-b":"engineering","csir-net":"microscope","dbt-bet":"plasmid","jgeebils":"search","icar-aieea-pg":"farm","icar-aice":"crop","ugc-net-biosciences":"chalkboard","dhr-bret":"shield","aiims-msc":"cross","kcet":"clipboard","kset":"certificate","icar-ug":"plant","asrb":"soil","gpat":"medicine","niper-jee":"mortar","set-slet":"award","upessc":"lectern"};
const rules=[
 ['membrane',/membrane/],['mitochondrion',/mitochondri|bioenergetic|oxidative phosphorylation/],['antibody',/immun|antibod/],['brain',/neuro|nervous|behavio[u]?r/],['enzyme',/enzyme|metabolism|metabolic/],
 ['blood',/haematology|hematology|blood/],['bone',/biomechan|skelet|bone/],['tissue',/histopathology|histology|tissues/],['sequences',/sequence alignment/],['battery',/electrochemistry/],['textile',/textiles/],['factory',/bioprocess|industrial biotechnolog|industrial microbiolog/],['lung',/respiration|respiratory/],['pollution',/pollution/],['fingerprint',/forensic|crime scene/],['flower',/horticultur|flowering plant/],['root',/plant anatomy|plant physiology|structural organisation in plants/],['plantlab',/plant biotechnology/],['poultry',/poultry/],['foodtech',/food processing|food engineering|food quality/],['chart',/biostatistics|quantitative reasoning|experimental reasoning/],['climate',/climate/],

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
const unitOverrides={"diversity in living organisms":"evolution","structural organisation":"tissue","cell structure and function":"cell","biology and human welfare":"hand","biomolecules and metabolism":"enzyme","cell and molecular biology":"cell","genetics and evolution":"evolution","genetics and breeding":"chromosome","genetics and plant breeding":"chromosome","plant diversity":"plant","plant reproduction and development":"flower","sexual reproduction in flowering plants":"flower","animal diversity":"animal","ecology and behaviour":"ecology","immunology and parasitology":"antibody","microbial genetics":"plasmid","medical and environmental microbiology":"microbe","genomics and proteomics":"sequences","structural bioinformatics":"molecule","phylogenetics":"evolution","recombinant dna technology":"plasmid","plant and animal biotechnology":"genome","environmental chemistry":"chem","environmental assessment":"chart","climate and earth systems":"climate","biodiversity and conservation":"ecology","soil science":"soil","soil physics":"soil","soil chemistry":"soil","soil biology":"soil","soil fertility":"root","soil and water conservation":"water","plant pathology":"shield","plant pathogens":"shield","plant immunity":"antibody","structural organisation in animals":"tissue","human reproduction and reproductive health":"development","human health and disease":"shield","human evolution":"evolution","human genetics":"chromosome","culture and society":"person","social and cultural anthropology":"person","resource management":"chart","extension education":"chalkboard","food chemistry":"chem","food microbiology":"petri","forensic biology":"fingerprint","forensic chemistry":"fingerprint","dna analysis":"sequences","toxicology":"medicine","clinical biochemistry":"enzyme","medical microbiology":"petri","histopathology":"tissue","pharmacognosy":"plantlab","pharmaceutical chemistry":"chem","pharmaceutical analysis":"tube","plant production":"crop","animal nutrition":"food","breeding":"chromosome","animal health":"vet","physiology":"pulse","medical physiology":"pulse","atomic structure":"physics","bonding":"molecule","equilibrium":"chem","reaction kinetics":"chart","organic chemistry":"chem","engineering mathematics":"math","general biology":"cell","genetics, cellular and molecular biology":"genome","fundamentals of biological engineering":"engineering","bioprocess engineering and process biotechnology":"factory","plant, animal and microbial biotechnology":"genome","recombinant dna technology and other tools":"plasmid","mathematics and quantitative ecology":"chart","behaviour":"brain","biomaterials":"molecule","biomedical instrumentation":"circuit","signals and systems":"signal","medical imaging":"circuit","school-level physics, chemistry, mathematics and biology":"physics","structure and function of biomolecules":"molecule","cellular organization":"cell","cellular organisation":"cell","fundamental processes":"genome","fundamental processes and techniques":"genome","cell communication and cell signalling":"signal","system physiology – plant":"root","system physiology – animal":"pulse","inheritance biology":"chromosome","genetics and inheritance biology":"chromosome","evolution and diversity of life forms":"evolution","ecology and behavioural biology":"ecology","biochemical engineering and industrial biotechnology":"factory","advances in biotechnology":"plasmid","biological concepts":"cell","experimental reasoning":"chart","chemistry and physics foundations":"physics","ecology and adaptation":"ecology","molecules and their interaction relevant to biology":"molecule","animal systematics, invertebrates and vertebrates":"animal","evolution and behaviour":"evolution","biology":"cell","mathematics":"math","physics":"physics","chemistry":"chem","conservation":"ecology","agronomy":"crop","agricultural biotechnology":"plantlab"};
export function scientificSymbol(label,fallback='microscope'){const key=label.toLowerCase();return unitOverrides[key]||rules.find(([,pattern])=>pattern.test(key))?.[0]||fallback;}
export function unitSymbol(title,paper){return scientificSymbol(title,paperSymbol(paper.slug,paper.name));}
export function examSymbol(slug){return exams[slug]||'cap';}
export const papers={"paper-1":"chalkboard","botany":"plant","zoology":"animal","biology":"cell","ug-biology":"cell","ug-agriculture":"farm","ug-environment":"climate","ug-anthropology":"person","ug-home-science":"house","pg-applied-microbiology":"petri","pg-biochemistry":"molecule","pg-bioinformatics":"data","pg-botany":"plant","pg-environmental-science":"ecology","pg-food-science":"foodtech","pg-forensic-science":"fingerprint","pg-horticulture":"flower","pg-life-sciences":"genome","pg-medical-laboratory":"tube","pg-integrative-biosciences":"nanoparticle","pg-pharmacy":"medicine","pg-plant-biotechnology":"plantlab","pg-zoology":"animal","pg-agricultural-science":"crop","pg-agroforestry":"tree","pg-soil-science":"soil","pg-animal-science":"poultry","chemistry":"chem","biochemistry":"molecule","microbiology":"microbe","food-technology":"foodtech","biotechnology":"genome","ecology-evolution":"evolution","biomedical":"circuit","environment":"ecology","life-sciences":"cell","agriculture":"farm","animal":"vet","agricultural-sciences":"farm","animal-sciences":"animal","environmental-sciences":"ecology","anthropology":"person","home-science":"house","biomedical-research":"cross","physiology":"pulse","agricultural-biotechnology":"plantlab","plant-breeding":"chromosome","agricultural-microbiology":"petri","plant-pathology":"shield","pharmacy":"medicine","masters":"medicine"};
export function paperSymbol(slug,name){return papers[slug]||scientificSymbol(slug.replace(/-/g,' ')+' '+name.replace(/^CUET (UG|PG) · /,''));}
const hues={alphabet:'amber',grammar:'green',punctuation:'violet',language:'teal',history:'amber',practice:'violet',certificate:'green',stethoscope:'rose',telescope:'blue',plasmid:'violet',chalkboard:'green',clipboard:'blue',mortar:'rose',lectern:'green',membrane:'teal',mitochondrion:'rose',antibody:'rose',brain:'violet',enzyme:'violet',root:'green',bone:'amber',blood:'rose',chart:'blue',tissue:'teal',sequences:'blue',battery:'blue',textile:'amber',factory:'blue',lung:'rose',pollution:'teal',hand:'amber',crop:'green',flower:'green',petri:'teal',fingerprint:'blue',tube:'rose',nanoparticle:'blue',poultry:'amber',foodtech:'amber',plantlab:'green',circuit:'blue',cross:'rose',chromosome:'violet',house:'amber',chem:'violet',climate:'teal',vet:'rose',plant:'green',farm:'green',tree:'green',ecology:'teal',water:'teal',animal:'amber',insect:'amber',food:'amber',soil:'amber',genome:'violet',molecule:'violet',development:'violet',evolution:'violet',cell:'teal',microbe:'teal',virus:'teal',medicine:'rose',pulse:'rose',person:'rose',shield:'rose',data:'blue',math:'blue',physics:'blue',engineering:'blue',signal:'blue',microscope:'teal',search:'blue',cap:'green',award:'amber',book:'green',spark:'amber',paper:'blue',calendar:'blue',flask:'violet'};
export function scientificIcon(symbol){const name=Object.hasOwn(shapes,symbol)?symbol:'microscope';return '<span class="directory-icon science-icon tone-'+(hues[name]||'green')+'" data-science-icon="'+name+'" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[name]+'</svg></span>';}

// Original card artwork: muted flat-isometric compositions, drawn from the subject icon vocabulary.
const artColors={green:['#426d50','#a9c59b','#e1edda'],teal:['#326b66','#8bc0b3','#dceee8'],amber:['#92713c','#dab97d','#f3e7ce'],violet:['#705b94','#b5a2d4','#ece5f6'],blue:['#456d99','#a4bfdb','#e1ebf7'],rose:['#9b5a63','#d9a4a8','#f6e4e4']};
// Academic level cards use intentional stage-specific icons rather than generic title matches.
const academicLevelSymbols=Object.freeze({
 '/academics/life-and-nature/':'plant',
 '/academics/foundation/':'molecule',
 '/academics/school/':'microscope',
 '/academics/senior-secondary/':'book',
 '/academics/undergraduate/':'cap',
 '/academics/postgraduate/':'certificate',
 '/academics/advanced/':'flask'
});
export function cardSymbol(title,href=''){
 if(Object.hasOwn(academicLevelSymbols,href))return academicLevelSymbols[href];
 const s=(title+' '+href).toLowerCase().replace(/&amp;/g,'&');
 const rules=[[/quick revision|revision table|comparison|summary/,'spark'],[/previous.year|past paper|paper archive|year.wise|\b20\d\d\b/,'paper'],[/practice|mock test|test your|aptitude|reasoning/,'practice'],[/alphabet|spelling|ವರ್ಣಮಾಲೆ/,'alphabet'],[/punctuation|virama/,'punctuation'],[/grammar|sandhi|samasa|gender|noun|verb|case|tense|sentence|pronoun/,'grammar'],[/kannada|ಕನ್ನಡ|language|english|vocabulary|synonym|antonym/,'language'],[/computer|information technology|digital|ict/,'circuit'],[/bank|finance|econom|account|insurance/,'chart'],[/railway|engineering|technical|psu/,'engineering'],[/government|recruit|civil service|upsc|ssc|kpsc|state|judiciary|polity|constitution|defence/,'certificate'],[/history|constitution|polity/,'history'],[/geography|general knowledge|static gk|current affairs/,'ecology'],[/teaching|teacher|education|assistant professor/,'chalkboard'],[/entrance|admission|undergraduate|postgraduate|eligibility|school|university/,'cap'],[/schedule|calendar/,'calendar'],[/study|notes|learn/,'book']];
 const titleOnly=title.toLowerCase();
 const general=rules.find(([r])=>r.test(titleOnly));
 return general?.[1]||scientificSymbol(titleOnly,scientificSymbol(s,'book'));
}
export function cardIllustration(symbol){
 const name=Object.hasOwn(shapes,symbol)?symbol:'book',tone=hues[name]||'green',[ink,mid,pale]=artColors[tone]||artColors.green;
 const props=/^(book|paper|certificate|clipboard|calendar|cap|award|chalkboard|practice|spark|math|chart|data)$/.test(name);
 const scene=props?'<path d="M13 48 49 39 85 50 49 62Z" fill="'+mid+'" opacity=".45"/><path d="M18 47 49 40 78 48 47 56Z" fill="'+pale+'" stroke="'+ink+'" stroke-opacity=".4"/><path d="m18 47 1 6 28 9 31-8v-6l-31 8Z" fill="'+mid+'" stroke="'+ink+'" stroke-opacity=".35"/><path d="m24 50 22 7 27-7" stroke="white" stroke-opacity=".7"/>':'<ellipse cx="51" cy="56" rx="34" ry="11" fill="'+mid+'" opacity=".30"/><path d="M22 50 50 38 82 49 52 62Z" fill="'+pale+'" stroke="'+ink+'" stroke-opacity=".25"/><path d="m22 50 1 7 29 12 29-12 1-8-30 13Z" fill="'+mid+'" opacity=".80"/>';
 return '<span class="card-illustration card-illustration-'+tone+'" data-card-art="'+name+'" aria-hidden="true"><svg viewBox="0 0 108 76" width="108" height="76" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="52" cy="35" r="29" fill="'+pale+'" opacity=".70"/><ellipse cx="52" cy="68" rx="32" ry="4" fill="'+ink+'" opacity=".13"/>'+scene+'<g transform="translate(31 7) scale(1.86)" color="'+ink+'" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">'+shapes[name]+'</g><circle cx="90" cy="21" r="4" fill="'+mid+'"/><path d="M15 17h8m-4-4v8" stroke="'+ink+'" opacity=".55" stroke-width="1.4" stroke-linecap="round"/><circle cx="91" cy="42" r="2" fill="'+ink+'" opacity=".42"/></svg></span>';
}
