import {generalStudyRoot} from './general-study.mjs';
import {generalCatalogueSection,focusExams,focusWindow,recruitmentGroups} from './general-exams.mjs';
import {groups} from '../data/general-exams.mjs';
import {icon,escape,breadcrumbs} from './ui.mjs';

// Only publish links after their destination has been integrated into makePages.
// General-exam editors can own this module without touching biology or practice code.
export const generalHubPath='/exams/general/';
export const generalExamTracks=[
 {name:'UPSC',detail:'Scheduled Civil Services and other selected examinations',href:'/exams/general/central/upsc/'},
 {name:'KEA FDA & SDA',detail:'January 2027 recruitment and existing Kannada study material',href:'/exams/general/state/karnataka/fda-sda/'},
 {name:'SSC',detail:'CHSL 2026 and GD 2027 examination schedules',href:'/exams/general/central/ssc/'},
 {name:'IBPS',detail:'Scheduled banking examinations',href:'/exams/general/central/banking/'}
];
export const generalSubjects=[
 {name:'English vocabulary',detail:'Timed, customisable practice and performance analysis',href:'/exams/english-practice/',symbol:'book'},
 {name:'Static GK',detail:'History, geography, polity, economy and general science',href:'/exams/static-gk/',symbol:'globe',outline:true},
 {name:'English grammar',detail:'Rules, usage and exam-oriented practice',href:null,symbol:'book'},
 {name:'Quantitative aptitude',detail:'Arithmetic, mathematics and data interpretation',href:null,symbol:'spark'},
 {name:'Reasoning',detail:'Verbal, non-verbal and analytical reasoning',href:null,symbol:'branch'},
 {name:'Kannada',detail:'Language preparation for Karnataka examinations',href:'/exams/general/state/karnataka/fda-sda/paper-2/kannada/',symbol:'book',outline:true},
 {name:'Computer awareness',detail:'Computer fundamentals and digital literacy',href:null,symbol:'cell'},
 {name:'Current affairs',detail:'Organised national, international and Karnataka updates',href:null,symbol:'globe'}
];
const subjectCard=t=>t.href?'<a class="hub-item" href="'+escape(t.href)+'">'+icon(t.symbol)+'<h3>'+escape(t.name)+'</h3><p>'+escape(t.detail)+'</p></a>':'<article class="hub-item hub-item-pending">'+icon(t.symbol)+'<h3>'+escape(t.name)+'</h3><p>'+escape(t.detail)+'</p><span class="hub-status">In preparation</span></article>';
const foundationFamilies=groups.find(g=>g.slug==='subjects').families;
const foundationFamilyCard=f=>'<a class="hub-item" href="'+generalHubPath+'subjects/'+escape(f.slug)+'/">'+icon('book')+'<h3>'+escape(f.title)+'</h3><p>'+escape(f.entries.join(' · '))+'</p></a>';
// Selected official recruitment notices; registration deadline is distinct from final submission.
// Dates are reviewed editorially, not inferred from an examination calendar.
export const applicationNotices=[
 {title:'Health department recruitment · Cooch Behar and other posts',authority:'West Bengal Health & Family Welfare Department',detail:'Medical officer (AYUSH), nursing, community health and programme posts; see official portal for individual eligibility.',opens:'2026-11-27',registrationEnds:'2026-12-14',submissionEnds:'2026-12-15',source:'https://hr.wbhealth.gov.in/ApplicantLogin/',checked:'2026-12-05'},
 {title:'Health department recruitment · South 24 Parganas',authority:'West Bengal Health & Family Welfare Department',detail:'Staff nurse, block data manager, pharmacist, rehabilitation and tuberculosis programme posts; see official portal for individual eligibility.',opens:'2026-12-04',registrationEnds:'2026-12-15',submissionEnds:'2026-12-16',source:'https://hr.wbhealth.gov.in/ApplicantLogin/',checked:'2026-12-05'}
];
const dateLabel=value=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
export function ongoingApplications(){
 return '<section class="general-notifications" aria-labelledby="ongoing-applications-title"><div class="general-notifications-head"><h2 id="ongoing-applications-title">Latest Notifications</h2><p>Selected official recruitment updates. Check the full notice before applying.</p></div><div class="general-filter-row" aria-label="Notification type">'+['Applications','Admit cards','Answer keys','Results','Other updates'].map((t,i)=>'<button type="button" data-notice-filter="'+i+'" aria-pressed="'+(i===0)+'">'+t+'</button>').join('')+'</div><div class="general-notice-list" data-application-list>'+applicationNotices.map(n=>'<article class="general-notice" data-application-opens="'+escape(n.opens)+'" data-registration-ends="'+escape(n.registrationEnds)+'"><div><p class="general-notice-authority">'+escape(n.authority)+'</p><h3>'+escape(n.title)+'</h3><p>'+escape(n.detail)+'</p><p class="general-notice-meta">Source checked '+dateLabel(n.checked)+'</p></div><div class="general-notice-deadline"><span>Register by</span><strong><time datetime="'+n.registrationEnds+'">'+dateLabel(n.registrationEnds)+'</time></strong><small>Final submission: '+dateLabel(n.submissionEnds)+'</small><a href="'+escape(n.source)+'" rel="noopener noreferrer">Official application portal</a></div></article>').join('')+'</div><p data-application-empty hidden>No currently open applications are listed in our selected records. Check the official recruitment authorities for further notices.</p><div data-other-notices hidden>'+otherNotices.map(n=>'<article class="general-notice" data-notice-kind="'+n.kind+'"><div><p class="general-notice-authority">IBPS · '+dateLabel(n.date)+'</p><h3>'+escape(n.title)+'</h3></div><div class="general-notice-deadline"><a href="https://www.ibps.in/index.php/crp-updates/" rel="noopener noreferrer">Official updates</a></div></article>').join('')+'</div><p data-notices-empty hidden>No verified updates in this category are currently listed.</p><p class="general-notice-meta">This is a curated list, not a complete or automatically monitored vacancy feed.</p></section>';
}
const otherNotices=[
 {kind:'1',date:'2026-12-02',title:'PO/MT XVI interview call letter'},
 {kind:'1',date:'2026-11-28',title:'RRB XV Office Assistant preliminary examination call letter'},
 {kind:'3',date:'2026-11-27',title:'PO/MT XVI main examination scores'},
 {kind:'4',date:'2026-12-03',title:'PO/MT XVI interview-shortlisted candidates: document upload'}
];
const sscNotice='https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf';
const exams=[
 ['SSC MTS','10th',1,'SSC','https://ssc.gov.in/for-candidates/scheme-of-examination','Post-specific conditions apply.'],
 ['SSC CHSL','12th',2,'SSC','https://ssc.gov.in/for-candidates/cgl-exam/s40d16nackd16h0','Certain posts require specific subjects or skills.'],
 ['SSC CGL','Degree',3,'SSC',sscNotice,'Some posts have additional subject, age or physical requirements.'],
 ['UPSC Civil Services Prelims','Degree',3,'UPSC','https://www.upsc.gov.in/common-faqs/','Age, attempts, nationality and service conditions apply.'],
 ['IBPS PO / MT','Degree',3,'Banking','https://www.ibps.in/index.php/management-trainees-xvi/','Check the relevant notification for qualification and age cut-off dates.'],
 ['IBPS Customer Service Associate','Degree',3,'Banking','https://www.ibps.in/index.php/clerical-cadre-xvi/','Check local language, computer and other requirements.'],
 ['RRB NTPC Undergraduate','12th',2,'Railways','https://www.rrbcdg.gov.in/2025-07-ntpcug.php','Check marks, typing and medical standards for the post.'],
 ['RRB NTPC Graduate','Degree',3,'Railways','https://www.rrbcdg.gov.in/employment-notices.php','Post-specific medical and skill standards apply.']
];
const careers=[
 ['Assistant Section Officer','Central Secretariat Service','7','44,900–1,42,400','Administrative file work, noting, drafting and coordination.','Section Officer and subsequent grades under applicable cadre rules.'],
 ['Inspector of Income Tax','CBDT','7','44,900–1,42,400','Tax administration, verification and office or field assignments.','Higher departmental grades subject to recruitment rules and vacancies.'],
 ['Inspector Posts','Department of Posts','7','44,900–1,42,400','Postal supervision, inspections and operational administration.','Higher supervisory grades under departmental rules.'],
 ['Auditor','C&AG / CGDA and other departments','5','29,200–92,300','Audit records, accounts review and verification.','Senior audit grades subject to departmental rules.'],
 ['Postal / Sorting Assistant','Department of Posts','4','25,500–81,100','Postal counter, mail processing and office operations according to assignment.','Departmental examinations and promotion routes under applicable rules.'],
 ['Tax Assistant','CBDT / CBIC','4','25,500–81,100','Tax records, data processing and administrative support.','Departmental promotions subject to eligibility and vacancies.']
];
const scheduledRecruitment=()=>focusExams.filter(e=>e.category==='recruitment'&&recruitmentGroups.some(g=>g.matches(e))).map(e=>/^UPSC Civil Services /.test(e.title)?{...e,title:'UPSC Civil Services 2027 · Prelims',end:e.start,dates:'23 May 2027'}:e);
export function examinationCalendar(){
 const entries=scheduledRecruitment().sort((a,b)=>a.start.localeCompare(b.start));
 return '<section class="general-notifications" aria-labelledby="exam-calendar-title"><div class="general-notifications-head"><h2 id="exam-calendar-title">Examination Calendar</h2><p>Selected published schedules through '+dateLabel(focusWindow.through)+'. Tentative and reported dates are labelled; verify the linked source.</p></div><label class="general-field">Starting month <select data-calendar-filter><option value="all">All upcoming</option>'+[...new Set(entries.map(e=>e.start.slice(0,7)))].map(m=>'<option value="'+m+'">'+new Intl.DateTimeFormat('en-IN',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(m+'-01T00:00:00Z'))+'</option>').join('')+'</select></label><div class="general-notice-list">'+entries.map(e=>'<article class="general-notice" data-exam-start="'+e.start+'" data-exam-end="'+e.end+'"><div><h3>'+escape(e.title)+'</h3><p>'+escape(e.dates)+'</p><p class="general-notice-meta">'+escape(e.status)+'</p></div><div class="general-notice-deadline"><a href="'+escape(e.source)+'">Schedule source</a></div></article>').join('')+'</div><p data-calendar-empty hidden>No selected examinations for this filter.</p></section>';
}
export function examinationFinder(){
 return '<section class="general-notifications" aria-labelledby="exam-finder-title"><div class="general-notifications-head"><h2 id="exam-finder-title">Find Examinations</h2><p>Explore a starter list of exam pathways by minimum educational qualification. This is not an eligibility decision or a list of open applications.</p></div><div class="general-filter-row"><label class="general-field">Highest qualification <select data-qualification-filter><option value="all">All qualifications</option><option value="1">10th</option><option value="2">12th</option><option value="3">Degree or above</option></select></label><label class="general-field">Recruitment group <select data-agency-filter><option value="all">All groups</option>'+['SSC','UPSC','Banking','Railways'].map(g=>'<option>'+g+'</option>').join('')+'</select></label></div><div class="general-notice-list">'+exams.map(([title,qual,level,agency,source,detail])=>'<article class="general-notice" data-min-qualification="'+level+'" data-exam-agency="'+agency+'"><div><p class="general-notice-authority">'+agency+' · '+qual+'</p><h3>'+escape(title)+'</h3><p>'+escape(detail)+'</p></div><div class="general-notice-deadline"><a href="'+escape(source)+'">Official eligibility information</a></div></article>').join('')+'</div><p data-finder-empty hidden>No matching pathways in this starter catalogue.</p><p class="general-notice-meta">Age, category, disability suitability, subject requirements and other criteria must be checked separately against the current official notice.</p></section>';
}
export function careerExplorer(){
 return '<section class="general-notifications" aria-labelledby="career-explorer-title"><div class="general-notifications-head"><h2 id="career-explorer-title">Career Explorer</h2><p>Compare selected government posts. First collection: SSC CGL 2026. Salary figures are published basic-pay ranges, not take-home pay; duties are typical, not guaranteed.</p></div><div class="general-career-grid">'+careers.map(([title,dept,level,pay,duties,growth])=>'<details class="general-career"><summary><strong>'+escape(title)+'</strong><span>'+escape(dept)+' · Level '+level+'</span></summary><p><strong>Basic pay:</strong> ₹'+pay+'</p><p><strong>Typical work:</strong> '+escape(duties)+'</p><p><strong>Career growth:</strong> '+escape(growth)+'</p><p><a href="'+sscNotice+'">SSC CGL 2026 notice · pay and post details</a></p></details>').join('')+'</div></section>';
}
// Landing previews share the same source records as their full pages.
export const generalDashboardRoutes={notifications:generalHubPath+'notifications/',calendar:generalHubPath+'calendar/',finder:generalHubPath+'find-examinations/',careers:generalHubPath+'career-explorer/'};
export function generalDashboardPages(){
 return [
  ['notifications','Latest Notifications','Applications, admit cards, answer keys, results and other updates.',ongoingApplications],
  ['calendar','Examination Calendar','Browse selected published recruitment examination schedules.',examinationCalendar],
  ['finder','Find Examinations','Discover examination pathways by qualification and recruitment group.',examinationFinder],
  ['careers','Career Explorer','Explore selected government posts, basic pay and typical responsibilities.',careerExplorer]
 ].map(([key,title,description,render])=>({path:generalDashboardRoutes[key],title,description,pillar:'exams',bodyClass:'general-dashboard-page',styles:['/css/learning-hubs.css','/css/general-exams.css'],scripts:['/js/general-applications.js'],content:'<div class="container hub-page">'+breadcrumbs([['General Competitive Exams',generalHubPath],[title]])+render().replace('<h2 id=','<h1 id=').replace('</h2>','</h1>')+'</div>'}));
}
const localDate=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export function dashboardPreviewRecords(){
 const notifications=[
  ...applicationNotices.map(n=>({title:n.title,meta:'Applications · Register by '+dateLabel(n.registrationEnds),start:n.opens,end:n.registrationEnds,sort:n.opens})),
  ...otherNotices.map(n=>({title:'IBPS · '+n.title,meta:({'1':'Admit cards','2':'Answer keys','3':'Results','4':'Other updates'}[n.kind]||'Updates')+' · '+dateLabel(n.date),start:n.date,sort:n.date}))
 ].sort((a,b)=>b.sort.localeCompare(a.sort));
 const calendar=scheduledRecruitment().sort((a,b)=>a.start.localeCompare(b.start)).map(e=>({title:e.title,meta:e.dates+' · '+e.status,end:e.end,sort:e.start}));
 return {notifications,calendar};
}
function previewPanel(title,records,limit,href,linkLabel,kind){
 const today=localDate();let visible=0;
 const eligible=r=>(!r.start||r.start<=today)&&(!r.end||r.end>=today);
 const rows=records.map(r=>{
  const show=eligible(r)&&visible<limit;if(show)visible++;
  return '<li data-preview-row'+(r.start?' data-preview-start="'+escape(r.start)+'"':'')+(r.end?' data-preview-end="'+escape(r.end)+'"':'')+(show?'':' hidden')+'><strong>'+escape(r.title)+'</strong><span>'+escape(r.meta)+'</span></li>';
 }).join('');
 return '<section class="general-preview-panel" data-dashboard-preview="'+kind+'" data-preview-limit="'+limit+'" aria-labelledby="preview-'+kind+'"><h2 id="preview-'+kind+'">'+title+'</h2><ul>'+rows+'</ul><p data-preview-empty'+(visible?' hidden':'')+'>No selected current entries.</p><a class="general-preview-link" href="'+href+'">'+linkLabel+' '+icon('arrow')+'</a></section>';
}
export function generalDashboardPreview(){
 const {notifications,calendar}=dashboardPreviewRecords();
 return '<div class="general-preview-grid">'+previewPanel('Latest Notifications',notifications,5,generalDashboardRoutes.notifications,'View all notifications','notifications')+previewPanel('Upcoming Examinations',calendar,5,generalDashboardRoutes.calendar,'View calendar','calendar')+'</div><div class="general-secondary-grid" aria-label="Explore examinations and careers"><a class="general-secondary-link" href="'+generalDashboardRoutes.finder+'">'+icon('search')+'<div><h2>Find Examinations</h2><p>Discover suitable exams by qualification.</p></div>'+icon('arrow')+'</a><a class="general-secondary-link" href="'+generalDashboardRoutes.careers+'">'+icon('book')+'<div><h2>Career Explorer</h2><p>Discover government posts, pay and career paths.</p></div>'+icon('arrow')+'</a></div>';
}

