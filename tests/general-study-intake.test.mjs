import test from 'node:test';
import assert from 'node:assert/strict';
import {generalStudyIntake} from '../data/general-study-intake.mjs';
import {generalStudyRoot,makeGeneralStudyPages} from '../components/general-study.mjs';
test('General Study intake contains nonempty categorized original entries',()=>{
  const counts={};
  for(const [key,groups] of Object.entries(generalStudyIntake)){
    const entries=Object.values(groups).flat();
    counts[key]=entries.length;
    assert.ok(entries.every(entry=>typeof entry==='string'&&entry.trim().length>0));
    assert.equal(new Set(entries.map(entry=>entry.trim().toLowerCase())).size,entries.length);
  }
  assert.deepEqual(counts,{pointers:1659,formulae:22,'word-bank':40});
});
test('Intake pages are linked from General Studies and do not replace subject routes',()=>{
  const pages=makeGeneralStudyPages();
  assert.equal(new Set(pages.map(page=>page.path)).size,pages.length);
  const landing=pages.find(page=>page.path===generalStudyRoot);
  assert.ok(landing);
  for(const key of Object.keys(generalStudyIntake)){
    const path=generalStudyRoot+'collections/'+key+'/';
    assert.ok(landing.content.includes('href="'+path+'"'));
    const page=pages.find(page=>page.path===path);
    assert.ok(page);
    assert.ok(page.content.includes('<ol>'));
  }
  assert.ok(pages.some(page=>page.path===generalStudyRoot+'computer-knowledge/'));
});

test('Computer Knowledge intake adds 56 original pointers without duplicating the starter section',()=>{
  const pointers=generalStudyIntake.pointers;
  const keys=['Documents and File Formats','Hardware and Memory','System Software and Storage']
    .map(name=>'Computer Knowledge: '+name);
  assert.deepEqual(keys.map(key=>pointers[key].length),[24,18,14]);
  assert.equal(pointers['Computer Knowledge'].length,22);
  assert.match(pointers[keys[0]][0],/\.dotx.*template/);
  assert.ok(pointers[keys[1]].some(entry=>entry.includes('refresh')));
  assert.ok(pointers[keys[2]].some(entry=>entry.includes('4 GiB')));
  const landing=makeGeneralStudyPages().find(page=>page.path===generalStudyRoot);
  assert.ok(landing.content.includes('1659 entries'));
});


test('Static GK census and language intake is categorized and distinguishes final census data',()=>{
 const p=generalStudyIntake.pointers;
 assert.deepEqual(["Geography: Census 2011 and Population","Geography: Demographic Concepts","History and Culture: Indian Languages","Indian Polity: Constitutional Language Provisions"].map(key=>p[key].length),[46,23,27,12]);
 assert.ok(p['Geography: Census 2011 and Population'].some(s=>s.includes('72.98%')&&s.includes('74.04%')));
 assert.ok(p['Indian Polity: Constitutional Language Provisions'].some(s=>s.includes('21st')&&s.includes('Sindhi')));
 assert.ok(p['History and Culture: Indian Languages'].some(s=>s.includes('October 2024')&&s.includes('eleven')));
});


test('Static GK abbreviations and milestones remain categorized and correct common misleading expansions',()=>{
 const p=generalStudyIntake.pointers;
 assert.deepEqual(["Computer Knowledge: Technical Abbreviations","Indian Economy: Banking and Economic Abbreviations","Indian Polity: Institutional Abbreviations","Static GK: International Organizations and Sport Abbreviations","Biology: Biological and Medical Abbreviations","Physics and Chemistry: Scientific Abbreviations","Environment: Pollution Abbreviations","Space Science: Agency and Mission Abbreviations","Static GK: Milestones in India and the World"].map(k=>p[k].length),[34,33,25,14,17,14,5,20,33]);
 assert.ok(p['Computer Knowledge: Technical Abbreviations'].some(s=>s.includes('Wi-Fi')&&s.includes('not an official abbreviation')));
 assert.ok(p['Indian Economy: Banking and Economic Abbreviations'].some(s=>s.includes('Bank for Agriculture and Rural Development')));
 assert.ok(p['Indian Polity: Institutional Abbreviations'].some(s=>s.includes('Voter Verifiable Paper Audit Trail')));
});


