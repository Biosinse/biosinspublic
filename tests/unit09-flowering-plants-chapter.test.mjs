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
 assert.match(html,/\bparthenocarpy\b/i);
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

test('Flowering plant sections 21.1 and 21.2 use comparisons, ordered classifications and original figures',()=>{
 const html=unit09FloweringPlantsChapter(hub);
 const part=n=>html.match(new RegExp('<section[^>]+id="flowering-plants-'+n+'"[\\s\\S]+?</section>'))[0];
 assert.equal([...part(1).matchAll(/<table>/g)].length,2);
 assert.match(part(1),/<ol type="a"/);
 assert.match(part(1),/<em>Amborella trichopoda<\/em>/);
 assert.equal([...part(2).matchAll(/<table>/g)].length,3);
 assert.match(part(2),/<strong>perianth<\/strong>[\s\S]+data-flowering-plants-figure="1"[\s\S]+<strong>Monoecy<\/strong>/);
 assert.match(part(2),/<ol class="u09a1-teaching-list">/);
 for(const url of ['https://pubmed.ncbi.nlm.nih.gov/24357323/','https://doi.org/10.1111/boj.12385'])assert.ok(part(1).includes(url));
});

test('Flowering plants 21.3 to 21.6 distinguish double fertilization, gametophytes, fruits and pollen transfer',()=>{
 const html=unit09FloweringPlantsChapter(hub);
 const part=n=>html.match(new RegExp('<section[^>]+id="flowering-plants-'+n+'"[\\s\\S]+?</section>'))[0];
 for(const n of [3,4,5,6]){assert.match(part(n),/<table>/);assert.match(part(n),/<strong>[^<]+<\/strong>/);assert.match(part(n),/<ol class="u09a1-teaching-list">/);}
 assert.match(part(3),/<strong>Double fertilization<\/strong>[\s\S]+data-flowering-plants-figure="2"[\s\S]+30 chromosomes/);
 assert.match(part(4),/data-flowering-plants-figure="3"[\s\S]+seven cells and eight nuclei/);
 assert.match(part(5),/<caption>How familiar fruits develop[\s\S]+data-flowering-plants-figure="4"/);
 assert.match(part(5),/<strong>Parthenocarpy<\/strong>/);
 assert.match(part(6),/<ol type="a"/);
 assert.match(part(6),/<strong>Self-incompatibility<\/strong>/);
 for(const url of ['https://pubmed.ncbi.nlm.nih.gov/21396821/','https://pmc.ncbi.nlm.nih.gov/articles/PMC3723606/','https://pmc.ncbi.nlm.nih.gov/articles/PMC4233789/'])assert.ok(html.includes(url));
});
