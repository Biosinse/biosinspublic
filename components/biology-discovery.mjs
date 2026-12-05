import {escape} from './ui.mjs';
import {photos,facts,quizzes,discoveries} from '../js/biology-discovery-data.js';
const e=escape;
function credit(p){return '<a href="'+e(p.source)+'">'+e(p.author)+'</a> · <a href="'+e(p.licenseUrl)+'">'+e(p.license)+'</a>';}
function image(p){return '<img src="'+e(p.url)+'" alt="'+e(p.alt)+'" width="'+p.width+'" height="'+p.height+'" loading="lazy" decoding="async">';}
export function biologyDiscovery(){
 const f=facts[0],q=quizzes[0],p=photos[f.image];
 return `<section class="bio-curiosity" aria-labelledby="bio-curiosity-heading">
 <div class="bio-discovery-heading"><div><p class="eyebrow">A daily dose of biology</p><h2 id="bio-curiosity-heading">A little curiosity every day.</h2></div><p>Discover, question and understand the living world.</p></div>
 <div class="bio-daily-grid">
 <article class="bio-fact" aria-labelledby="bio-fact-title"><div class="bio-fact-copy"><p class="eyebrow">Biology fact of the day</p><p class="bio-topic" data-fact-tag>${e(f.tag)}</p><h3 id="bio-fact-title" data-fact-title>${e(f.title)}</h3><p data-fact-text>${e(f.text)}</p><details class="bio-more"><summary>Discover the science</summary><p data-fact-detail>${e(f.detail)}</p></details></div><figure class="bio-fact-image" data-fact-photo>${image(p)}<figcaption>${credit(p)}</figcaption></figure></article>
 <article class="bio-quiz" aria-labelledby="bio-quiz-heading"><p class="eyebrow">Daily biology question</p><h3 id="bio-quiz-heading">Challenge yourself.</h3><p class="bio-quiz-question" data-quiz-question>${e(q.q)}</p><fieldset class="bio-options" data-quiz-options><legend class="sr-only">Choose your answer</legend>${q.o.map((o,i)=>`<button type="button" data-quiz-option="${i}" aria-pressed="false"><span>${String.fromCharCode(65+i)}</span>${e(o)}</button>`).join('')}</fieldset><p class="bio-feedback" data-quiz-feedback aria-live="polite" hidden></p><button class="bio-retry" type="button" data-quiz-retry hidden>Try again</button><noscript><p>Answer: ${e(q.o[q.a])}. ${e(q.e)}</p></noscript></article>
 </div></section>
 <section class="bio-discover" aria-labelledby="bio-discover-heading"><div class="bio-discovery-heading"><div><p class="eyebrow">Beyond the syllabus</p><h2 id="bio-discover-heading">Discover something new.</h2></div><p>Real science. Remarkable life.</p></div><div class="bio-discover-grid">${discoveries.map(d=>`<article class="bio-discover-card"><figure>${image(photos[d.image])}<figcaption>${credit(photos[d.image])}</figcaption></figure><div class="bio-discover-copy"><p class="eyebrow">${e(d.subtitle)}</p><h3>${e(d.title)}</h3><p>${e(d.text)}</p><details class="bio-more"><summary>Learn more</summary><p>${e(d.detail)}</p></details></div></article>`).join('')}</div></section>`;
}
