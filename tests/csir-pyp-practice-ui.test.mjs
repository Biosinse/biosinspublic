import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
import {filterRecords,selectRecords,gradeRecord,scoreRecords} from '../js/csir-pyp-practice-model.mjs';

const root='/exams/csir-net/life-sciences/';
const record=(id,part,primary,related=[],status='reviewed')=>({
 id,part,primary,related,provenance:{reviewStatus:status},
 grading:{acceptedChoices:[2,4],positive:part==='B'?2:4,negative:part==='B'?.5:1}
});
const tag=(unitId,sectionId,subsectionId)=>({unitId,sectionId,subsectionId});
const a=record('first','B',tag('u01','u01-a','u01-a-01'));
const b=record('second','C',tag('u02','u02-a','u02-a-01'),[tag('u01','u01-b','u01-b-02')]);
const hold=record('held','B',tag('u01','u01-a','u01-a-01'),[],'unreviewed');
const unsupported=record('aptitude','A',a.primary);

test('practice UI is on the subject and all unit routes; unrelated exams preserve starter practice',()=>{
 const pages=makeDirectoryPages();
 const csir=pages.filter(page=>page.path.startsWith(root)&&page.path.endsWith('/practice/'));
 assert.equal(csir.length,15);
 for(const page of csir){
  const n=page.path.match(/unit-(\d\d)/)?.[1];
  assert.ok(page.content.includes('data-initial-unit="'+(n?'u'+n:'')+'"'));
  assert.match(page.content,/data-csir-pace\b/);
  assert.match(page.content,/csir-pyp-practice-bank\.json/);
  assert.ok(page.styles.includes('/css/past-paper.css'));
  assert.ok(page.styles.includes('/css/csir-pyp-practice.css'));
  assert.deepEqual(page.scripts,['/js/csir-pyp-practice.js']);
 }
 const legacy=pages.find(page=>page.path==='/exams/upessc/zoology/practice/');
 assert.ok(legacy?.content.includes('data-biology-practice'));
 assert.deepEqual(legacy.scripts,['/js/biology-practice.js']);
});

test('filter by part and a complete syllabus tag; never include holds or canonical duplicates',()=>{
 const rows=[a,b,{...a},hold,unsupported];
 assert.deepEqual(filterRecords(rows),[a,b]);
 assert.deepEqual(filterRecords(rows,{unit:'u01',part:'C'}),[b]);
 assert.deepEqual(filterRecords(rows,{unit:'u01',section:'u01-b',subsection:'u01-b-02'}),[b]);
 assert.deepEqual(filterRecords(rows,{unit:'u02',section:'u01-b'}),[]);
 assert.deepEqual(filterRecords(rows,{unit:'u01',subsection:'u01-a-01',part:'B'}),[a]);
});

test('choose an exact unique sample with optional order and explicit invalid count errors',()=>{
 assert.deepEqual(selectRecords([a,b],2,'bank'),[a,b]);
 assert.deepEqual(selectRecords([a,b],1,'shuffle',()=>0),[b]);
 for(const n of [0,2.5,3,NaN,''])assert.throws(()=>selectRecords([a,b],n),RangeError);
 const large=Array.from({length:177},(_,i)=>({...a,id:'record-'+i}));
 assert.equal(selectRecords(large,177,'bank').length,177);
 assert.throws(()=>selectRecords(large,178,'bank'),RangeError);
});

test('uses official multiple choices, Part B/C negative marks, zero skips, and attempted accuracy',()=>{
 assert.deepEqual(gradeRecord(a,4),{outcome:'correct',marks:2});
 assert.deepEqual(gradeRecord(a,1),{outcome:'wrong',marks:-.5});
 assert.deepEqual(gradeRecord(b,0),{outcome:'skipped',marks:0});
 assert.deepEqual(scoreRecords([a,b],new Map([[a.id,3],[b.id,2]])),
  {total:2,correct:1,wrong:1,skipped:0,marks:3.5,maxMarks:6,accuracy:50});
 assert.deepEqual(scoreRecords([a,b],new Map()),
  {total:2,correct:0,wrong:0,skipped:2,marks:0,maxMarks:6,accuracy:0});
});
