import test from 'node:test';
import assert from 'node:assert/strict';
import {premiumHome} from '../components/home.mjs';
import {generalExamHub,generalHubPath,generalSubjects} from '../components/general-exam-hub.mjs';
import {makePages} from '../components/pages.mjs';
import {groups} from '../data/general-exams.mjs';
test('homepage presents Academics, Competitive Exams and Explore as equal primary biology pathways',()=>{const html=premiumHome(()=>'<form action="/search/"></form>');const primary=html.match(/<nav class="hub-science-pathways"[^>]*>([\s\S]*?)<\/nav>/)?.[1];assert.ok(primary);for(const [href,label] of [['/academics/','Academics'],['/exams/','Competitive Exams'],['/explore/','Explore']])assert.ok(primary.includes('href="'+href+'">'+label),href);assert.equal((primary.match(/class="hub-primary-link"/g)||[]).length,3);assert.ok(html.includes('href="'+generalHubPath+'"'));assert.ok(html.includes('href="/exams/csir-net/life-sciences/"'));assert.doesNotMatch(html,/START LEARNING TODAY|Your next study session|hub-quick-card|hub-beyond-grid/);assert.match(html,/Is biology in<br>your DNA\?/);assert.match(html,/Here to crack exams,<br>not chromosomes\?/);assert.match(html,/General Competitive Exams/);assert.match(html,/KPSC/);});
test('general exam hub keeps recruitment categories and consolidates subject navigation',()=>{const html=generalExamHub();assert.doesNotMatch(html,/Choose your examination|Exam pathways|Browse the complete catalogue|Content status|editorial catalogue entries|Practice studio|Subject library/i);assert.ok(html.includes('href="#exam-catalogue"'));const [catalogue,foundations]=html.split('Build your foundations');assert.ok(foundations);for(const g of groups.filter(g=>!['subjects','practice'].includes(g.slug)))assert.ok(catalogue.includes('href="'+generalHubPath+g.slug+'/"'));for(const slug of ['subjects','practice'])assert.ok(!catalogue.includes('href="'+generalHubPath+slug+'/"'));for(const f of groups.find(g=>g.slug==='subjects').families){assert.ok(foundations.includes('href="'+generalHubPath+'subjects/'+f.slug+'/"'));for(const entry of f.entries)assert.ok(foundations.includes(entry),entry);}for(const t of generalSubjects){assert.ok(foundations.includes(t.name.replaceAll('&','&amp;')));if(t.href)assert.ok(foundations.includes('href="'+t.href+'"'));}assert.match(foundations,/In preparation/);});
test('new learning hubs are registered with their styles and link only to real paths',()=>{const pages=makePages();const paths=new Set(pages.map(p=>p.path));assert.equal(pages.filter(p=>p.path===generalHubPath).length,1);for(const path of ['/',generalHubPath]){const page=pages.find(p=>p.path===path);assert.ok(page.styles.includes('/css/learning-hubs.css'));for(const m of page.content.matchAll(/href="(\/[^"#]*\/)"/g))assert.ok(paths.has(m[1]),m[1]);}});

test('general exam category cards feature eight unique original gold emblems',()=>{
 const html=generalExamHub();
 const emblems=[...html.matchAll(/data-emblem="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(emblems,groups.filter(g=>!['subjects','practice'].includes(g.slug)).map(g=>g.slug));
 assert.equal(new Set(emblems).size,8);
 for(const slug of emblems)assert.ok(html.includes('id="ge-gold-'+slug+'"'));
 assert.equal((html.match(/class="directory-card ge-category-card"/g)||[]).length,8);
});
