import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
import {electrophysiologyLessons} from '../components/unit14-electrophysiology.mjs';
test('electrophysiology lessons are discoverable in revised methods unit and contain original accessible figures',()=>{
 const pages=makeDirectoryPages(),root='/exams/csir-net/life-sciences/unit-14/study/',chapter=root+'electrophysiology/';
 const get=path=>{const matching=pages.filter(p=>p.path===path);assert.equal(matching.length,1,path);return Object.values(matching[0]).filter(v=>typeof v==='string').join(' ');};
 assert.equal(electrophysiologyLessons.length,3);
 assert.match(get(root),/electrophysiology\//);
 for(const [i,lesson] of electrophysiologyLessons.entries()){
  const url=chapter+lesson.slug+'/',html=get(url);
  assert.ok(get(chapter).includes(url));
  assert.ok((html.match(/<svg[^>]*role="img"/g)||[]).length>=2);
  assert.doesNotMatch(html,/your textbook|your source|IFAS|<details>|Lesson in preparation/i);
  if(i<2)assert.ok(html.includes(chapter+electrophysiologyLessons[i+1].slug+'/'));
 }
 assert.match(get(chapter+'patch-clamp-recording/'),/intracellular dialysis/i);
 assert.match(get(chapter+'electroencephalography/'),/summed postsynaptic currents/i);
 assert.doesNotMatch(get('/exams/csir-net/life-sciences/unit-13/study/'),/unit-14\/study\/electrophysiology/);
});