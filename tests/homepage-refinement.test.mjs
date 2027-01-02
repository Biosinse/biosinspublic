import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {readFileSync} from 'node:fs';
const pages=makePages();
const home=pages.find(p=>p.path==='/').content;
test('Homepage retains the mission, artwork, search and pathways; exam selection comes first',()=>{
 assert.match(home,/Education belongs<br><em>to everyone\.<\/em>/);
 assert.match(home,/Free access.*No compulsory registration/);
 assert.match(home,/home-library-query/);
 for(const asset of ['home-artwork-01-option-3.webp','home-artwork-02-dna-aquatic.png'])assert.ok(home.includes(asset),asset);
 assert.ok(!home.includes('home-artwork-03-appointment-order.webp'));
 assert.ok(home.includes('href="/tools/"'));
 assert.ok(!home.includes('/exams/general/'));
 const order=['id="studio-heading"','id="my-exams"','id="paths"','class="dw-home"','id="home-explore-title"','class="home-library-band"','id="home-principles-title"','class="container open-community"'];
 for(let i=1;i<order.length;i++)assert.ok(home.indexOf(order[i])>home.indexOf(order[i-1]),order[i]);
 assert.equal((home.match(/id="select-exam"/g)||[]).length,1);
});
test('Featured Explore story and privacy links are real and the photograph is credited',()=>{
 assert.match(home,/href="\/explore\/discoveries\/life-without-sunlight\/"/);
 assert.match(home,/class="home-story-credit"/);
 assert.match(home,/University of Washington; NOAA\/OAR\/OER/);
 assert.match(home,/https:\/\/creativecommons\.org\/licenses\/by\/2\.0\//);
 for(const path of ['/explore/discoveries/life-without-sunlight/','/privacy/','/updates/','/explore/'])assert.ok(pages.some(p=>p.path===path)&&home.includes('href="'+path+'"'),path);
 assert.doesNotMatch(home,/data-workspace-recent|data-workspace-favourites|data-continue/);
 const css=readFileSync(new URL('../css/home-studio.css',import.meta.url),'utf8');
 assert.match(css,/html\[data-reading-dark=true\].*home-access-note/);
});
