import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {oneLinerRoot,oneLinerUnits,oneLinerCollections} from '../components/csir-one-liners.mjs';
test('CSIR one-liners have a direct unit reader and ten syllabus topic anchors',()=>{
 const pages=makePages(),map=new Map(pages.map(p=>[p.path,p]));
 assert.equal(oneLinerUnits.length,14);
 const root=map.get(oneLinerRoot),unit=map.get(oneLinerRoot+'unit-01/');
 assert.ok(root&&unit);
 assert.ok(root.content.includes('href="'+oneLinerRoot+'unit-01/"'));
 assert.ok(root.content.includes('Upcoming units'));
 assert.equal(oneLinerCollections[1].length,10);
 assert.equal(oneLinerCollections[1].reduce((n,s)=>n+s.items.length,0),924);
 for(const s of oneLinerCollections[1]){assert.ok(unit.content.includes('id="'+s.slug+'"'));assert.ok(unit.content.includes('href="#'+s.slug+'"'));assert.ok(s.items.every(([term,fact])=>term&&fact));}
 assert.equal((unit.content.match(/class="one-liner-topic"/g)||[]).length,10);
 assert.ok(unit.styles.includes('/css/csir-one-liners.css'));
 assert.ok(!unit.content.includes('Something’s cooking!'));
 assert.equal(map.size,pages.length);
});

test('Structured atomic reader preserves unique terms and remaining topic content',()=>{
 const sections=oneLinerCollections[1];
 const all=sections.flatMap(s=>s.items);
 assert.equal(new Set(all.map(([term])=>term.toLowerCase())).size,all.length);
 assert.equal(sections[0].items.length,657);
 assert.equal(sections[1].items.length,122);
 assert.ok(sections[0].items.some(([term])=>term==='Enantiotopic groups'));
 assert.ok(sections[1].items.some(([term])=>term==='Extinction coefficient estimate'));
});

test('Approved atomic structure has all 285 entries in fifteen sequential linked subtopics',()=>{
 const sections=oneLinerCollections[1],a=sections[0],groups=a.groups.slice(0,15);
 assert.equal(groups.length,15);
 assert.deepEqual(groups.map(g=>g.items.length),[20,14,16,20,20,18,13,24,26,15,10,15,29,33,12]);
 assert.equal(groups.flatMap(g=>g.items).length,285);
 assert.equal(a.items[0][0],'Matter');
 assert.equal(groups[14].items.at(-1)[0],'Calvin–Benson cycle and carbon tracing');
 assert.ok(a.items.find(([term])=>term==='Chirality')[1].startsWith('Chirality is'));
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 for(const g of a.groups){assert.ok(unit.content.includes('id="atoms-'+g.slug+'"'));assert.ok(unit.content.includes('href="#atoms-'+g.slug+'"'));}
});

test('One-liner reader has a single sidebar, independent definitions, and no repeated indexes',()=>{
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 assert.equal((unit.content.match(/class="one-liner-sidebar"/g)||[]).length,1);
 assert.ok(!unit.content.includes('one-liner-subindex'));
 assert.ok(!unit.content.includes('Back to section A topics'));
 assert.equal((unit.content.match(/class="one-liner-definition"/g)||[]).length,924);
 assert.ok(unit.content.includes('<dt>Matter</dt><dd>Matter is'));
 assert.ok(unit.scripts.includes('/js/csir-one-liners.js'));
 assert.ok(unit.bodyClass.includes('one-liner-reader-page'));
});


test('Biological functional groups has an independent linked topic outside Atomic Structure',()=>{
 const a=oneLinerCollections[1][0],g=a.groups.find(g=>g.slug==='functional-groups');
 assert.equal(a.groups.filter(g=>g.topic==='Biological Functional Groups').flatMap(g=>g.items).length,110);
 assert.equal(a.groups.slice(0,15).flatMap(g=>g.items).length,285);
 assert.ok(a.groups.filter(g=>g.topic==='Biological Functional Groups').flatMap(g=>g.items).some(([term,fact])=>term==='Thioester reactivity'&&fact.includes('Acetyl-CoA')));
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 assert.ok(unit.content.includes('id="atoms-functional-groups"'));
 assert.ok(unit.content.includes('href="#atoms-functional-groups"'));
 assert.ok(unit.content.includes('<h3>Fundamental Concepts of Functional Groups</h3>'));
 const branch=unit.content.split('<summary>Atomic Structure</summary>')[1].split('</details>')[0];
 assert.ok(!branch.includes('atoms-functional-groups'));
});


