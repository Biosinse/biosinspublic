import test from 'node:test';
import assert from 'node:assert/strict';
import {premiumHome} from '../components/home.mjs';
import {generalExamHub,generalHubPath,generalExamTracks,generalSubjects} from '../components/general-exam-hub.mjs';
import {makePages} from '../components/pages.mjs';
test('homepage separates life science and general exam pathways while preserving practice access',()=>{const html=premiumHome(()=>'<form action="/search/"></form>');for(const href of ['/exams/',generalHubPath,'/academics/','/explore/','/exams/english-practice/','/exams/csir-net/life-sciences/previous-year-papers/'])assert.ok(html.includes('href="'+href+'"'),href);assert.match(html,/Life sciences/);assert.match(html,/General Competitive Exams/);assert.match(html,/KPSC/);});
test('general exam hub does not turn unpublished tracks into broken links',()=>{const html=generalExamHub();for(const t of [...generalExamTracks,...generalSubjects]){assert.ok(html.includes(t.name.replaceAll('&','&amp;')));if(t.href)assert.ok(html.includes('href="'+t.href+'"'));}assert.match(html,/In preparation/);});
test('new learning hubs are registered with their styles and link only to real paths',()=>{const pages=makePages();const paths=new Set(pages.map(p=>p.path));assert.equal(pages.filter(p=>p.path===generalHubPath).length,1);for(const path of ['/',generalHubPath]){const page=pages.find(p=>p.path===path);assert.ok(page.styles.includes('/css/learning-hubs.css'));for(const m of page.content.matchAll(/href="(\/[^"#]*\/)"/g))assert.ok(paths.has(m[1]),m[1]);}});
