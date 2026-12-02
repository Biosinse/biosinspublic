import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {revisionTables} from '../data/csir-revision-tables.mjs';
import {cellWallTables} from '../data/csir-unit02-a1.mjs';
import {unit02Sections,a1LocalFigure} from '../components/csir-unit02-revision.mjs';
import {tableLibraryRoot,tableUnitUrl} from '../components/csir-revision-tables.mjs';
const pages=makePages(), byPath=new Map(pages.map(p=>[p.path,p]));
const root='/exams/csir-net/life-sciences/';
const pad=n=>String(n).padStart(2,'0');
test('revision library is scoped to CSIR and linked from Quick Revision',()=>{
 assert.ok(byPath.get(root+'quick-revision/').content.includes(tableLibraryRoot));
 assert.ok(byPath.has(tableLibraryRoot));
 assert.equal(revisionTables.length,14);
 assert.equal(pages.filter(p=>p.path.startsWith(tableLibraryRoot)).length,114);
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
 assert.equal(new Set(cellWallTables.map(t=>t.figure[0])).size,9);
 cellWallTables.forEach((t,i)=>{
  const url=sub+'table-'+pad(i+1)+'/';
  assert.ok(byPath.get(sub).content.includes(url));
  const html=byPath.get(url).content;
  assert.match(html,/<figure class="hy-science-figure">/);
  assert.match(html,/loading="lazy"/);
  const local=a1LocalFigure(i);
  if(local){
   assert.ok([1,2,3,6,7].includes(i+1));
   assert.ok(html.includes('src="'+local.src+'"'));
   assert.ok(html.includes('href="'+local.src+'"'));
   assert.ok(html.includes('AI-assisted educational illustration'));
  }else{
   assert.match(html,/width=640/);
   assert.ok(html.includes(t.figure[3]));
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
 assert.match(section,/hy-ready/);assert.match(section,/hy-pending/);
 assert.match(section,/Open tables/);assert.match(section,/class="hy-btn hy-btn-primary"/);
});
