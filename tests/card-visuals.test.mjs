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
 for(const [href,role] of roles){assert.equal(cardTreatment(['directory-card'],href,'Example'),role);const output=decorateCards('<a class="directory-card" href="'+href+'"><h3>Example</h3></a>');assert.match(output,new RegExp('data-card-treatment="'+role+'"'));assert.equal(output.includes('editorial-card-scene'),role==='collection'||role==='unit');assert.equal(output.includes('editorial-unit-number'),false);assert.equal(decorateCards(output),output);}
});

test('category studio selects a dedicated full scene without altering the destination',()=>{
 const items=[['/academics/','academics','biosins-academics-brain.png'],['/exams/category/ug/','ug','biosins-undergraduate-entrance.png'],['/exams/category/pg/','pg','biosins-postgraduate-entrance.webp'],['/exams/category/research/','research','biosins-research-phd.webp'],['/exams/category/teaching/','teaching','biosins-teaching-artwork.webp'],['/exams/category/applied/','applied','biosins-applied-artwork.webp'],['/exams/general/recruitment/','recruitment','biosins-recruitment-artwork.webp'],['/exams/general/entrance/','entrance','biosins-entrance-artwork.webp'],['/exams/general/eligibility/','eligibility','biosins-eligibility-artwork.webp']];
 for(const [href,kind,marker] of items){const out=decorateCards('<a class="hub-item biology-pathway-card" href="'+href+'"><h3>Example</h3></a>');assert.ok(out.includes('href="'+href+'"'));assert.ok(out.includes('data-category-studio="'+kind+'"'));assert.ok(out.includes(marker));assert.equal(decorateCards(out),out);}
});

test('approved Academics artwork preserves the school-to-university label and link',()=>{
 const html=decorateCards('<a class="hub-item biology-pathway-card" href="/academics/"><span class="eyebrow">School to university</span><h2>Academics</h2><p>Build a foundation in biology.</p></a>');
 assert.match(html,/href="\/academics\/"/);
 assert.match(html,/<span class="eyebrow">School to university<\/span>/);
 assert.ok(html.includes('<img class="studio-academics-artwork" src="https://media.biosins.com/media/v1/6355594f3a590c679d00f46dac18e256b548327e84c17173c17a2b7195fc2854/assets/biosins-academics-brain.png" alt="" width="548" height="421"'));
 assert.doesNotMatch(html,/id="desk-cover"/);
});

test('approved Competitive Examinations stopwatch preserves native copy, link and verified R2 URL',()=>{
 const original='<a class="hub-item biology-pathway-card" href="/exams/"><span class="eyebrow">Exam preparation</span><h2>Competitive Examinations</h2><p>Explore CSIR NET, GATE, NEET, IIT JAM and other biology examinations.</p></a>';
 const out=decorateCards(original);
 assert.ok(out.includes('href="/exams/"'));
 assert.ok(out.includes('data-category-studio="competitive"'));
 assert.ok(out.includes('<span class="eyebrow">Exam preparation</span><h2>Competitive Examinations</h2><p>Explore CSIR NET, GATE, NEET, IIT JAM and other biology examinations.</p>'));
 assert.ok(out.includes('<img class="studio-competitive-artwork" src="https://media.biosins.com/media/v1/341be24850b85a4d38e62180d3a2ab032173dc164362af88d5f277c4ce99173c/assets/biosins-competitive-stopwatch.webp" alt="" width="1254" height="1254"'));
 assert.doesNotMatch(out,/id="scope-metal"/);
 assert.equal(decorateCards(out),out);
 assert.doesNotMatch(out,/artwork-05-competitive-campus/);
});

