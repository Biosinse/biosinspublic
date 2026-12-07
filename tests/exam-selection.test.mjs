import test from 'node:test';
import assert from 'node:assert/strict';
import {buildExamSelection} from '../components/exam-selection.mjs';
import {makePages} from '../components/pages.mjs';
test('personal exam catalogue has real destinations and distinct stable identities',()=>{
 const pages=makePages(),paths=new Set(pages.map(p=>p.path)),tree=buildExamSelection(pages);
 assert.deepEqual(tree.map(n=>n.label),['Biology & Life Sciences','General Competitive Exams']);
 const leaves=[];function visit(nodes){for(const n of nodes){assert.ok(n.label);if(n.children){assert.ok(n.children.length);visit(n.children);}else{assert.ok(paths.has(n.path),n.path);assert.ok(n.id);leaves.push(n);}}}visit(tree);
 assert.ok(leaves.length>50);assert.equal(new Set(leaves.map(n=>n.id)).size,leaves.length);
 for(const path of ['/exams/csir-net/life-sciences/','/exams/general/central/ssc/cgl/','/exams/general/state/karnataka/fda-sda/'])assert.ok(leaves.some(n=>n.path===path),path);
 const home=pages.find(p=>p.path==='/');
 assert.ok(home.content.indexOf('id="my-exams"')>home.content.indexOf('id="studio-heading"'));
 assert.ok(home.content.indexOf('id="my-exams"')<home.content.indexOf('id="home-general-title"'));
 assert.ok(home.scripts.includes('/js/exam-selection.js'));
 assert.doesNotMatch(home.content,/data-workspace-recent|data-workspace-favourites|data-continue/);
});
