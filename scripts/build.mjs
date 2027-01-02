import {unit09TetrapodsAmniotesAssets} from '../components/unit09-tetrapods-amniotes-chapter.mjs';
import {unit09EarlyVertebratesAssets} from '../components/unit09-early-vertebrates-chapter.mjs';
import {unit09ProtostomesAssets} from '../components/unit09-protostomes-chapter.mjs';
import {unit09EarlyAnimalLineagesAssets} from '../components/unit09-early-animal-lineages-chapter.mjs';
import {unit09PlantAnatomyAssets} from '../components/unit09-plant-anatomy-chapter.mjs';
import {unit09FloweringPlantsAssets} from '../components/unit09-flowering-plants-chapter.mjs';
import {unit09GymnospermsAssets} from '../components/unit09-gymnosperms-chapter.mjs';
import {unit09FernsAssets} from '../components/unit09-ferns-chapter.mjs';
import {unit09BryophytesAssets} from '../components/unit09-bryophytes-chapter.mjs';
import {unit09FungalRolesAssets} from '../components/unit09-fungal-roles-chapter.mjs';
import {unit09FungiAssets} from '../components/unit09-fungi-chapter.mjs';
import {unit09MoldsAssets} from '../components/unit09-molds-chapter.mjs';
import {unit09ProtozoaAssets} from '../components/unit09-protozoa-chapter.mjs';
import {unit09AlgaeAssets} from '../components/unit09-algae-chapter.mjs';
import {unit09MicrobialRolesAssets} from '../components/unit09-microbial-roles-chapter.mjs';
import {unit09VirusesAssets} from '../components/unit09-viruses-chapter.mjs';
import {unit09MicrobialAssets} from '../components/unit09-microbial-chapter.mjs';
import {unit09TaxonomyAssets} from '../components/unit09-taxonomy-chapter.mjs';
import {unit09HumanEvolutionAssets} from '../components/unit09-human-evolution-chapter.mjs';
import {kannadaPracticeData} from '../data/kannada-practice-bank.mjs';
import {csirPracticeTaxonomy,csirPracticeRecords,csirPracticeCoverage,csirPracticeSyllabus} from '../data/csir-pyp-practice-bank.mjs';
import {paperAssets} from '../data/past-papers.mjs';
import {unit09CoevolutionAssets} from '../components/unit09-coevolution-chapter.mjs';
import {unit09RadiationAssets} from '../components/unit09-radiation-chapter.mjs';
import {unit09ExtinctionAssets} from '../components/unit09-extinction-chapter.mjs';
import {unit09SpeciationAssets} from '../components/unit09-speciation-chapter.mjs';
import {unit09MechanismsAssets} from '../components/unit09-mechanisms-chapter.mjs';
import {unit09CellularAssets} from '../components/unit09-cellular-chapter.mjs';
import {unit09ChapterAssets} from '../components/unit09-origin-chapter.mjs';
import {mkdir,rm,writeFile,copyFile,cp,readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {compileEnglishBank} from './english-editorial.mjs';
import {buildExamSelection} from '../components/exam-selection.mjs';
import {makePages} from '../components/pages.mjs';
import {shell} from '../components/ui.mjs';
import {catalog,levels,exams,categories} from '../data/catalog.mjs';
import {examDirectory} from '../data/exam-directory.mjs';
import {releases} from '../components/open-library.mjs';
import {buildLibraryData} from './library-index.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'dist');
const origin=new URL(process.env.BIOSINS_SITE_ORIGIN || 'https://www.biosins.com').origin;
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const directory of ['css','js','assets']) await cp(path.join(root,directory),path.join(out,directory),{recursive:true});
for(const asset of [...paperAssets(),...unit09ChapterAssets(),...unit09CellularAssets(),...unit09MechanismsAssets(),...unit09SpeciationAssets(),...unit09ExtinctionAssets(),...unit09RadiationAssets(),...unit09CoevolutionAssets(),...unit09HumanEvolutionAssets(),...unit09TaxonomyAssets(),...unit09MicrobialAssets(),...unit09VirusesAssets(),...unit09MicrobialRolesAssets(),...unit09AlgaeAssets(),...unit09ProtozoaAssets(),...unit09MoldsAssets(),...unit09FungiAssets(),...unit09FungalRolesAssets(),...unit09BryophytesAssets(),...unit09FernsAssets(),...unit09GymnospermsAssets(),...unit09FloweringPlantsAssets(),...unit09PlantAnatomyAssets(),...unit09EarlyAnimalLineagesAssets(),...unit09ProtostomesAssets(),...unit09EarlyVertebratesAssets(),...unit09TetrapodsAmniotesAssets()]){const target=path.join(out,asset.path);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,asset.bytes);}
const pages=makePages();
for(const page of pages){const directory=path.join(out,page.path);await mkdir(directory,{recursive:true});await writeFile(path.join(directory,'index.html'),shell({...page,origin}));}
// Publish the self-contained mock application at its existing English Practice route.
const mockSource=await readFile(path.join(root,'apps/kaala-kitab/index.html'),'utf8');
const mockBank=await compileEnglishBank();
const mockRoute=path.join(out,'exams/english-practice');
await mkdir(mockRoute,{recursive:true});
for(const asset of ['practice.js','practice.css']){
  await copyFile(path.join(root,'apps/kaala-kitab',asset),path.join(mockRoute,asset));
}
const mockPage=mockSource
  .replace('{{BANK}}',()=>JSON.stringify(mockBank).replaceAll('<','\\u003c'))
  .replace('<nav id="mainnav">','<nav id="mainnav"><a href="/exams/">BioSins Exams</a>')
  .replace('<main>','<main id="main">')
  .replace('</head>','<link rel="stylesheet" href="/css/editorial-design.css"><script type="module" src="/js/open-library.js"></script><link rel="stylesheet" href="/css/study-canvas.css"><script type="module" src="/js/study-canvas.js"></script></head>')
  .replace('</head>',`<meta name="robots" content="index, follow"><meta name="description" content="Free English vocabulary mock tests, alphabet-wise practice and performance analysis on BioSins."><meta property="og:site_name" content="BioSins"><meta property="og:title" content="BioSins | English Vocabulary Practice"><meta property="og:description" content="Free English vocabulary mock tests, alphabet-wise practice and performance analysis on BioSins."><meta property="og:type" content="website"><meta property="og:url" content="${origin}/exams/english-practice/"><meta name="twitter:card" content="summary"><link rel="canonical" href="${origin}/exams/english-practice/"></head>`);
