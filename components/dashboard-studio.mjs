// Dashboard presentation layer. Data, routes and engines are owned by their existing modules.
import {escape as e} from './ui.mjs';
import {homeDesk,homeExamDesk} from './home-studio-art.mjs';
import {objectScene} from './editorial-art.mjs';
const modes={
 'study/':['study','Learn concepts',homeDesk],
 'quick-revision/':['revision','Recall and connect',()=>objectScene('reading')],
 'previous-year-papers/':['papers','Explore the archive',homeExamDesk],
 'practice/':['practice','Build a session',()=>objectScene('assessment')]
};
const scene=(kind,render)=>'<span class="dashboard-mode-art" aria-hidden="true" data-dashboard-art="'+kind+'">'+render()+'</span>';
function markModes(html,root){
 // Mark only the four exact dashboard links, not unit pages or other shared routes.
 for(const [suffix,[kind,,art]] of Object.entries(modes)){
  const href=e(root+suffix);
  const pattern=new RegExp('(<a\\b[^>]*href="'+href.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&')+'"[^>]*>)([\\s\\S]*?)(<\\/a>)','g');
  html=html.replace(pattern,(all,open,body,close)=>open.slice(0,-1)+' data-dashboard-mode="'+kind+'">'+body+scene(kind,art)+close);
 }
 return html;
}
const guideMarkup=(root)=>'<section class="directory-group exam-guide-links dashboard-guide" aria-label="Examination guide"><h2>Examination guide</h2><p><a class="button button-outline" href="'+e(root+'syllabus/')+'">Detailed Syllabus</a> <a class="button button-outline" href="'+e(root+'exam-pattern/')+'">Exam Pattern</a></p></section>';
function addStyle(p){
 p.bodyClass=(p.bodyClass||'')+' dashboard-studio-page';
 p.styles=[...new Set([...(p.styles||[]),'/css/dashboard-studio.css'])];
}
export function styleScienceDashboard(p,root,{alias=false}={}){
 addStyle(p);
 p.content=markModes(p.content,root);
 // Keep legacy one-paper paths as complete dashboards, pointing to the canonical guides.
 if(alias&&!p.content.includes('exam-guide-links')){
  const i=p.content.lastIndexOf('</div>');p.content=p.content.slice(0,i)+guideMarkup(root)+p.content.slice(i);
 }
}
export function styleGeneralDashboard(p){
 addStyle(p);
 p.bodyClass+=' dashboard-general';
 // The recruitment dashboard's shared links are not exam-specific papers or mocks.
 p.content=p.content.replace(/<section class="directory-group"><h2>Start with shared preparation<\/h2>[\s\S]*?<\/section>/,
 '<section class="directory-group dashboard-shared"><h2>Shared preparation</h2><p>Study common subjects or use the shared practice tools. These are not exam-specific question banks.</p><div class="directory-grid">'+
 '<a class="directory-card" data-dashboard-mode="study" href="/exams/general/study/"><h3>General Study</h3><p>Learn the subjects common to competitive exams.</p>'+scene('study',homeDesk)+'</a>'+
 '<a class="directory-card" data-dashboard-mode="practice" href="/exams/general/practice/topic-practice/"><h3>Topic Practice</h3><p>Choose available shared practice resources.</p>'+scene('practice',()=>objectScene('assessment'))+'</a>'+
 '<a class="directory-card" data-dashboard-mode="papers" href="/exams/general/practice/previous-year-papers/"><h3>Previous Year Papers</h3><p>Browse the general examination archive.</p>'+scene('papers',homeExamDesk)+'</a>'+
 '</div></section>');
 const root=p.path;p.content=markModes(p.content,root);
}
