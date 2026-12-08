import test from 'node:test';
import assert from 'node:assert/strict';
import {unit01TablesOnly} from '../scripts/unit01-table-validation-scope.mjs';
test('Unit 01 comparison changes are isolated; mixed/shared changes are not',()=>{
 const changes=['components/csir-unit01-revision.mjs','data/csir-unit01-table042.mjs','assets/csir/unit01/original/environmental-effects-molecular-interactions-biosins.svg','.github/workflows/pages.yml'];
 assert.equal(unit01TablesOnly(changes),true);
 for(const file of ['components/ui.mjs','components/csir-revision-tables.mjs','data/csir-one-liners-unit01.mjs','assets/other.svg','css/revision-reader-v2.css'])assert.equal(unit01TablesOnly([...changes,file]),false);
 assert.equal(unit01TablesOnly(['.github/workflows/pages.yml']),false);
 assert.equal(unit01TablesOnly([]),false);
});