test('Static GK milestone and culture collections retain all categorized entries',()=>{
 const p=generalStudyIntake.pointers;
 const expected={"Static GK: Constitutional and Public Service Milestones":32,"Static GK: Transport and Industry Milestones":19,"Static GK: Science and International Milestones":24,"Static GK: Sports and Cultural Milestones":30,"Art and Culture: Hindustani Music Gharanas":24,"Art and Culture: Tabla, Sitar and Kathak Gharanas":18,"Art and Culture: Seasonal and Religious Festivals":30,"Art and Culture: Regional Festivals of North and West India":36,"Art and Culture: Regional Festivals of South India":33,"Art and Culture: Festivals of East and Northeast India":62,"Art and Culture: Fairs and Pilgrimage Gatherings":23};
 for(const [group,count] of Object.entries(expected))assert.equal(p[group].length,count);
 assert.ok(p['Static GK: Sports and Cultural Milestones'].some(s=>s.includes('Murlikant Petkar')&&s.includes('1972')));
 assert.ok(p['Art and Culture: Seasonal and Religious Festivals'].some(s=>s.includes('1 Shawwal')&&s.includes('tenth')));
 assert.ok(p['Art and Culture: Fairs and Pilgrimage Gatherings'].some(s=>s.includes('Kumbh Mela')&&s.includes('2017')));
});


test('Sports, dates and organization pointers have consistent category totals',()=>{
 const p=generalStudyIntake.pointers;
 for(const [k,n] of Object.entries({"Sports: Games, Terminology and Rules":112,"Sports: Olympic History and Institutions":28,"Static GK: Major Events and Historical Dates":31,"Static GK: United Nations System":33,"Static GK: International Organizations and Agreements":32,"Static GK: Indian Institutions and Their Locations":73}))assert.equal(p[k].length,n);
 assert.ok(p['Sports: Games, Terminology and Rules'].some(s=>s.includes('no longer than thirty-eight inches')));
 assert.ok(p['Sports: Olympic History and Institutions'].some(s=>s.includes('Stockholm')&&s.includes('quarantine')));
 assert.ok(p['Static GK: United Nations System'].some(s=>s.includes('six principal organs')));
});


test('Book 05 award pointers retain categorized counts and distinguish prize types',()=>{
 const p=generalStudyIntake.pointers;
 for(const [k,n] of Object.entries({"Static GK: Nobel Prizes and Scientific Honours":32,"Static GK: Literature and International Cultural Awards":20,"Art and Culture: Cinema and Music Awards":19,"Static GK: Indian Civilian, Sports and Public Service Awards":21,"Art and Culture: Selected Performing Arts Honours":18})) assert.equal(p[k].length,n);
 assert.ok(p['Static GK: Nobel Prizes and Scientific Honours'].some(s=>s.includes('1968')&&s.includes('1969')));
});


test('Book 05 expanded thematic collections retain expected counts',()=>{
 const p=generalStudyIntake.pointers;
 for(const [k,n] of Object.entries({"Art and Culture: Indian Temple Architecture":38,"Art and Culture: Sacred Sites and Traditions":90,"Art and Culture: Heritage Inscription Years":58,"Art and Culture: Painting, Textiles and Crafts":51,"Art and Culture: Instruments and Musical Traditions":51,"Static GK: Observance Dates":51,"Art and Culture: Dance Concepts and Folk Traditions":69,"Static GK: Literature and Authors":49,"Static GK: Railways and Selected National Institutions":24})) assert.equal(p[k].length,n);
});
