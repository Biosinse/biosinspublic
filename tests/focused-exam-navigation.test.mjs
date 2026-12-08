import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {buildExamSelection} from '../components/exam-selection.mjs';
import {groups,activeExamSlugs,examDirectory} from '../data/exam-directory.mjs';
import {directoryLanding} from '../components/exam-directory.mjs';
import {recruitmentGroups} from '../components/general-exams.mjs';
const pages=makePages();
const byPath=new Map(pages.map(p=>[p.path,p]));
const cards=html=>[...html.matchAll(/<a class="directory-card" href="([^"]+)"/g)].map(m=>m[1]);
const routes={ug:['/exams/kcet/biology/','/exams/cuet/ug/','/exams/neet-ug/','/exams/kset/'],pg:['/exams/gate-xl/','/exams/gate-bt/biotechnology/','/exams/gate-ey/ecology-evolution/'],research:['/exams/csir-net/life-sciences/','/exams/gate-xl/','/exams/gate-bt/biotechnology/'],teaching:['/exams/set-slet/','/exams/kset/']};
test('CSIR is the only active biology destination and archived definitions survive',()=>{assert.deepEqual(cards(directoryLanding()),['/exams/csir-net/life-sciences/']);assert.deepEqual(cards(byPath.get('/exams/category/research/').content),['/exams/csir-net/life-sciences/']);assert.ok(examDirectory.some(e=>e.slug==='jgeebils'));assert.ok(examDirectory.some(e=>e.group==='applied'));});

test('local exam selector only advertises the approved public scope',()=>{const tree=buildExamSelection(pages);const leaves=[];function visit(n){if(n.children)n.children.forEach(visit);else leaves.push(n.path);}tree.forEach(visit);for(const p of leaves)assert.ok(byPath.has(p),p);for(const p of ['/exams/csir-net/life-sciences/','/exams/general/central/ssc/cgl/','/exams/general/state/karnataka/fda-sda/'])assert.ok(leaves.includes(p),p);assert.ok(!leaves.some(p=>/gate-|cuet|banking|railways|upsc/.test(p)));});
