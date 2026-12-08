import {unit01Sections,unit01TableCount} from '../components/csir-unit01-revision.mjs';
import {readFileSync} from 'node:fs';
import {unit09Sections,unit09Previews,unit09Detailed} from '../data/csir-unit09-detailed.mjs';
import {unit04Sections,unit04Previews,unit04Detailed} from '../data/csir-unit04-detailed.mjs';
import {unit03Detailed} from '../data/csir-unit03-detailed.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {revisionTables} from '../data/csir-revision-tables.mjs';
import {cellWallTables} from '../data/csir-unit02-a1.mjs';
import {unit02Extended} from '../data/csir-unit02-extended.mjs';
import {unit02Sections} from '../components/csir-unit02-revision.mjs';
import {tableLibraryRoot,tableUnitUrl} from '../components/csir-revision-tables.mjs';
const pages=makePages(), byPath=new Map(pages.map(p=>[p.path,p]));
const root='/exams/csir-net/life-sciences/';
const pad=n=>String(n).padStart(2,'0');
test('Quick Revision offers revision methods and preserves the 14-unit table library',()=>{
 const html=byPath.get(root+'quick-revision/').content;
 assert.equal((html.match(/class="directory-card"/g)||[]).length,10);
 assert.ok(html.includes('href="'+tableLibraryRoot+'"'));
 for(let i=1;i<=14;i++)assert.ok(byPath.get(tableLibraryRoot).content.includes('href="'+tableUnitUrl(i-1)+'"'));
 assert.ok(byPath.has(tableLibraryRoot));
 assert.equal(revisionTables.length,14);
 assert.equal(pages.filter(p=>p.path.startsWith(tableLibraryRoot)).length,130+unit01Sections.length+Object.keys(unit09Previews).length+Object.values(unit09Detailed).flat().length+Object.keys(unit04Previews).length+Object.values(unit04Detailed).flat().length+Object.keys(unit03Detailed).length+Object.values(unit03Detailed).flat().length+Object.keys(unit02Extended).length+Object.values(unit02Extended).flat().length);
 assert.equal(byPath.size,pages.length);
});
test('all unit, section, and subsection routes contain real native tables and valid links',()=>{
 let tables=0,rows=0;
 revisionTables.forEach((sections,i)=>{
 const unit=tableUnitUrl(i);
 assert.equal(byPath.get(root+'unit-'+pad(i+1)+'/quick-revision/').content,byPath.get(unit).content);
 assert.ok(byPath.get(tableLibraryRoot).content.includes(unit));
 sections.forEach(([title,topics],j)=>{
 const section=unit+'section-'+pad(j+1)+'/';
 assert.ok(byPath.get(unit).content.includes(section));
 topics.forEach(([name,entries],k)=>{
 const url=section+'subsection-'+pad(k+1)+'/';
 assert.ok(byPath.get(section).content.includes(url));
 const html=byPath.get(url).content;
 assert.match(html,/<table class="hy-table">/);
 assert.match(html,/<caption>/);
 assert.equal((html.match(/<th scope="row">/g)||[]).length,entries.length);
 assert.ok(entries.every(row=>row.length===3&&row.every(cell=>typeof cell==='string'&&cell.trim().length>0)));
 for(const [,href] of html.matchAll(/href="(\/exams\/csir-net\/life-sciences\/quick-revision\/high-yield-tables\/[^"]*)"/g))assert.ok(byPath.has(href),href);
 tables++;rows+=entries.length;
 });
 });
 });
 assert.equal(tables,56);assert.equal(rows,224);
});

