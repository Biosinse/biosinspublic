import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {dailyQuestions,dailyWhyPath,questionPath,featuredQuestion,indiaDate} from '../data/daily-why.mjs';
import {existsSync} from 'node:fs';
const pages=new Map(makePages().map(p=>[p.path,p]));
test('separate question routes, homepage banner and magazine entry',()=>{const mag=pages.get('/explore/').content;assert.ok(mag.includes('href="'+dailyWhyPath+'"'));for(const q of dailyQuestions){assert.ok(!mag.includes('href="'+questionPath(q)+'"'));assert.ok(pages.has(questionPath(q)));assert.ok(pages.get(dailyWhyPath).content.includes(questionPath(q)));assert.ok(existsSync('.'+q.image));assert.ok(pages.get(questionPath(q)).content.includes(q.refs[0][1]));}assert.match(pages.get('/').content,/data-dw-feature/);assert.equal(pages.get(dailyWhyPath).styles[0],'/css/daily-why.css');});
test('featured selection uses India calendar and retains latest after queue ends',()=>{assert.equal(indiaDate(new Date('2026-12-06T18:31:00Z')),'2026-12-07');assert.equal(featuredQuestion('2026-12-06').slug,'why-is-space-black');assert.equal(featuredQuestion('2026-12-07').slug,'why-is-seawater-salty');assert.equal(featuredQuestion('2027-01-01').slug,'why-is-seawater-salty');});

test('each Daily Why article credits its real photograph and retains the local schematic',()=>{for(const q of dailyQuestions){const html=pages.get(questionPath(q)).content;assert.ok(html.includes(q.photo.url));assert.ok(html.includes(q.photo.credit));assert.ok(html.includes('data-dw-fallback'));assert.ok(html.includes('dw-mechanism'));assert.ok(q.photo.source.startsWith('https://commons.wikimedia.org/'));}});

test('homepage places Daily Why immediately after both learning portals',()=>{
 const html=pages.get('/').content;
 const pathStart=html.indexOf('id="paths"');
 const academics=html.indexOf('id="home-academics-title"',pathStart);
 const examPrep=html.indexOf('id="home-exam-prep-title"',pathStart);
 const pathEnd=html.indexOf('</section>',examPrep);
 const daily=html.indexOf('<section class="dw-home"',pathEnd);
 assert.ok(pathStart>=0&&academics>pathStart&&examPrep>academics&&pathEnd>examPrep&&daily>pathEnd);
 assert.equal(html.slice(pathEnd+'</section>'.length,daily).trim(),'');
 assert.equal((html.match(/class="dw-home"/g)||[]).length,1);
});
test('Daily Why feature, archive and reader keep separate artwork and attribution',()=>{
 for(const path of ['/',dailyWhyPath]){
  const html=pages.get(path).content;
  for(const q of dailyQuestions)assert.ok(html.includes(q.photo.url)&&html.includes(q.photo.credit));
  assert.match(html,/class="dw-feature-art" data-dw-photo/);
 }
 const html=pages.get(dailyWhyPath).content;
 assert.equal((html.match(/class="dw-card"/g)||[]).length,dailyQuestions.length);
});
