// Partial browser fixture only; never deploy this output.
import {mkdir,rm,writeFile,cp,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {makePages} from '../components/pages.mjs';
import {shell} from '../components/ui.mjs';
import {tableLibraryRoot,tableUnitUrl} from '../components/csir-revision-tables.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),out=path.join(root,'dist'),unit=tableUnitUrl(0);
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
for(const name of ['css','js'])await cp(path.join(root,name),path.join(out,name),{recursive:true});
await mkdir(path.join(out,'assets'),{recursive:true});
await copyFile(path.join(root,'assets/favicon.svg'),path.join(out,'assets/favicon.svg'));
await cp(path.join(root,'assets/csir/unit01/original'),path.join(out,'assets/csir/unit01/original'),{recursive:true});
const pages=makePages().filter(p=>p.path===tableLibraryRoot||p.path===unit||p.path===unit+'atoms-and-molecular-structure/'||p.path===unit+'chemical-bonds/');
if(pages.length!==4)throw Error('Missing Unit 01 fixture pages');
for(const page of pages){const dir=path.join(out,page.path);await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'index.html'),shell({...page,origin:'https://unit01-tables.test'}));}
console.log('Built four Unit 01 table QA fixture pages (not for deployment).');
