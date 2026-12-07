import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {tableLibraryRoot,tableUnitUrl} from '../components/csir-revision-tables.mjs';
const pages=makePages(),byPath=new Map(pages.map(p=>[p.path,p]));
test('all fourteen units start with actual revision content and index every published table',()=>{
 const indexed=new Set();
 for(let i=0;i<14;i++){
  const url=tableUnitUrl(i),p=byPath.get(url);
  assert.ok(p.content.includes('data-revision-workspace'),url);
  assert.ok(p.content.includes('class="hy-table-panel"'),url);
  const entries=JSON.parse(p.content.match(/<script type="application\/json" data-revision-index>(.*?)<\/script>/s)[1]);
  assert.ok(entries.length>0,url);
  assert.equal((p.content.match(/<select data-rw-unit>/g)||[]).length,1);
  assert.ok(p.scripts.includes('/js/revision-workspace.js'));
  assert.ok(p.styles.includes('/css/revision-workspace.css'));
  for(const e of entries){
   assert.ok(e.url.startsWith(url),e.url);
   assert.ok(byPath.get(e.url).content.includes('data-revision-source'),e.url);
   assert.ok(!indexed.has(e.url),e.url);
   indexed.add(e.url);
  }
 }
 const leaves=pages.filter(p=>p.path.startsWith(tableLibraryRoot)&&p.content.includes('data-revision-source'));
 assert.deepEqual(indexed,new Set(leaves.map(p=>p.path)));
});
test('the first detailed table is preferred over earlier starter material where available',()=>{
 for(const i of [1,2,3,8]){
  const p=byPath.get(tableUnitUrl(i));
  const entries=JSON.parse(p.content.match(/<script type="application\/json" data-revision-index>(.*?)<\/script>/s)[1]);
  assert.match(entries[0].url,/section-[a-z]\/subsection-[a-z]\d+\/table-01\/$/);
 }
});
