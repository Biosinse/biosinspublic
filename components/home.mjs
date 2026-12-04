import {objectScene,heroArt} from './editorial-art.mjs';
import {universalForm,libraryStats,releaseCards,community} from './open-library.mjs';
import {icon,button} from './ui.mjs';
import {examSelectionHome} from './exam-selection.mjs';
import {generalHubPath} from './general-exam-hub.mjs';

const scienceExams=['CSIR NET','GATE','IIT JAM','NEET','SET Exams','DBT BET','ICMR JRF','CUET'];
const generalExams=['SSC','Railways','UPSC','Banking','State PSCs'];
const biologyArt=objectScene('biology');
const generalArt=objectScene('assessment');

export function premiumHome(searchBox){
 return `<section class="hub-home-intro container"><div class="hub-home-heading"><p class="eyebrow"><span class="little-line"></span>THE BIOSINS INITIATIVE</p><h1>Education belongs<br><em>to everyone.</em></h1><p>A growing library of study resources, brought together in one place and made freely available to every learner.</p></div>${heroArt('study')}<div class="hub-home-search" aria-label="Search the learning library"><p class="eyebrow">Search the library</p>${universalForm("home-library-query")}</div></section>
 <section class="container hub-home-paths" id="paths" aria-labelledby="hub-paths-title"><div class="hub-section-heading hub-illustrated-heading"><div><h2 id="hub-paths-title">Find your kind of learning.</h2></div></div><div class="hub-duo">
 <a class="hub-feature hub-science" href="/biology/" aria-labelledby="home-biology-title"><div class="hub-feature-top"><span class="hub-feature-label">Science &amp; discovery</span></div><div class="hub-feature-copy"><h3 id="home-biology-title">Biology &amp;<br>Life Sciences</h3></div><div class="hub-feature-art">${biologyArt}</div><p class="hub-card-exams">${scienceExams.join(' · ')}</p></a>
 <a class="hub-feature hub-general" href="${generalHubPath}" aria-labelledby="home-general-title"><div class="hub-feature-top"><span class="hub-feature-label">Careers &amp; opportunities</span></div><div class="hub-feature-copy"><h3 id="home-general-title">General<br>Competitive Exams</h3></div><div class="hub-feature-art">${generalArt}</div><p class="hub-card-exams">${generalExams.join(' · ')}</p></a>
 </div></section>${examSelectionHome()}${libraryStats()}
 <section class="container hub-section home-shared-subjects" aria-labelledby="shared-subjects-title"><p class="eyebrow">SHARED LEARNING</p><h2 id="shared-subjects-title">Aptitude &amp; Exam Support</h2><div class="hub-quick-grid"><a class="hub-item" href="/subjects/general-kannada/">${icon("book")}<h3>General Kannada</h3><p>ಸಾಮಾನ್ಯ ಕನ್ನಡ · Notes and reference banks</p></a>${releaseCards({englishOnly:true})}<a class="hub-item" href="/subjects/state-gk/">${icon("globe")}<h3>State &amp; UT GK</h3><p>All 36 regions · Andhra Pradesh reference</p></a><a class="hub-item" href="/exams/general/study/">${icon("branch")}<h3>General Study</h3><p>All shared study subjects</p></a></div></section>${community()}
 <section class="hub-home-footer"><div class="container"><div><p class="eyebrow">OUR COMMITMENT</p><h2>Help keep education free.</h2><p>Learn without paying. If you are able and wish to give back, your voluntary <a href="/support/">support</a> can help us bring more resources to more learners.</p></div>${button('About BioSins','/about/','outline')}</div></section>`;
}
