import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makePages} from '../components/pages.mjs';
import {unit01Sections,unit01TableCount,unit01Topics} from '../components/csir-unit01-revision.mjs';
import {tableUnitUrl} from '../components/csir-revision-tables.mjs';
const pages=makePages(),map=new Map(pages.map(p=>[p.path,p]));
test('Tables 001–042 have 42 native comparison tables on two continuous topic pages',()=>{
 const root=tableUnitUrl(0);
 assert.equal(unit01Topics.length,18);
 assert.deepEqual(unit01Sections.map(s=>s.tables.length),[18,24]);
 assert.equal(unit01TableCount,42);
 for(const s of unit01Sections){
  const url=root+s.slug+'/',html=map.get(url).content;
  assert.ok(map.get(root).content.includes('href="'+url+'"'));
  assert.equal((html.match(/<table class="hy-table">/g)||[]).length,s.tables.length);
  assert.equal((html.match(/class="unit01-table-block"/g)||[]).length,s.tables.length);
  assert.doesNotMatch(html,/Exam distinction|exam-focused distinctions|key aspect|exam clue|class="directory-card"/i);
  assert.ok(s.tables.every(t=>t.headers.length>=2&&t.rows.every(r=>r.length===t.headers.length&&r.every(Boolean))));
  for(let i=1;i<=s.tables.length;i++){const id='table-'+String(i).padStart(2,'0');assert.ok(html.includes('href="#'+id+'"'));assert.ok(html.includes('id="'+id+'"'));}
  const imgs=[...html.matchAll(/<img src="(\/assets\/csir\/unit01\/original\/[^"]+)"[^>]+loading="lazy"/g)];
  assert.equal(imgs.length,s.tables.length);
  assert.equal((html.match(/class="unit01-abbreviations"/g)||[]).length,s.slug==='chemical-bonds'?10:9);
  assert.doesNotMatch(html,/ATP<\/strong> — adenosine triphosphate/);
  if(s.slug==='atoms-and-molecular-structure')assert.match(html,/CIP<\/strong> — Cahn–Ingold–Prelog/);
  if(s.slug==='atoms-and-molecular-structure')assert.match(html,/VSEPR<\/strong> — valence-shell electron-pair repulsion/);
  for(const [,img] of imgs)assert.equal((readFileSync(new URL('..'+img,import.meta.url),'utf8').match(/Biosins\.com/g)||[]).length,15);
  assert.equal(pages.filter(p=>p.path.startsWith(url)).length,1);
 }
});


test('Atomic structure collection excludes irrelevant nuclear-particle trivia and avoids repeated mineral lists',()=>{
 const tables=unit01Sections[0].tables;
 assert.ok(!tables[0].rows.some(r=>['Internal composition','Particle class','Rest mass (kg, approx.)'].includes(r[0])));
 assert.ok(!tables[1].rows.some(r=>r[0]==='Nuclear mass defect'));
 assert.ok(!tables[6].rows.some(r=>r[0]==='Parity under inversion about nucleus'));
 assert.equal(tables[12].headers.length,3);
 assert.equal(tables[12].rows.length,6);
 assert.ok(tables[4].rows.some(r=>r[0]==='³²P'));
 assert.ok(tables[4].rows.some(r=>r[0]==='¹⁸F'));
});


test('Hydrogen bond tables distinguish conventional acceptors and intrachain/interchain interactions',()=>{
 const [,s]=unit01Sections;
 assert.equal(s.tables[7].rows.find(r=>r[0]==='Backbone amide N–H')[2],'No');
 assert.match(s.tables[7].rows.find(r=>r[0]==='Histidine imidazole')[3],/protonated imidazolium/);
 assert.match(s.tables[8].rows.find(r=>r[0]==='Protein β sheet')[2],/separate polypeptides/);
});


test('Electrostatic comparison separates screening of repulsion and attraction',()=>{
 const rows=unit01Sections[1].tables[11].rows;
 assert.match(rows.find(r=>r[0]==='Ionic strength')[2],/30 mM/);
 assert.match(rows.find(r=>r[0]==='Salt and DNA duplexes')[2],/raises duplex melting temperature/);
 assert.match(rows.find(r=>r[0]==='Salt and protein–DNA binding')[2],/weakens association/);
});

