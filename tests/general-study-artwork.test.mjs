import test from 'node:test';
import assert from 'node:assert/strict';
import {decorateCards} from '../components/card-visuals.mjs';
import {generalStudyArtwork} from '../data/general-study-artwork.mjs';
import {makeGeneralStudyPages,generalStudyRoot} from '../components/general-study.mjs';
test('eleven owner-approved General Studies images retain exact original PNG bytes and card mappings',()=>{
 const pages=makeGeneralStudyPages(),p=pages.find(x=>x.path===generalStudyRoot);
 assert.ok(p);
 assert.match(p.bodyClass,/recruitment-hub-page/);
 assert.equal((p.content.match(/class="directory-card ge-category-card ge-study-card/g)||[]).length,10);
 assert.equal((p.content.match(/class="ge-category-medallion"/g)||[]).length,10);
 assert.equal((p.content.match(/class="editorial-card-scene"/g)||[]).length,10);
 assert.equal(Object.keys(generalStudyArtwork).length,11);
 for(const [id,a] of Object.entries(generalStudyArtwork)){
  assert.match(a.sha256,/^[a-f0-9]{64}$/);
  const base='https://media.biosins.com/media/v1/'+a.sha256+'/'+a.sourcePath;
  const versioned=['environment-sustainability','english','computer-knowledge','banking-financial-awareness','teaching-research-aptitude','quantitative-aptitude'].includes(id);
  assert.equal(a.path,base+(versioned?'?v='+a.sha256.slice(0,12):''));
  assert.ok(a.sourcePath.startsWith('assets/general-study/')&&a.sourcePath.endsWith('.png'));
  assert.ok(a.bytes>0&&a.width>0&&a.height>0);
  const target=id==='general-kannada'?pages.find(x=>x.path===generalStudyRoot+'languages/'):p;
  const href=id==='general-kannada'?'/subjects/general-kannada/':generalStudyRoot+id+'/';
  const card=target.content.split('</a>').find(x=>x.includes('href="'+href+'"'));
  assert.ok(card?.includes('src="'+a.path+'"'));
 }
 for(const other of pages.filter(x=>x!==p&&x.path!==generalStudyRoot+'languages/'))assert.doesNotMatch(other.content,/ge-study-artwork/);
});

test('final rendered General Studies cards have only the approved artwork and no legacy scenes',()=>{
 const pages=makeGeneralStudyPages();
 const root=pages.find(x=>x.path===generalStudyRoot);
 const languages=pages.find(x=>x.path===generalStudyRoot+'languages/');
 for(const [page,expected] of [[root,10],[languages,1]]){
  const rendered=decorateCards(page.content);
  const cards=[...rendered.matchAll(/<a\b([^>]*\bclass="[^"]*\bge-study-card\b[^"]*"[^>]*)>([\s\S]*?)<\/a>/g)];
  assert.equal(cards.length,expected);
  for(const [,attrs,body] of cards){
   const href=attrs.match(/\bhref="([^"]+)"/)?.[1];
   const id=href==='/subjects/general-kannada/'?'general-kannada':href.slice(generalStudyRoot.length,-1);
   const art=generalStudyArtwork[id];
   assert.equal((body.match(/class="editorial-card-scene"/g)||[]).length,art?1:0,href);
   assert.equal((body.match(/<img\b/g)||[]).length,art?1:0,href);
   if(art)assert.ok(body.includes('src="'+art.path+'"'),href);
   assert.equal((body.match(/class="ge-category-medallion"/g)||[]).length,1,href);
  }
 }
});
