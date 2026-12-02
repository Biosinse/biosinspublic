import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {revisionTables} from '../data/csir-revision-tables.mjs';
import {tableLibraryRoot,tableUnitUrl} from '../components/csir-revision-tables.mjs';
const pages=makePages(), byPath=new Map(pages.map(p=>[p.path,p]));
const root='/exams/csir-net/life-sciences/';
const pad=n=>String(n).padStart(2,'0');
test('revision library is scoped to CSIR and linked from Quick Revision',()=>{
 assert.ok(byPath.get(root+'quick-revision/').content.includes(tableLibraryRoot));
 assert.ok(byPath.has(tableLibraryRoot));
 assert.equal(revisionTables.length,14);
 assert.equal(pages.filter(p=>p.path.startsWith(tableLibraryRoot)).length,99);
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
