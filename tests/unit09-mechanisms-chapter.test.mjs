import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit09MechanismsChapter,unit09MechanismsAssets} from '../components/unit09-mechanisms-chapter.mjs';
const route='/exams/csir-net/life-sciences/unit-09/study/';
const html=unit09MechanismsChapter(route);
test('chapter has six native sections, six figures and a count comparison with accessible headers',()=>{
 assert.deepEqual([...html.matchAll(/<section [^>]*id="mechanisms-(\d+)"/g)].map(x=>+x[1]),[1,2,3,4,5,6]);
 assert.equal([...html.matchAll(/<figure /g)].length,6);
 assert.equal([...html.matchAll(/aria-label="Open full-size image /g)].length,6);
 assert.match(html,/<caption>Two example samples of 100 diploid individuals<\/caption>/);
 assert.match(html,/<th scope="col">A copies<\/th>/);
 assert.match(html,/<th scope="row">First<\/th><td>50<\/td><td>20<\/td><td>30<\/td><td>120 \/ 200<\/td><td>0\.60<\/td>/);
 assert.match(html,/0\.59948/);
 assert.match(html,/These are simulated trajectories/);
 assert.match(html,/Larry Richardson \/ U\.S\. Fish and Wildlife Service/);
 assert.doesNotMatch(html,/Working draft|Source note|editorial-drafts|—|--/);
 for(const a of unit09MechanismsAssets()){
   const svg=a.bytes.toString('utf-8');
   const marks=svg.match(/<g [^>]*opacity=['"]\.10['"][^>]*>([\s\S]+?)<\/g>/);
   assert.equal((marks?.[1].match(/>BioSins\.com<\/text>/g)||[]).length,15,a.path);
   assert.match(svg,/<title[^>]*>[^<]+<\/title><desc[^>]*>[^<]+<\/desc>/);
   assert.ok(html.includes('/'+a.path));
 }
});
test('the stable Unit 09 Study hub and Chapter 2 reach the indexable Chapter 3',()=>{
 const p=makePages(),hub=p.find(x=>x.path===route),prev=p.find(x=>x.path===route+'a2/'),page=p.find(x=>x.path===route+'a3/');
 assert.ok(hub.content.includes(route+'a3/') && prev.content.includes(route+'a3/'));
 assert.ok(page.content.includes(route+'a2/'));assert.equal(page.indexable,true);
 assert.notEqual(page.libraryHidden,true);assert.equal(p.filter(x=>x.path===route+'a3/').length,1);
});

test('reconstructed mechanisms sections 3.1 through 3.6 render native textbook structures and preserve references',()=>{
 for(let n=1;n<=6;n++){
   const section=html.match(new RegExp('<section [^>]*id="mechanisms-'+n+'"[\\s\\S]*?</section>'))?.[0];
   assert.ok(section,'missing section '+n);
   assert.match(section,/<strong>[^<]+<\/strong>/);
   assert.match(section,/<(?:ol|ul)[^>]*class="u09a1-teaching-list"/);
   assert.match(section,/<table>/);
   assert.equal((section.match(/<figure /g)||[]).length,1);
   assert.doesNotMatch(section,/\{\{(?:figure|counts)\}\}|\*\*/);
 }
 for(const url of ['https://pubmed.ncbi.nlm.nih.gov/17779291/','https://pubmed.ncbi.nlm.nih.gov/28563214/','https://pubmed.ncbi.nlm.nih.gov/11976447/','https://academic.oup.com/evolut/article-abstract/10/4/367/6868606','https://pubmed.ncbi.nlm.nih.gov/18648389/'])assert.ok(html.includes(url),url);
 assert.match(html,/<strong>Genetic drift<\/strong>/);
 assert.match(html,/<ol type="a" class="u09a1-teaching-list">/);
});

test('combined evolutionary processes preserve quantitative models and cited studies',()=>{
 assert.match(html,/q ≈ √\(u\/s\)/);
 assert.match(html,/2Nμ × 1\/\(2N\) = μ/);
 for(const id of ['20929847','40720660','10666704'])assert.ok(html.includes('https://pubmed.ncbi.nlm.nih.gov/'+id+'/'));
 assert.ok(html.includes('https://www.nature.com/articles/217624a0'));
});
