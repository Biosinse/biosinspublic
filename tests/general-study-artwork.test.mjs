import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generalStudyArtwork} from '../data/general-study-artwork.mjs';
import {makeGeneralStudyPages,generalStudyRoot} from '../components/general-study.mjs';
test('five owner-approved General Studies images retain exact original PNG bytes and card mappings',()=>{
 const pages=makeGeneralStudyPages(),p=pages.find(x=>x.path===generalStudyRoot);
 assert.ok(p);
 assert.match(p.bodyClass,/recruitment-hub-page/);
 assert.equal((p.content.match(/class="directory-card ge-category-card ge-study-card/g)||[]).length,10);
 assert.equal((p.content.match(/class="ge-category-medallion"/g)||[]).length,10);
 assert.equal((p.content.match(/class="editorial-card-scene"/g)||[]).length,4);
 assert.equal(Object.keys(generalStudyArtwork).length,5);
 for(const [id,a] of Object.entries(generalStudyArtwork)){
  const b=readFileSync(new URL('..'+a.path,import.meta.url));
  assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(b.readUInt32BE(16),a.width);assert.equal(b.readUInt32BE(20),a.height);
  assert.equal(b[25],6);
  assert.equal(createHash('sha256').update(b).digest('hex'),a.sha256);
  const target=id==='general-kannada'?pages.find(x=>x.path===generalStudyRoot+'languages/'):p;
  const href=id==='general-kannada'?'/subjects/general-kannada/':generalStudyRoot+id+'/';
  const card=target.content.split('</a>').find(x=>x.includes('href="'+href+'"'));
  assert.ok(card?.includes('src="'+a.path+'"'));
 }
 for(const other of pages.filter(x=>x!==p&&x.path!==generalStudyRoot+'languages/'))assert.doesNotMatch(other.content,/ge-study-artwork/);
});
