import test from 'node:test';
import assert from 'node:assert/strict';
import {generalStudyIntake} from '../data/general-study-intake.mjs';
import {generalStudyRoot,makeGeneralStudyPages} from '../components/general-study.mjs';
test('General Study intake contains nonempty categorized original entries',()=>{
  const counts={};
  for(const [key,groups] of Object.entries(generalStudyIntake)){
    const entries=Object.values(groups).flat();
    counts[key]=entries.length;
    assert.ok(entries.every(entry=>typeof entry==='string'&&entry.trim().length>0));
    assert.equal(new Set(entries.map(entry=>entry.trim().toLowerCase())).size,entries.length);
  }
  assert.deepEqual(counts,{pointers:125,formulae:46,'word-bank':40});
});
test('Intake pages are linked from General Studies and do not replace subject routes',()=>{
  const pages=makeGeneralStudyPages();
  assert.equal(new Set(pages.map(page=>page.path)).size,pages.length);
  const landing=pages.find(page=>page.path===generalStudyRoot);
  assert.ok(landing);
  for(const key of Object.keys(generalStudyIntake)){
    const path=generalStudyRoot+'collections/'+key+'/';
    assert.ok(landing.content.includes('href="'+path+'"'));
    const page=pages.find(page=>page.path===path);
    assert.ok(page);
    assert.ok(page.content.includes('<ol>'));
  }
  assert.ok(pages.some(page=>page.path===generalStudyRoot+'computer-knowledge/'));
});

test('Computer Knowledge intake adds 56 original pointers without duplicating the starter section',()=>{
  const pointers=generalStudyIntake.pointers;
  const keys=['Documents and File Formats','Hardware and Memory','System Software and Storage']
    .map(name=>'Computer Knowledge: '+name);
  assert.deepEqual(keys.map(key=>pointers[key].length),[24,18,14]);
  assert.equal(pointers['Computer Knowledge'].length,22);
  assert.match(pointers[keys[0]][0],/\.dotx.*template/);
  assert.ok(pointers[keys[1]].some(entry=>entry.includes('refresh')));
  assert.ok(pointers[keys[2]].some(entry=>entry.includes('4 GiB')));
  const landing=makeGeneralStudyPages().find(page=>page.path===generalStudyRoot);
  assert.ok(landing.content.includes('125 entries'));
});

test('Geometry intake adds 24 worked rules, retaining the original formula collections',()=>{
  const formulae=generalStudyIntake.formulae;
  assert.equal(formulae['Geometry: Angles and Triangles'].length,13);
  assert.equal(formulae['Geometry: Quadrilaterals and Circles'].length,11);
  assert.equal(formulae['Geometry and Mensuration'].length,7);
  const route=generalStudyRoot+'collections/formulae/';
  const page=makeGeneralStudyPages().find(page=>page.path===route);
  for(const marker of ['area 30 cm²','height 3√3 cm','4π cm and 16π cm²','PD is 6 cm'])assert.ok(page.content.includes(marker),marker);
});
