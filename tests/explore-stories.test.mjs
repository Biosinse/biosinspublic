import test from 'node:test';
import assert from 'node:assert/strict';
import {stories,additionalPhotos,storyPathForImage} from '../js/explore-stories-data.js';
import {photos} from '../js/biology-discovery-data.js';
import {discoveryStory,exploreDiscoveries} from '../components/explore-stories.mjs';
import {biologyDiscovery} from '../components/biology-discovery.mjs';
import {curiosityStories,curiosityPhotos} from '../js/explore-curiosity-batch-01.js';

import {earthStories,earthPhotos} from '../js/explore-curiosity-batch-02.js';

test('original science features preserve their existing routes and R2 imagery',()=>{
 const original=['life-without-sunlight','extreme-survivors','the-microscopic-world','natures-living-lights'];
 original.forEach((slug,i)=>{
  assert.equal(storyPathForImage(i),'/explore/discoveries/'+slug+'/');
  assert.match(photos[i].url,/^https:\/\/media\.biosins\.com\//);
  assert.ok(biologyDiscovery().includes(storyPathForImage(i)));
 });
 assert.ok(additionalPhotos.slice(0,6).every(p=>p.url.startsWith('https://media.biosins.com/')));
});
test('all published features contain complete text, multiple credited images and real story links',()=>{
 const all=[...photos,...additionalPhotos];
 assert.equal(new Set(stories.map(s=>s.slug)).size,stories.length);
 assert.equal(new Set(stories.map(s=>s.image)).size,stories.length);
 for(const s of stories){
  const html=discoveryStory(s);
  assert.ok(s.blocks.filter(Array.isArray).length>=5);
  assert.ok((html.match(/class="bio-story-figure/g)||[]).length>=2);
  assert.match(html,/Further reading/);
  assert.match(html,/creativecommons.org/);
  assert.ok(exploreDiscoveries().includes(storyPathForImage(s.image)));
  for(const index of [s.image,...s.blocks.filter(b=>!Array.isArray(b)).map(b=>b.photo)]){
   const p=all[index];assert.ok(p);assert.ok(p.alt&&p.author&&p.source&&p.licenseUrl&&p.width>0&&p.height>0);
  }
 }
});
test('new curiosity features include optional learning sections and attributed visuals',()=>{
 assert.equal(curiosityStories.length,3);assert.equal(curiosityPhotos.length,6);
 for(const s of curiosityStories){
  assert.ok(stories.includes(s));
  const html=discoveryStory(s);
  assert.match(html,/id="story-study"/);assert.match(html,/href="#story-study"/);
  assert.match(html,/Study companion/);
  assert.ok(s.study.facts.length>=8);assert.ok(s.study.mechanism.length>=5);
  assert.ok(s.study.concepts.length>=4);assert.ok(s.study.questions.length>=3);
  assert.ok(s.refs.length>=4);
  assert.match(html,/Terminology/);assert.doesNotMatch(html,/bio-study-questions/);assert.match(html,/bio-study-flow/);
 }
});

test('Interdisciplinary batch features retain independent study companions, routes and media credits',()=>{
 assert.equal(earthStories.length,3);assert.equal(earthPhotos.length,6);
 const all=[...photos,...additionalPhotos];
 for(const s of earthStories){
  assert.ok(stories.includes(s));assert.ok(s.refs.length>=4);
  assert.ok(s.study.facts.length>=8);assert.ok(s.study.mechanism.length>=5);assert.ok(s.study.concepts.length>=4);assert.ok(s.study.questions.length>=3);
  assert.ok(earthPhotos.includes(all[s.image]));
  assert.ok(s.blocks.some(b=>!Array.isArray(b)&&earthPhotos.includes(all[b.photo])));
  const html=discoveryStory(s);assert.match(html,/id="story-study"/);assert.match(html,/href="#story-study"/);assert.match(html,/Terminology/);assert.doesNotMatch(html,/bio-study-questions/);
  assert.ok(exploreDiscoveries().includes(storyPathForImage(s.image)));
 }
});

test('verified external previews preserve full-resolution and credit links',()=>{
 const all=[...photos,...additionalPhotos];const displayed=all.filter(p=>p.displayUrl);assert.ok(displayed.length>=5);
 for(const p of displayed){
  assert.equal(new URL(p.displayUrl).hostname,'thumb.wikimedia.org');
  assert.equal(new URL(p.url).hostname,'upload.wikimedia.org');
  const index=all.indexOf(p),s=stories.find(s=>s.image===index||s.blocks.some(b=>!Array.isArray(b)&&b.photo===index));
  const html=discoveryStory(s);
  assert.ok(html.includes('src="'+p.displayUrl+'"'));
  assert.ok(html.includes('href="'+p.url+'"'));
  assert.match(html,/Reduced-resolution preview/);
 }
});

test('reconstructed vent article has a sourced accessible schematic and linked terminology',()=>{const s=stories.find(s=>s.slug==='life-without-sunlight');const html=discoveryStory(s);assert.ok(s.blocks.filter(Array.isArray).length>=10);assert.match(html,/bio-premium-reader/);assert.match(html,/vent-diagram-desc/);assert.match(html,/story-open-questions/);assert.ok(s.study.terminology.every(t=>t.length===3&&t[2].startsWith('https://')));for(const t of s.study.terminology)assert.ok(html.includes('href="'+t[2]+'"'));assert.ok(s.refs.some(r=>r[1].includes('s41564-024-01704-y')));});
