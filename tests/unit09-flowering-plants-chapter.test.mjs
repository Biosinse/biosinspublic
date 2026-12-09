import test from 'node:test';
import assert from 'node:assert/strict';
import {unit09FloweringPlantsChapter,unit09FloweringPlantsAssets} from '../components/unit09-flowering-plants-chapter.mjs';
import {makePages} from '../components/pages.mjs';

const hub='/exams/csir-net/life-sciences/unit-09/study/';
const route=hub+'f4/';

test('flowering plants reader presents six sequential sections',()=>{
 const html=unit09FloweringPlantsChapter(hub);
 assert.deepEqual([...html.matchAll(/id="flowering-plants-(\d+)"/g)].map(m=>+m[1]),[1,2,3,4,5,6]);
 assert.match(html,/zygote/);
 assert.match(html,/primary endosperm nucleus/);
 assert.match(html,/parthenocarpy/);
 assert.match(html,/apomixis/);
 assert.match(html,/Amborella/);
});

test('flowering plants has four credited and enlargeable botanical figures',()=>{
 const html=unit09FloweringPlantsChapter(hub);
 assert.equal((html.match(/Open full-size image</g)||[]).length,4);
 for (const name of ['Paulhaberstroh','John Alan Elson','Rich Caulton']) assert.ok(html.includes(name));
 assert.equal((html.match(/480w, /g)||[]).length,3);
 assert.equal((html.match(/900w"/g)||[]).length,3);
 const [fig]=unit09FloweringPlantsAssets();
 assert.match(fig.path,/double-fertilization\.svg$/);
 const svg=fig.bytes.toString();
 assert.equal((svg.match(/BioSins\.com/g)||[]).length,20);
 assert.match(svg,/opacity="\.10"/);
 assert.match(svg,/not to scale/);
});

test('fruit types use a native comparison table with accessible headers',()=>{
 const html=unit09FloweringPlantsChapter(hub);
 assert.match(html,/<caption>How familiar fruits develop<\/caption>/);
 for(const kind of ['Simple','Aggregate','Multiple','Accessory']) assert.ok(html.includes('<th scope="row">'+kind+'</th>'));
});

test('flowering plants route and chapter navigation are reciprocal',()=>{
 const p=makePages(),index=p.find(x=>x.path===hub),prior=p.find(x=>x.path===hub+'f3/'),chapter=p.find(x=>x.path===route);
 assert.equal(p.filter(x=>x.path===route).length,1);
 assert.ok(index.content.includes(route));
 assert.ok(prior.content.includes(route));
 assert.ok(chapter.content.includes(hub+'f3/'));
});
