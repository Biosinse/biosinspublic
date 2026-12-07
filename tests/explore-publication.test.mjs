import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {stories,storyPathForImage} from '../js/explore-stories-data.js';
import {categories,storyPath} from '../data/catalog.mjs';
import {contactEmail} from '../components/contact.mjs';
import {escape} from '../components/ui.mjs';
const pages=makePages(), byPath=new Map(pages.map(p=>[p.path,p]));
test('Explore is a mature publication with only real story and contribution links',()=>{
 const page=byPath.get('/explore/'),html=page.content;
 assert.match(html,/Beyond what we know\./);
 assert.match(html,/BioSins Editorial/);
 assert.doesNotMatch(html,/category-grid|preparation-banner|<form|<button/);
 const reading=byPath.get('/explore/read/').content;for(const s of stories){const path=storyPathForImage(s.image);assert.ok(byPath.has(path));assert.ok(reading.includes('href="'+path+'"'));assert.ok(reading.includes(escape(s.title)),s.slug+' escaped reading room title');}
 assert.ok(reading.includes('href="'+storyPath+'"'));
 for(const c of categories)assert.ok(byPath.has('/explore/'+c.slug+'/'));
 for(const path of ['/explore/','/explore/read/','/explore/contribute/','/explore/contribute/idea/','/explore/contribute/article/','/explore/editorial-policy/']){
 const p=byPath.get(path);assert.ok(p,path);assert.ok(p.styles.includes('/css/explore-publication.css'));
 for(const [,href] of p.content.matchAll(/href="(\/[^"#]*\/)"(?: |>|\n)/g))assert.ok(byPath.has(href),href);
 }
});
test('contribution pages are functional email routes with truthful availability and no minimum',()=>{
 for(const kind of ['idea','article']){
 const html=byPath.get('/explore/contribute/'+kind+'/').content;
 assert.ok(html.includes('mailto:'+contactEmail+'?subject='));
 assert.match(html,/No minimum word or page count/);
 assert.match(html,/not an online upload form/);
 assert.match(html,/Submission does not guarantee publication/);
 assert.doesNotMatch(html,/<form/);
 assert.equal([...html.matchAll(/<input\b[^>]*type="file"[^>]*>/g)].length,1);
 assert.match(html,/<input type="file" accept="\.json,application\/json" data-draft-import>/);
 assert.match(html,/data-draft-backup/);
 assert.match(html,/does not upload it/);
 assert.match(html,/data-explore-draft/);
 assert.match(html,/data-draft-preview/);
 assert.match(html,/aria-describedby="ep-draft-writing-help ep-draft-count"/);
 assert.match(html,/id="ep-draft-writing-help"/);
 assert.match(html,/id="ep-draft-count"/);
 assert.match(html,/data-draft-state/);
 assert.match(html,/data-draft-status role="status" aria-live="polite" aria-atomic="true"/);
 assert.match(html,/data-draft-email-feedback[^>]*role="status"/);
 assert.match(html,/data-draft-preview[^>]*role="region"[^>]*tabindex="0"/);
 assert.match(html,/Manage saved draft/);
 assert.match(html,/data-draft-restore/);
 assert.match(html,/data-draft-email/);
 assert.match(html,/Optional editorial review checklist/);
 assert.match(html,/data-editorial-email=/);
 assert.match(html,/Nothing is uploaded or submitted here/);
 assert.ok(byPath.get('/explore/contribute/'+kind+'/').scripts.includes('/js/explore-contributor.js'));
 }
 assert.match(byPath.get('/explore/editorial-policy/').content,/not formal peer review/);
});

test('magazine gateways lead to distinct nonempty experiences; Daily Why stays separate',()=>{const html=byPath.get('/explore/').content;assert.match(html,/ep-issue-nav/);const keys=['wonders','visual-science','unanswered','discoveries','scale','read','trails','daily-why','notebook'];for(const key of keys){const path='/explore/'+key+'/';const page=byPath.get(path);assert.ok(page,path);assert.ok(html.includes('href="'+path+'"'));assert.ok(html.includes('data-ex-gateway="'+key+'"'));if(key!=='daily-why')assert.ok(page.content.includes('data-ex-page="'+key+'"'));assert.doesNotMatch(page.content,/preparation-banner|category-grid/);}assert.doesNotMatch(html,/href="\/explore\/daily-why\/why-/);const reading=byPath.get('/explore/read/').content;for(const s of stories)assert.ok(reading.includes('href="'+storyPathForImage(s.image)+'"'));assert.match(byPath.get('/explore/scale/').content,/data-scale-select/);assert.match(byPath.get('/explore/visual-science/').content,/data-membrane/);assert.match(byPath.get('/explore/notebook/').content,/\/explore\/contribute\/idea\//);});
