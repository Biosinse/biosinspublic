import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {shell} from '../components/ui.mjs';
import {readFileSync} from 'node:fs';
const pages=makePages();
test('homepage exposes a single prominent English Practice card',()=>{
 const html=pages.find(p=>p.path==='/').content;
 assert.match(html,/class="hub-quick-card home-practice-card" href="\/exams\/english-practice\/"/);
 assert.equal((html.match(/href="\/exams\/english-practice\/"/g)||[]).length,1);
 assert.ok(html.indexOf('hub-home-paths')<html.indexOf('home-practice-card'));
 assert.ok(html.indexOf('home-practice-card')<html.indexOf('hub-home-footer'));
 assert.doesNotMatch(html,/class="hub-beyond-grid"/);
});
test('shared navigation distinguishes current page and current section',()=>{
 const html=shell({title:'Test',description:'Test',content:'Test',pillar:'exams',path:'/exams/example/'});
 assert.match(html,/href="\/biology\/" aria-current="location"/);
 assert.match(html,/<nav id="mobile-nav"[^>]*hidden>/);
 assert.match(html,/<a href="\/saved\/">My learning/);
 const landing=shell({title:'Test',description:'Test',content:'Test',pillar:'',path:'/biology/'});
 assert.match(landing,/href="\/biology\/" aria-current="page"/);
 const general=shell({title:"Test",description:"Test",content:"Test",pillar:"exams",path:"/exams/general/"});
 assert.match(general,/href="\/exams\/general\/" aria-current="page"/);
});
test('responsive navigation CSS and script share a breakpoint',()=>{
 const css=readFileSync(new URL('../css/premium.css',import.meta.url),'utf8');
 const js=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 assert.match(css,/max-width:1000px/);
 assert.match(js,/min-width: 1001px/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
