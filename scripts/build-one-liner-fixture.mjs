// Browser QA fixture only. Never use this partial tree as a GitHub Pages deployment artifact.
import {mkdir,rm,writeFile,cp,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {makePages} from '../components/pages.mjs';
import {shell} from '../components/ui.mjs';
import {oneLinerRoot} from '../components/csir-one-liners.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'dist');
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
for(const name of ['css','js'])await cp(path.join(root,name),path.join(out,name),{recursive:true});
await mkdir(path.join(out,'assets'),{recursive:true});
await copyFile(path.join(root,'assets/favicon.svg'),path.join(out,'assets/favicon.svg'));
const pages=makePages().filter(p=>p.path.startsWith(oneLinerRoot));
if(!pages.some(p=>p.path===oneLinerRoot+'unit-01/'))throw Error('Unit 01 reader missing');
for(const page of pages){
 const dir=path.join(out,page.path);await mkdir(dir,{recursive:true});
 await writeFile(path.join(dir,'index.html'),shell({...page,origin:'https://one-liners.test'}));
}
console.log('Built '+pages.length+' one-liner QA fixture pages (not for deployment).');
