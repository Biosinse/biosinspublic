import {studyIndex} from './study-index.mjs';
import {contactEmail} from './contact.mjs';
import {sscArtwork} from '../data/ssc-card-artwork.mjs';
import {grammarChapters} from '../data/kannada-grammar.mjs';
import {grammarBody} from './kannada-grammar.mjs';
import {kannadaAlphabetBody} from './kannada-alphabet.mjs';
import {root,groups,states,kannadaChapters,stateExamNames} from '../data/general-exams.mjs';
import {escape,pageIntro,icon,preparationBanner} from './ui.mjs';
const base=[['General Competitive Exams',root]];
const path=(...parts)=>root+parts.join('/')+'/';
const grid=items=>'<div class="directory-grid">'+items.join('')+'</div>';
const card=(title,description,url,mark='book',meta='Study pathway',art=null)=>{
 const inner=(art?'<img class="ge-ssc-artwork" src="'+escape(art.path)+'" alt="" width="'+art.width+'" height="'+art.height+'" loading="lazy" decoding="async">':icon(mark,'ge-mark'))+'<span class="eyebrow">'+(url&&!/^(?:study\s*[·–-]?\s*available|outline available|available|explore subjects|browse topics|study pathway)$/i.test(meta)?escape(meta):'')+'</span><h3>'+escape(title)+'</h3><p>'+escape(description)+'</p>';
 return url?'<a class="directory-card'+(art?' ge-ssc-art-card':'')+'" href="'+escape(url)+'">'+inner+'</a>':'<article class="directory-card ge-planned">'+inner+'</article>';
};
const page=(url,title,description,crumbs,body)=>({path:url,title,description,pillar:'exams',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css','/css/learning-hubs.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / General exam preparation',title:escape(title),description:escape(description),crumbs})+body+'</div>',indexable:false});
const section=(title,body)=>'<section class="directory-group"><h2>'+escape(title)+'</h2>'+body+'</section>';
const notice=()=>''; // No redundant content-status strips on study directories.
const entryList=entries=>grid(entries.flatMap(t=>t==='General English'?[card('English vocabulary','Customisable practice.','/exams/english-practice/','book','Available'),card('English grammar','Grammar and usage.',null,'book')]:t==='State GK'?[card(t,'Regional history, geography and culture.','/subjects/state-gk/','globe','Browse regions')]:t==='General Kannada'?[card(t,'26 chapter directory.','/subjects/general-kannada/','book','Available')]:[card(t,'Shared preparation topic.',null,'book')]));
const purposeFamilies={entrance:[['Law','entrance/law'],['Management','entrance/management'],['University, design & engineering','entrance/university-and-design']],eligibility:[['Teaching eligibility','teaching/central-teaching'],['Professional qualifications','professional/professional-qualifications'],['Technical eligibility','technical/engineering']]};
const purposeDirectory=kind=>focusNotice+section('Choose your examination category',grid(purposeFamilies[kind].map(([label,route])=>card(label,'Browse scheduled examinations.',path(...route.split('/')),'book','Exam category'))));
// Eight original vector emblems, scoped to the general examination landing page.
const categoryGlyphs={
  // Ten original role-specific SSC line glyphs; existing medallion styling is shared.
  "ssc-briefcase":"<rect x=\"3\" y=\"10\" width=\"26\" height=\"18\" rx=\"3\"/><path d=\"M11 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3M3 17l11 3m4 0 11-3\"/><rect x=\"14\" y=\"17\" width=\"4\" height=\"5\" rx=\"1\"/>",
  "ssc-certificate":"<path d=\"M7 4h18v21H7zM11 9h10m-10 4h10m-10 4h5\"/><circle cx=\"21\" cy=\"23\" r=\"4\"/><path d=\"m18 26-1 4 4-2 4 2-1-4\"/>",
  "ssc-toolkit":"<rect x=\"3\" y=\"12\" width=\"26\" height=\"16\" rx=\"3\"/><path d=\"M11 12V8h10v4M3 18h26m-19 0v4m12-4v4M7 7l3-3 3 3M22 4l3 3-3 3\"/>",
  "ssc-security-shield":"<path d=\"M16 3 5 7v9c0 6 5 10 11 13 6-3 11-7 11-13V7z\"/><path d=\"m10 16 4 4 8-9\"/>",
  "ssc-police-badge":"<path d=\"m16 3 4 6 7-1-2 7 4 5-7 2-6 7-6-7-7-2 4-5-2-7 7 1z\"/><circle cx=\"16\" cy=\"16\" r=\"5\"/><path d=\"m13.5 16 1.8 1.8 3.5-4\"/>",
  "ssc-engineering-compass":"<circle cx=\"16\" cy=\"6\" r=\"3\"/><path d=\"m14 9-8 20 7-8m5-12 8 20-7-8M10 19h12M16 16v6M16 3V1\"/>",
  "ssc-selection-checklist":"<rect x=\"6\" y=\"5\" width=\"20\" height=\"24\" rx=\"2\"/><rect x=\"11\" y=\"3\" width=\"10\" height=\"5\" rx=\"1\"/><path d=\"m10 13 2 2 3-4m3 3h4m-12 7 2 2 3-4m3 3h4\"/>",
  "ssc-steno-notebook":"<rect x=\"5\" y=\"4\" width=\"20\" height=\"25\" rx=\"2\"/><path d=\"M9 2v5m5-5v5m5-5v5M9 12q3-5 6 0t6 0M9 17q3-5 6 0t4 0M9 22h6m7 3 6-9 3 2-6 9-4 2z\"/>",
  "ssc-translation-book":"<path d=\"M3 6q8-3 13 2 5-5 13-2v17q-8-3-13 2-5-5-13-2zM16 8v17M7 12h6m-3 0v7m10-1 2-6 3 6m-4-2h3M9 28h14m-3-2 3 2-3 2\"/>",
  "ssc-police-cap":"<path d=\"M3 14 6 9l10-5 10 5 3 5-4 6H7zM7 20h18l3 5q-12 5-24 0zM7 16h18\"/><path d=\"m16 9 3 2-1 4h-4l-1-4z\"/>",
  "ssc":"<rect x=\"7\" y=\"4\" width=\"18\" height=\"24\" rx=\"2\"/><path d=\"M11 10h10M11 15h10M11 20h5m3 3 2 2 4-5\"/>",
  "banking":"<ellipse cx=\"16\" cy=\"7\" rx=\"10\" ry=\"4\"/><path d=\"M6 7v6c0 5 20 5 20 0V7M6 13v6c0 5 20 5 20 0v-6M6 19v6c0 5 20 5 20 0v-6\"/>",
  "railways":"<rect x=\"6\" y=\"4\" width=\"20\" height=\"21\" rx=\"5\"/><path d=\"M6 15h20M16 4v11M11 25l-4 5m14-5 4 5M9 29h14\"/><circle cx=\"11\" cy=\"20\" r=\"1.5\"/><circle cx=\"21\" cy=\"20\" r=\"1.5\"/>",
  "central": "<path d=\"M3 12 16 4l13 8v2H3zM5 27h22M3 30h26M7 16v9m6-9v9m6-9v9m6-9v9\"/><circle cx=\"16\" cy=\"10\" r=\"1.5\"/>",
  "state": "<circle cx=\"16\" cy=\"16\" r=\"12\"/><ellipse cx=\"16\" cy=\"16\" rx=\"5.5\" ry=\"12\"/><path d=\"M4 16h24M7 9.5c5 3 13 3 18 0M7 22.5c5-3 13-3 18 0\"/><path d=\"m22 5 2-2 2 2\" stroke-width=\"1.2\"/>",
  "defence-police": "<path d=\"M16 3 5 7v8c0 7 4.5 11.5 11 14 6.5-2.5 11-7 11-14V7zM16 7l-7 2.5v5.7c0 4.5 2.8 8 7 10\"/><path d=\"m12 16 3 3 6-7\"/>",
  "teaching": "<path d=\"m2 12 14-7 14 7-14 7zM7 15v7c5 5 13 5 18 0v-7M29 13v8\"/><circle cx=\"29\" cy=\"23\" r=\"1.2\"/><path d=\"M12 10.5 16 8.5 20 10.5\" stroke-width=\"1.2\"/>",
  "judiciary": "<path d=\"M16 4v23M10 28h12M6 30h20M5 9h22M7 9l-5 11h10zM25 9l-5 11h10zM2 20c0 3 10 3 10 0m8 0c0 3 10 3 10 0\"/><circle cx=\"16\" cy=\"5\" r=\"2\"/>",
  "technical": "<path d=\"m13 3 6 0 1 4 3 1.8 4-1.2 3 5.2-3 2.7v3l3 2.7-3 5.2-4-1.2-3 1.8-1 4h-6l-1-4-3-1.8-4 1.2-3-5.2 3-2.7v-3l-3-2.7 3-5.2 4 1.2 3-1.8z\" transform=\"translate(0 -1) scale(1 .97)\"/><circle cx=\"16\" cy=\"16\" r=\"6\"/><circle cx=\"16\" cy=\"16\" r=\"2\"/>",
  "entrance": "<path d=\"M6 28V13a10 10 0 0 1 20 0v15M3 29h26M10 28V13a6 6 0 0 1 12 0v15M13 19h9m-4-4 4 4-4 4\"/><path d=\"M16 3v4\"/>",
  "professional": "<rect x=\"5\" y=\"3.5\" width=\"22\" height=\"23\" rx=\"2.5\"/><path d=\"M10 9h12m-12 4h12m-12 4h6\"/><circle cx=\"22\" cy=\"22\" r=\"5\"/><path d=\"m19 26-1 4 4-2 4 2-1-4m-5-4 1.5 1.5 2.5-3\"/>"
};
const categoryIcon=(slug,instance=slug)=>{
 const id='ge-gold-'+instance;
 return '<span class="ge-category-medallion" data-emblem="'+escape(slug)+'" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="url(#'+id+')" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#fff0ba"/><stop offset=".45" stop-color="#eac477"/><stop offset="1" stop-color="#b78a40"/></linearGradient></defs>'+categoryGlyphs[slug]+'</svg></span>';
};
export const purposeCategories=[
 {slug:'recruitment',emblem:'central',title:'Recruitment Examinations',description:'SSC, state recruitment, banking and insurance, railways, and UPSC Prelims.'},
 {slug:'entrance',emblem:'entrance',title:'Entrance Examinations',description:'JEE, CLAT, XAT, CMAT, NIFT and CUET PG.'},
 {slug:'eligibility',emblem:'professional',title:'Eligibility & Professional Examinations',description:'CTET, CA Foundation & Intermediate, and GATE engineering.'}
];
const categoryCard=g=>'<a class="directory-card ge-category-card" href="'+escape(path(g.slug))+'">'+categoryIcon(g.emblem||g.slug)+'<h3>'+escape(g.title)+'</h3><p>'+escape(g.description)+'</p></a>';
export function generalCatalogueSection(studyCard=''){
 return '<div class="exam-directory ge-portal ge-home-catalogue" id="exam-catalogue"><section class="directory-group" aria-label="Examination and study pathways">'+grid(purposeCategories.filter(g=>g.slug==='recruitment').map(categoryCard).concat(studyCard?[studyCard]:[]))+'</section></div>';
}

// Editorial focus: actual examination dates, not notice or application dates.
// Unlisted pathways remain in the source roadmap, not in the active public catalogue.
export const focusWindow={from:'2026-12-03',through:'2027-08-31',checked:'2026-12-03'};
export const focusExams=[
  [
    "recruitment",
    "central/ssc",
    "SSC CHSL 2026 · Tier I",
    "2026-12-03",
    "2026-12-31",
    "3–31 December 2026",
    "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_23112026.pdf",
    "Official schedule"
  ],
  [
    "recruitment",
    "central/banking",
    "IBPS RRB Office Assistant · Prelims / Mains",
    "2026-12-06",
    "2027-01-30",
    "6, 12, 13 December 2026; mains 30 January 2027",
    "https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "central/banking",
    "IBPS RRB Officer Scale I · Mains; Scale II/III · Single exam",
    "2026-12-20",
    "2026-12-20",
    "20 December 2026",
    "https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "central/banking",
    "IBPS CSA · Mains",
    "2026-12-27",
    "2026-12-27",
    "27 December 2026",
    "https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "state/karnataka",
    "KEA FDA & SDA 2026",
    "2027-01-08",
    "2027-01-17",
    "Kannada test 8 January; competitive exams 9, 10, 16, 17 January 2027",
    "https://timesofindia.indiatimes.com/education/news/kea-fda-and-sda-recruitment-2026-last-date-to-apply-extended-till-december-4/articleshow/136361626.cms",
    "Reported schedule — verify with KEA",
    "state/karnataka/fda-sda"
  ],
  [
    "recruitment",
    "central/ssc",
    "SSC GD Constable 2027",
    "2027-01-01",
    "2027-03-31",
    "January–March 2027",
    "https://ssc.gov.in/for-candidates/examination-calendar",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "technical/engineering",
    "UPSC Engineering Services 2027",
    "2027-01-31",
    "2027-06-18",
    "Prelims 31 January; mains 18 June 2027",
    "https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "defence-police/armed-forces",
    "UPSC NDA & NA I 2027",
    "2027-04-11",
    "2027-04-11",
    "11 April 2027",
    "https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "defence-police/armed-forces",
    "UPSC CDS I 2027",
    "2027-04-11",
    "2027-04-11",
    "11 April 2027",
    "https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "central/upsc",
    "UPSC Civil Services 2027",
    "2027-05-23",
    "2027-08-24",
    "Prelims 23 May; mains from 20 August 2027",
    "https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "central/upsc",
    "UPSC Indian Forest Service 2027 · Prelims",
    "2027-05-23",
    "2027-05-23",
    "23 May 2027 (mains outside this window)",
    "https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf",
    "Tentative calendar"
  ],
  [
    "recruitment",
    "defence-police/central-forces",
    "UPSC CAPF Assistant Commandant 2027",
    "2027-07-04",
    "2027-07-04",
    "4 July 2027",
    "https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf",
    "Tentative calendar"
  ],
  [
    "entrance",
    "entrance/law",
    "CLAT 2027 · UG and PG",
    "2026-12-06",
    "2026-12-06",
    "6 December 2026",
    "https://consortiumofnlus.ac.in/clat-2027/ug-instructions.html",
    "Official schedule"
  ],
  [
    "entrance",
    "entrance/management",
    "XAT 2027",
    "2027-01-03",
    "2027-01-03",
    "3 January 2027",
    "https://xatonline.in/",
    "Official schedule"
  ],
  [
    "entrance",
    "entrance/university-and-design",
    "NIFT 2027",
    "2027-01-10",
    "2027-01-10",
    "10 January 2027",
    "https://nta.gov.in/cms/uploads/Notice_20261026114247_73f1cc0d10.pdf",
    "Tentative calendar"
  ],
  [
    "entrance",
    "entrance/university-and-design",
    "JEE Main 2027",
    "2027-01-20",
    "2027-04-07",
    "20–24, 28 January; 2–7 April 2027",
    "https://nta.gov.in/cms/uploads/Notice_20261026114247_73f1cc0d10.pdf",
    "Tentative revised calendar"
  ],
  [
    "entrance",
    "entrance/management",
    "CMAT 2027",
    "2027-02-07",
    "2027-02-07",
    "7 February 2027",
    "https://nta.gov.in/cms/uploads/Notice_20261026114247_73f1cc0d10.pdf",
    "Tentative calendar"
  ],
  [
    "entrance",
    "entrance/university-and-design",
    "CUET PG 2027 · Non-biology subjects",
    "2027-03-02",
    "2027-03-31",
    "Selected dates in March 2027",
    "https://nta.gov.in/cms/uploads/Notice_20261026114247_73f1cc0d10.pdf",
    "Tentative calendar"
  ],
  [
    "entrance",
    "entrance/university-and-design",
    "JEE Advanced 2027",
    "2027-05-23",
    "2027-05-23",
    "23 May 2027",
    "https://jeeadv.ac.in/",
    "Official schedule"
  ],
  [
    "eligibility",
    "teaching/central-teaching",
    "CTET December 2026",
    "2026-12-12",
    "2026-12-13",
    "12–13 December 2026",
    "https://ctet.nic.in/observer-consent-for-dec-1213-2026/",
    "Official schedule"
  ],
  [
    "eligibility",
    "professional/professional-qualifications",
    "CA Foundation & Intermediate · January 2027",
    "2027-01-01",
    "2027-01-31",
    "January 2027",
    "https://www.icai.org/post/24478",
    "Official schedule"
  ],
  [
    "eligibility",
    "technical/engineering",
    "GATE 2027 · Engineering and non-biology papers",
    "2027-02-06",
    "2027-02-21",
    "6, 7, 13, 14, 20, 21 February 2027",
    "https://gate2027.iitm.ac.in/important_dates",
    "Official schedule"
  ]
].map(([category,route,title,start,end,dates,source,status,study])=>({category,route,title,start,end,dates,source,status,study}));
const activeExams=focusExams.filter(e=>e.route!=='central/government-organisations'&&e.end>=focusWindow.from&&e.start<=focusWindow.through);
const focusNotice='<p class="ge-schedule-footnote">Exam dates can change. Use the source icon to verify the published or reported dates.</p>';
const examRows=items=>'<div class="ge-focus-grid">'+items.map(e=>'<article class="directory-card ge-focus-card"><a class="ge-focus-main" href="'+(e.study?path(...e.study.split('/')):path('subjects'))+'"><span class="eyebrow">'+escape(e.status)+'</span><h3>'+escape(e.title)+'</h3><p>'+escape(e.dates)+'</p></a><a class="ge-schedule-source" href="'+escape(e.source)+'" title="Examination date source" aria-label="Examination date source for '+escape(e.title)+'">'+icon('globe')+'</a></article>').join('')+'</div>';
const focusView=items=>focusNotice+examRows(items);
// One route per major recruitment family; the same dated records are reused below.
export const recruitmentGroups=[
 {slug:'central/ssc',emblem:'ssc',title:'SSC',description:'Staff Selection Commission examinations.',matches:e=>e.route==='central/ssc'},
 {slug:'state',emblem:'state',title:'State Recruitment',description:'State PSC, Group B/C, FDA, SDA, VAO and other state-level examinations.',matches:e=>e.route==='state/karnataka'},
 {slug:'central/banking',emblem:'banking',title:'Banking & Insurance',description:'IBPS, SBI, RBI, NABARD and public-sector insurance recruitment.',matches:e=>e.route==='central/banking'||e.route==='central/insurance'},
 {slug:'central/railways',emblem:'railways',title:'Railways',description:'Railway Recruitment Board and RPF examinations.',matches:e=>e.route==='central/railways'},
 {slug:'central/upsc',emblem:'central',title:'UPSC — Prelims',description:'Civil Services Preliminary Examination: General Studies and CSAT only.',matches:e=>/^UPSC Civil Services /.test(e.title)}
];
const recruitmentExams=activeExams.filter(e=>e.category==='recruitment');
const recruitmentGroupExams=g=>recruitmentExams.filter(g.matches);
const recruitmentGroupCards=()=>'<div class="ge-home-catalogue ge-recruitment-categories">'+grid(recruitmentGroups.map(g=>categoryCard({...g,description:g.description})))+'</div>';
const recruitmentCrumbs=[...base,['Recruitment Examinations',path('recruitment')]];

// Major exam families are browseable preparation pathways. A missing date is not an announced exam.
export const recruitmentSubgroups={
 'central/ssc':[
  ['cgl','SSC CGL','Combined Graduate Level',/^SSC CGL/],
  ['chsl','SSC CHSL','Combined Higher Secondary Level',/^SSC CHSL/],
  ['mts','SSC MTS & Havaldar','Multi-Tasking Staff and Havaldar',/^SSC MTS/],
  ['gd','SSC GD Constable','General Duty Constable',/^SSC GD/],
  ['cpo','SSC CPO','Sub-Inspector recruitment',/^SSC CPO/],
  ['je','SSC JE','Junior Engineer',/^SSC JE/],
  ['selection-post','SSC Selection Post','Matriculation, Higher Secondary and Graduate levels',/^SSC Selection Post/],
  ['stenographer','SSC Stenographer','Grade C and Grade D',/^SSC Stenographer/],
  ['cht','SSC Combined Hindi Translators','Hindi translation recruitment',/^SSC (CHT|Combined Hindi Translators)/],
  ['delhi-police','SSC Delhi Police','Constable and other direct recruitment',/^SSC Delhi Police/]
 ],
 'central/banking':[
  ['ibps','IBPS','PO / MT, Customer Service Associate (Clerk), Specialist Officer',/^IBPS (?!RRB)/],
  ['ibps-rrb','IBPS RRB','Office Assistant, Officer Scale I, II and III',/^IBPS RRB/],
  ['sbi','SBI','Probationary Officer, Junior Associate and Specialist Cadre Officer',/^SBI /],
  ['rbi','RBI','Grade B General and Assistant recruitment',/^RBI /],
  ['nabard','NABARD','Grade A, Grade B and development assistant',/^NABARD /],
  ['lic','LIC','AAO, ADO and Assistant recruitment',/^LIC /],
  ['niacl','NIACL','Administrative Officer and Assistant',/^NIACL /],
  ['uiic','UIIC','Administrative Officer and Assistant',/^UIIC /],
  ['oicl','OICL','Administrative Officer and Assistant',/^OICL /],
  ['nicl','NICL','Administrative Officer and Assistant',/^NICL /]
 ],
 'central/government-organisations':[
  ['epfo','EPFO','EO/AO, APFC, SSA and other selected posts',/^(UPSC )?EPFO /],
  ['esic','ESIC','SSO, UDC, MTS and stenographer recruitment',/^ESIC /],
  ['fci','FCI','Assistant Grade III and Manager recruitment',/^FCI /],
  ['ib','Intelligence Bureau','ACIO, Security Assistant and MTS',/^(IB|Intelligence Bureau) /],
  ['isro-admin','ISRO Administrative Recruitment','Assistant, UDC and administrative posts',/^ISRO /]
 ],
 'central/railways':[
  ['ntpc-graduate','RRB NTPC Graduate','Graduate-level non-technical posts',/^RRB NTPC Graduate/],
  ['ntpc-undergraduate','RRB NTPC Undergraduate','Undergraduate-level non-technical posts',/^RRB NTPC Undergraduate/],
  ['group-d','RRB Group D','Level 1 posts',/^RRB (Group D|Level 1)/],
  ['alp','RRB ALP','Assistant Loco Pilot',/^RRB ALP/],
  ['technician','RRB Technician','Technician recruitment',/^RRB Technician/],
  ['je','RRB JE','Junior Engineer and related technical posts',/^RRB JE/],
  ['rpf','RPF','Constable and Sub-Inspector',/^RPF /]
 ]
};
const subgroupRecords=([slug,title,detail,pattern])=>recruitmentExams.filter(e=>pattern.test(e.title));
// SSC uses the same illustrated category-card composition as Recruitment.
const sscEmblems={"cgl":"ssc-briefcase","chsl":"ssc-certificate","mts":"ssc-toolkit","gd":"ssc-security-shield","cpo":"ssc-police-badge","je":"ssc-engineering-compass","selection-post":"ssc-selection-checklist","stenographer":"ssc-steno-notebook","cht":"ssc-translation-book","delhi-police":"ssc-police-cap"};
const sscCategoryCard=t=>{
 const [slug,title,description]=t,art=sscArtwork[slug],meta=subgroupRecords(t).length?'Scheduled entries available':'Schedule not verified for this window';
 const scene=art?'<span class="editorial-card-scene" aria-hidden="true"><img class="studio-recruitment-group-artwork ge-ssc-artwork" src="'+escape(art.path)+'" alt="" width="'+art.width+'" height="'+art.height+'" loading="lazy" decoding="async"></span>':'';
 return '<a class="directory-card ge-category-card ge-ssc-card'+(art?' ge-ssc-art-card':'')+'" href="'+escape(path('central','ssc',slug))+'">'+categoryIcon(sscEmblems[slug],'ssc-'+slug)+'<h3>'+escape(title)+'</h3><p>'+escape(description)+'<small class="ge-ssc-schedule">'+escape(meta)+'</small></p>'+scene+'</a>';
};
const subgroupCards=group=>group==='central/ssc'?'<div class="ge-home-catalogue ge-recruitment-categories ge-ssc-categories">'+section('Choose your examination',grid(recruitmentSubgroups[group].map(sscCategoryCard)))+'</div>':section('Choose your examination',grid(recruitmentSubgroups[group].map(t=>card(t[1],t[2],path(...group.split('/'),t[0]),group==='central/railways'?'branch':'book',subgroupRecords(t).length?'Scheduled entries available':'Schedule not verified for this window'))));
const preparationLinks=()=>section('Start with shared preparation',grid([card('English vocabulary','Customisable vocabulary practice.','/exams/english-practice/','book','Available'),card('Shared study subjects','General studies, reasoning and aptitude.',path('subjects'),'book','Browse topics'),card('Test your preparation','Previous-year papers, mocks and topic practice.',path('practice'),'check','Practice tools')]));
// Set only to the public contact address supplied by the website owner.
export const stateExamRequestEmail=contactEmail;
const stateRequestBox=()=>'<section class="ge-state-request" aria-labelledby="state-request-title"><span class="eyebrow">Community requests</span><h2 id="state-request-title">Want your state’s exam on BioSins?</h2><p>Tell us the state, examination name, official notification link (if available), and the notes or practice material you need. We will consider requests based on demand and available resources.</p>'+(stateExamRequestEmail?'<a class="button button-primary" href="mailto:'+escape(stateExamRequestEmail)+'?subject='+encodeURIComponent('Request a state examination on BioSins')+'&amp;body='+encodeURIComponent('State: \nExamination: \nOfficial link: \nRequested study material: ')+'">Email your request '+icon('arrow')+'</a><p class="small"><a href="mailto:'+escape(stateExamRequestEmail)+'">'+escape(stateExamRequestEmail)+'</a></p>':'<p class="small muted">Email requests are not open yet. The dedicated contact address is being prepared.</p>')+'</section>';
const stateFocus=()=>focusNotice+section('Choose your state',grid([card('Karnataka','FDA & SDA and Karnataka-specific study resources.',path('state','karnataka'),'globe','Current focus')]))+stateRequestBox();

const purposeCards=items=>grid(items.map(([title,description,slug,mark])=>card(title,description,path(...slug.split('/')),mark,'Browse directory')));
export const preparationModes=[
 {slug:'previous-year-papers',title:'Previous-year papers',description:'Browse authentic papers by examination and year as they are verified.',mark:'book'},
 {slug:'mock-tests',title:'Mock tests',description:'Practise under timed conditions and review your performance.',mark:'check'},
 {slug:'topic-practice',title:'Topic practice',description:'Work on one subject or concept at a time, at your own pace.',mark:'branch'}
];
const preparationCards=()=>grid(preparationModes.map(t=>card(t.title,t.description,path('practice',t.slug),t.mark,'Preparation tool')));

export function makeGeneralExamPages(){
 const pages=[];
 const stateRoot=path('state'),ka=path('state','karnataka'),fda=path('state','karnataka','fda-sda'),p2=fda+'paper-2/',kn=p2+'kannada/';
 pages.push({...page(path('recruitment'),'Recruitment Examinations','Explore examinations by recruiting authority and sector.',[...base,['Recruitment Examinations']],recruitmentGroupCards()),bodyClass:'general-exams-page recruitment-hub-page'});
 pages.push(page(path('eligibility'),'Eligibility & Professional Examinations','Browse qualification, licensing and proficiency pathways.',[...base,['Eligibility & Professional Examinations']],purposeDirectory('eligibility')));
 const practiceRoot=path('practice');
 const practiceCrumbs=[...base,['Test your preparation',practiceRoot]];
 const practiceBodies={
  'previous-year-papers':preparationBanner(root,'Browse examinations')+section('Find your examination',purposeCards([['Recruitment exams','Find UPSC, SSC, state recruitment and other pathways.','recruitment','book'],['Entrance exams','Find admission tests.','entrance','book'],['Eligibility exams','Find qualification tests.','eligibility','book']])),
  'mock-tests':section('Available practice',grid([card('English vocabulary mock tests','Customisable timed vocabulary practice with performance analysis.','/exams/english-practice/','check','Available')]))+notice('Full-length exam-specific mock tests will be added when reviewed and available.'),
  'topic-practice':section('Available topic practice',grid([card('English vocabulary','Choose alphabetical or other supported vocabulary practice settings.','/exams/english-practice/','book','Available'),card('General Kannada','Choose a chapter for original topic exercises.',kn,'book','Available')]))+section('Browse shared subjects',grid([card('Shared subject library','Find common subjects for multiple examinations.',path('subjects'),'book','Browse topics')]))
 };
 for(const t of preparationModes)pages.push(page(path('practice',t.slug),t.title,t.description,[...practiceCrumbs,[t.title]],practiceBodies[t.slug]));
 for(const g of groups){
   const url=path(g.slug);
   if(g.slug==='practice'){pages.push(page(url,'Test your preparation','Previous-year papers, mock tests and topic practice.',[...base,['Test your preparation']],preparationCards()));for(const f of g.families)pages.push(page(path(g.slug,f.slug),f.title,'Choose a preparation tool.',[...practiceCrumbs,[f.title]],preparationCards()));}
   else if(g.slug==='subjects'){
     const cards=g.families.map(f=>card(f.title,'Shared study subjects.',path(g.slug,f.slug),'book','Explore subjects'));
     pages.push(page(url,g.title,g.description,[...base,[g.title]],grid(cards)));
     for(const f of g.families)pages.push(page(path(g.slug,f.slug),f.title,'Shared topics for multiple examinations.',[...base,[g.title,url],[f.title]],(f.slug==='general-studies'?grid([card('Static GK','Topic outline.','/exams/static-gk/','globe','Outline available'),card('State & UT GK','Regional study library.','/subjects/state-gk/','globe','Browse regions')]):f.slug==='specialised-subjects'?grid([card('UGC NET Paper I','Common teaching and research aptitude outline.','/exams/ugc-net-paper-1/','book','Outline available'),card('CSIR NET Part A','General aptitude outline.','/exams/csir-net-part-a/','spark','Outline available')]):'')+entryList(f.entries)+preparationBanner(root,'Browse other subjects')));
   }else{
     const items=g.slug==='entrance'?activeExams.filter(e=>e.category==='entrance'):activeExams.filter(e=>e.route.startsWith(g.slug+'/'));
     const inactive=()=>page(url,'Examination outside current focus','This pathway is not in the active preparation window.',[...base,['Current focus']],'<p><a class="text-link" href="'+root+'">Browse current examinations '+icon('arrow')+'</a></p>');
     pages.push(g.slug==='entrance'?page(url,g.title,g.description,[...base,[g.title]],purposeDirectory('entrance')):g.slug==='state'?page(url,'State Recruitment','Karnataka examinations and requests for other states.',[...recruitmentCrumbs,['State Recruitment']],stateFocus()):items.length?page(url,g.title,'Selected upcoming exams in the current preparation window.',[...base,[g.title]],focusView(items)):inactive());
     for(const f of g.families){
       const familyGroup=recruitmentGroups.find(r=>r.slug===g.slug+'/'+f.slug);
       const familyItems=familyGroup?recruitmentGroupExams(familyGroup):activeExams.filter(e=>e.route===g.slug+'/'+f.slug);
       const familyUrl=path(g.slug,f.slug);
       const familyKey=g.slug+'/'+f.slug;
       if(familyKey==='central/upsc'){
         const civil=familyItems.filter(e=>/^UPSC Civil Services /.test(e.title)).map(e=>({...e,title:'UPSC Civil Services 2027 · Prelims',end:e.start,dates:'23 May 2027'}));
         const study='/exams/general/study/';
         const links=section('Prelims General Studies · Paper I',grid([card('History, Geography, Polity & Economy','Shared General Awareness outlines and available resources.',study+'general-awareness/','globe'),card('Environment & Ecology','Ecology, biodiversity and environmental issues.',study+'environment-sustainability/','leaf'),card('General Science','Physics, chemistry and biology.',study+'general-science/','flask')]))+section('CSAT · Paper II',grid([card('Quantitative Aptitude','Basic numeracy and data interpretation.',study+'quantitative-aptitude/','spark'),card('Reasoning','Logical and analytical reasoning.',study+'reasoning/','branch'),card('Reading Comprehension','Reading and comprehension preparation.',study+'english/','book')]))+section('Prelims practice resources',grid([card('Previous-Year Prelims Papers','Dedicated paper archive is in preparation.',null,'book','Planned'),card('Prelims Mock Tests','Dedicated mock tests are in preparation.',null,'check','Planned')]));
         pages.push(page(familyUrl,'UPSC — Prelims','Civil Services Preliminary Examination only. Shared study resources and syllabus outlines; dedicated UPSC notes and practice are in development.',[...recruitmentCrumbs,['UPSC — Prelims']],focusView(civil)+links));
       }else if(recruitmentSubgroups[familyKey]){
         const title=familyGroup?.title||f.title;
         const familyPage=page(familyUrl,title,'Choose a major examination or recruiting body.',[...recruitmentCrumbs,[title]],focusNotice+subgroupCards(familyKey));
         pages.push(familyKey==='central/ssc'?{...familyPage,bodyClass:'general-exams-page recruitment-hub-page ssc-hub-page'}:familyPage);
         for(const t of recruitmentSubgroups[familyKey]){
           const records=subgroupRecords(t);
           const body=focusNotice+(records.length?examRows(records):'<div class="directory-notice"><strong>Schedule not verified</strong><p>No examination date within the current preparation window has been established in this catalogue. This page is a study pathway, not an announcement of an upcoming examination.</p></div>')+preparationLinks();
           pages.push(page(path(g.slug,f.slug,t[0]),t[1],t[2],[...recruitmentCrumbs,[title,familyUrl],[t[1]]],body));
         }
       }else pages.push(familyItems.length?page(familyUrl,f.title,'Selected upcoming exams in the current preparation window.',familyGroup?[...recruitmentCrumbs,[f.title]]:[...base,[g.title,url],[f.title]],focusView(familyItems)):page(familyUrl,'Examination outside current focus','This pathway is not in the active preparation window.',[...base,['Current focus']],'<p><a class="text-link" href="'+root+'">Browse current examinations '+icon('arrow')+'</a></p>'));
     }
   }
 }
 for(const s of states){
   const url=path('state',s.slug);
   const entries=activeExams.filter(e=>e.route==='state/'+s.slug);
   pages.push(entries.length?page(url,s.title+' examinations','Selected upcoming exams in the current preparation window.',[...base,['State government exams',stateRoot],[s.title]],focusView(entries)):page(url,'Examination outside current focus','No examination is listed in the current preparation window for this pathway.',[...base,['Current focus']],'<p><a class="text-link" href="'+root+'">Browse current examinations '+icon('arrow')+'</a></p>'));
 }
 const alphabet=kn+'alphabet/';
 const fdaCrumbs=[...base,['State government exams',stateRoot],['Karnataka',ka],['FDA & SDA',fda]];
 const fdaPaperSources=[["27 Oct 2026","KEA SDA · RPC","Paper II","https://gurubhramma.me/papers/kea-sda-paper-2-kec-nhk-27-10-2026"],["22 Feb 2026","KEA SDA · KK","Paper I","https://gurubhramma.me/papers/group-c-gk-paper-1-hk-22-02-2026"],["22 Feb 2026","KEA SDA · KK","Paper II","https://gurubhramma.me/papers/kea-group-c-paper-2-kec-hk-22-02-2026"],["25 Jan 2026","KEA SDA · RPC","Paper I","https://gurubhramma.me/papers/gk-paper-1-nhk-25-01-2026"],["25 Jan 2026","KEA SDA · RPC","Paper II","https://gurubhramma.me/papers/kea-paper-2-kec-nhk-25-01-2026"],["11 Jan 2026","KEA FDA · RPC","Paper I","https://gurubhramma.me/papers/gk-paper-1-nhk-11-01-2026"],["11 Jan 2026","KEA FDA · RPC","Paper II","https://gurubhramma.me/papers/kea-group-c-paper-2-kec-nhk-11-01-2026"],["21 Dec 2025","KEA FDA · KK","Paper I","https://gurubhramma.me/papers/gk-paper-1-hk-21-12-2025"],["21 Dec 2025","KEA FDA · KK","Paper II","https://gurubhramma.me/papers/kea-paper-2-kec-hk-21-12-2025"]];

 const kpscPaperSources=[["29 Oct 2023","KPSC SDA / Junior Assistant","GK","https://gurubhramma.me/papers/kpsc-sda-jr-asst-gk-paper-1-29-10-2023"],["29 Oct 2023","KPSC SDA / Junior Assistant","Paper II","https://gurubhramma.me/papers/kpsc-sda-jr-asst-paper-2-29-10-2023"],["28 Oct 2023","KPSC FDA","GK","https://gurubhramma.me/papers/kpsc-fda-gk-paper-1-28-10-2023"],["28 Oct 2023","KPSC FDA","Paper II","https://gurubhramma.me/papers/kpsc-fda-paper-2-28-10-2023"],["19 Sep 2021","KPSC SDA","GK","https://gurubhramma.me/papers/kpsc-sda-gk-19-09-2021"],["19 Sep 2021","KPSC SDA","General English","https://gurubhramma.me/papers/kpsc-sda-general-english-19-09-2021"],["28 Feb 2021","KPSC FDA","GK","https://gurubhramma.me/papers/kpsc-fda-gk-28-02-2021"],["28 Feb 2021","KPSC FDA","General English","https://gurubhramma.me/papers/kpsc-fda-general-english-28-02-2021"],["28 Feb 2021","KPSC FDA","General Kannada","https://gurubhramma.me/papers/kpsc-fda-general-kannada-28-02-2021"],["2019","KPSC FDA / SDA","GK","https://gurubhramma.me/papers/kpsc-fda-sda-gk-2019"],["2019","KPSC SDA","General English","https://gurubhramma.me/papers/kpsc-sda-general-english-2019"],["2018","KPSC FDA","General English","https://gurubhramma.me/papers/kpsc-fda-general-english-2018"],["2011","KPSC FDA","GK · specimen status to confirm","https://gurubhramma.me/papers/kpsc-fda-gk-2011"],["2011","KPSC FDA","General Kannada · specimen status to confirm","https://gurubhramma.me/papers/kpsc-fda-general-kannada-2011"]];
 const compulsoryKannadaSources=[["8 Oct 2026","KEA","Compulsory Kannada","https://gurubhramma.me/papers/kea-compulsory-kannada-08-10-2026"],["28 Dec 2025","KEA · HK/NHK","Compulsory Kannada","https://gurubhramma.me/papers/kea-compulsory-kannada-hk-nhk-28-12-2025"],["2025","KEA","Compulsory Kannada","https://gurubhramma.me/papers/kea-compulsory-kannada-2025"],["2023","KEA","Compulsory Kannada","https://gurubhramma.me/papers/kea-compulsory-kannada-2023"]];
 const paperArchiveIndexes=[["KEA 2025–2026","12-paper index, including October 2026 GK and March 2025 Legislative Council papers; some material requires payment.","https://learnwithanil.in/karnataka-fda-sda/papers/"],["KPSC 2025, 2023, 2021, 2019","Additional communication, GK and language paper records; online practice may require an account.","https://exambuffet.in/exams/fda-sda"],["KPSC 2018–2021","Eight official PDF references and revised key references; direct government files not independently retrieved.","https://govtexamkit.com/previous-papers/karnataka-kpsc-fda-sda/"],["KPSC 2019–2021","Court and departmental recruitment papers, including combined language booklets.","https://examsrepo.com/previous-year-papers/karnataka-fda-sda-or-karnataka-first-division-assistant-second-division-assistant"],["KPSC 2011–2023","21 listed PDF records; possible language or scan duplicates.","https://www.examsiri.com/stategovt/Karnataka/kpsc-fda-sda"],["KPSC 2015","October FDA/SDA paper codes 64–71; download availability not verified.","https://mcqsadda.com/index.php/2024/07/30/recruitment-branch-rt4b-1-dated-25-09-2014/"],["KPSC 2015 and 2017","Older paper references; actual booklet and link availability still to confirm.","https://www.recruitment.guru/previous-papers/kpsc-fda-sda-previous-papers"],["KPSC 2011","Six specimen booklets, not confirmed actual exam sittings.","https://previousyearquestions.app/kpsc-kas/"],["KPSC 2011–2023","Alternative downloads for language and GK papers.","https://www.adda247.com/exams/karnataka/kpsc-fda-sda-previous-year-question-papers/"]];
 const firstPaperPath=fda+'previous-year-papers/kea-sda-2026-10-27-paper-2-a1/';
 const firstPaperBody=section('Paper details','<dl><dt>Authority</dt><dd>Karnataka Examinations Authority (KEA)</dd><dt>Examination date</dt><dd>27 October 2026</dd><dt>Region</dt><dd>Rest of Karnataka (RPC / NHK)</dd><dt>Booklet version</dt><dd>A1 · NHKEC271026A (reported by a secondary source)</dd><dt>Subject</dt><dd>General Kannada, General English and Computer Knowledge</dd><dt>Questions</dt><dd>100 (reported)</dd><dt>Duration</dt><dd>120 minutes (reported)</dd></dl>')+section('Question paper','<p><a class="text-link" href="https://gurubhramma.me/papers/files/kea-sda-paper-2-kec-nhk-27-10-2026.pdf">Read external question paper PDF</a> · <a class="text-link" href="https://gurubhramma.me/papers/kea-sda-paper-2-kec-nhk-27-10-2026">Source page</a></p><p>This is a third-party re-typeset copy, not the original KEA booklet. The PDF was opened and its first page visually inspected on 12 December 2026. BioSins has not checked every question against the original.</p>')+section('Answer key','<p><a class="text-link" href="https://cetonline.karnataka.gov.in/keawebentry456/swrtrpc2026/KEA_SWD_281026kannada.pdf">KEA provisional answer-key notice (28 October 2026)</a> · <a class="text-link" href="https://www.rojgarpulse.in/api/pdf-mirror?url=%2Fuploads%2Fnotifications%2Fkea-swd-residential-school-teacher-provisional-answer-key-2026.pdf">External mirror</a></p><p>The official URL was identified, but direct retrieval failed. The revised communication-paper key has not been independently obtained. Scoring and native question display are withheld until the original booklet and revised key are verified.</p>')+section('Verification reference','<p><a class="text-link" href="https://learnwithanil.in/karnataka-fda-sda/papers/kea-sda-october-2026-kannada-english-computer-question-paper-with-answers.html">Secondary booklet metadata and reported revised answers</a>. External explanations are not reproduced on BioSins.</p>');
 pages.push(page(firstPaperPath,'KEA SDA 2026 · Paper II','27 October 2026 · RPC · Kannada, English and Computer Knowledge.',[...fdaCrumbs,['Previous Year Papers',fda+'previous-year-papers/'],['27 October 2026 · Paper II']],firstPaperBody));
 const paperSourcesList=rows=>'<ul class="ge-paper-source-list">'+rows.map(([date,exam,paper,url])=>'<li><a class="text-link" href="'+escape(url)+'">'+escape(date+' · '+exam+' · '+paper)+'</a></li>').join('')+'</ul>';
 const archiveList='<ul class="ge-paper-source-list">'+paperArchiveIndexes.map(([title,description,url])=>'<li><a class="text-link" href="'+escape(url)+'">'+escape(title)+'</a> — '+escape(description)+'</li>').join('')+'</ul>';
 pages.push(page(fda+'previous-year-papers/','FDA & SDA Previous Year Papers','Karnataka FDA and SDA paper sources, 2011–2026.',[...fdaCrumbs,['Previous Year Papers']],'<p>Source directory checked on 12 December 2026. The links below lead to external question-paper download pages or archive indexes. BioSins has not yet independently verified every original booklet or final answer key. Archive coverage is incomplete; duplicate scans and specimen booklets are not counted as distinct examination sittings.</p>'+section('KEA · 2025–2026',grid([card('27 October 2026 · SDA Paper II','RPC · A1 · Question PDF and provisional key sources.',firstPaperPath,'book','')])+paperSourcesList(fdaPaperSources.slice(1)))+section('KPSC · 2018–2023',paperSourcesList(kpscPaperSources.filter(row=>row[0]!=='2011')))+section('2011 · Historical specimen references',paperSourcesList(kpscPaperSources.filter(row=>row[0]==='2011')))+section('Compulsory Kannada · Qualifying practice',paperSourcesList(compulsoryKannadaSources))+section('Additional archives and outstanding papers',archiveList)+section('Official sources','<p><a class="text-link" href="https://cetonline.karnataka.gov.in/kea/">KEA</a> · <a class="text-link" href="https://kpsc.karnataka.gov.in/">KPSC</a></p>')));

 pages.push(page(fda,'Karnataka FDA & SDA','First and Second Division Assistant study pathway.',[...fdaCrumbs.slice(0,-1),['FDA & SDA']],notice('Preparation outline only. Exam pattern, eligibility and dates must be verified against the applicable official recruitment notice before publication.')+section('Study by paper',grid([card('Paper I','General Knowledge; outline in preparation.',null),card('Paper II','General Kannada, English and Computer Knowledge.',p2,'book','Outline available'),card('Compulsory Kannada','Qualifying language pathway in preparation.',null),card('Previous Year Papers','KEA and KPSC question paper sources.',fda+'previous-year-papers/','book','')]))));
 pages.push(page(p2,'Paper II','Explore the proposed language and computer knowledge study subjects.',[...fdaCrumbs,['Paper II']],grid([card('General Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · Shared subject library','/subjects/general-kannada/','book','Available'),card('General English','Grammar, vocabulary and comprehension.',null),card('Computer Knowledge','Computer fundamentals and applications.',null)])));
  pages.push(page(kn,'General Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · A chapter-wise grammar and language study plan.',[...fdaCrumbs,['Paper II',p2],['General Kannada']],'<p><a class="text-link" href="/subjects/general-kannada/">Open shared General Kannada library '+icon('arrow')+'</a></p>'+notice(`Chapters 1–${1+grammarChapters.length} are available.${1+grammarChapters.length<kannadaChapters.length?' Remaining lessons are in preparation.':''}`)+studyIndex(kannadaChapters.map(c=>card(String(c.number).padStart(2,'0')+' · '+c.title,c.kn,c.status==='available'?kn+c.slug+'/':null,'book',c.status==='available'?'Study · Available':'Planned')))));
 const lesson=page(alphabet,'Kannada Alphabet — ವರ್ಣಮಾಲೆ','Detailed General Kannada study, interactive letters, articulation and original practice.',[...fdaCrumbs,['Paper II',p2],['General Kannada',kn],['Kannada Alphabet']],kannadaAlphabetBody(kn,kannadaChapters[1]));
 pages.push({...lesson,indexable:true,scripts:['/js/kannada-alphabet.js'],styles:[...lesson.styles,'/css/kannada-editorial.css','/css/kannada-grammar.css']});
 for(const c of grammarChapters){const lesson=page(kn+c.slug+'/',c.title,'ಸಾಮಾನ್ಯ ಕನ್ನಡ · '+c.title,[...fdaCrumbs,['Paper II',p2],['General Kannada',kn],[c.title]],grammarBody(c,kn,grammarChapters,kannadaChapters));pages.push({...lesson,indexable:true,scripts:['/js/kannada-grammar.js'],styles:[...lesson.styles,'/css/kannada-editorial.css','/css/kannada-grammar.css']});}
 return pages.map(p=>p.title==='Examination outside current focus'?{...p,libraryHidden:true}:(p.content.includes('class="ge-focus-grid"')||p.content.includes('ge-recruitment-categories')||p.content.includes('Choose your examination</h2>')||p.content.includes('ge-state-request')||p.content.includes('Choose your examination category</h2>'))?{...p,focusDirectory:true}:p);
}
