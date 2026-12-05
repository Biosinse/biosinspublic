import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {stories,storyPathForImage} from '../js/explore-stories-data.js';
import {categories,storyPath} from '../data/catalog.mjs';
import {escape} from '../components/ui.mjs';
const pages=new Map(makePages().map(p=>[p.path,p]));
test('all existing Explore publications have sourced research context and preserved routes',()=>{
 for(const s of stories){
 const html=pages.get(storyPathForImage(s.image)).content;
 assert.ok(s.editorialContext.paragraphs.length>=2);
 assert.ok(html.includes('id="story-research"'));assert.ok(html.includes('href="#story-research"'));
 for(const paragraph of s.editorialContext.paragraphs)assert.ok(html.includes(escape(paragraph)));
 assert.equal(new Set(s.refs.map(r=>r[1])).size,s.refs.length);
 if(s.slug==='the-ocean-floor-that-records-earths-magnetic-history'){
  assert.ok(s.refs.some(r=>r[1].includes('10.1029/2020GC009214')));
  assert.ok(s.refs.some(r=>r[1].startsWith('https://pubs.usgs.gov/')));
 }else if(s.image===14){
  assert.ok(s.refs.some(r=>r[1].startsWith('https://academic.oup.com/mnras/article/')));
  assert.ok(s.refs.some(r=>r[1].startsWith('https://science.nasa.gov/')));
 }else{
  assert.ok(s.refs.some(r=>r[1].startsWith('https://pubmed.ncbi.nlm.nih.gov/')||r[1].includes('PMC3805368')));
 }
 }
 const visual=pages.get(storyPath).content;assert.match(visual,/4098863/);assert.match(visual,/786399/);assert.match(visual,/id="story-research"/);
});
test('legacy Explore category URLs lead to actual publications rather than empty preparation pages',()=>{
 for(const c of categories){const p=pages.get('/explore/'+c.slug+'/');assert.ok(p);assert.doesNotMatch(p.content,/preparation-banner|category-grid/);for(const s of stories)assert.ok(p.content.includes(storyPathForImage(s.image)));assert.ok(p.content.includes(storyPath));}
});
