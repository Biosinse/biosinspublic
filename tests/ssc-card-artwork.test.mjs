import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {sscArtwork} from '../data/ssc-card-artwork.mjs';
import {makeGeneralExamPages} from '../components/general-exams.mjs';
import {root} from '../data/general-exams.mjs';
test('six approved SSC PNGs are exact originals and scoped to their correct cards',()=>{
 const pages=makeGeneralExamPages(),p=pages.find(x=>x.path===root+'central/ssc/');
 assert.ok(p);
 const cards=[...p.content.matchAll(/<a class="directory-card ge-ssc-art-card" href="([^"]+)">([\s\S]*?)<\/a>/g)];
 assert.equal(cards.length,6);
 for(const [slug,art] of Object.entries(sscArtwork)){
   const bytes=readFileSync(new URL('..'+art.path,import.meta.url));
   assert.equal(createHash('sha256').update(bytes).digest('hex'),art.sha256,slug+' original must be byte-identical');
   assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
   assert.equal(bytes.readUInt32BE(16),art.width);assert.equal(bytes.readUInt32BE(20),art.height);assert.equal(bytes[25],6,'RGBA PNG required');
   const card=cards.find(m=>m[1]===root+'central/ssc/'+slug+'/');assert.ok(card,slug);
   assert.ok(card[2].includes('src="'+art.path+'"'));
 }
 for(const other of pages.filter(x=>x!==p))assert.doesNotMatch(other.content,/ge-ssc-artwork/);
});
