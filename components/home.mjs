import {universalForm,libraryStats,community} from './open-library.mjs';
import {button,escape as e} from './ui.mjs';
import {dailyWhyBanner} from './daily-why.mjs';
import {examSelectionHome} from './exam-selection.mjs';
import {researchCareersPath} from './research-careers.mjs';

import {photos} from '../js/biology-discovery-data.js';
import {stories,storyPathForImage} from '../js/explore-stories-data.js';

const scienceExams=['CSIR NET','GATE XL','GATE BT','GATE EY','NEET UG','CUET UG','KCET','SET','KSET'];

function featuredStory(){
 const story=stories.find(s=>s.slug==='life-without-sunlight');
 const photo=photos[story.image];
 return `<article class="home-featured-story"><a class="home-story-link" href="${e(storyPathForImage(story.image))}"><div class="home-story-media"><img src="${e(photo.displayUrl||photo.url)}" width="${photo.width}" height="${photo.height}" alt="${e(photo.alt)}" loading="lazy" decoding="async"></div><div class="home-story-copy"><p class="home-story-kicker">Featured story · ${e(story.kicker)}</p><h3>${e(story.title)}</h3><p>${e(story.deck)}</p><span class="home-story-read">Read the story <span aria-hidden="true">↗</span></span></div></a><p class="home-story-credit">Image: <a href="${e(photo.source)}">${e(photo.author)}</a> · <a href="${e(photo.licenseUrl)}">${e(photo.license)}</a></p></article>`;
}
export function premiumHome(){
 return `<div class="container studio-home">
  <section class="hub-home-intro studio-hero" aria-labelledby="studio-heading">
   <div class="hub-home-heading"><p class="eyebrow"><span class="little-line"></span>THE BIOSINS INITIATIVE</p><h1 id="studio-heading">Education belongs<br><em>to everyone.</em></h1><p>Free Biology and Life Sciences study materials, competitive exam preparation and scientific knowledge. Open to everyone, without barriers.</p><p class="home-access-note">Free access <span aria-hidden="true">·</span> No compulsory registration</p></div>
   <div class="studio-hero-art"><img class="studio-hero-landscape" src="/assets/home-artwork-01-option-3.webp" alt="" width="1672" height="941" fetchpriority="high" decoding="async"></div>
   <div class="hub-home-search" aria-label="Search the learning library">${universalForm("home-library-query")}</div>
  </section>
  ${examSelectionHome().replace('class="container my-exams"','class="my-exams"')}
  <section class="hub-home-paths studio-paths" id="paths" aria-labelledby="hub-paths-title"><h2 id="hub-paths-title">Choose your learning path.</h2>
   <div class="hub-duo studio-portals">
    <a class="hub-feature hub-academics" href="/academics/" aria-labelledby="home-academics-title"><div class="hub-feature-copy"><h3 id="home-academics-title">Academics</h3></div><div class="hub-feature-art"><img class="studio-academics-home-artwork" src="/assets/artwork-04-academics-ivy-archway.png" alt="" width="1672" height="941" decoding="async"></div><p class="hub-card-exams">Life &amp; Nature · Foundation · School · Senior Secondary · Undergraduate · Postgraduate · Advanced</p></a>
    <a class="hub-feature hub-exam-prep" href="/exams/" aria-labelledby="home-exam-prep-title"><div class="hub-feature-copy"><h3 id="home-exam-prep-title">Exam Prep</h3></div><div class="hub-feature-art"><img class="studio-exam-prep-home-artwork" src="/assets/artwork-05-competitive-campus.png" alt="" width="1619" height="971" decoding="async"></div><p class="hub-card-exams">${scienceExams.join(' · ')}</p></a>
   </div>
   <div class="open-actions">${button('Biology research careers in India',researchCareersPath,'outline')}${button('Daily review & streak','/saved/review/','outline')}</div>
  </section>
  ${dailyWhyBanner()}
 </div>
 <section class="container home-explore" aria-labelledby="home-explore-title"><div><p class="home-explore-name">BioSins Explore</p><h2 id="home-explore-title">Beyond the syllabus.</h2><p>Scientific discoveries, stories of research and questions worth asking.</p></div><a class="home-explore-link" href="/explore/">Explore articles <span aria-hidden="true">↗</span></a>${featuredStory()}</section>
 <div class="home-library-band">${libraryStats()}</div>
 <section class="container home-principles" aria-labelledby="home-principles-title"><div class="home-principles-intro"><p class="home-explore-name">The BioSins approach</p><h2 id="home-principles-title">Learning without barriers.</h2></div><dl><div><dt>Free to learn</dt><dd>Open Biology study materials and practice resources, without a compulsory account.</dd></div><div><dt>See how things work</dt><dd>Original scientific illustrations and interactive explanations alongside credited reference material.</dd></div><div><dt>Open to correction</dt><dd>Found an error? Tell us. We welcome corrections and publish our <a href="/updates/">library updates</a>.</dd></div><div><dt>Respect your privacy</dt><dd>Access learning resources without signing up. Read our <a href="/privacy/">privacy commitment</a>.</dd></div></dl></section>
 ${community()}
 <section class="hub-home-footer"><div class="container"><div><p class="eyebrow">OUR COMMITMENT</p><h2>Help keep education free.</h2><p>Learn without paying. If you are able and wish to give back, your voluntary <a href="/support/">support</a> can help us bring more resources to more learners.</p></div>${button('About BioSins','/about/','outline')}</div></section>`;
}
