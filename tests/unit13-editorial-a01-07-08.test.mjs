import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {unit13StarActivity} from '../components/unit13-star-activity.mjs';
import {unit13MethylationSensitivity} from '../components/unit13-methylation-sensitivity.mjs';
const star=unit13StarActivity(),methyl=unit13MethylationSensitivity();
test('13A.01.07 distinguishes star activity from partial digestion and interprets fidelity',()=>{
 for(const term of ['EcoRI','NAATTN','Fidelity Index','noncanonical','420','780','840','≥16'])assert.ok(star.includes(term),term);
 assert.match(star,/<caption>Factors associated with enzyme specificity<\/caption>/);
 assert.match(star,/<caption>Interpretation of Fidelity Index<\/caption>/);
 assert.match(star,/<ol><li>Establish the expected fragments/);
 assert.equal((star.match(/<figure /g)||[]).length,3);
 assert.equal((star.match(/<details>/g)||[]).length,8);
 assert.deepEqual([...star.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
});
test('13A.01.08 preserves methylation chemistry, enzyme-specific responses and quantitative interpretation',()=>{
 for(const term of ['6mA','5mC','4mC','GATC','CCWGG','DNMT1','UHRF1','DpnI','DpnII','MboI','HpaII','MspI','XbaI','4ESJ','27/91','29.7%','5-hydroxymethylcytosine'])assert.ok(methyl.includes(term),term);
 assert.match(methyl,/<caption>Comparison of methylation targets<\/caption>/);
 assert.match(methyl,/<caption>Comparison of methylation evidence<\/caption>/);
 assert.match(methyl,/<ol><li>Identify the restriction recognition interval/);
 assert.equal((methyl.match(/<figure /g)||[]).length,3);
 assert.equal((methyl.match(/<details>/g)||[]).length,8);
 assert.deepEqual([...methyl.matchAll(/<h2 id="part-(\d+)"/g)].map(m=>+m[1]),Array.from({length:15},(_,i)=>i+1));
});
test('Revised lessons retain their routes and concept navigation',()=>{
 const pages=makePages(),prefix='/exams/csir-net/life-sciences/unit-13/study/a/01/';
 for(const [n,next] of [['07','08'],['08','09']]){
  const page=pages.find(p=>p.path===prefix+n+'/');
  assert.ok(page,n);
  assert.ok(page.content.includes(prefix+next+'/'));
  assert.match(page.content,/aria-label="Concept navigation"/);
 }
});