test('Isomerism and Stereochemistry preserves prior groups and has its own reader panel',()=>{
 const a=oneLinerCollections[1][0],g=a.groups.find(g=>g.slug==='stereochemistry');
 const stereo=a.groups.filter(g=>g.topic==='Isomerism and Stereochemistry');
 assert.deepEqual(stereo.map(g=>g.items.length),[9,12,10,10,10,10,9,13,10,10]);
 assert.equal(stereo.flatMap(g=>g.items).length,103);
 assert.equal(a.groups.slice(0,15).flatMap(g=>g.items).length,285);
 assert.equal(a.groups.filter(g=>g.topic==='Biological Functional Groups').flatMap(g=>g.items).length,110);
 assert.ok(stereo.flatMap(g=>g.items).some(([term,fact])=>term==='Cysteine stereochemistry'&&fact.includes('R absolute configuration')));
 assert.ok(stereo.flatMap(g=>g.items).some(([term])=>term==='Enantiotopic groups'));
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 assert.ok(unit.content.includes('id="atoms-stereochemistry"'));
 assert.ok(unit.content.includes('href="#atoms-stereochemistry"'));
 assert.ok(unit.content.includes('<h3>Structural Isomerism</h3>'));
 assert.ok(!unit.content.split('<summary>Atomic Structure</summary>')[1].split('</details>')[0].includes('atoms-stereochemistry'));
});


test('Chemical bonds and molecular interactions retain independent syllabus placement',()=>{
 const a=oneLinerCollections[1][0],b=a.groups.find(g=>g.slug==='other-chemistry'),c=oneLinerCollections[1].find(s=>s.slug==='interactions');
 const a4=a.groups.filter(g=>g.topic==='Chemical Bonds');
 assert.equal(a4.flatMap(g=>g.items).length,111);
 assert.deepEqual(a4.map(g=>g.items.length),[8,12,8,7,9,10,14,12,10,21]);
 assert.equal(c.items.length,38);
 assert.equal(b.title,'Fundamental Principles of Chemical Bonding');
 assert.ok(a4.flatMap(g=>g.items).some(([term])=>term==='Oxygen molecular orbitals'));
 assert.ok(c.items.some(([term])=>term==='Electrostatic screening'));
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 assert.ok(unit.content.includes('href="#atoms-other-chemistry"'));
 assert.ok(unit.content.includes('href="#interactions"'));
 assert.ok(unit.content.includes('<h3>Fundamental Principles of Chemical Bonding</h3>'));
});


test('Molecular structure supplements newer chemical bonds without duplicate terms',()=>{
 const a=oneLinerCollections[1][0],groups=a.groups.filter(g=>g.topic==='Molecular Structure and Chemical Bonding');
 assert.equal(groups.length,8);
 assert.equal(groups.flatMap(g=>g.items).length,48);
 assert.equal(a.groups.filter(g=>g.topic==='Chemical Bonds').flatMap(g=>g.items).length,111);
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 for(const g of groups){assert.ok(unit.content.includes('id="atoms-'+g.slug+'"'));assert.ok(unit.content.includes('href="#atoms-'+g.slug+'"'));}
});


test('A1 and A2 have compact inline diagrams and ten ordered functional-group panels',()=>{
 const a=oneLinerCollections[1][0],fg=a.groups.filter(g=>g.topic==='Biological Functional Groups');
 assert.deepEqual(fg.map(g=>g.items.length),[7,8,10,11,11,14,13,11,12,13]);
 assert.equal(fg.flatMap(g=>g.items).length,110);
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 assert.equal((unit.content.match(/class="one-liner-figure"/g)||[]).length,196);
 assert.equal((unit.content.match(/class="one-liner-svg"/g)||[]).length,196);
 for(const g of fg){assert.ok(unit.content.includes('id="atoms-'+g.slug+'"'));assert.ok(unit.content.includes('href="#atoms-'+g.slug+'"'));}
 assert.ok(unit.content.includes('aria-label="General carboxylic acid"'));
 assert.ok(unit.content.includes('aria-label="Schematic atom: nucleus and surrounding electron probability cloud"'));
});

test('Every illustration is attached to one A1/A2 definition and contains accessible local SVG markup',async()=>{
 const {oneLinerDiagrams}=await import('../data/csir-one-liner-diagrams.mjs');
 const a=oneLinerCollections[1][0],all=a.groups.filter(g=>['Atomic Structure','Biological Functional Groups'].includes(g.topic)).flatMap(g=>g.items);
 assert.equal(Object.keys(oneLinerDiagrams).length,98);
 for(const [term,d] of Object.entries(oneLinerDiagrams)){
  assert.equal(all.filter(([t])=>t===term).length,1,term);
  assert.ok(d.caption&&d.svg.includes('role="img"')&&d.svg.includes('<title>'),term);
  assert.ok(!/<(?:script|image|foreignObject)\\b|\\bon\\w+=/i.test(d.svg),term);
 }
 assert.match(oneLinerDiagrams['Carboxylate resonance'].svg,/↔/);
 assert.match(oneLinerDiagrams['Enolate ion'].svg,/↔/);
 assert.match(oneLinerDiagrams['Meselson–Stahl experiment'].svg,/Hybrid/);
});

