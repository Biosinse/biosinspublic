import test from 'node:test';
import assert from 'node:assert/strict';
import {sscArtwork} from '../data/ssc-card-artwork.mjs';
import {makeGeneralExamPages} from '../components/general-exams.mjs';
import {root} from '../data/general-exams.mjs';
test('ten approved SSC PNGs are exact originals and scoped to their correct cards',()=>{
 const pages=makeGeneralExamPages(),p=pages.find(x=>x.path===root+'central/ssc/');
 assert.ok(p);
 const cards=[...p.content.matchAll(/<a class="directory-card ge-category-card ge-ssc-card ge-ssc-art-card" href="([^"]+)">([\s\S]*?)<\/a>/g)];
 assert.equal(cards.length,10);
 assert.equal((p.content.match(/class="directory-card ge-category-card ge-ssc-card/g)||[]).length,10);
 assert.equal((p.content.match(/class="ge-category-medallion"/g)||[]).length,10);
 assert.match(p.bodyClass,/recruitment-hub-page/);
 for(const [slug,art] of Object.entries(sscArtwork)){
   assert.match(art.sha256,/^[a-f0-9]{64}$/);
   assert.equal(art.path,'https://media.biosins.com/media/v1/'+art.sha256+'/'+art.sourcePath);
   assert.ok(art.sourcePath.startsWith('assets/ssc/')&&art.sourcePath.endsWith('.png'));
   assert.ok(art.bytes>0&&art.width>0&&art.height>0);
   const card=cards.find(m=>m[1]===root+'central/ssc/'+slug+'/');assert.ok(card,slug);
   assert.ok(card[2].includes('src="'+art.path+'"'));
   assert.match(card[2],/class="editorial-card-scene"[^>]*><img class="studio-recruitment-group-artwork ge-ssc-artwork"/);
   assert.match(card[2],/class="ge-category-medallion"/);
 }
 for(const other of pages.filter(x=>x!==p))assert.doesNotMatch(other.content,/ge-ssc-artwork/);
});

test('all ten SSC medallions have distinct role-specific glyphs and unique gradient IDs',()=>{
 const pages=makeGeneralExamPages(),p=pages.find(x=>x.path===root+'central/ssc/');
 const expected={"cgl":"ssc-briefcase","chsl":"ssc-certificate","mts":"ssc-toolkit","gd":"ssc-security-shield","cpo":"ssc-police-badge","je":"ssc-engineering-compass","selection-post":"ssc-selection-checklist","stenographer":"ssc-steno-notebook","cht":"ssc-translation-book","delhi-police":"ssc-police-cap"};
 const cards=[...p.content.matchAll(/<a class="directory-card ge-category-card ge-ssc-card(?: ge-ssc-art-card)?" href="([^"]+)">([\s\S]*?)<\/a>/g)];
 assert.equal(cards.length,10);
 const glyphs=new Set();
 for(const [slug,emblem] of Object.entries(expected)){
   const card=cards.find(m=>m[1]===root+'central/ssc/'+slug+'/');assert.ok(card,slug);
   assert.ok(card[2].includes('data-emblem="'+emblem+'"'),slug);
   assert.ok(card[2].includes('id="ge-gold-ssc-'+slug+'"'),slug);
   const glyph=card[2].match(/<\/defs>([\s\S]*?)<\/svg>/)?.[1];
   assert.ok(glyph&&!glyph.includes('undefined'),slug);
   glyphs.add(glyph);
 }
 assert.equal(glyphs.size,10);
 for(const other of pages.filter(x=>x!==p))assert.doesNotMatch(other.content,/data-emblem="ssc-/);
});