test('Salt bridge comparison recognises overlapping interaction categories',()=>{
 const table=unit01Sections[1].tables[12];
 assert.equal(table.title,'Salt bridges and hydrogen bonds');
 assert.match(table.rows.find(r=>r[0]==='Relationship between the two')[1],/both descriptions/);
 assert.match(table.rows.find(r=>r[0]==='Charge requirement')[2],/not essential/);
});

test('Hydrophobic and hydrophilic group comparison distinguishes aqueous and membrane environments',()=>{
 const table=unit01Sections[1].tables[13];
 assert.equal(table.title,'Hydrophobic and hydrophilic groups in biomolecules');
 assert.match(table.rows.find(r=>r[0]==='Membrane protein environment')[1],/lipid core/);
 assert.match(table.rows.find(r=>r[0]==='Important distinction')[1],/not literal electrostatic repulsion/);
 assert.match(table.rows.find(r=>r[0]==='Important distinction')[2],/does not guarantee/);
});

test('Hydrophobic effect and dispersion are distinguished without a universal entropy claim',()=>{
 const table=unit01Sections[1].tables[14];
 assert.equal(table.title,'Hydrophobic effect and van der Waals interactions');
 assert.match(table.rows.find(r=>r[0]==='Requirement for water')[0],/water/);
 assert.match(table.rows.find(r=>r[0]==='Entropy and temperature')[1],/vary with solute size and temperature/);
 assert.match(table.rows.find(r=>r[0]==='Distance dependence')[2],/r⁶/);
 assert.match(table.rows.find(r=>r[0]==='Relationship between effects')[2],/not synonymous/);
});

test('Interaction strengths distinguish covalent dissociation, solvent effects and collective binding',()=>{
 const table=unit01Sections[1].tables[15];
 assert.equal(table.title,'Relative strengths and biological significance of molecular interactions');
 assert.match(table.rows.find(r=>r[0]==='Covalent bonds')[1],/not folding or binding free energies/);
 assert.match(table.rows.find(r=>r[0]==='Hydrophobic effect')[1],/No universal bond energy/);
 assert.match(table.rows.find(r=>r[0]==='Collective noncovalent association')[1],/need not be independent or additive/);
});

test('Nucleic-acid pairing and stacking distinguish specificity, stability and sequence order',()=>{
 const table=unit01Sections[1].tables[16];
 assert.equal(table.title,'Hydrogen bonding vs base stacking in nucleic acids');
 assert.match(table.rows.find(r=>r[0]==='Canonical examples')[1],/two conventional hydrogen bonds; G–C forms three/);
 assert.match(table.rows.find(r=>r[0]==='Effect of GC content')[2],/identical GC content/);
 assert.match(table.rows.find(r=>r[0]==='Occurrence in single strands')[2],/without complementary base pairing/);
 assert.match(table.rows.find(r=>r[0]==='Experimental and predictive implication')[2],/not pure stacking energies/);
});

test('Aromatic interactions distinguish cation requirements, geometries and environmental dependence',()=>{
 const table=unit01Sections[1].tables[17];
 assert.equal(table.title,'Cation–π vs π–π interactions in biomolecules');
 assert.match(table.rows.find(r=>r[0]==='Interacting partners')[1],/positively charged/);
 assert.match(table.rows.find(r=>r[0]==='Typical geometry')[2],/parallel-displaced.*edge-to-face/);
 assert.match(table.rows.find(r=>r[0]==='Distinction from related interactions')[1],/need not bear a negative formal charge/);
 assert.match(table.rows.find(r=>r[0]==='Relative strength')[2],/No universal ranking/);
});

