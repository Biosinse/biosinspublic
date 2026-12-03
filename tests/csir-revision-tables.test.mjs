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
test('revision library is scoped to CSIR and linked from Quick Revision',()=>{
 assert.ok(byPath.get(root+'quick-revision/').content.includes(tableLibraryRoot));
 assert.ok(byPath.has(tableLibraryRoot));
 assert.equal(revisionTables.length,14);
 assert.equal(pages.filter(p=>p.path.startsWith(tableLibraryRoot)).length,114+Object.keys(unit02Extended).length+Object.values(unit02Extended).flat().length);
 assert.equal(byPath.size,pages.length);
});
test('all unit, section, and subsection routes contain real native tables and valid links',()=>{
 let tables=0,rows=0;
 revisionTables.forEach((sections,i)=>{
 const unit=tableUnitUrl(i);
 assert.ok(byPath.get(root+'unit-'+pad(i+1)+'/quick-revision/').content.includes(unit));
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
   assert.ok(html.includes('class="hy-figure-media hy-enlarge-figure" href="/assets/csir/unit02/original/'+plate+'-biosins.svg" target="_blank"'));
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
  assert.match(p.content,/hy-nav-top/);
  assert.match(p.content,/hy-nav-bottom/);
  assert.match(p.content,/class="hy-btn hy-btn-primary"/);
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
 assert.match(a2,/class="hy-figure-media hy-enlarge-figure" href="[^"]*fluid-mosaic-bilayer-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(a2,/hy-brand-underlay|hy-published-figure|membrane-architecture\.webp/);
 assert.ok(unit02Extended.A2[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const a3=byPath.get(unit+'section-a/subsection-a3/table-01/').content;
 assert.match(a3,/hy-original-figure hy-blended-plate/);
 assert.match(a3,/class="hy-figure-media hy-enlarge-figure" href="[^"]*membrane-protein-topology-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(a3,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A3[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const a4=byPath.get(unit+'section-a/subsection-a4/table-01/').content;
 assert.match(a4,/hy-original-figure hy-blended-plate/);
 assert.match(a4,/class="hy-figure-media hy-enlarge-figure" href="[^"]*passive-transport-tonicity-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(a4,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A4[0].rows.some(row=>row[0]==='Isotonic surroundings'));
 const a5=byPath.get(unit+'section-a/subsection-a5/table-01/').content;
 assert.match(a5,/hy-original-figure hy-blended-plate/);
 assert.match(a5,/class="hy-figure-media hy-enlarge-figure" href="[^"]*active-transport-pumps-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(a5,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A5[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const a6=byPath.get(unit+'section-a/subsection-a6/table-01/').content;
 assert.match(a6,/hy-original-figure hy-blended-plate/);
 assert.match(a6,/class="hy-figure-media hy-enlarge-figure" href="[^"]*channel-gating-and-current-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(a6,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A6[0].rows.some(row=>row[1].includes('zero net current at its reversal')));
 const a7=byPath.get(unit+'section-a/subsection-a7/table-01/').content;
 assert.match(a7,/hy-original-figure hy-blended-plate/);
 assert.match(a7,/class="hy-figure-media hy-enlarge-figure" href="[^"]*intracellular-protein-sorting-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(a7,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A7[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const a8=byPath.get(unit+'section-a/subsection-a8/table-01/').content;
 assert.match(a8,/hy-original-figure hy-blended-plate/);
 assert.match(a8,/class="hy-figure-media hy-enlarge-figure" href="[^"]*vesicle-coats-and-fusion-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(a8,/hy-brand-underlay|hy-published-figure/);
 const a8end=byPath.get(unit+'section-a/subsection-a8/table-02/').content;
 assert.match(a8end,/hy-original-figure hy-blended-plate/);
 assert.match(a8end,/class="hy-figure-media hy-enlarge-figure" href="[^"]*endosomal-recycling-and-degradation-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(a8end,/hy-brand-underlay|hy-published-figure/);
 assert.ok(unit02Extended.A8[1].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 assert.ok(unit02Extended.A8[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b1=byPath.get(unit+'section-b/subsection-b1/table-01/').content;
 assert.match(b1,/hy-original-figure hy-blended-plate/);
 assert.match(b1,/class="hy-figure-media hy-enlarge-figure" href="[^"]*compartment-boundaries-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b1,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B1[0].rows.length,6);
 assert.ok(unit02Extended.B1[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b2=byPath.get(unit+'section-b/subsection-b2/table-01/').content;
 assert.match(b2,/hy-original-figure hy-blended-plate/);
 assert.match(b2,/class="hy-figure-media hy-enlarge-figure" href="[^"]*nuclear-envelope-and-pores-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b2,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B2[0].rows.length,6);
 assert.ok(unit02Extended.B2[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b3=byPath.get(unit+'section-b/subsection-b3/table-01/').content;
 assert.match(b3,/hy-original-figure hy-blended-plate/);
 assert.match(b3,/class="hy-figure-media hy-enlarge-figure" href="[^"]*rough-and-smooth-er-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b3,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B3[0].rows.length,5);
 assert.ok(unit02Extended.B3[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b4=byPath.get(unit+'section-b/subsection-b4/table-01/').content;
 assert.match(b4,/hy-original-figure hy-blended-plate/);
 assert.match(b4,/class="hy-figure-media hy-enlarge-figure" href="[^"]*golgi-polarity-and-sorting-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b4,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B4[0].rows.length,6);
 assert.ok(unit02Extended.B4[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b5=byPath.get(unit+'section-b/subsection-b5/table-01/').content;
 assert.match(b5,/hy-original-figure hy-blended-plate/);
 assert.match(b5,/class="hy-figure-media hy-enlarge-figure" href="[^"]*endosome-maturation-and-lysosomal-routes-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b5,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B5[0].rows.length,5);
 assert.ok(unit02Extended.B5[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b6=byPath.get(unit+'section-b/subsection-b6/table-01/').content;
 assert.match(b6,/hy-original-figure hy-blended-plate/);
 assert.match(b6,/class="hy-figure-media hy-enlarge-figure" href="[^"]*mitochondrial-compartments-and-energetics-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b6,/hy-brand-underlay|hy-published-figure|mitochondrial-compartments\.webp/);
 assert.equal(unit02Extended.B6[0].rows.length,6);
 assert.ok(unit02Extended.B6[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b7=byPath.get(unit+'section-b/subsection-b7/table-01/').content;
 assert.match(b7,/hy-original-figure hy-blended-plate/);
 assert.match(b7,/class="hy-figure-media hy-enlarge-figure" href="[^"]*peroxisomal-metabolism-and-import-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b7,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B7[0].rows.length,5);
 assert.ok(unit02Extended.B7[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b8=byPath.get(unit+'section-b/subsection-b8/table-01/').content;
 assert.match(b8,/hy-original-figure hy-blended-plate/);
 assert.match(b8,/class="hy-figure-media hy-enlarge-figure" href="[^"]*chloroplast-topology-and-plastids-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b8,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B8[0].rows.length,6);
 assert.ok(unit02Extended.B8[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b9=byPath.get(unit+'section-b/subsection-b9/table-01/').content;
 assert.match(b9,/hy-original-figure hy-blended-plate/);
 assert.match(b9,/class="hy-figure-media hy-enlarge-figure" href="[^"]*vacuoles-and-specialized-compartments-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b9,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B9[0].rows.length,6);
 assert.ok(unit02Extended.B9[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b10=byPath.get(unit+'section-b/subsection-b10/table-01/').content;
 assert.match(b10,/hy-original-figure hy-blended-plate/);
 assert.match(b10,/class="hy-figure-media hy-enlarge-figure" href="[^"]*actin-assembly-and-mechanics-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b10,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B10[0].rows.length,6);
 assert.ok(unit02Extended.B10[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 const b11=byPath.get(unit+'section-b/subsection-b11/table-01/').content;
 assert.match(b11,/hy-original-figure hy-blended-plate/);
 assert.match(b11,/class="hy-figure-media hy-enlarge-figure" href="[^"]*microtubules-and-axonemes-biosins\.svg" target="_blank"/);
 assert.doesNotMatch(b11,/hy-brand-underlay|hy-published-figure/);
 assert.equal(unit02Extended.B11[0].rows.length,6);
 assert.ok(unit02Extended.B11[0].rows.every(row=>row.slice(1).every(c=>c.split(/\s+/).length>=8)));
 assert.match(byPath.get(unit+'section-b/subsection-b12/table-01/').content,/hy-published-figure/);
});
