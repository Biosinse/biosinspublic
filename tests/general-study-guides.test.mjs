import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {generalStudyRoot,generalStudySubjects} from '../components/general-study.mjs';
import {csirPracticeTaxonomy} from '../data/csir-pyp-practice-bank.mjs';
const pages=makePages(),map=new Map(pages.map(p=>[p.path,p]));
test('general study is independent of exam revision, with Kannada and email request',()=>{
 assert.equal(generalStudySubjects.length,10);
 const home=map.get(generalStudyRoot).content;
 for(const [id,title] of generalStudySubjects){assert.ok(map.has(generalStudyRoot+id+'/'));assert.ok(home.includes(generalStudyRoot+id+'/'));}
 assert.doesNotMatch(home,/Engineering &amp; Technical Subjects|Professional &amp; Specialised Subjects|Quick Revision/);
 const lang=map.get(generalStudyRoot+'languages/').content;
 assert.match(lang,/href="\/subjects\/general-kannada\/"/);
 assert.match(lang,/mailto:support@biosins\.com\?subject=/);
 const englishRevision=generalStudyRoot+'english/quick-revision/';
 assert.ok(map.has(englishRevision));
 for(const p of pages.filter(p=>p.path.startsWith(generalStudyRoot))){
  const links=[...p.content.matchAll(/href="([^"]*quick-revision\/[^"]*)"/g)].map(match=>match[1]);
  assert.ok(links.every(path=>path===englishRevision),p.path);
 }
});
test('verified CSIR syllabus shows every unit, section and subsection; CGL pattern uses notice-specific timings',()=>{
 const root='/exams/csir-net/life-sciences/';
 const syllabus=map.get(root+'syllabus/').content;
 assert.equal((syllabus.match(/<details class="directory-notice">/g)||[]).length,14);
 for(const u of csirPracticeTaxonomy){assert.ok(syllabus.includes(u.label.replaceAll('&','&amp;')));for(const s of u.sections)for(const t of s.subsections)assert.ok(syllabus.includes(t.label.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')),t.id);}
 assert.match(map.get(root+'exam-pattern/').content,/180 minutes · 200 marks/);
 const cgl='/exams/general/central/ssc/cgl/';
 const pattern=map.get(cgl+'exam-pattern/').content;
 assert.match(pattern,/390 merit marks/);assert.match(pattern,/Paper I/);assert.match(pattern,/Data Entry Speed Test/);
 assert.ok(map.get(cgl).content.includes(cgl+'syllabus/'));
});
test('public feedback opens email instead of GitHub issue composer',()=>{
 for(const path of ['/','/contribute/']){const h=map.get(path).content;assert.match(h,/mailto:support@biosins\.com/);assert.doesNotMatch(h,/github\.com\/Biosinse\/biosinspublic\/issues\/new/);}
});

test('shared resources are grouped under their own subjects and homepage feedback has matching buttons',()=>{
 const h=map.get('/').content;
 assert.doesNotMatch(h,/home-shared-subjects|Aptitude &amp; Exam Support/);
 const feedback=h.match(/<div class="open-actions">([\s\S]*?)<\/div>/)[1];
 assert.equal((feedback.match(/class="button button-outline"/g)||[]).length,3);
 assert.match(feedback,/Suggest a topic/);assert.match(feedback,/Report an error/);assert.match(feedback,/See what we are building/);
 assert.equal((feedback.match(/href="mailto:/g)||[]).length,2);
 assert.doesNotMatch(feedback,/>support@biosins\.com</);
 const english=map.get(generalStudyRoot+'english/').content;
 assert.ok(english.includes('href="'+generalStudyRoot+'english/mbook/"'));
 assert.match(map.get(generalStudyRoot+'general-awareness/').content,/href="\/subjects\/state-gk\/"/);
});
