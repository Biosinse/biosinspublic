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
 const visual=byPath.get(storyPath).content;assert.match(visual,/story-membrane/);assert.match(visual,/Continue with the evidence/);assert.match(visual,/Try the membrane experiments/);
});

test('Explore questions show full question text, never URL metadata or decorative link arrows',()=>{
 const main=byPath.get('/explore/').content,unanswered=byPath.get('/explore/unanswered/').content;
 const preview=main.match(/<div class="ex-question-preview">([\s\S]*?)<\/div>/)[1];
 const list=unanswered.match(/<ol class="ex-questions">([\s\S]*?)<\/ol>/)[1];
 const entries=[...stories].reverse().flatMap(s=>(s.openQuestions||[]).map(item=>({s,q:Array.isArray(item)?item[0]:item,source:Array.isArray(item)?item[1]:''})));
 assert.ok(entries.length>0);
 assert.ok(entries.some(x=>x.source));
 assert.equal((list.match(/<h3>/g)||[]).length,entries.length);
 for(const {s,q,source} of entries){
  assert.ok(list.includes('<h3>'+escape(q)+'</h3>'),q);
  assert.ok(list.includes('href="'+storyPathForImage(s.image)+'"'));
  const article=byPath.get(storyPathForImage(s.image)).content;
  const section=article.match(/<section[^>]*id="story-open-questions"[^>]*>([\s\S]*?)<\/section>/)[1];
  assert.ok(section.includes('<p>'+escape(q)+(source?' <a href="'+escape(source)+'">Research background</a>':'')+'</p>'),q);
 }
 for(const {q} of entries.slice(0,2))assert.ok(preview.includes(escape(q)),q);
 for(const html of [preview,list])assert.doesNotMatch(html,/https?:\/\/|↗/);
 for(const path of ['/explore/','/explore/wonders/','/explore/visual-science/','/explore/unanswered/','/explore/discoveries/','/explore/scale/','/explore/read/','/explore/trails/','/explore/notebook/']){
  const html=byPath.get(path).content;assert.doesNotMatch(html,/↗/,path);
  const visible=html.replace(/<[^>]+>/g,' ');assert.doesNotMatch(visible,/https?:\/\//,path);
 }
});

test('every generated Explore page hides raw URLs and has no trailing decorative link symbols',()=>{
 const pages=[...byPath.values()].filter(p=>p.path.startsWith('/explore/'));
 assert.ok(pages.length>30);
 for(const page of pages){
  const html=page.content.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
  const visible=html.replace(/<[^>]+>/g,' ');
  assert.doesNotMatch(visible,/https?:\/\/|↗/,page.path);
  for(const [,link] of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)){
   assert.doesNotMatch(link.replace(/<[^>]+>/g,' ').trim(),/[→↗➜➝]\s*$/,page.path);
  }
 }
 console.log('Explore text audit: '+pages.length+' generated pages checked');
});
