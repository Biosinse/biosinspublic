import {universalForm,libraryStats,community} from './open-library.mjs';
import {button} from './ui.mjs';
import {dailyWhyBanner} from './daily-why.mjs';
import {examSelectionHome} from './exam-selection.mjs';
import {generalHubPath} from './general-exam-hub.mjs';

const scienceExams=['CSIR NET','GATE','IIT JAM','NEET','SET Exams','DBT BET','ICMR JRF','CUET'];
const generalExams=['SSC','Railways','UPSC','Banking','State PSCs'];

export function premiumHome(searchBox){
 return `<div class="container studio-home">
  <section class="hub-home-intro studio-hero" aria-labelledby="studio-heading">
   <div class="hub-home-heading"><p class="eyebrow"><span class="little-line"></span>THE BIOSINS INITIATIVE</p><h1 id="studio-heading">Education belongs<br><em>to everyone.</em></h1><p>Explore free study resources, prepare for competitive examinations, and build knowledge at your own pace.</p></div>
   <div class="studio-hero-art"><img class="studio-hero-landscape" src="/assets/home-artwork-01-option-3.webp" alt="" width="1672" height="941" fetchpriority="high" decoding="async"></div>
   <div class="hub-home-search" aria-label="Search the learning library">${universalForm("home-library-query")}</div>
  </section>
  <section class="hub-home-paths studio-paths" id="paths" aria-labelledby="hub-paths-title"><h2 id="hub-paths-title">Choose your learning path.</h2>
   <div class="hub-duo studio-portals">
    <a class="hub-feature hub-science" href="/biology/" aria-labelledby="home-biology-title"><div class="hub-feature-copy"><h3 id="home-biology-title">Biology &amp;<br>Life Sciences</h3></div><div class="hub-feature-art"><img class="studio-biology-artwork" src="/assets/home-artwork-02-dna-aquatic.png" alt="" decoding="async"></div><p class="hub-card-exams">${scienceExams.join(' · ')}</p></a>
    <a class="hub-feature hub-general" href="${generalHubPath}" aria-labelledby="home-general-title"><div class="hub-feature-copy"><h3 id="home-general-title">General<br>Competitive<br>Exams</h3></div><div class="hub-feature-art"><img class="studio-general-artwork" src="/assets/home-artwork-03-appointment-order.webp" alt="" width="1536" height="768" decoding="async"></div><p class="hub-card-exams">${generalExams.join(' · ')}</p></a>
   </div>
  </section>
  ${dailyWhyBanner()}
 </div>${examSelectionHome()}
 <section class="container home-explore" aria-labelledby="home-explore-title"><div><p class="home-explore-name">BioSins Explore</p><h2 id="home-explore-title">Beyond the syllabus.</h2><p>Scientific discoveries, stories of research and questions worth asking.</p></div><a class="home-explore-link" href="/explore/">Explore articles <span aria-hidden="true">↗</span></a></section>
 <div class="home-library-band">${libraryStats()}</div>
 ${community()}
 <section class="hub-home-footer"><div class="container"><div><p class="eyebrow">OUR COMMITMENT</p><h2>Help keep education free.</h2><p>Learn without paying. If you are able and wish to give back, your voluntary <a href="/support/">support</a> can help us bring more resources to more learners.</p></div>${button('About BioSins','/about/','outline')}</div></section>`;
}
