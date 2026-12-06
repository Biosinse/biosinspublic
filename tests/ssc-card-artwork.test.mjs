import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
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
   const bytes=readFileSync(new URL('..'+art.path,import.meta.url));
   assert.equal(createHash('sha256').update(bytes).digest('hex'),art.sha256,slug+' original must be byte-identical');
   assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
   assert.equal(bytes.readUInt32BE(16),art.width);assert.equal(bytes.readUInt32BE(20),art.height);assert.equal(bytes[25],6,'RGBA PNG required');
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