test('approved Undergraduate Entrance artwork preserves the complete card and uses the verified R2 image',()=>{
 const body='<span class="eyebrow">Entrance exams</span><h2>Undergraduate Entrance</h2><p>Prepare for undergraduate entrance exams.</p>';
 const card='<a class="hub-item biology-pathway-card" href="/exams/category/ug/">'+body+'</a>';
 const out=decorateCards(card);
 assert.ok(out.includes('href="/exams/category/ug/"'));
 assert.ok(out.includes('data-category-studio="ug"'));
 assert.ok(out.includes(body));
 assert.ok(out.includes('<img class="studio-ug-artwork" src="https://media.biosins.com/media/v1/e34e4d59af9750012b955e5a43883a79af3915eccdc36843cdfe92b90af4bd10/assets/biosins-undergraduate-entrance.png" alt="" width="1254" height="1254" decoding="async">'));
 assert.doesNotMatch(out,/scene-ug-metal/);
 assert.equal(decorateCards(out),out);
});

test('Research & PhD uses the approved stand-free cutout with native title, description and link',()=>{
 const body='<span class="eyebrow">Research</span><h3>Research &amp; PhD</h3><p>Explore research entrance and doctoral opportunities.</p>';
 const out=decorateCards('<a class="directory-card" href="/exams/category/research/">'+body+'</a>');
 assert.ok(out.includes(body));assert.ok(out.includes('href="/exams/category/research/"'));
 assert.ok(out.includes('data-category-studio="research"'));
 assert.ok(out.includes('<img class="studio-research-artwork" src="https://media.biosins.com/media/v1/4128225c42d10de56848c9900e0840c917d92be5b0a9a489515c0cfae014394d/assets/biosins-research-phd.webp" alt="" width="1241" height="791" decoding="async">'));
 assert.doesNotMatch(out,/scope-metal/);
 assert.equal(decorateCards(out),out);
});

 test('Postgraduate Entrance preserves native card text and approved architectural artwork',()=>{
 const body='<span class="eyebrow">Entrance exams</span><h3>Postgraduate Entrance</h3><p>Prepare for postgraduate entrance exams.</p>';
 const out=decorateCards('<a class="directory-card" href="/exams/category/pg/">'+body+'</a>');
 assert.ok(out.includes(body));assert.ok(out.includes('href="/exams/category/pg/"'));assert.ok(out.includes('data-category-studio="pg"'));
 assert.ok(out.includes('<img class="studio-pg-artwork" src="https://media.biosins.com/media/v1/f153da2494fe184cd99d9b55337b4c63c316c474ea4803bc282c6717821f30ff/assets/biosins-postgraduate-entrance.webp" alt="" width="1224" height="940" decoding="async">'));assert.doesNotMatch(out,/scene-pg-metal/);assert.equal(decorateCards(out),out);
});