test('Unit 09 exposes exactly the approved A1 collection and inline original figures',()=>{
 const pages=makePages(),root=pages.find(p=>p.path===oneLinerRoot),unit=pages.find(p=>p.path===oneLinerRoot+'unit-09/');
 assert.ok(root&&unit);
 assert.ok(root.content.includes('href="'+oneLinerRoot+'unit-09/"'));
 assert.ok(root.content.includes('A1 · Origin of Life (78 one-liners)'));
 const sections=oneLinerCollections[9];assert.equal(sections.length,1);
 const s=sections[0];assert.equal(s.slug,'evolution');assert.equal(s.items.length,78);
 assert.deepEqual(s.groups.map(g=>g.items.length),[8,8,5,8,9,5,8,9,9,9]);
 assert.equal(new Set(s.items.map(([term])=>term.toLowerCase())).size,78);
 assert.equal(new Set(s.items.map(([,fact])=>fact)).size,78);
 assert.equal((unit.content.match(/class="one-liner-definition"/g)||[]).length,78);
 assert.equal((unit.content.match(/class="one-liner-figure"/g)||[]).length,10);
 assert.equal((unit.content.match(/class="one-liner-sidebar"/g)||[]).length,1);
 assert.ok(unit.content.includes('A1 is the only completed one-liner subsection'));
 assert.ok(!unit.content.includes('Atomic Structure'));
 const figs=s.groups.flatMap(g=>g.items).filter(x=>x[2]);
 assert.equal(new Set(figs.map(x=>x[2].id)).size,10);
 for(const [term,fact,fig] of figs){
  assert.equal((fig.svg.match(/BioSins\.com/g)||[]).length,15);
  assert.match(fig.svg,/opacity="\.10"/);
  assert.match(fig.svg,/role="img"/);
  assert.ok(!/<script|<foreignObject|\bon\w+=|https?:\/\/(?!www\.w3\.org)/i.test(fig.svg));
  assert.ok(unit.content.includes('data-figure="'+fig.id+'"'));
 }
 for(const g of s.groups){assert.ok(unit.content.includes('id="evolution-'+g.slug+'"'));assert.ok(unit.content.includes('href="#evolution-'+g.slug+'"'));}
 assert.ok(!unit.content.includes('id="evolution-a2-'));
 const earlier=new Set(oneLinerCollections[1].flatMap(s=>s.items).map(([,fact])=>fact.trim().toLowerCase()));
 for(const [,fact] of s.items)assert.ok(!earlier.has(fact.trim().toLowerCase()));
});


test('Audited A3 replaces the prior panel with ten ordered groups and 43 unique accessible original figures',async()=>{
 const {stereochemistryDiagrams}=await import('../data/csir-one-liners-stereochemistry-diagrams.mjs');
 const a=oneLinerCollections[1][0],groups=a.groups.filter(g=>g.topic==='Isomerism and Stereochemistry'),items=groups.flatMap(g=>g.items),figs=items.filter(x=>x[2]);
 assert.equal(items.length,103); assert.equal(figs.length,43); assert.equal(Object.keys(stereochemistryDiagrams).length,43);
 assert.equal(new Set(figs.map(x=>x[2].id)).size,43);
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 for(const g of groups){assert.ok(unit.content.includes('id="atoms-'+g.slug+'"'));assert.ok(unit.content.includes('href="#atoms-'+g.slug+'"'));}
 for(const [term,fact,fig] of figs){assert.ok(fact&&fig.caption&&fig.svg.includes('role="img"')&&fig.svg.includes('<title>'),term);assert.ok(!/<(?:script|image|foreignObject)\\b|\\bon\\w+=/i.test(fig.svg),term);assert.ok(unit.content.includes('data-figure="'+fig.id+'"'));}
 assert.ok(!items.some(x=>x[0]==='Mutarotation'));assert.ok(oneLinerCollections[1][1].items.some(x=>x[0]==='Mutarotation'));
 assert.ok(items.some(x=>x[0]==='Atropisomers'));
});


test('A3 illustration styling is scoped and stereochemical diagram labels retain their reviewed conventions',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../css/csir-one-liners.css',import.meta.url),'utf8');
 assert.match(css,/\.one-liner-figure\[data-figure\^="a3-"\] svg\{background:transparent;border:0/);
 const {stereochemistryDiagrams:d}=await import('../data/csir-one-liners-stereochemistry-diagrams.mjs');
 assert.equal(Object.keys(d).length,43);
 assert.match(d['R and S assignment'].svg,/R · clockwise/);
 assert.match(d['R and S assignment'].svg,/S · anticlockwise/);
 assert.match(d['Pro-R and pro-S groups'].caption,/Right H is pro-R and left H is pro-S/);
 assert.match(d['Cysteine stereochemistry'].caption,/CH₂SH \(2\), COOH \(3\)/);
 assert.match(d['Torsion angle'].svg,/Plane ABC/);assert.match(d['Torsion angle'].svg,/Plane BCD/);
 for(const name of ['Alpha and beta D-glucopyranose','Alpha and beta L-glucopyranose']) assert.match(d[name].caption,/Other substituents are omitted/);
});