if(mockPage===mockSource)throw new Error('Kaala Kitab navigation insertion failed');
await writeFile(path.join(mockRoute,'index.html'),mockPage);
// Keep legacy English practice URLs and saved hashes working; Mbook is the same application and storage.
const mbookRoute=path.join(out,'exams/general/study/english/mbook');
await mkdir(mbookRoute,{recursive:true});
for(const asset of ['practice.js','practice.css']) await copyFile(path.join(root,'apps/kaala-kitab',asset),path.join(mbookRoute,asset));
const mbookPage=mockPage.replaceAll('English Vocabulary Practice','Mbook').replaceAll(origin+'/exams/english-practice/',origin+'/exams/general/study/english/mbook/').replace('<a href="/exams/">BioSins Exams</a>','<a href="/exams/general/study/english/">English</a>');
await writeFile(path.join(mbookRoute,'index.html'),mbookPage);
await copyFile(path.join(out,'404/index.html'),path.join(out,'404.html'));
await mkdir(path.join(out,'data'),{recursive:true});
await writeFile(path.join(out,'data/exam-selection.json'),JSON.stringify(buildExamSelection(pages)));
await writeFile(path.join(out,'data/catalog.json'),JSON.stringify({catalog,levels,exams,categories}));
await writeFile(path.join(out,'data/csir-pyp-practice-bank.json'),JSON.stringify({taxonomy:csirPracticeTaxonomy,records:csirPracticeRecords,coverage:csirPracticeCoverage,syllabus:csirPracticeSyllabus}));
await writeFile(path.join(out,'data/kannada-practice-bank.json'),JSON.stringify(kannadaPracticeData()));
const library=buildLibraryData(pages,csirPracticeRecords,mockBank,examDirectory,releases);
await writeFile(path.join(out,'data/library-index.json'),JSON.stringify(library.index));
await writeFile(path.join(out,'data/library-questions.json'),JSON.stringify(library.questions));
await writeFile(path.join(out,'data/library-summary.json'),JSON.stringify(library.summary));
const sitemapPages=pages.filter(page=>page.indexable);
await writeFile(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+sitemapPages.map(page=>`  <url><loc>${origin+page.path}</loc></url>`).join('\n')+'\n</urlset>\n');
await writeFile(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\nDisallow: /search/\nDisallow: /saved/\nDisallow: /404/\nSitemap: ${origin}/sitemap.xml\n`);
await writeFile(path.join(out,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: https://upload.wikimedia.org https://thumb.wikimedia.org https://media.biosins.com; connect-src 'self'; media-src 'self' https://media.biosins.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'\n/media-optimized/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/*\n  Cache-Control: public, max-age=604800, stale-while-revalidate=86400\n`);
console.log(JSON.stringify({pages:pages.length,referenceConcepts:new Set(catalog.map(item=>item.conceptId)).size,output:out}));
