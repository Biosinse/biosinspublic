import test from 'node:test';
import assert from 'node:assert/strict';
import {buildExamSelection} from '../components/exam-selection.mjs';
import {makePages} from '../components/pages.mjs';
test('personal exam catalogue offers Biology & Life Sciences exams with real destinations',()=>{
 const pages=makePages(),paths=new Set(pages.map(p=>p.path)),tree=buildExamSelection(pages);
 assert.deepEqual(tree.map(n=>n.label),['Biology & Life Sciences']);
 const leaves=[];function visit(nodes){for(const n of nodes){assert.ok(n.label);if(n.children){assert.ok(n.children.length);visit(n.children);}else{assert.ok(paths.has(n.path),n.path);assert.ok(n.id);leaves.push(n);}}}visit(tree);
 assert.ok(leaves.length>=12);
 assert.deepEqual(tree[0].children.map(n=>n.children.length),[4,3,3,2]);
 assert.ok(leaves.some(n=>n.path==='/exams/csir-net/life-sciences/'));
 assert.ok(!JSON.stringify(tree).includes('/exams/general/'));
 const home=pages.find(p=>p.path==='/');
 assert.ok(home.content.indexOf('id="my-exams"')>home.content.indexOf('id="studio-heading"'));
 assert.ok(home.content.indexOf('id="my-exams"')<home.content.indexOf('id="home-exam-prep-title"'));
 assert.ok(home.scripts.includes('/js/exam-selection.js'));
 assert.doesNotMatch(home.content,/data-workspace-recent|data-workspace-favourites|data-continue/);
});