test('A1 prioritizes real source images with individual attribution and preserves all original notes',()=>{
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-09/');
 const items=oneLinerCollections[9][0].groups.flatMap(g=>g.items);
 const photos=items.filter(x=>x[3]);
 assert.equal(photos.length,6);
 assert.equal((unit.content.match(/class="one-liner-photo"/g)||[]).length,6);
 for(const [term,fact,fig,p] of photos){
  assert.ok(p.credit&&p.license&&p.source&&p.licenseUrl&&p.alt&&p.width&&p.height);
  assert.match(p.sha256,/^[a-f0-9]{64}$/);
  assert.equal(p.src,'https://media.biosins.com/media/v1/'+p.sha256+'/assets/csir/unit09/a1/'+p.filename);
  assert.ok(p.bytes>0&&p.originalUrl.startsWith('https://upload.wikimedia.org/'));
  assert.ok(['image/jpeg','image/png'].includes(p.mime));
  const start=unit.content.indexOf('data-photo="'+p.id+'"');assert.ok(start>=0);
  const markup=unit.content.slice(start,unit.content.indexOf('</figure>',start));
  assert.ok(markup.includes('referrerpolicy="no-referrer"'));
  assert.ok(markup.includes('Unmodified source image.'));
  assert.ok(!markup.includes('BioSins.com'));
  if(fig)assert.ok(start<unit.content.indexOf('data-figure="'+fig.id+'"'));
 }
 assert.equal((unit.content.match(/class="one-liner-definition"/g)||[]).length,78);
});


test('A4 has ten ordered subtopics, unique terms and 55 compact accessible figures',async()=>{
 const {chemicalBondDiagrams}=await import('../data/csir-one-liners-chemical-bonds-diagrams.mjs');
 const groups=oneLinerCollections[1][0].groups.filter(g=>g.topic==='Chemical Bonds');
 const items=groups.flatMap(g=>g.items),figs=items.filter(x=>x[2]);
 assert.equal(items.length,111);assert.equal(figs.length,55);assert.equal(Object.keys(chemicalBondDiagrams).length,55);
 assert.equal(new Set(figs.map(x=>x[2].id)).size,55);
 const unit=makePages().find(p=>p.path===oneLinerRoot+'unit-01/');
 for(const g of groups){assert.ok(unit.content.includes('id="atoms-'+g.slug+'"'));assert.ok(unit.content.includes('href="#atoms-'+g.slug+'"'));}
 for(const [term,fact,fig] of figs){assert.ok(fact&&fig.caption&&fig.svg.includes('role="img"')&&fig.svg.includes('<title>'),term);assert.ok(!/<(?:script|image|foreignObject)\\b|\\bon\\w+=/i.test(fig.svg),term);assert.ok(unit.content.includes('data-figure="'+fig.id+'"'));}
 assert.ok(!items.some(x=>['Pyridine nitrogen','Pyrrole nitrogen','Octet rule','Hydrogen bond'].includes(x[0])));
 assert.ok(items.some(x=>x[0]==='Oxygen species bond orders'));
 assert.ok(items.some(x=>x[0]==='Octahedral crystal-field splitting'));
});


test('Final A4 audit preserves all mapped figures and includes additional high-yield concepts',async()=>{
 const {chemicalBondDiagrams:d}=await import('../data/csir-one-liners-chemical-bonds-diagrams.mjs');
 const g=oneLinerCollections[1][0].groups.filter(g=>g.topic==='Chemical Bonds'),items=g.flatMap(g=>g.items);
 assert.equal(items.length,111);
 for(const k of ['Three-centre two-electron bonding','Three-centre four-electron bonding','Transition-metal d electron count','Square-planar ligand field','Spectrochemical series','Jahn–Teller distortion'])assert.ok(items.some(x=>x[0]===k),k);
 assert.equal(Object.keys(d).length,55);assert.ok(d['Oxygen molecular orbitals']);assert.ok(!d['Oxygen paramagnetism']);
 assert.match(d['Bond dipole'].caption,/centre-to-centre/);assert.match(d['Metal coordination'].caption,/His94/);assert.match(d['Heme axial coordination'].caption,/through one O atom/);
 assert.ok(items.every(x=>!['Water bond angle','Symmetry and dipole cancellation','Pyridine nitrogen','Pyrrole nitrogen'].includes(x[0])));
});
