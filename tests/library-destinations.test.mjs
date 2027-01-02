import test from 'node:test';
import assert from 'node:assert/strict';
import {isLibraryDestination, searchRows, suggestPages} from '../js/library-search.mjs';
import {buildLibraryData} from '../scripts/library-index.mjs';

test('calculator pages remain available in results and suggestions',()=>{
  const {index}=buildLibraryData([
    {path:'/tools/', title:'Bio-Tools & Calculators', indexable:true}
  ],[],[],[]);
  const rows=index.filter(row=>isLibraryDestination(row.url));
  assert.deepEqual(searchRows(rows,'calculator').map(row=>row.url), ['/tools/']);
  assert.deepEqual(suggestPages(rows,'calculator').map(row=>row.url), ['/tools/']);
});

test('keep study pages and question fragments within library routes',()=>{
  for(const url of ['/academics/a/', '/explore/b/', '/exams/csir-net/paper/#q-21'])
    assert.equal(isLibraryDestination(url),true,url);
  for(const url of ['//other.test/', '/tools//other/', '/tools/../', '/account/', null])
    assert.equal(isLibraryDestination(url),false,String(url));
});

test('ordinary words inherited from Object are searchable',()=>{
  const rows=[{title:'Constructor'}];
  assert.deepEqual(searchRows(rows,'constructor'),rows);
});
