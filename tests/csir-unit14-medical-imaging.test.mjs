import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDirectoryPages} from '../components/exam-directory.mjs';
test('MRI and fMRI lessons are discoverable with original figures and no duplicate planned entries',()=>{
 const pages=makeDirectoryPages(),root='/exams/csir-net/life-sciences/unit-14/study/',chapter=root+'medical-imaging/';
 const get=path=>{const matching=pages.filter(p=>p.path===path);assert.equal(matching.length,1,path);return Object.values(matching[0]).filter(v=>typeof v==='string').join(' ');};
 const index=get(chapter),mri=get(chapter+'mri/'),fmri=get(chapter+'fmri/');
 assert.ok(index.includes(chapter+'mri/')&&index.includes(chapter+'fmri/'));
 assert.match(get(root),/3 of 5 lessons available/);
 assert.match(mri,/T1 and T2 relaxation/);
 assert.match(fmri,/Deoxyhemoglobin/);
 for(const html of [mri,fmri]){assert.ok((html.match(/<svg[^>]*role="img"/g)||[]).length>=2);assert.doesNotMatch(html,/your textbook|your source|IFAS|<details>/i);}
 assert.ok(mri.includes(chapter+'fmri/'));
 assert.match(get(root+'electrophysiology/'),/Single-neuron/);
});
test('CT lesson contains acquisition and attenuation figures and follows fMRI',()=>{const pages=makeDirectoryPages(),root='/exams/csir-net/life-sciences/unit-14/study/medical-imaging/';const get=path=>{const matching=pages.filter(p=>p.path===path);assert.equal(matching.length,1,path);return Object.values(matching[0]).filter(v=>typeof v==='string').join(' ');};const ct=get(root+'ct/');assert.match(ct,/Hounsfield units/);assert.ok((ct.match(/<svg[^>]*role="img"/g)||[]).length>=3);assert.ok(get(root+'fmri/').includes(root+'ct/'));assert.ok(get(root).includes(root+'ct/'));});
