import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {readFileSync} from 'node:fs';
const pages=makePages();
test('reading studio styles existing note families, never practice or homepage',()=>{
 const notes=pages.filter(p=>p.bodyClass?.includes('reader-studio-note'));
 assert.ok(notes.length>10);
 assert.ok(notes.some(p=>p.content.includes('class="ge-lesson"')));
 assert.ok(notes.some(p=>p.content.includes('class="content-prose state-gk-content"')));
 assert.ok(notes.some(p=>p.bodyClass.includes('ecology-a2-page')));
 for(const p of notes)assert.ok(p.styles.includes('/css/reader-studio.css'));
 for(const path of ['/','/exams/csir-net/life-sciences/practice/','/exams/english-practice/','/subjects/general-kannada/practice/']){
  const page=pages.find(p=>p.path===path);
  if(page)assert.ok(!page.styles?.includes('/css/reader-studio.css'),path);
 }
});
test('study tools send feedback through email, preserving page context',()=>{
 const js=readFileSync(new URL('../js/study-workspace.js',import.meta.url),'utf8');
 assert.match(js,/report\.href='mailto:hellobiogig@gmail\.com/);
 assert.match(js,/Page URL: /);
 assert.doesNotMatch(js,/github\.com\/Biosinse\/biosinspublic\/issues\/new/);
});
