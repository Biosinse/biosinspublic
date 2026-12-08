import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
import {gateXLRoot,gateXLSectionUrl,gateXLSubjects} from '../components/gate-xl-2027.mjs';
import {examDirectory,yearSlots} from '../data/exam-directory.mjs';
import {escape} from '../components/ui.mjs';

const pages=makeDirectoryPages(), map=new Map(pages.map(page=>[page.path,page]));
const old=examDirectory.find(exam=>exam.slug==='gate-xl');
const kinds=['study','quick-revision','previous-year-papers','practice'];

test('GATE XL 2027 hub has the official compulsory components, revised codes and five elective choices',()=>{
 const hub=map.get(gateXLRoot);
 assert.equal(pages.length,map.size,'site page paths should be unique');
 assert.equal(hub.indexable,true);
 assert.ok(hub.styles.includes('/css/gate-xl-2027.css'));
 assert.match(hub.content,/100 marks in total/);
 assert.match(hub.content,/General Aptitude<\/dt><dd>15 marks/);
 assert.match(hub.content,/Chemistry · XL0<\/dt><dd>25 marks/);
 assert.match(hub.content,/2 electives<\/dt><dd>60 marks/);
 assert.match(hub.content,/Choose any two electives/);
 assert.match(hub.content,/https:\/\/gate2027\.iitm\.ac\.in\/exam_papers_and_syllabus/);
 assert.deepEqual(gateXLSubjects.map(p=>p.code),['GA','XL0','XL1','XL2','XL3','XL4','XL5']);
 assert.equal((hub.content.match(/data-xl-subject=/g)||[]).length,7);
 for(const [i,subject] of gateXLSubjects.entries()){
  assert.ok(hub.content.includes('href="'+gateXLRoot+subject.slug+'/"'));
  if(i>0)assert.ok(hub.content.includes(subject.code+' · 2026: '+'PQRSTU'[i-1]));
 }
});

test('official subjects, sources and study paths expose every section and a stable anchor for every topic',()=>{
 for(const subject of gateXLSubjects){
  const root=gateXLRoot+subject.slug+'/', study=map.get(root+'study/'), dashboard=map.get(root);
  assert.ok(dashboard.content.includes(subject.officialUrl));
  assert.ok(study.content.includes(subject.officialUrl));
  assert.match(study.content,/syllabus map, not a set of full lessons/);
  assert.doesNotMatch(study.content,/\/unit-\d+\//);
  for(const kind of kinds)assert.ok(dashboard.content.includes('href="'+root+kind+'/"'));
  assert.equal((dashboard.content.match(/studio-previous-papers-artwork/g)||[]).length,1);
  assert.match(dashboard.content,/src="\/assets\/biosins-previous-papers-artwork\.webp"/);
  for(const [i,section] of subject.sections.entries()){
   const url=gateXLSectionUrl(subject,i), page=map.get(url);
   assert.ok(page.title===section.title);
   assert.ok(!dashboard.content.includes('href="'+url+'"'));
   assert.ok(study.content.includes('href="'+url+'"'));
   assert.ok(page.content.includes(subject.officialUrl));
   assert.ok(page.content.includes('href="'+root+'study/"'));
   for(const [n,topic] of section.topics.entries()){
    const id='topic-'+String(n+1).padStart(2,'0');
    assert.equal((page.content.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
    assert.ok(page.content.includes('href="#'+id+'">'+escape(topic)+'</a>'));
   }
   if(i>0)assert.ok(page.content.includes('href="'+gateXLSectionUrl(subject,i-1)+'"'));
   if(i+1<subject.sections.length)assert.ok(page.content.includes('href="'+gateXLSectionUrl(subject,i+1)+'"'));
  }
 }
});

test('preserves legacy addresses without claiming they are numbered 2027 sections or remapping them',()=>{
 for(const subject of old.papers){
  const root=gateXLRoot+subject.slug+'/';
  for(const kind of kinds)assert.ok(map.has(root+kind+'/'));
  const archive=map.get(root+'previous-year-papers/');
  assert.match(archive.content,/has not imported full GATE XL papers here/);
  assert.match(archive.content,/https:\/\/gate2027\.iitm\.ac\.in\/download/);
  assert.doesNotMatch(archive.content,/Attend Mock|Original paper available|<div class="directory-grid/);
  for(const y of yearSlots)assert.ok(map.has(root+'previous-year-papers/'+y+'/'));
  for(const [i] of subject.units.entries()){
   const url=root+'unit-'+String(i+1).padStart(2,'0')+'/';
   assert.match(map.get(url).content,/not a section number in the revised 2027 syllabus/);
   for(const kind of kinds)assert.ok(map.has(url+kind+'/'));
   for(const y of yearSlots)assert.ok(map.has(url+'previous-year-papers/'+y+'/'));
  }
 }
 assert.match(map.get(gateXLRoot+'chemistry/quick-revision/').content,/Something’s cooking!/);
 const published=new Map(makePages().map(p=>[p.path,p]));
 assert.doesNotMatch(published.get(gateXLRoot+'chemistry/quick-revision/').content,/<a class="directory-card"/);
 assert.match(published.get(gateXLRoot+'chemistry/quick-revision/high-yield-tables/').content,/Something’s cooking!/);
 assert.doesNotMatch(map.get(gateXLRoot+'general-aptitude/practice/').content,/data-biology-practice/);
 assert.match(map.get(gateXLRoot+'general-aptitude/practice/').content,/Something’s cooking!/);
});

test('keeps GATE BT and existing CSIR practice outside the GATE XL UI',()=>{
 assert.ok(map.has('/exams/gate-bt/'));
 assert.ok(!map.get('/exams/gate-bt/').styles.includes('/css/gate-xl-2027.css'));
 const csir=map.get('/exams/csir-net/life-sciences/practice/');
 assert.match(csir.content,/data-csir-pace/);
 assert.deepEqual(csir.scripts,['/js/csir-pyp-practice.js']);
 assert.match(map.get('/exams/upessc/zoology/practice/').content,/data-biology-practice/);
});
