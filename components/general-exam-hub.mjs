import {generalStudyRoot} from './general-study.mjs';
import {generalCatalogueSection} from './general-exams.mjs';
import {groups} from '../data/general-exams.mjs';
import {icon,escape} from './ui.mjs';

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
 return '<section class="general-notifications" aria-labelledby="ongoing-applications-title"><div class="general-notifications-head"><h2 id="ongoing-applications-title">Ongoing Applications</h2><p>Selected recruitment notices with official application links. Check the full notice for eligibility, fees and exact closing times.</p></div><div class="general-notice-list" data-application-list>'+applicationNotices.map(n=>'<article class="general-notice" data-application-opens="'+escape(n.opens)+'" data-registration-ends="'+escape(n.registrationEnds)+'"><div><p class="general-notice-authority">'+escape(n.authority)+'</p><h3>'+escape(n.title)+'</h3><p>'+escape(n.detail)+'</p><p class="general-notice-meta">Source checked '+dateLabel(n.checked)+'</p></div><div class="general-notice-deadline"><span>Register by</span><strong><time datetime="'+n.registrationEnds+'">'+dateLabel(n.registrationEnds)+'</time></strong><small>Final submission: '+dateLabel(n.submissionEnds)+'</small><a href="'+escape(n.source)+'" rel="noopener noreferrer">Official application portal</a></div></article>').join('')+'</div><p data-application-empty hidden>No currently open applications are listed in our selected records. Check the official recruitment authorities for further notices.</p><p class="general-notice-meta">This is a curated list, not a complete or automatically monitored vacancy feed.</p></section>';
}
export function generalExamHub(){
 const studyCard='<a class="hub-item" href="'+generalStudyRoot+'">'+icon('book')+'<h3>General Studies</h3><p>General Awareness, Reasoning, Quantitative Aptitude, English, Languages, Science, Computer Knowledge and more.</p></a>';
 return `<div class="container hub-page"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/exams/">Exams</a><span aria-current="page">General competitive exams</span></nav><header class="hub-intro"><p class="eyebrow">BioSins / General competitive exams</p><h1>General Competitive Examinations</h1></header>${generalCatalogueSection(studyCard)}${ongoingApplications()}</div>`;
}