test('Disulfide comparison distinguishes chemical reduction, unfolded-state entropy and SDS denaturation',()=>{
 const table=unit01Sections[1].tables[18];
 assert.equal(table.title,'Disulfide bonds vs noncovalent interactions in protein stability');
 assert.match(table.rows.find(r=>r[0]==='Thermodynamic contribution')[1],/unfolded chain/);
 assert.match(table.rows.find(r=>r[0]==='Effect of heat or chaotropes')[1],/connectivity intact/);
 assert.match(table.rows.find(r=>r[0]==='Anfinsen experiment')[1],/four disulfide bonds/);
 assert.match(table.rows.find(r=>r[0]==='Reducing vs nonreducing gel electrophoresis')[2],/do not by themselves establish native oligomeric state/);
});

test('Metal coordination comparison distinguishes neutral ligands, specificity and diffuse screening',()=>{
 const table=unit01Sections[1].tables[19];
 assert.equal(table.title,'Metal coordination vs ionic interactions in biomolecules');
 assert.match(table.rows.find(r=>r[0]==='Charge requirement')[1],/neutral ligands/);
 assert.match(table.rows.find(r=>r[0]==='Protein catalysis')[1],/three histidine nitrogens/);
 assert.match(table.rows.find(r=>r[0]==='Nucleotide and nucleic-acid roles')[2],/diffuse screening/);
 assert.match(table.rows.find(r=>r[0]==='Essential relationship')[1],/not mutually exclusive/);
});

test('Ionic screening and dielectric polarization retain distinct mechanisms and model limits',()=>{
 const table=unit01Sections[1].tables[20];
 assert.equal(table.title,'Electrostatic screening vs dielectric shielding in biomolecules');
 assert.match(table.rows.find(r=>r[0]==='Requirement')[1],/mobile charged species/);
 assert.match(table.rows.find(r=>r[0]==='Requirement')[2],/Does not require dissolved ions/);
 assert.match(table.rows.find(r=>r[0]==='Quantitative example')[1],/3\.04 to 1\.52 nm/);
 assert.match(table.rows.find(r=>r[0]==='Characteristic length')[2],/does not by itself introduce a Debye screening length/);
});

test('Steric repulsion comparison distinguishes pair-potential terms and biological specificity',()=>{
 const table=unit01Sections[1].tables[21];
 assert.equal(table.title,'Steric repulsion vs attractive molecular interactions');
 assert.match(table.rows.find(r=>r[0]==='Illustrative pair potential')[1],/empirical modelling choice/);
 assert.match(table.rows.find(r=>r[0]==='Equilibrium separation')[2],/2¹ᐟ⁶σ/);
 assert.match(table.rows.find(r=>r[0]==='Protein backbone conformation')[1],/Ramachandran plot/);
 assert.match(table.rows.find(r=>r[0]==='Essential distinction')[1],/not necessarily the most stable/);
});

test('Enzyme binding comparison distinguishes transient covalent catalysis from recognition and inhibition',()=>{
 const table=unit01Sections[1].tables[22];
 assert.equal(table.title,'Covalent vs noncovalent binding in enzyme–substrate interactions');
 assert.match(table.rows.find(r=>r[0]==='Protease example')[2],/Ser195/);
 assert.match(table.rows.find(r=>r[0]==='Reversibility and regeneration')[2],/not equivalent to irreversible inhibition/);
 assert.match(table.rows.find(r=>r[0]==='Experimental evidence')[1],/not generally equal/);
 assert.match(table.rows.find(r=>r[0]==='Essential relationship')[2],/not a universal requirement/);
});

test('Environmental effects distinguish protonation, thermal transitions and solvation',()=>{
 const table=unit01Sections[1].tables[23];
 assert.equal(table.title,'Effects of pH, temperature and solvent on molecular interactions');
 assert.match(table.rows.find(r=>r[0]==='Protein folding stability')[1],/not necessarily its isoelectric point/);
 assert.match(table.rows.find(r=>r[0]==='Protein folding stability')[2],/cold denaturation/);
 assert.match(table.rows.find(r=>r[0]==='Quantitative illustration')[2],/ΔGᵤ = 0/);
 assert.match(table.rows.find(r=>r[0]==='Key interpretation')[1],/not proof of denaturation/);
});