test('Unit 02 follows official A–E sequence and A1 contains nine detailed illustrated tables',()=>{
 const unit=tableUnitUrl(1);
 const overview=byPath.get(unit).content;
 assert.equal(unit02Sections.length,5);
 assert.equal(unit02Sections.reduce((sum,s)=>sum+s[2].length,0),38);
 for(const [letter] of unit02Sections){
  const section=unit+'section-'+letter.toLowerCase()+'/';
  assert.ok(overview.includes(section));
  assert.ok(byPath.has(section));
 }
 const section=unit+'section-a/',sub=section+'subsection-a1/';
 assert.ok(byPath.get(section).content.includes(sub));
 assert.equal(cellWallTables.length,9);
 assert.equal(cellWallTables.reduce((sum,t)=>sum+t.rows.length,0),81);
 assert.equal(new Set(cellWallTables.filter(t=>t.figure).map(t=>t.figure[0])).size,0);
 cellWallTables.forEach((t,i)=>{
  const url=sub+'table-'+pad(i+1)+'/';
  assert.ok(byPath.get(sub).content.includes(url));
  const html=byPath.get(url).content;
  assert.match(html,/loading="lazy"/);
  if(i<=8){
   assert.match(html,/hy-original-figure hy-blended-plate/);
   const plate=['cell-organization','gram-envelopes','cell-coverings','peptidoglycan-crosslinks','peptidoglycan-assembly','bacterial-surface-components','surface-coats-and-matrix','plant-wall-layers','wall-loss-and-plasmolysis'][i];
   assert.ok(html.includes('class="hy-figure-media hy-enlarge-figure" href="/assets/csir/unit02/original/'+plate+'-biosins.webp'+'" target="_blank"'));
   assert.match(html,/Tap to enlarge/);
   assert.doesNotMatch(html,/hy-published-figure|hy-brand-underlay/);
   assert.ok(t.rows.every(r=>r.slice(1).every(c=>c.split(/\s+/).length>=7)));
  }else{
   assert.match(html,/<figure class="hy-science-figure hy-published-figure">/);
   const sources=t.publishedFigures||[];
   for(const f of sources){assert.ok(html.includes(f.licenseUrl));assert.ok(html.includes(f.source));assert.ok(html.includes(f.author));}
   if(!sources.length)assert.ok(html.includes(t.figure[3]));
   assert.match(html,/Image credit:/);
  }
  assert.match(html,/<table class="hy-table">/);
  assert.equal((html.match(/<th scope="col">/g)||[]).length,t.headers.length);
  assert.equal((html.match(/<th scope="row">/g)||[]).length,t.rows.length);
  assert.ok(t.rows.every(row=>row.length===t.headers.length&&row.every(cell=>typeof cell==='string'&&cell.trim())));
  assert.ok(t.takeaway);
  assert.match(html,t.pyq?.length?/PYQ connections/:/No exact PYQ mapping verified/);
  for(const [,href] of html.matchAll(/href="(\/exams\/csir-net\/life-sciences\/quick-revision\/high-yield-tables\/[^"]*)"/g))assert.ok(byPath.has(href),href);
 });
});

