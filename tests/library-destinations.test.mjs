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

test('research-careers directory is discoverable in library search',()=>{
  const {index}=buildLibraryData([
    {path:'/research-careers/', title:'Biology research careers in India', description:'Directory of research institutes', indexable:true}
  ],[],[],[]);
  const rows=index.filter(row=>isLibraryDestination(row.url));
  assert.deepEqual(searchRows(rows,'research institutes').map(row=>row.url), ['/research-careers/']);
});

test('short token matching avoids unrelated substrings while keeping RNA/DNA subtypes',()=>{
  const rows=[
    {url:'/academics/a/', title:'Internal anatomy of leaves', detail:'Plant structure', kind:'Study resource'},
    {url:'/academics/b/', title:'Journal of botany notes', detail:'History', kind:'Study resource'},
    {url:'/academics/c/', title:'mRNA splicing overview', detail:'Transcription', kind:'Study resource'},
    {url:'/academics/d/', title:'RNA polymerase structure', detail:'Molecular biology', kind:'Study resource'}
  ];
  const matched=searchRows(rows,'rna').map(r=>r.url).sort();
  assert.deepEqual(matched, ['/academics/c/', '/academics/d/']);
});

test('British and American biology spellings match each other',()=>{
  const rows=[
    {url:'/academics/h/', title:'Hemoglobin oxygen binding', kind:'Study resource'},
    {url:'/academics/s/', title:'Cell signaling cascades', kind:'Study resource'}
  ];
  assert.deepEqual(searchRows(rows,'haemoglobin').map(r=>r.url), ['/academics/h/']);
  assert.deepEqual(searchRows(rows,'signalling').map(r=>r.url), ['/academics/s/']);
});

test('ready study resources rank above similarly titled outlines',()=>{
  const rows=[
    {url:'/exams/cell/', title:'Cell membrane', kind:'Pathway or outline'},
    {url:'/academics/cell/', title:'Cell membrane', kind:'Study resource'}
  ];
  assert.equal(searchRows(rows,'cell membrane')[0].url, '/academics/cell/');
});
