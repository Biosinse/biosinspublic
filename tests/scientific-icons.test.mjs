import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {examSymbol,paperSymbol,scientificSymbol,scientificIcon,papers,exams,unitSymbol} from '../components/scientific-icons.mjs';
import {examDirectory,groups,activeExamsForGroup} from '../data/exam-directory.mjs';
import {gateXLSubjects} from '../components/gate-xl-2027.mjs';
import {readFileSync} from 'node:fs';
const pages=new Map(makePages().map(p=>[p.path,p]));
test('subject icons are meaningful and visually distinct',()=>{
 const expected={'botany':'plant','zoology':'animal','microbiology':'microbe','biochemistry':'molecule','pg-bioinformatics':'data','environment':'ecology','pharmacy':'medicine'};
 for(const [slug,icon] of Object.entries(expected))assert.equal(paperSymbol(slug,slug),icon);
 assert.equal(scientificSymbol('Cell communication and cell signaling'),'signal');
 assert.equal(scientificSymbol('Genetics and inheritance'),'genome');
 assert.equal(scientificSymbol('Animal physiology'),'pulse');
 assert.equal(new Set(examDirectory.map(e=>examSymbol(e.slug))).size,examDirectory.length);
 for(const e of examDirectory){
  const symbol=examSymbol(e.slug);assert.match(scientificIcon(symbol),new RegExp('data-science-icon="'+symbol+'"'));
 }
});
test('exam, subject and unit cards render science icons rather than generic books',()=>{
 const neet=pages.get('/exams/neet-ug/').content;
 assert.match(neet,/data-science-icon="plant"/);
 assert.match(neet,/data-science-icon="animal"/);
 assert.doesNotMatch(neet,/data-science-icon="book"/);
 const gate=pages.get('/exams/gate-xl/').content;
 for(const symbol of ['plant','animal','microbe','molecule','chem','foodtech'])assert.match(gate,new RegExp('data-science-icon="'+symbol+'"'));
 assert.match(pages.get('/exams/gate-xl/zoology/study/').content,/data-science-icon="pulse"/);
 const css=readFileSync(new URL('../css/exam-directory.css',import.meta.url),'utf8');
 assert.match(css,/\.directory-card h3\{font:700/);
});

test('every paper is explicitly mapped and different papers in each exam use distinct icons',()=>{
 for(const exam of examDirectory){
  const symbols=exam.papers.map(p=>{assert.ok(Object.hasOwn(papers,p.slug),exam.slug+'/'+p.slug);const symbol=paperSymbol(p.slug,p.name);assert.match(scientificIcon(symbol),new RegExp('data-science-icon="'+symbol+'"'));return symbol;});
  assert.equal(new Set(symbols).size,symbols.length,exam.slug+' has repeated paper icons');
 }
});

test('every examination has its own valid SVG motif and every unit renders a topic symbol',()=>{
 for(const exam of examDirectory){
  assert.ok(Object.hasOwn(exams,exam.slug),exam.slug);
  assert.match(scientificIcon(examSymbol(exam.slug)),new RegExp('data-science-icon="'+examSymbol(exam.slug)+'"'));
  for(const [group] of groups){const landing=pages.get('/exams/category/'+group+'/').content;const icon=new RegExp('data-science-icon="'+examSymbol(exam.slug)+'"');if(activeExamsForGroup(group).some(e=>e.slug===exam.slug))assert.match(landing,icon);else assert.doesNotMatch(landing,icon);}
  for(const paper of exam.papers){
   const root='/exams/'+exam.slug+'/'+paper.slug+'/';
   if(exam.slug==='gate-xl'){
    const subject=gateXLSubjects.find(s=>s.slug===paper.slug);
    assert.ok(subject,root);
    const study=pages.get(root+'study/').content;
    assert.equal((study.match(/class="gate-xl-topic-icon"/g)||[]).length,subject.sections.length);
    for(const section of subject.sections){
     const symbol=scientificSymbol(section.title,paperSymbol(paper.slug,paper.name));
     assert.match(study,new RegExp('data-science-icon="'+symbol+'"'));
    }
    continue;
   }
   for(const u of paper.units){
    const symbol=unitSymbol(u,paper);
    assert.match(scientificIcon(symbol),new RegExp('data-science-icon="'+symbol+'"'));
    assert.match(pages.get(root+'previous-year-papers/'+(exam.slug==='csir-net'?'by-unit/':'')).content,new RegExp('data-science-icon="'+symbol+'"'));
    assert.match(pages.get(root+'study/').content,new RegExp('data-science-icon="'+symbol+'"'));
    const revision=pages.get(root+'quick-revision/').content;
    if(exam.slug==='csir-net'&&paper.slug==='life-sciences'){
     assert.match(revision,/data-science-icon="data"/);
     assert.match(revision,/data-science-icon="math"/);
     assert.match(pages.get(root+'quick-revision/high-yield-tables/').content,new RegExp('data-science-icon="'+symbol+'"'));
    }else{
     assert.doesNotMatch(revision,/<a class="directory-card"/);
     assert.match(revision,/Something’s cooking!/);
    }
   }
  }
 }
 assert.equal(scientificSymbol('Cell membrane'),'membrane');
 assert.equal(scientificSymbol('Immunology'),'antibody');
 assert.equal(scientificSymbol('Biomolecules and metabolism'),'enzyme');
 assert.equal(scientificSymbol('Electrochemistry'),'battery');
 assert.equal(scientificSymbol('Biochemical engineering and industrial biotechnology'),'factory');
 assert.equal(scientificSymbol('Haematology'),'blood');
 assert.equal(scientificSymbol('System physiology – plant'),'root');
});
test('premium card styling respects motion and keyboard accessibility',()=>{
 const css=readFileSync(new URL('../css/exam-directory.css',import.meta.url),'utf8');
 assert.match(css,/font-weight:750/);
 assert.match(css,/width:60px;height:60px/);
 assert.match(css,/focus-visible/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
