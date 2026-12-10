import test from 'node:test';
import assert from 'node:assert/strict';
import {addRelatedStudyLinks} from '../components/related-study.mjs';
import {makePages} from '../components/pages.mjs';

test('substantive study chapters link to the same unit’s genuine resources',()=>{
  const byPath=new Map(makePages().map(p=>[p.path,p]));
  const root='/exams/csir-net/life-sciences/unit-09/';
  const chapter=byPath.get(root+'study/a8/').content;
  assert.ok(chapter.includes('aria-label="More from this unit"'));
  for(const suffix of ['practice/','quick-revision/','previous-year-papers/']){
    const target=root+suffix;
    assert.equal(chapter.split('href="'+target+'"').length-1,1,target);
    assert.ok(byPath.has(target));
  }
  assert.ok(!byPath.get(root+'study/').content.includes('related-study'));
  assert.ok(!byPath.get('/exams/gate-bt/biotechnology/study/').content.includes('related-study'));
});

test('do not promote archives, placeholders, unrelated scopes or duplicate destinations',()=>{
  const unit='/exams/example/life-sciences/unit-01/';
  const chapter={path:unit+'study/chapter/',content:'<article class="note-content"><a href="'+unit+'practice/#start">Practice</a></article>'};
  const cases=[
    {path:unit,content:['practice/','quick-revision/','previous-year-papers/'].map(s=>'<a href="'+unit+s+'">Route</a>').join('')},
    {path:unit+'practice/',content:'<div data-builder></div>'},
    {path:unit+'quick-revision/',content:'<div class="preparation-banner"><a href="/ready/">draft</a></div>'},
    {path:unit+'previous-year-papers/',content:'<a href="'+unit+'previous-year-papers/2024/">2024</a>'},
    {path:unit+'previous-year-papers/2024/',content:'<h1>2024</h1>',indexable:false,libraryHidden:true},
    {path:'/ready/',content:'<h1>Ready</h1>'}
  ];
  assert.deepEqual(addRelatedStudyLinks([chapter,...cases])[0],chapter);
  const hidden={...chapter,indexable:false};
  assert.deepEqual(addRelatedStudyLinks([hidden,...cases])[0],hidden);
});
