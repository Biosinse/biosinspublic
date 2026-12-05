import test from 'node:test';
import assert from 'node:assert/strict';
import {decorateCards,cardTreatment} from '../components/card-visuals.mjs';
import {cardSymbol,cardIllustration,scientificIcon} from '../components/scientific-icons.mjs';
test('card illustrations follow relevant subjects and preserve destinations',()=>{
 assert.equal(cardSymbol('General Kannada'), 'language');
 assert.equal(cardSymbol('Alphabet and spelling'), 'alphabet');
 assert.equal(cardSymbol('Computer Knowledge'), 'circuit');
 assert.equal(cardSymbol('DNA replication'), 'genome');
 const original='<a class="directory-card" href="/exams/example/">'+scientificIcon('genome')+'<h3>DNA replication</h3><p>Replication mechanisms</p><span class="text-link">Explore →</span></a>';
 const output=decorateCards(original);
 assert.match(output,/href="\/exams\/example\/"/);
 assert.match(output,/data-card-treatment="exam" data-card-tone="genome"/);
 assert.doesNotMatch(output,/data-card-art=|class="card-illustration"/);
 assert.equal((output.match(/data-science-icon=/g)||[]).length,1);
 assert.doesNotMatch(output,/Explore →|class="text-link"/);
 assert.equal(decorateCards(output),output);
 const link='<a class="text-link" href="/saved/">Open learning history</a>';
 assert.equal(decorateCards(link),link);
 assert.match(cardIllustration('alphabet'),/data-card-art="alphabet"/);
});

test('visual roles reflect navigation depth without repeating icon artwork',()=>{
 const roles=[['/exams/category/research/','collection'],['/exams/csir-net/life-sciences/','exam'],['/exams/general/study/reasoning/','subject'],['/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-02/','unit'],['/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-02/section-a/','editorial'],['/exams/csir-net/life-sciences/quick-revision/','revision'],['/exams/csir-net/life-sciences/practice/','practice']];
 for(const [href,role] of roles){assert.equal(cardTreatment(['directory-card'],href,'Example'),role);const output=decorateCards('<a class="directory-card" href="'+href+'"><h3>Example</h3></a>');assert.match(output,new RegExp('data-card-treatment="'+role+'"'));assert.equal(output.includes('editorial-card-scene'),role==='collection');assert.equal(output.includes('editorial-unit-number'),role==='unit');assert.equal(decorateCards(output),output);}
});

test('category studio selects a dedicated full scene without altering the destination',()=>{
 const items=[['/academics/','academics','biosins-academics-brain.png'],['/exams/category/ug/','ug','scene-ug-metal'],['/exams/category/pg/','pg','scene-pg-metal'],['/exams/category/research/','research','scope-metal'],['/exams/category/teaching/','teaching','scene-teaching-metal'],['/exams/category/applied/','applied','scene-applied-metal'],['/exams/general/recruitment/','recruitment','exam-calculator'],['/exams/general/entrance/','entrance','scene-entrance-metal'],['/exams/general/eligibility/','eligibility','scene-eligibility-metal']];
 for(const [href,kind,marker] of items){const out=decorateCards('<a class="hub-item biology-pathway-card" href="'+href+'"><h3>Example</h3></a>');assert.ok(out.includes('href="'+href+'"'));assert.ok(out.includes('data-category-studio="'+kind+'"'));assert.ok(out.includes(marker));assert.equal(decorateCards(out),out);}
});

test('approved Academics artwork preserves the school-to-university label and link',()=>{
 const html=decorateCards('<a class="hub-item biology-pathway-card" href="/academics/"><span class="eyebrow">School to university</span><h2>Academics</h2><p>Build a foundation in biology.</p></a>');
 assert.match(html,/href="\/academics\/"/);
 assert.match(html,/<span class="eyebrow">School to university<\/span>/);
 assert.ok(html.includes('<img class="studio-academics-artwork" src="https://media.biosins.com/media/v1/6355594f3a590c679d00f46dac18e256b548327e84c17173c17a2b7195fc2854/assets/biosins-academics-brain.png" alt="" width="548" height="421"'));
 assert.doesNotMatch(html,/id="desk-cover"/);
});

test('approved Competitive Examinations artwork preserves the original copy, link and exact PNG',async()=>{
 const {readFileSync}=await import('node:fs');
 const {createHash}=await import('node:crypto');
 const original='<a class="hub-item biology-pathway-card" href="/exams/"><span class="eyebrow">Exam preparation</span><h2>Competitive Examinations</h2><p>Explore CSIR NET, GATE, NEET, IIT JAM and other biology examinations.</p></a>';
 const out=decorateCards(original);
 assert.ok(out.includes('href="/exams/"'));
 assert.ok(out.includes('data-category-studio="competitive"'));
 assert.ok(out.includes('<span class="eyebrow">Exam preparation</span><h2>Competitive Examinations</h2><p>Explore CSIR NET, GATE, NEET, IIT JAM and other biology examinations.</p>'));
 assert.ok(out.includes('<img class="studio-competitive-artwork" src="/assets/artwork-05-competitive-campus.png" alt="" width="1619" height="971"'));
 assert.doesNotMatch(out,/id="scope-metal"/);
 assert.equal(decorateCards(out),out);
 const png=readFileSync(new URL('../assets/artwork-05-competitive-campus.png',import.meta.url));
 assert.equal(createHash('sha256').update(png).digest('hex'),'09919a1cdde1e11565ddc25fe4652238fa20c04bca50e6eb54fb04ec58020eb6');
});