// External portals belong to the recruiting authorities, not BioSins.
export const officialExamResources=[
 ['SSC','Staff Selection Commission','https://ssc.gov.in/'],
 ['KEA','Karnataka Examinations Authority','https://cetonline.karnataka.gov.in/kea/'],
 ['KPSC','Karnataka Public Service Commission','https://kpsc.karnataka.gov.in/'],
 ['IBPS','Institute of Banking Personnel Selection','https://www.ibps.in/'],
 ['RRB','Railway Recruitment Boards','https://rrb.indianrailways.gov.in/'],
 ['UPSC','Union Public Service Commission','https://www.upsc.gov.in/']
];
export function officialResources(){
 return '<section class="general-official-resources" aria-labelledby="official-resources-title"><h2 id="official-resources-title">Official Resources</h2><p>Check original notices, application instructions and examination updates directly with the recruiting authorities.</p><div class="general-official-grid">'+officialExamResources.map(([short,name,url])=>'<a class="general-official-link" href="'+escape(url)+'" rel="noopener noreferrer" aria-label="'+escape(name)+' official website"><strong>'+escape(short)+'</strong><span>'+escape(name)+'</span><span class="general-official-external" aria-hidden="true">↗</span></a>').join('')+'</div></section>';
}
export function generalExamHub(){
 const studyCard='<a class="hub-item" href="'+generalStudyRoot+'">'+icon('book')+'<h3>General Studies</h3><p>General Awareness, Reasoning, Quantitative Aptitude, English, Languages, Science, Computer Knowledge and more.</p></a>';
 return `<div class="container hub-page"><header class="hub-intro"><h1>General Competitive Examinations</h1></header>${generalCatalogueSection(studyCard)}${generalDashboardPreview()}${officialResources()}</div>`;
}
