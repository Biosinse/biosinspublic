import test from 'node:test';
import assert from 'node:assert/strict';
import {oneLinerOnly} from '../scripts/one-liner-validation-scope.mjs';
test('content, layout and reader-only changes select the focused suite',()=>{
 for(const paths of [
 ['data/csir-one-liners-unit01.mjs'],
 ['data/csir-one-liners-atomic-part01.mjs','data/csir-one-liners-editorial-audit.md'],
 ['components/csir-one-liners.mjs','css/csir-one-liners.css','js/csir-one-liners.js'],
 ['scripts/one-liner-validation-scope.mjs','.github/workflows/validate.yml','.github/workflows/pages.yml','.github/workflows/revision-reader-qa.yml']
 ])assert.equal(oneLinerOnly(paths),true);
});
test('shared, mixed, unknown and empty changes retain their normal validation scope',()=>{
 for(const paths of [
 [],['.github/workflows/pages.yml'],['components/ui.mjs'],
 ['components/csir-one-liners.mjs','components/ui.mjs'],
 ['data/csir-one-liners-unit01.mjs','js/study-workspace.js'],
 ['css/csir-one-liners.css','css/navigation-cards.css'],
 ['data/csir-one-liners-unit01.mjs','components/csir-unit01-revision.mjs'],
 ['data/csir-one-liners-unit01.mjs','scripts/build.mjs'],
 ['data/csir-one-liners-unexpected.json']
 ])assert.equal(oneLinerOnly(paths),false);
});


test('original one-liner diagram data remains isolated',()=>{
 assert.equal(oneLinerOnly(['data/csir-one-liner-diagrams.mjs']),true);
 assert.equal(oneLinerOnly(['data/csir-one-liner-diagrams.mjs','css/site.css']),false);
});
