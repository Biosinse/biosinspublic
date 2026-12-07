import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const own=new Set(['components/csir-unit01-revision.mjs','data/csir-unit01-relevance-audit.md','data/csir-unit01-abbreviations.mjs','tests/csir-unit01-continuous.test.mjs','scripts/unit01-table-validation-scope.mjs','tests/unit01-table-validation-scope.test.mjs','scripts/build-unit01-table-fixture.mjs','tests/csir-unit01-tables-browser.py']);
const workflows=new Set(['.github/workflows/validate.yml','.github/workflows/pages.yml','.github/workflows/revision-reader-qa.yml']);
export function unit01TablesOnly(paths){
 const changed=paths.filter(Boolean);
 const scoped=p=>own.has(p)||/^data\/csir-unit01-(?:batch\d{2}|table\d{3})\.mjs$/.test(p)||/^assets\/csir\/unit01\/original\/[a-z0-9-]+-biosins\.svg$/.test(p);
 return changed.some(scoped)&&changed.every(p=>scoped(p)||workflows.has(p));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))process.stdout.write(unit01TablesOnly(readFileSync(0,'utf8').split('\0'))?'unit01-tables':'other');
