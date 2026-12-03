import {generalCatalogueSection} from './general-exams.mjs';
import {icon,button,escape} from './ui.mjs';

// Only publish links after their destination has been integrated into makePages.
// General-exam editors can own this module without touching biology or practice code.
export const generalHubPath='/exams/general/';
export const generalExamTracks=[
 {name:'KPSC',detail:'Karnataka state recruitment and civil services',href:'/exams/general/state/karnataka/'},
 {name:'UPSC',detail:'Civil Services and other general examinations',href:'/exams/general/central/upsc/'},
 {name:'FDA / SDA',detail:'Karnataka assistant and clerical recruitment',href:'/exams/general/state/karnataka/fda-sda/'},
 {name:'SSC',detail:'CGL, CHSL, MTS and other staff selection exams',href:'/exams/general/central/ssc/'},
 {name:'Banking',detail:'IBPS, SBI and related recruitment exams',href:'/exams/general/central/banking/'},
 {name:'Railways',detail:'RRB recruitment and general aptitude',href:'/exams/general/central/railways/'},
 {name:'Other state examinations',detail:'State-level recruitment and eligibility preparation',href:'/exams/general/state/'}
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
const trackCard=t=>t.href?'<a class="hub-item" href="'+escape(t.href)+'"><h3>'+escape(t.name)+'</h3><p>'+escape(t.detail)+'</p><span class="hub-item-link">Open pathway '+icon('arrow')+'</span></a>':'<article class="hub-item hub-item-pending"><h3>'+escape(t.name)+'</h3><p>'+escape(t.detail)+'</p><span class="hub-status">In preparation</span></article>';
const subjectCard=t=>t.href?'<a class="hub-item" href="'+escape(t.href)+'">'+icon(t.symbol)+'<h3>'+escape(t.name)+'</h3><p>'+escape(t.detail)+'</p><span class="hub-item-link">'+(t.outline?'View topic outline':'Start practice')+' '+icon('arrow')+'</span></a>':'<article class="hub-item hub-item-pending">'+icon(t.symbol)+'<h3>'+escape(t.name)+'</h3><p>'+escape(t.detail)+'</p><span class="hub-status">In preparation</span></article>';
export function generalExamHub(){
 return `<div class="container hub-page"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/exams/">Exams</a><span aria-current="page">General competitive exams</span></nav><header class="hub-intro"><p class="eyebrow">BioSins / General competitive exams</p><h1>Prepare with <em>purpose.</em></h1><p>One place for general competitive exam preparation, shared subjects and exam-specific study pathways. New material is published as it is prepared and reviewed.</p><div class="hub-actions">${button('Start English practice','/exams/english-practice/')}${button('Choose an exam','#general-exams','outline')}</div></header><section class="hub-section" id="general-exams" aria-labelledby="general-exams-title"><p class="eyebrow">Exam pathways</p><h2 id="general-exams-title">Choose your examination</h2><p>Separate pathways for Karnataka and national recruitment exams. Unpublished collections are marked in preparation.</p><div class="hub-grid">${generalExamTracks.map(trackCard).join('')}</div></section>${generalCatalogueSection()}<section class="hub-section" aria-labelledby="general-subjects-title"><p class="eyebrow">Shared subject library</p><h2 id="general-subjects-title">Build your foundations</h2><p>Learn a subject once, then revise and practise for the examinations you choose.</p><div class="hub-grid">${generalSubjects.map(subjectCard).join('')}</div></section><section class="hub-bottom"><p>Looking for Biology, CSIR NET or GATE?</p>${button('Life sciences exam directory','/exams/','outline')}</section></div>`;
}
