// Only strictly isolated one-liner changes qualify; any other source file requires normal scope selection.
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const readerPaths=new Set([
 'components/csir-one-liners.mjs','css/csir-one-liners.css','js/csir-one-liners.js',
 'tests/csir-one-liners.test.mjs','tests/csir-one-liners-browser.py',
 'scripts/build-one-liner-fixture.mjs','scripts/one-liner-validation-scope.mjs',
 'tests/one-liner-validation-scope.test.mjs','data/csir-one-liner-diagrams.mjs'
]);
const workflowPaths=new Set([
 '.github/workflows/validate.yml','.github/workflows/pages.yml',
 '.github/workflows/revision-reader-qa.yml'
]);
export function oneLinerOnly(paths){
 const changed=paths.filter(Boolean);
 const scoped=p=>readerPaths.has(p)||/^data\/csir-one-liners-[a-z0-9-]+\.(mjs|md)$/.test(p);
 return changed.some(scoped)&&changed.every(p=>scoped(p)||workflowPaths.has(p));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const changed=readFileSync(0,'utf8').split('\0').filter(Boolean);
 process.stdout.write(oneLinerOnly(changed)?'one-liners':'other');
}