test('all high-yield pages load the isolated reader stylesheet and script; every table has full reading controls',()=>{
 const libraryPages=pages.filter(p=>p.path.startsWith(tableLibraryRoot));
 for(const p of libraryPages){
  assert.match(p.bodyClass,/hy-library-page/);
  assert.ok(p.styles.includes('/css/revision-reader-v2.css'));
  assert.ok(p.scripts.includes('/js/revision-reader-v2.js'));
  if(!p.content.includes('<table class="hy-table">'))continue;
  assert.match(p.content,/hy-table-panel/);
  assert.match(p.content,/data-hy-view="cards"/);
  assert.match(p.content,/data-hy-view="table"/);
  assert.match(p.content,/hy-cell-label/);
  if(unit01Sections.some(s=>p.path===tableUnitUrl(0)+s.slug+'/')){assert.match(p.content,/unit01-table-index/);assert.match(p.content,/hy-nav-bottom/);continue;}
  assert.match(p.content,/hy-nav-top/);
  assert.match(p.content,/hy-nav-bottom/);
  const unit03Routes=Object.entries(unit03Detailed).flatMap(([k,items])=>items.map((_,i)=>tableUnitUrl(2)+'section-'+k[0].toLowerCase()+'/subsection-'+k.toLowerCase()+'/table-'+pad(i+1)+'/'));
  if(p.path===unit03Routes.at(-1)){
   const nav=p.content.match(/<nav class="hy-nav hy-nav-top"[\s\S]*?<\/nav>/)[0];
   assert.doesNotMatch(nav,/class="hy-btn hy-btn-primary"/);
   assert.ok(nav.includes('href="'+unit03Routes.at(-2)+'"'));
   assert.match(nav,/<span>Previous<\/span>/);
   assert.ok(p.content.includes('Table '+unit03Routes.length+' of '+unit03Routes.length));
  }else assert.match(p.content,/class="hy-btn hy-btn-primary"/);
  assert.match(p.content,/<progress value="/);
 }
 const section=byPath.get(tableUnitUrl(1)+'section-a/').content;
 assert.match(section,/hy-ready/);assert.doesNotMatch(section,/hy-pending/);
 assert.match(section,/Open tables/);assert.match(section,/class="hy-btn hy-btn-primary"/);
});

test('Unit 02 all 38 official concept groups have working illustrated table pages and preserve other approved plates',()=>{
 const unit=tableUnitUrl(1), subsections=new Set();
 for(const [letter,,topics] of unit02Sections)for(let i=0;i<topics.length;i++){
  const code=letter+(i+1);subsections.add(code);
  const tableSet=code==='A1'?cellWallTables:unit02Extended[code];
  assert.ok(tableSet?.length,code);
  const section=unit+'section-'+letter.toLowerCase()+'/', sub=section+'subsection-'+code.toLowerCase()+'/';
  assert.ok(byPath.get(section).content.includes(sub),code);
  assert.doesNotMatch(byPath.get(section).content,/hy-pending/);
  assert.ok(byPath.has(sub));
  tableSet.forEach((t,j)=>{
    assert.ok(t.rows.length>=4);
    assert.ok(t.rows.every(r=>r.length===t.headers.length&&r.every(c=>typeof c==='string'&&c.trim())));
    const route=sub+'table-'+pad(j+1)+'/', html=byPath.get(route)?.content;
    assert.ok(html,route);assert.match(html,/<figure class="hy-science-figure/);
    assert.match(html,/Exam takeaway/);
    for(const [,href] of html.matchAll(/href="(\/exams\/csir-net\/life-sciences\/quick-revision\/high-yield-tables\/[^"]*)"/g))assert.ok(byPath.has(href),href);
  });
 }
 assert.equal(subsections.size,38);
 assert.equal(Object.keys(unit02Extended).length,37);
 const a2=byPath.get(unit+'section-a/subsection-a2/table-01/').content;
 assert.match(a2,/hy-original-figure hy-blended-plate/);
 assert.match(a2,/class="hy-figure-media hy-enlarge-figure" href="[^"]*fluid-mosaic-bilayer-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(a2,/hy-brand-underlay|hy-published-figure|membrane-architecture\.webp/);
 assert.ok(unit02Extended.A2[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const a3=byPath.get(unit+'section-a/subsection-a3/table-01/').content;
 assert.match(a3,/hy-original-figure hy-blended-plate/);
 assert.match(a3,/class="hy-figure-media hy-enlarge-figure" href="[^"]*membrane-protein-topology-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(a3,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A3[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const a4=byPath.get(unit+'section-a/subsection-a4/table-01/').content;
 assert.match(a4,/hy-original-figure hy-blended-plate/);
 assert.match(a4,/class="hy-figure-media hy-enlarge-figure" href="[^"]*passive-transport-tonicity-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(a4,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A4[0].rows.some(row=>row[0]==='Isotonic surroundings'));
 const a5=byPath.get(unit+'section-a/subsection-a5/table-01/').content;
 assert.match(a5,/hy-original-figure hy-blended-plate/);
 assert.match(a5,/class="hy-figure-media hy-enlarge-figure" href="[^"]*active-transport-pumps-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(a5,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A5[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const a6=byPath.get(unit+'section-a/subsection-a6/table-01/').content;
 assert.match(a6,/hy-original-figure hy-blended-plate/);
 assert.match(a6,/class="hy-figure-media hy-enlarge-figure" href="[^"]*channel-gating-and-current-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(a6,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A6[0].rows.some(row=>row[1].includes('zero net current at its reversal')));
 const a7=byPath.get(unit+'section-a/subsection-a7/table-01/').content;
 assert.match(a7,/hy-original-figure hy-blended-plate/);
 assert.match(a7,/class="hy-figure-media hy-enlarge-figure" href="[^"]*intracellular-protein-sorting-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(a7,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A7[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const a8=byPath.get(unit+'section-a/subsection-a8/table-01/').content;
 assert.match(a8,/hy-original-figure hy-blended-plate/);
 assert.match(a8,/class="hy-figure-media hy-enlarge-figure" href="[^"]*vesicle-coats-and-fusion-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(a8,/hy-brand-underlay|hy-published-figure/);
 const a8end=byPath.get(unit+'section-a/subsection-a8/table-02/').content;
 assert.match(a8end,/hy-original-figure hy-blended-plate/);
 assert.match(a8end,/class="hy-figure-media hy-enlarge-figure" href="[^"]*endosomal-recycling-and-degradation-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(a8end,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A8[1].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 assert.ok(unit02Extended.A8[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b1=byPath.get(unit+'section-b/subsection-b1/table-01/').content;
 assert.match(b1,/hy-original-figure hy-blended-plate/);
 assert.match(b1,/class="hy-figure-media hy-enlarge-figure" href="[^"]*compartment-boundaries-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b1,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B1[0].rows.length,6);
 assert.ok(unit02Extended.B1[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b2=byPath.get(unit+'section-b/subsection-b2/table-01/').content;
 assert.match(b2,/hy-original-figure hy-blended-plate/);
 assert.match(b2,/class="hy-figure-media hy-enlarge-figure" href="[^"]*nuclear-envelope-and-pores-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b2,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B2[0].rows.length,6);
 assert.ok(unit02Extended.B2[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b3=byPath.get(unit+'section-b/subsection-b3/table-01/').content;
 assert.match(b3,/hy-original-figure hy-blended-plate/);
 assert.match(b3,/class="hy-figure-media hy-enlarge-figure" href="[^"]*rough-and-smooth-er-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b3,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B3[0].rows.length,5);
 assert.ok(unit02Extended.B3[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b4=byPath.get(unit+'section-b/subsection-b4/table-01/').content;
 assert.match(b4,/hy-original-figure hy-blended-plate/);
 assert.match(b4,/class="hy-figure-media hy-enlarge-figure" href="[^"]*golgi-polarity-and-sorting-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b4,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B4[0].rows.length,6);
 assert.ok(unit02Extended.B4[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b5=byPath.get(unit+'section-b/subsection-b5/table-01/').content;
 assert.match(b5,/hy-original-figure hy-blended-plate/);
 assert.match(b5,/class="hy-figure-media hy-enlarge-figure" href="[^"]*endosome-maturation-and-lysosomal-routes-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b5,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B5[0].rows.length,5);
 assert.ok(unit02Extended.B5[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b6=byPath.get(unit+'section-b/subsection-b6/table-01/').content;
 assert.match(b6,/hy-original-figure hy-blended-plate/);
 assert.match(b6,/class="hy-figure-media hy-enlarge-figure" href="[^"]*mitochondrial-compartments-and-energetics-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b6,/hy-brand-underlay|hy-published-figure|mitochondrial-compartments\.webp/);
 assert.equal(unit02Extended.B6[0].rows.length,6);
 assert.ok(unit02Extended.B6[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b7=byPath.get(unit+'section-b/subsection-b7/table-01/').content;
 assert.match(b7,/hy-original-figure hy-blended-plate/);
 assert.match(b7,/class="hy-figure-media hy-enlarge-figure" href="[^"]*peroxisomal-metabolism-and-import-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b7,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B7[0].rows.length,5);
 assert.ok(unit02Extended.B7[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b8=byPath.get(unit+'section-b/subsection-b8/table-01/').content;
 assert.match(b8,/hy-original-figure hy-blended-plate/);
 assert.match(b8,/class="hy-figure-media hy-enlarge-figure" href="[^"]*chloroplast-topology-and-plastids-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b8,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B8[0].rows.length,6);
 assert.ok(unit02Extended.B8[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b9=byPath.get(unit+'section-b/subsection-b9/table-01/').content;
 assert.match(b9,/hy-original-figure hy-blended-plate/);
 assert.match(b9,/class="hy-figure-media hy-enlarge-figure" href="[^"]*vacuoles-and-specialized-compartments-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b9,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B9[0].rows.length,6);
 assert.ok(unit02Extended.B9[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b10=byPath.get(unit+'section-b/subsection-b10/table-01/').content;
 assert.match(b10,/hy-original-figure hy-blended-plate/);
 assert.match(b10,/class="hy-figure-media hy-enlarge-figure" href="[^"]*actin-assembly-and-mechanics-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b10,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B10[0].rows.length,6);
 assert.ok(unit02Extended.B10[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b11=byPath.get(unit+'section-b/subsection-b11/table-01/').content;
 assert.match(b11,/hy-original-figure hy-blended-plate/);
 assert.match(b11,/class="hy-figure-media hy-enlarge-figure" href="[^"]*microtubules-and-axonemes-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b11,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B11[0].rows.length,6);
 assert.ok(unit02Extended.B11[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b12=byPath.get(unit+'section-b/subsection-b12/table-01/').content;
 assert.match(b12,/hy-original-figure hy-blended-plate/);
 assert.match(b12,/class="hy-figure-media hy-enlarge-figure" href="[^"]*three-cytoskeletal-systems-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(b12,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B12[0].rows.length,6);
 assert.ok(unit02Extended.B12[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const c1=byPath.get(unit+'section-c/subsection-c1/table-01/').content;
 assert.match(c1,/hy-original-figure hy-blended-plate/);
 assert.match(c1,/class="hy-figure-media hy-enlarge-figure" href="[^"]*gene-map-and-rna-landmarks-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(c1,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.C1[0].rows.length,6);
 assert.ok(unit02Extended.C1[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const c2=byPath.get(unit+'section-c/subsection-c2/table-01/').content;
 assert.match(c2,/hy-original-figure hy-blended-plate/);
 assert.match(c2,/class="hy-figure-media hy-enlarge-figure" href="[^"]*unique-tandem-and-interspersed-dna-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(c2,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.C2[0].rows.length,6);
 assert.ok(unit02Extended.C2[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const c3=byPath.get(unit+'section-c/subsection-c3/table-01/').content;
 assert.match(c3,/hy-original-figure hy-blended-plate/);
 assert.match(c3,/class="hy-figure-media hy-enlarge-figure" href="[^"]*nucleosomes-and-chromatin-states-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(c3,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.C3[0].rows.length,6);
 assert.ok(unit02Extended.C3[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const c4=byPath.get(unit+'section-c/subsection-c4/table-01/').content;
 assert.match(c4,/hy-original-figure hy-blended-plate/);
 assert.match(c4,/class="hy-figure-media hy-enlarge-figure" href="[^"]*chromosome-structure-and-landmarks-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(c4,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.C4[0].rows.length,6);
 assert.ok(unit02Extended.C4[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const c5=byPath.get(unit+'section-c/subsection-c5/table-01/').content;
 assert.match(c5,/hy-original-figure hy-blended-plate/);
 assert.match(c5,/class="hy-figure-media hy-enlarge-figure" href="[^"]*transposable-element-patterns-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(c5,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.C5[0].rows.length,6);
 assert.ok(unit02Extended.C5[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 assert.doesNotMatch(unit02Extended.C5[0].rows.flat().join(' '),/transposase|reverse transcriptase|endonuclease|target-site duplication|vector|plasmid/i);
 const d1=byPath.get(unit+'section-d/subsection-d1/table-01/').content;
 assert.match(d1,/hy-original-figure hy-blended-plate/);
 assert.match(d1,/class="hy-figure-media hy-enlarge-figure" href="[^"]*cell-cycle-ploidy-and-dna-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(d1,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.D1[0].rows.length,7);
 assert.ok(unit02Extended.D1[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const d2=byPath.get(unit+'section-d/subsection-d2/table-01/').content;
 assert.match(d2,/hy-original-figure hy-blended-plate/);
 assert.match(d2,/class="hy-figure-media hy-enlarge-figure" href="[^"]*cyclin-cdk-and-checkpoints-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(d2,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.D2[0].rows.length,7);
 assert.ok(unit02Extended.D2[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const d3=byPath.get(unit+'section-d/subsection-d3/table-01/').content;
 assert.match(d3,/hy-original-figure hy-blended-plate/);
 assert.match(d3,/class="hy-figure-media hy-enlarge-figure" href="[^"]*mitotic-landmarks-and-anaphase-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(d3,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.D3[0].rows.length,7);
 assert.ok(unit02Extended.D3[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const d4=byPath.get(unit+'section-d/subsection-d4/table-01/').content;
 assert.match(d4,/hy-original-figure hy-blended-plate/);
 assert.match(d4,/class="hy-figure-media hy-enlarge-figure" href="[^"]*meiotic-divisions-and-dna-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(d4,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.D4[0].rows.length,8);
 assert.ok(unit02Extended.D4[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const d5=byPath.get(unit+'section-d/subsection-d5/table-01/').content;
 assert.match(d5,/hy-original-figure hy-blended-plate/);
 assert.match(d5,/class="hy-figure-media hy-enlarge-figure" href="[^"]*cell-cycle-readouts-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(d5,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.D5[0].rows.length,7);
 assert.ok(unit02Extended.D5[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const d6=byPath.get(unit+'section-d/subsection-d6/table-01/').content;
 assert.match(d6,/hy-original-figure hy-blended-plate/);
 assert.match(d6,/class="hy-figure-media hy-enlarge-figure" href="[^"]*apoptosis-routes-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(d6,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.D6[0].rows.length,7);
 assert.ok(unit02Extended.D6[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const d7=byPath.get(unit+'section-d/subsection-d7/table-01/').content;
 assert.match(d7,/hy-original-figure hy-blended-plate/);
 assert.match(d7,/class="hy-figure-media hy-enlarge-figure" href="[^"]*cell-death-morphology-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(d7,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.D7[0].rows.length,6);
 assert.ok(unit02Extended.D7[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const d8=byPath.get(unit+'section-d/subsection-d8/table-01/').content;
 assert.match(d8,/hy-original-figure hy-blended-plate/);
 assert.match(d8,/class="hy-figure-media hy-enlarge-figure" href="[^"]*macroautophagy-and-flux-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(d8,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.D8[0].rows.length,8);
 assert.ok(unit02Extended.D8[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const e1=byPath.get(unit+'section-e/subsection-e1/table-01/').content;
 assert.match(e1,/hy-original-figure hy-blended-plate/);
 assert.match(e1,/class="hy-figure-media hy-enlarge-figure" href="[^"]*microbial-nutrition-classification-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(e1,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.E1[0].rows.length,6);
 assert.ok(unit02Extended.E1[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const e2=byPath.get(unit+'section-e/subsection-e2/table-01/').content;
 assert.match(e2,/hy-original-figure hy-blended-plate/);
 assert.match(e2,/class="hy-figure-media hy-enlarge-figure" href="[^"]*population-curve-reading-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(e2,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.E2[0].rows.length,6);
 assert.ok(unit02Extended.E2[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const e3=byPath.get(unit+'section-e/subsection-e3/table-01/').content;
 const e5Figure=byPath.get(unit+'section-e/subsection-e5/table-01/').content;
 assert.match(e5Figure,/class="hy-figure-media hy-enlarge-figure" href="[^"]*antimicrobial-resistance-prevention-biosins\.webp" target="_blank"/);
 const e4Figure=byPath.get(unit+'section-e/subsection-e4/table-01/').content;
 assert.match(e4Figure,/class="hy-figure-media hy-enlarge-figure" href="[^"]*microbial-stress-evidence-biosins\.webp" target="_blank"/);
 assert.match(e3,/hy-original-figure hy-blended-plate/);
 assert.match(e3,/class="hy-figure-media hy-enlarge-figure" href="[^"]*microbial-cell-division-morphology-biosins\.webp" target="_blank"/);
 assert.doesNotMatch(e3,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.E3[0].rows.length,9);
 assert.ok(unit02Extended.E3[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 assert.match(e3,/https:\/\/pmc\.ncbi\.nlm\.nih\.gov\/articles\/PMC7157936\//);

});

test('Unit 03 publishes only reviewed illustrated topics and preserves starter links',()=>{
 const unit=tableUnitUrl(2);
 const page=byPath.get(unit).content;
 for(const letter of ['a','b','c','d'])assert.ok(page.includes(unit+'section-'+letter+'/'));
 const section=unit+'section-a/', sub=section+'subsection-a1/';
 assert.ok(byPath.get(section).content.includes(sub));
 assert.doesNotMatch(byPath.get(unit+'section-b/').content,/In preparation/);
 const registered=Object.values(unit03Detailed).flat().length;
 assert.ok(page.includes(registered+' detailed tables · 25 of 25 conceptual subsections covered'));
 assert.equal(pages.filter(p=>p.path.startsWith(unit)&&/\/subsection-[a-d]\d+\/table-\d+\/$/.test(p.path)).length,registered);
 const initiation=byPath.get(unit+'section-b/subsection-b2/table-01/').content;
 assert.match(initiation,/transcription-regulatory-landmarks-biosins[.]webp/);
 assert.match(initiation,/General transcription factors/);
 const transcript=byPath.get(unit+'section-b/subsection-b1/table-01/').content;
 assert.match(transcript,/transcription-bubble-biosins[.]webp/);
 assert.match(transcript,/RNA polymerase III/);
 const t=unit03Detailed.A1[0], html=byPath.get(sub+'table-01/').content;
 assert.ok(html.includes('class="hy-figure-media hy-enlarge-figure" href="'+t.originalFigure.src+'" target="_blank"'));
 assert.equal((html.match(/<th scope="row">/g)||[]).length,t.rows.length);
 assert.ok(t.rows.every(r=>r.length===3&&r.slice(1).every(c=>c.split(/\s+/).length>=8)));
 assert.match(html,/Exam takeaway/);
 assert.match(html,/No exact PYQ mapping verified/);
 const fork=byPath.get(section+'subsection-a2/table-01/').content;
 assert.match(fork,/leading-and-lagging-strands-biosins[.]webp/);
 assert.match(fork,/Pol α–primase/);
 assert.ok(html.includes(section+'subsection-a2/table-01/'));
 assert.ok(fork.includes(sub+'table-01/'));
 const fidelity=byPath.get(section+'subsection-a3/table-01/').content;
 assert.match(fidelity,/replication-fidelity-biosins[.]webp/);
 assert.match(fidelity,/Terminal mismatch/);
 const telomere=byPath.get(section+'subsection-a3/table-02/').content;
 assert.match(telomere,/telomere-structure-biosins[.]webp/);
 assert.match(telomere,/3′ overhang/);
 assert.ok(fidelity.includes(section+'subsection-a3/table-02/'));
 const locations=byPath.get(section+'subsection-a4/table-01/').content;
 assert.match(locations,/where-cellular-dna-resides-biosins[.]webp/);
 assert.match(locations,/Semiautonomy/);
 assert.ok(telomere.includes(section+'subsection-a4/table-01/'));


 assert.ok(fork.includes(section+'subsection-a2/table-02/'));

 const lesion=byPath.get(unit+'section-a/subsection-a5/table-01/').content;
 assert.match(lesion,/dna-lesion-comparison-biosins[.]webp/);
 assert.match(lesion,/Nucleotide excision repair/);
 const exchange=byPath.get(unit+'section-a/subsection-a6/table-01/').content;
 assert.match(exchange,/meiotic-crossing-over-biosins[.]webp/);
 assert.match(exchange,/Noncrossover outcome/);
 const inhibition=byPath.get(unit+'section-b/subsection-b3/table-01/').content;
 assert.match(inhibition,/transcription-stage-interpretation-biosins[.]webp/);
 assert.match(inhibition,/Elongation block/);
 const mrnaend=byPath.get(unit+'section-b/subsection-b4/table-01/').content;
 assert.match(mrnaend,/mrna-cap-and-tail-biosins[.]webp/);
 assert.match(mrnaend,/Poly\(A\) addition/);
 const spliced=byPath.get(unit+'section-b/subsection-b5/table-01/').content;
 assert.match(spliced,/rna-splicing-and-editing-biosins[.]webp/);
 assert.match(spliced,/Alternative splicing/);
 const rnaClass=byPath.get(unit+'section-b/subsection-b6/table-01/').content;
 assert.match(rnaClass,/rna-classes-biosins[.]webp/);
 assert.match(rnaClass,/Different routes/);
 const regulatoryRna=byPath.get(unit+'section-b/subsection-b7/table-01/').content;
 assert.match(regulatoryRna,/regulatory-rna-biosins[.]webp/);
 assert.match(regulatoryRna,/Ribozymes, riboswitches and noncoding RNA/);
 const ribosomeSites=byPath.get(unit+'section-c/subsection-c1/table-01/').content;
 assert.match(ribosomeSites,/ribosome-genetic-code-biosins[.]webp/);
 assert.match(ribosomeSites,/Ribosomes and the genetic code/);
 const translationMechanics=byPath.get(unit+'section-c/subsection-c2/table-01/').content;
 assert.match(translationMechanics,/translation-mechanics-biosins[.]webp/);
 assert.match(translationMechanics,/Translation mechanics/);
 const translationControl=byPath.get(unit+'section-c/subsection-c3/table-01/').content;
 assert.match(translationControl,/translation-control-biosins[.]webp/);
 assert.match(translationControl,/Translational control/);
 const translationInhibitors=byPath.get(unit+'section-c/subsection-c4/table-01/').content;
 assert.match(translationInhibitors,/translation-inhibitors-biosins[.]webp/);
 assert.match(translationInhibitors,/Translation inhibitors/);
 const proteinModifications=byPath.get(unit+'section-c/subsection-c5/table-01/').content;
 assert.match(proteinModifications,/protein-modifications-biosins[.]webp/);
 assert.match(proteinModifications,/Protein modifications/);
 const proteinTrafficking=byPath.get(unit+'section-c/subsection-c6/table-01/').content;
 assert.match(proteinTrafficking,/protein-trafficking-biosins[.]webp/);
 assert.match(proteinTrafficking,/Protein trafficking/);
 const proteinDegradation=byPath.get(unit+'section-c/subsection-c7/table-01/').content;
 assert.match(proteinDegradation,/protein-degradation-biosins[.]webp/);
 assert.match(proteinDegradation,/Protein degradation/);
 const phageStates=byPath.get(unit+'section-d/subsection-d1/table-01/').content;
 assert.match(phageStates,/phage-expression-states-biosins[.]webp/);
 assert.match(phageStates,/Gene expression in viruses and phages/);
 const bacterialOperons=byPath.get(unit+'section-d/subsection-d2/table-01/').content;
 assert.match(bacterialOperons,/bacterial-operons-biosins[.]webp/);
 assert.match(bacterialOperons,/Bacterial gene regulation/);
 const eukaryoticExpression=byPath.get(unit+'section-d/subsection-d3/table-01/').content;
 assert.match(eukaryoticExpression,/eukaryotic-expression-biosins[.]webp/);
 assert.match(eukaryoticExpression,/Eukaryotic gene expression/);
 const chromatinSilencing=byPath.get(unit+'section-d/subsection-d4/table-01/').content;
 assert.match(chromatinSilencing,/chromatin-silencing-biosins[.]webp/);
 assert.match(chromatinSilencing,/Chromatin and gene silencing/);
 const epigeneticMemory=byPath.get(unit+'section-d/subsection-d5/table-01/').content;
 assert.match(epigeneticMemory,/epigenetic-memory-biosins[.]webp/);
 assert.match(epigeneticMemory,/Epigenetic memory/);
 for(const [,href] of html.matchAll(/href="(\/exams\/csir-net\/life-sciences\/quick-revision\/high-yield-tables\/[^"]*)"/g))assert.ok(byPath.has(href),href);
});

test('Unit 04 opens 50 focused study pages with honest table status',()=>{
 const unit=tableUnitUrl(3),home=byPath.get(unit).content;
 assert.match(home,/50 study pages/);
 assert.match(home,/Merged_Syllabus_CSIR-DBT_21Jan2026[.]pdf#page=5/);
 assert.deepEqual(unit04Sections.map(([l,,topics])=>[l,topics.length]),[['A',13],['B',8],['C',18],['D',4],['E',7]]);
 const seen=new Set();
 for (const [l,,topics] of unit04Sections){
  const section=unit+'section-'+l.toLowerCase()+'/';
  assert.ok(home.includes(section));
  const index=byPath.get(section).content;
  topics.forEach((name,i)=>{
   const code=l+(i+1),path=section+'subsection-'+code.toLowerCase()+'/';
   assert.ok(index.includes(path),path);
   const html=byPath.get(path).content,items=unit04Detailed[code]||[];
   assert.match(html,/Study focus/);
   assert.ok(unit04Previews[code]?.trim(),code);
   assert.ok(!seen.has(unit04Previews[code]),code);
   seen.add(unit04Previews[code]);
   assert.equal(html.includes('Table and illustration in preparation.'),!items.length);
   items.forEach((t,j)=>{
    const route=path+'table-'+pad(j+1)+'/';
    assert.ok(html.includes(route));
    const study=byPath.get(route).content;
    assert.match(study,/<table class="hy-table">/);
    assert.ok(study.includes('href="'+t.originalFigure.src+'" target="_blank"'),route);
   });
   for (const [,href] of html.matchAll(/href="([^"]*high-yield-tables\/[^"]*)"/g))assert.ok(byPath.has(href),href);
  });
 }
 assert.equal(seen.size,50);
});

test('Unit 09 has seven syllabus sections and navigable study pages with distinct learning goals',()=>{
 const unit=tableUnitUrl(8);
 assert.deepEqual(unit09Sections.map(([letter])=>letter),['A','B','C','D','E','F','G']);
 assert.equal(Object.keys(unit09Previews).length,48);
 assert.equal(new Set(Object.values(unit09Previews)).size,48);
 const keys=Object.keys(unit09Previews);
 const url=key=>unit+'section-'+key[0].toLowerCase()+'/subsection-'+key.toLowerCase()+'/';
 assert.deepEqual(Object.keys(unit09Detailed),keys);
 const figures=new Set();
 for(const [key,i] of keys.map((value,index)=>[value,index])){
  const route=url(key), html=byPath.get(route).content;
  assert.ok(byPath.get(unit+'section-'+key[0].toLowerCase()+'/').content.includes(route));
  assert.match(html,/Study focus/);
  if(i>0)assert.ok(html.includes(url(keys[i-1])));
  if(i+1<keys.length)assert.ok(html.includes(url(keys[i+1])));
  for(const [j,t] of (unit09Detailed[key]||[]).entries()){
   const target=route+'table-'+pad(j+1)+'/';
   assert.ok(html.includes(target));
   const table=byPath.get(target).content;
   assert.match(table,/<table class="hy-table">/);
   assert.match(table,/Tap to enlarge/);
   assert.ok(table.includes(t.originalFigure.src));
   assert.ok(t.rows.length>=4&&t.rows.every(r=>r.length===t.headers.length&&r.every(c=>c.trim())));
   assert.ok(!figures.has(t.originalFigure.src));
   const bytes=readFileSync(new URL('..'+t.originalFigure.src,import.meta.url));
   assert.equal(bytes.toString('ascii',8,12),'WEBP');
   assert.ok(t.reading.length);
   assert.ok(t.rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=7)));
   figures.add(t.originalFigure.src);
  }
 }
});

test('high-yield section indexes omit filler and long trails, with text-only table actions',()=>{
 for(const p of pages.filter(p=>p.path.startsWith(tableLibraryRoot))){
  const nav=p.content.match(/<nav class="breadcrumbs breadcrumb-back"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(nav,p.path);
  assert.equal((nav[1].match(/<a /g)||[]).length,1,p.path);
  if(!p.content.includes('class="hy-outline"'))continue;
  assert.doesNotMatch(p.content,/Subsection roadmap|Pick a concept to open|Open a concept for comparisons|Concept-wise (?:table collection|comparison tables)|class="hy-outline-intro"|class="lede"/);
  const buttons=[...p.content.matchAll(/<a class="hy-btn hy-btn-primary" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  const letter=p.path.startsWith(tableUnitUrl(2))?p.path.match(/\/section-([a-d])\/$/)?.[1]:null;
  if(letter){
   const first=Object.keys(unit03Detailed).find(k=>k[0].toLowerCase()===letter);
   assert.equal(buttons[0][1],p.path+'subsection-'+first.toLowerCase()+'/table-01/');
   assert.equal(buttons[0][2],'<span>Start reading</span>');
   assert.equal(buttons.filter(x=>x[2]==='<span>Start reading</span>').length,1);
  }
  for(const [,href,button] of buttons.slice(letter?1:0)){
   assert.equal(button,'<span>Open tables</span>',p.path);
   assert.ok(byPath.has(href),href);
  }
 }
});


test('replication comparisons have explicit aligned columns and no exam-distinction heading',()=>{
 const root=tableUnitUrl(2)+'section-a/subsection-a2/';
 const bacterial=byPath.get(root+'table-02/').content;
 const polymerases=byPath.get(root+'table-03/').content;
 assert.match(bacterial,/Typical eukaryotic nuclear replication/);
 assert.match(bacterial,/DnaB/);assert.match(bacterial,/CMG/);
 assert.equal(unit03Detailed.A2[1].rows.length,9);
 assert.equal(unit03Detailed.A2[2].rows.length,11);
 assert.match(polymerases,/Principal function/);
 assert.match(polymerases,/proofreading/);
 for(const p of pages.filter(p=>p.path.startsWith(tableLibraryRoot)))assert.doesNotMatch(p.content,/<th scope="col">Exam distinction<\/th>/i,p.path);
});


test('Unit 03 continuous reader follows registry order and preserves a direct topic picker',()=>{
 const unit=tableUnitUrl(2);
 const sequence=Object.entries(unit03Detailed).flatMap(([k,items])=>items.map((_,i)=>unit+'section-'+k[0].toLowerCase()+'/subsection-'+k.toLowerCase()+'/table-'+pad(i+1)+'/'));
 const link=(html,label)=>{const nav=html.match(/<nav class="hy-nav hy-nav-top"[\s\S]*?<\/nav>/)[0];return [...nav.matchAll(/<a [^>]*href="([^"]+)"[^>]*>[\s\S]*?<span>([^<]+)<\/span>[\s\S]*?<\/a>/g)].find(x=>x[2]===label)?.[1];};
 sequence.forEach((path,i)=>{const html=byPath.get(path).content;assert.equal(link(html,'Previous'),sequence[i-1],path);assert.equal(link(html,'Next'),sequence[i+1],path);assert.ok(html.includes('Table '+(i+1)+' of '+sequence.length));assert.ok(html.includes('href="'+path+'" aria-current="page"'));assert.ok(html.includes('Browse tables'));});
});