test('approved artwork 10–12 preserves native copy, destination and standalone transparent image',()=>{
 const cards=[{"kind":"teaching","href":"/exams/category/teaching/","path":"assets/biosins-teaching-artwork.webp","marker":"scene-teaching-metal"},{"kind":"applied","href":"/exams/category/applied/","path":"assets/biosins-applied-artwork.webp","marker":"scene-applied-metal"},{"kind":"recruitment","href":"/exams/general/recruitment/","path":"assets/biosins-recruitment-artwork.webp","marker":"exam-calculator"}];
 const digests={"teaching":"6302f2e7b5c8a4fb172b2ff25f9a221c0814e1f878b624c57efa5550d2723a24","applied":"e7aa4f3cef5e82b6f0a74fd2fb20d6be108f5df2551ea31b138c5bfaa674e4d5","recruitment":"3dcdf491d61cd9d2dc35b4ff19cfab5073dbab7c4699bc20b6fe642e7925b74b"};
 for(const {kind,href,path,marker} of cards){const body='<h3>Native title</h3><p>Original description</p>';const out=decorateCards('<a class="directory-card" href="'+href+'">'+body+'</a>');assert.ok(out.includes(body));assert.ok(out.includes('href="'+href+'"'));assert.ok(out.includes('data-category-studio="'+kind+'"'));assert.ok(out.includes('<img class="studio-'+kind+'-artwork" src="https://media.biosins.com/media/v1/'+digests[kind]+'/'+path+'" alt="" width="1254" height="1254" decoding="async">'));assert.ok(!out.includes(marker));assert.equal(decorateCards(out),out);}
});

 test('approved artwork 13, 14 and 16 preserves card copy and link',()=>{
 const cards=[{"kind":"entrance","href":"/exams/general/entrance/","cls":"directory-card ge-category-card","title":"Entrance Examinations","img":"<img class=\"studio-entrance-artwork\" src=\"/assets/biosins-entrance-artwork.webp\" alt=\"\" width=\"1536\" height=\"1024\" decoding=\"async\">"},{"kind":"eligibility","href":"/exams/general/eligibility/","cls":"directory-card ge-category-card","title":"Eligibility & Professional Examinations","img":"<img class=\"studio-eligibility-artwork\" src=\"/assets/biosins-eligibility-artwork.webp\" alt=\"\" width=\"1961\" height=\"802\" decoding=\"async\">"},{"kind":"previous-papers","href":"/exams/general/practice/previous-year-papers/","cls":"hub-item general-prep-card","title":"Previous-year papers","img":"<img class=\"studio-previous-papers-artwork\" src=\"/assets/biosins-previous-papers-artwork.webp\" alt=\"\" width=\"1465\" height=\"1073\" decoding=\"async\">"}];
 for(const {kind,href,cls,title,img} of cards){const body='<h3>'+title+'</h3><p>Original description</p>';const out=decorateCards('<a class="'+cls+'" href="'+href+'">'+body+'</a>');assert.ok(out.includes(body));assert.ok(out.includes('href="'+href+'"'));assert.ok(out.includes('data-category-studio="'+kind+'"'));assert.ok(out.includes(img));assert.equal(decorateCards(out),out);}
 const general=decorateCards('<a class="hub-item" href="/exams/general/study/"><h3>General Studies</h3><p>Original description</p></a>');assert.ok(general.includes('<h3>General Studies</h3><p>Original description</p>'));assert.ok(general.includes('data-category-studio="general-studies"'));assert.ok(general.includes('src="/assets/biosins-general-studies.webp"'));assert.doesNotMatch(general,/studio-previous-papers-artwork/);assert.equal(decorateCards(general),general);
 });

test('previous-year paper entry cards reuse the approved folder at every examination depth',()=>{
 for(const href of ['/exams/csir-net/life-sciences/previous-year-papers/','/exams/gate-bt/biotechnology/previous-year-papers/','/exams/upessc/zoology/unit-02/previous-year-papers/','/exams/general/practice/previous-year-papers/']){
 const body='<h3>Previous Year Papers</h3><p>Browse examination papers by year.</p>';
 const out=decorateCards('<a class="directory-card" href="'+href+'">'+body+'</a>');
 assert.ok(out.includes(body));assert.ok(out.includes('href="'+href+'"'));assert.match(out,/data-category-studio="previous-papers"/);
 assert.ok(out.includes('src="/assets/biosins-previous-papers-artwork.webp"'));assert.equal(decorateCards(out),out);
 }
 const year=decorateCards('<a class="directory-card" href="/exams/csir-net/life-sciences/previous-year-papers/2026/"><h3>2026</h3></a>');
 assert.doesNotMatch(year,/studio-previous-papers-artwork/);
 const link='<a class="button" href="/exams/csir-net/life-sciences/previous-year-papers/">Archive</a>';
 assert.equal(decorateCards(link),link);
});

