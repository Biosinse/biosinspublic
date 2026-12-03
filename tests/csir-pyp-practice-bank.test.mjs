import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import { createCsirAudit } from '../data/csir-pyp-audit.mjs';
import { assembleCsirPractice,csirPracticeReviewDigest,csirPracticeCoverage,csirPracticeRecords,csirPracticeTaxonomy,csirPracticeSyllabus } from '../data/csir-pyp-practice-bank.mjs';
import { originalPaper } from '../data/past-papers.mjs';

const audit=createCsirAudit();
const p=(o)=>originalPaper('csir-net','life-sciences',o.year,o.cycle,o.entry);
test('CSIR past-paper audit reconciles original positions, syllabus, keys, aliases, and real source gaps',()=>{
 const c=audit.counts;
 assert.equal(c.positions,c.publishedPapers*145);
 assert.equal(c.positions,c.partA+c.partB+c.partC);
 assert.equal(c.archiveSlots,c.publishedPapers+c.pendingPapers+c.scheduledPapers);
 assert.equal(c.publishedPapers,c.officialPapers+c.independentPapers);
 assert.equal(c.officialScorableBC,c.canonicalCandidates+c.confirmedAliases+c.unresolvedBookletAliases);
 assert.equal(new Set(audit.candidates.map(r=>r.id)).size,c.canonicalCandidates);
 assert.equal(new Set(audit.duplicateReview.map(r=>r.id)).size,c.unresolvedBookletAliases);
 assert.ok(c.nativeTableBlocks>0&&c.figureAssets>0&&c.heldPositions>0);
 assert.ok(audit.holds.some(r=>r.year===2011)&&audit.holds.some(r=>r.year===2014));
 assert.ok(audit.scheduled.some(r=>r.year===2026));
 assert.equal(csirPracticeTaxonomy.length,14);
 assert.equal(csirPracticeTaxonomy.flatMap(u=>u.sections).length,101);
 assert.equal(new Set(csirPracticeTaxonomy.flatMap(u=>u.sections.flatMap(s=>s.subsections.map(t=>t.id)))).size,194);
 assert.match(csirPracticeSyllabus.url,/csirhrdg\.res\.in\/.*Merged_Syllabus_CSIR-DBT_21Jan2026\.pdf/u);
});
test('published practice retains approved original figures, native data and canonical official scoring only',()=>{
 const c=csirPracticeCoverage;
 assert.equal(c.canonicalCandidates,c.untagged+c.reviewed);
 assert.equal(c.reviewed,c.accepted+c.safetyOmitted+c.reviewOmitted);
 assert.equal(c.accepted,c.acceptedPartB+c.acceptedPartC);
 assert.equal(c.accepted,csirPracticeRecords.length);
 for(const r of csirPracticeRecords){
  assert.match(r.part,/^[BC]$/u);
  const q=p(r.origins[0]).questions[r.origins[0].questionNumber-1];
  assert.deepEqual(r.question.optionText,q.optionText);
  assert.equal(r.question.stem,q.stem);
  assert.equal(r.question.image,q.image);
  assert.deepEqual(r.question.optionFigures,q.optionFigures);
  assert.deepEqual(r.grading.acceptedChoices,p(r.origins[0]).answerKey[q.id].map(id=>q.options.indexOf(id)+1).sort((a,b)=>a-b));
  for(const o of r.origins){
   const source=p(o), alias=source.questions[o.questionNumber-1];
   assert.equal(source.answerKeyType,'official-source-copy');
   assert.ok(!alias.withheld&&Array.isArray(source.answerKey[alias.id]));
   assert.match(o.readerUrl,new RegExp(`/previous-year-papers/${o.year}/${o.cycle}/${o.entry}/view/#question-${o.questionNumber}$`,'u'));
   assert.ok(o.keyUrl===source.keySource || o.year===2024 && o.cycle==='december' && o.keyUrl.endsWith(o.entry==='shift-1'?'#page=4':'#page=5'));
  }
 }
 const pathway=csirPracticeRecords.find(r=>r.id==='2015/december/set-a:q115');
 assert.equal(pathway.primary.subsectionId,'u08-a-02');
 assert.deepEqual(pathway.grading,{acceptedChoices:[2],positive:4,negative:1});
 assert.match(pathway.question.image,/set-a\/figure-115\.png$/u);
 assert.ok(!csirPracticeRecords.some(r=>r.id==='2025/june/shift-1:q123'));
});
test('practice publishing fails closed on stale, duplicated, malformed or unsafe review metadata',()=>{
 const r=audit.candidates.find(q=>q.id==='2015/december/set-a:q115');
 const t={unitId:'u08',sectionId:'u08-a',subsectionId:'u08-a-02'};
 const s={id:r.id,contentSha256:csirPracticeReviewDigest(r),status:'reviewed',primary:t,related:[],topicRationale:'Identifies gene interaction from a genetic cross.'};
 assert.equal(assembleCsirPractice(audit,[['good',[s]]]).records.length,1);
 assert.throws(()=>assembleCsirPractice(audit,[['stale',[{...s,contentSha256:'stale'}]]]),/stale/u);
 assert.throws(()=>assembleCsirPractice(audit,[['duplicate',[s,s]]]),/duplicate/u);
 assert.throws(()=>assembleCsirPractice(audit,[['invalid topic',[{...s,primary:{...t,unitId:'u13'}}]]]),/Invalid reviewed/u);
 assert.throws(()=>assembleCsirPractice(audit,[['held content',[{...s,status:'withheld'}]]]),/cannot include/u);
 const {id,contentSha256}=s;
 assert.equal(assembleCsirPractice(audit,[['held',[{id,contentSha256,status:'withheld'}]]]).records.length,0);
});

test('initial review closes the canonical queue without treating editorial or alias holds as published questions',()=>{
 if(csirPracticeCoverage.canonicalCandidates===3541){
  assert.equal(csirPracticeCoverage.untagged,0);
  assert.equal(csirPracticeCoverage.reviewed,csirPracticeCoverage.canonicalCandidates);
 }
 const held=JSON.parse(readFileSync(new URL('../data/csir-pyp-review/unresolved-variant-holds.json',import.meta.url),'utf8'));
 assert.equal(new Set(held.map(r=>r.aliasId)).size,held.length);
 const unresolved=new Set(audit.duplicateReview.map(r=>r.id));
 assert.ok(held.every(row=>unresolved.has(row.aliasId)));
 if(csirPracticeCoverage.canonicalCandidates===3541)assert.equal(held.length,unresolved.size);
 assert.ok(csirPracticeCoverage.safetyOmitted>0&&csirPracticeCoverage.reviewOmitted>0);
 const id='2015/december/set-a:q126';
 const n=csirPracticeRecords.find(r=>r.id===id);
 assert.match(n.question.optionText[3],/Nitrosomonas/u);
 assert.deepEqual(n.grading.acceptedChoices,[3]);
 assert.ok(n.origins.some(o=>o.entry==='set-b'&&o.questionNumber===125));
 assert.ok(n.origins.some(o=>o.entry==='set-c'&&o.questionNumber===125));
});
