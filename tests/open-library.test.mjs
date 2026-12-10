import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {makePages} from '../components/pages.mjs';import {buildLibraryData} from '../scripts/library-index.mjs';import {searchRows,suggestPages} from '../js/library-search.mjs';import {releases} from '../components/open-library.mjs';
test('open education homepage retains two portals and adds meaningful discovery',()=>{const pages=makePages(),h=pages.find(p=>p.path==='/').content;for(const term of ['data-library-stats','id="my-exams"','mailto:support@biosins.com','/updates/','action="/library/"'])assert.ok(h.includes(term),term);for(const path of ['/library/','/updates/','/contribute/'])assert.ok(pages.some(p=>p.path===path));assert.equal((h.match(/class="hub-feature hub-/g)||[]).length,2);assert.doesNotMatch(h,/hub-editorial-mark|hub-heading-art/);assert.doesNotMatch(h,/open-promise|Your dreams shouldn’t depend|Always free|No paywalls|Open to all/);});
test('library counts derive from published records and exclude quarantined entries',()=>{const pages=[{path:'/exams/example/',title:'Example',description:'Example',indexable:true}];const bank={leaves:[{id:'a',rows:[[1],[2]]}],reviews:{a:{1:{stem:'Question'},2:{quarantine:'held'}}}};const v=buildLibraryData(pages,[],bank,[{}],[]);assert.equal(v.summary.resources,1);assert.equal(v.summary.questions,1);assert.equal(v.summary.pathways,1);assert.equal(v.questions.length,1);});
test('build publishes library indexes and reader preference assets',async()=>{for(const file of ['data/library-index.json','data/library-questions.json','data/library-summary.json','js/open-library.js','css/open-library.css'])assert.ok((await readFile(new URL('../dist/'+file,import.meta.url))).length>0);const data=JSON.parse(await readFile(new URL('../dist/data/library-summary.json',import.meta.url),'utf8'));assert.ok(data.resources>0&&data.questions>0&&data.pathways>0);});

test('library ranks title matches and searches Unicode text',()=>{const rows=[{title:'Biology',detail:'Cell membrane',keywords:''},{title:'Cell membrane',detail:'Biology',keywords:''},{title:'ವರ್ಣಮಾಲೆ',detail:'Kannada alphabet',keywords:''}];assert.equal(searchRows(rows,'cell membrane')[0].title,'Cell membrane');assert.equal(searchRows(rows,'ವರ್ಣಮಾಲೆ').length,1);assert.equal(searchRows(rows,'impossible topic').length,0);});
test('editorial record preserves real release destinations without homepage feed',()=>{const pages=makePages();for(const r of releases){assert.ok(pages.some(p=>p.path===r.path),r.path);assert.ok(pages.find(p=>p.path==='/updates/').content.includes('href="'+r.path+'"'));}});

test('library supports common exam abbreviations and Kannada script aliases',()=>{const rows=[{title:'Previous-year papers',detail:'CSIR archive'},{title:'ವರ್ಣಮಾಲೆ',detail:'ಕನ್ನಡ'}];assert.equal(searchRows(rows,'pyq').length,1);assert.equal(searchRows(rows,'Kannada alphabet').length,1);});

test('search suggestions deduplicate URLs and respect a short limit',()=>{const rows=[{url:'/exams/a/',title:'Cell membrane'},{url:'/exams/a/',title:'Cell membrane'},{url:'/exams/b/',title:'Cell biology'}];assert.equal(suggestPages(rows,'c').length,0);assert.equal(suggestPages(rows,'cell').length,2);assert.equal(suggestPages(rows,'cell',1).length,1);});

test('a complete chapter beats an outline and repeated year variants for the exact topic',()=>{
 const pages=makePages(),{index}=buildLibraryData(pages,[],{leaves:[]},[],[]);
 const human=searchRows(index,'Human evolution');
 assert.equal(human[0].url,'/exams/csir-net/life-sciences/unit-09/study/a8/');
 assert.ok(human.some(r=>r.url==='/exams/cuet/ug-anthropology/unit-01/'));
 assert.equal(searchRows(index,'SSC CGL')[0].url,'/exams/general/central/ssc/cgl/');
 assert.equal(searchRows(index,'GATE XL Biochemistry')[0].url,'/exams/gate-xl/biochemistry/');
 const dated=[{title:'2027 syllabus and guide',kind:'Study resource'},{title:'2027 syllabus',kind:'Pathway or outline'}];
 assert.equal(searchRows(dated,'2027 syllabus')[0].title,'2027 syllabus');
});