test('six recruitment cards have individually prepared studio artwork with distinct destinations',()=>{
 const routes=[["/exams/general/central/ssc/","ssc"],["/exams/general/state/","state"],["/exams/general/central/banking/","banking-insurance"],["/exams/general/central/railways/","railways"],["/exams/general/central/upsc/","upsc-prelims"],["/exams/general/central/government-organisations/","central-recruitment"]];
 for(const [href,kind] of routes){const out=decorateCards('<a class="directory-card ge-category-card" href="'+href+'"><h3>Recruitment</h3></a>');assert.ok(out.includes('data-category-studio="recruitment-'+kind+'"'));assert.ok(out.includes('src="/assets/biosins-recruitment-'+kind+'.webp"'));assert.ok(out.includes('href="'+href+'"'));}
});

test('seven approved academic artworks preserve level label, copy, route and unique image',()=>{
 const entries=[["life-and-nature","6872803eb85acee18e32bf80c26fc24e01f338c1"],["foundation","0f9e454967f7867b459bbac1a73a44a460912865"],["school","813fbef5a9f8cb8c31d731e8656e54627b59a1aa"],["senior-secondary","8e899fb44846a329afca52842eb1796ae9ddce03"],["undergraduate","8ea8fc0bda1480b2d86991b7a31ff717cf94ba64"],["postgraduate","cebc63b5b74cc4f3258a2af15e35772827ff245e"],["advanced","43017a2b29e8cf8936b14537f8909492ba2ada8f"]];
 const seen=new Set();
 for(const [slug] of entries){
  const body='<div>Academic level</div><h3>Level title</h3><p>Original description</p>';
  const path='/academics/'+slug+'/';
  const out=decorateCards('<a class="level-card" href="'+path+'">'+body+'</a>');
  assert.ok(out.includes(body));assert.ok(out.includes('href="'+path+'"'));assert.ok(out.includes('data-category-studio="academic-'+slug+'"'));
  const marker='/assets/biosins-academic-'+slug+'.webp';assert.ok(out.includes(marker));assert.ok(!seen.has(marker));seen.add(marker);
  assert.equal(decorateCards(out),out);assert.match(out,/width="1000" height="1000"/);
 }
 assert.equal(seen.size,7);
});

test('academic levels use seven relevant and distinct stage icons without changing approved portraits',()=>{
 const icons={'life-and-nature':'plant',foundation:'molecule',school:'microscope','senior-secondary':'book',undergraduate:'cap',postgraduate:'certificate',advanced:'flask'};
 assert.equal(new Set(Object.values(icons)).size,7);
 for(const [slug,symbol] of Object.entries(icons)){
  const out=decorateCards('<a class="level-card" href="/academics/'+slug+'/"><div>Level</div><h3>Biology</h3><p>Original description</p></a>');
  assert.ok(out.includes('data-science-icon="'+symbol+'"'),slug);
  assert.ok(out.includes('data-card-tone="'+symbol+'"'),slug);
  assert.equal((out.match(/data-science-icon=/g)||[]).length,1);
  assert.ok(out.includes('src="/assets/biosins-academic-'+slug+'.webp"'));
  assert.equal(decorateCards(out),out);
 }
});


test('CSIR revision cards show artwork and titles rather than table counts',()=>{
 const root="/exams/csir-net/life-sciences/quick-revision/high-yield-tables/";
 for(const slug of ['',...Array.from({length:14},(_,i)=>'unit-'+String(i+1).padStart(2,'0')+'/'),'unit-01/atoms-and-molecular-structure/','unit-01/chemical-bonds/']){
  const out=decorateCards('<a class="directory-card" href="'+root+slug+'"><span class="eyebrow">Unit 01</span><h3>Topic</h3><p>12 of 18 planned tables</p></a>');
  assert.match(out,/data-hy-artwork="true"/);
  assert.match(out,/<img src="\/assets\//);
  assert.match(out,/<h3>Topic<\/h3>/);
  assert.doesNotMatch(out,/planned tables|editorial-unit-number/);
 }
 assert.match(decorateCards('<a class="directory-card" href="/other/"><h3>Topic</h3><p>12 tables</p></a>'),/12 tables/);
});
