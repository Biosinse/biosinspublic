import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {stories,storyPathForImage,additionalPhotos} from '../js/explore-stories-data.js';
import {photos} from '../js/biology-discovery-data.js';
import {storyPath} from '../data/catalog.mjs';
import {readerMinutes} from '../components/explore-reader.mjs';
import {escape} from '../components/ui.mjs';
const byPath=new Map(makePages().map(p=>[p.path,p]));
test('all five Explore readers have real controls, anchors, and correct script wiring',()=>{
 for(const path of [...stories.map(s=>storyPathForImage(s.image)),storyPath]){
 const p=byPath.get(path);assert.ok(p,path);const html=p.content;
 assert.ok(p.scripts.includes('/js/explore-reader.js'));assert.ok(p.styles.includes('/css/explore-stories.css'));
 for(const marker of ['data-explore-reader','data-story-article','data-story-save','data-story-share','data-story-print','data-story-progress','data-reading-size','data-reading-theme','bio-reader-contents','bio-reader-end'])assert.ok(html.includes(marker),path+' '+marker);
 for(const [,id] of html.matchAll(/href="#(story-[^"]+)"/g))assert.ok(html.includes('id="'+id+'"'),path+' '+id);
 assert.match(html,/href="\/explore\/read\/"/);
 }
 assert.equal(readerMinutes([Array(361).fill('word').join(' ')]),3);
});
test('editorial reader preserves every original scientific paragraph, heading, reference, and photograph credit',()=>{
 const all=[...photos,...additionalPhotos];
 for(const s of stories){const html=byPath.get(storyPathForImage(s.image)).content;
 for(const b of s.blocks){if(Array.isArray(b)){assert.ok(html.includes('<p>'+escape(b[1])+'</p>'));if(b[0])assert.ok(html.includes(escape(b[0])+'</h2>'));}else{const p=all[b.photo];for(const field of ['url','alt','author','source','license','licenseUrl'])assert.ok(html.includes(escape(p[field])),field);}}
 for(const [label,url] of s.refs){assert.ok(html.includes(escape(label)));assert.ok(html.includes(escape(url)));}
 const lead=all[s.image];for(const field of ['url','alt','author','source','license','licenseUrl'])assert.ok(html.includes(escape(lead[field])),field);
 assert.ok(html.includes(escape(s.caption)));
 assert.equal((html.match(/class="bio-story-card"/g)||[]).length,2);
 }
 const visual=byPath.get(storyPath).content;assert.match(visual,/story-membrane/);assert.match(visual,/Continue with the evidence/);assert.match(visual,/Read about the membrane experiments/);
});
