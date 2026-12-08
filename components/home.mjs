import {universalForm,libraryStats,community} from './open-library.mjs';
import {button,escape as e} from './ui.mjs';
import {examSelectionHome} from './exam-selection.mjs';
import {generalHubPath} from './general-exam-hub.mjs';


const scienceExams=['CSIR NET Life Sciences'];
const generalExams=['SSC','State Recruitment','General Studies','General Kannada'];


export function premiumHome(searchBox){
 return `<div class="container studio-home">
  <section class="hub-home-intro studio-hero" aria-labelledby="studio-heading">
   <div class="hub-home-heading"><p class="eyebrow"><span class="little-line"></span>THE BIOSINS INITIATIVE</p><h1 id="studio-heading">Education belongs<br><em>to everyone.</em></h1><p>Free study materials, exam preparation and scientific knowledge. Open to everyone, without barriers.</p><p class="home-access-note">Free access <span aria-hidden="true">·</span> No compulsory registration</p></div>
   <div class="studio-hero-art"><img class="studio-hero-landscape" src="/assets/home-artwork-01-option-3.webp" alt="" width="1672" height="941" fetchpriority="high" decoding="async"></div>
   <div class="hub-home-search" aria-label="Search the learning library">${universalForm("home-library-query")}</div>
  </section>
  
  <section class="hub-home-paths studio-paths" id="paths" aria-labelledby="hub-paths-title"><h2 id="hub-paths-title">Choose your learning path.</h2>
   <div class="hub-duo studio-portals">
    <a class="hub-feature hub-science" href="/exams/csir-net/life-sciences/" aria-labelledby="home-biology-title"><div class="hub-feature-copy"><h3 id="home-biology-title">Biology &amp;<br>Life Sciences</h3></div><div class="hub-feature-art"><img class="studio-biology-artwork" src="/assets/home-artwork-02-dna-aquatic.png" alt="" decoding="async"></div><p class="hub-card-exams">${scienceExams.join(' · ')}</p></a>
    <a class="hub-feature hub-general" href="${generalHubPath}" aria-labelledby="home-general-title"><div class="hub-feature-copy"><h3 id="home-general-title">General<br>Competitive<br>Exams</h3></div><div class="hub-feature-art"><img class="studio-general-artwork" src="/assets/home-artwork-03-appointment-order.webp" alt="" width="1536" height="768" decoding="async"></div><p class="hub-card-exams">${generalExams.join(' · ')}</p></a>
   </div>
   <div class="hub-quick-grid"><a class="hub-quick-card" href="/subjects/general-kannada/"><div><h3>General Kannada</h3><p>Grammar, vocabulary and practice</p></div></a><a class="hub-quick-card" href="/exams/general/study/"><div><h3>General Studies</h3><p>Shared competitive examination subjects</p></div></a></div>
  </section>
 </div>
 <div class="home-library-band">${libraryStats()}</div>
 <section class="container home-principles" aria-labelledby="home-principles-title"><div class="home-principles-intro"><p class="home-explore-name">The BioSins approach</p><h2 id="home-principles-title">Learning without barriers.</h2></div><dl><div><dt>Free to learn</dt><dd>Open study materials and practice resources, without a compulsory account.</dd></div><div><dt>See how things work</dt><dd>Original scientific illustrations and interactive explanations alongside credited reference material.</dd></div><div><dt>Open to correction</dt><dd>Found an error? Tell us. We welcome corrections and publish our <a href="/updates/">library updates</a>.</dd></div><div><dt>Respect your privacy</dt><dd>Access learning resources without signing up. Read our <a href="/privacy/">privacy commitment</a>.</dd></div></dl></section>
 ${community()}
 <section class="hub-home-footer"><div class="container"><div><p class="eyebrow">OUR COMMITMENT</p><h2>Help keep education free.</h2><p>Learn without paying. If you are able and wish to give back, your voluntary <a href="/support/">support</a> can help us bring more resources to more learners.</p></div>${button('About BioSins','/about/','outline')}</div></section>`;
}
