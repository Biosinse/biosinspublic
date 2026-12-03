import {grammarChapters} from '../data/kannada-grammar.mjs';
import {grammarBody} from './kannada-grammar.mjs';
import {kannadaAlphabetBody} from './kannada-alphabet.mjs';
import {root,groups,states,kannadaChapters,stateExamNames} from '../data/general-exams.mjs';
import {escape,pageIntro,icon} from './ui.mjs';
const base=[['General Competitive Exams',root]];
const path=(...parts)=>root+parts.join('/')+'/';
const grid=items=>'<div class="directory-grid">'+items.join('')+'</div>';
const card=(title,description,url,mark='book',meta='Study pathway')=>{
 const inner=icon(mark,'ge-mark')+'<span class="eyebrow">'+escape(meta)+'</span><h3>'+escape(title)+'</h3><p>'+escape(description)+'</p><span class="text-link">'+(url?'Explore '+icon('arrow'):'Planned · not yet available')+'</span>';
 return url?'<a class="directory-card" href="'+escape(url)+'">'+inner+'</a>':'<article class="directory-card ge-planned">'+inner+'</article>';
};
const page=(url,title,description,crumbs,body)=>({path:url,title,description,pillar:'exams',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css','/css/learning-hubs.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / General exam preparation',title:escape(title),description:escape(description),crumbs})+body+'</div>',indexable:false});
const section=(title,body)=>'<section class="directory-group"><h2>'+escape(title)+'</h2>'+body+'</section>';
const notice=copy=>'<div class="directory-notice"><strong>Content status</strong><p>'+escape(copy)+'</p></div>';
const entryList=entries=>'<ul class="ge-entry-list">'+entries.map(t=>'<li><span>'+escape(t)+'</span><small>Planned</small></li>').join('')+'</ul>';
// Eight original vector emblems, scoped to the general examination landing page.
const categoryGlyphs={
  "central": "<path d=\"M3 12 16 4l13 8v2H3zM5 27h22M3 30h26M7 16v9m6-9v9m6-9v9m6-9v9\"/><circle cx=\"16\" cy=\"10\" r=\"1.5\"/>",
  "state": "<circle cx=\"16\" cy=\"16\" r=\"12\"/><ellipse cx=\"16\" cy=\"16\" rx=\"5.5\" ry=\"12\"/><path d=\"M4 16h24M7 9.5c5 3 13 3 18 0M7 22.5c5-3 13-3 18 0\"/><path d=\"m22 5 2-2 2 2\" stroke-width=\"1.2\"/>",
  "defence-police": "<path d=\"M16 3 5 7v8c0 7 4.5 11.5 11 14 6.5-2.5 11-7 11-14V7zM16 7l-7 2.5v5.7c0 4.5 2.8 8 7 10\"/><path d=\"m12 16 3 3 6-7\"/>",
  "teaching": "<path d=\"m2 12 14-7 14 7-14 7zM7 15v7c5 5 13 5 18 0v-7M29 13v8\"/><circle cx=\"29\" cy=\"23\" r=\"1.2\"/><path d=\"M12 10.5 16 8.5 20 10.5\" stroke-width=\"1.2\"/>",
  "judiciary": "<path d=\"M16 4v23M10 28h12M6 30h20M5 9h22M7 9l-5 11h10zM25 9l-5 11h10zM2 20c0 3 10 3 10 0m8 0c0 3 10 3 10 0\"/><circle cx=\"16\" cy=\"5\" r=\"2\"/>",
  "technical": "<path d=\"m13 3 6 0 1 4 3 1.8 4-1.2 3 5.2-3 2.7v3l3 2.7-3 5.2-4-1.2-3 1.8-1 4h-6l-1-4-3-1.8-4 1.2-3-5.2 3-2.7v-3l-3-2.7 3-5.2 4 1.2 3-1.8z\" transform=\"translate(0 -1) scale(1 .97)\"/><circle cx=\"16\" cy=\"16\" r=\"6\"/><circle cx=\"16\" cy=\"16\" r=\"2\"/>",
  "entrance": "<path d=\"M6 28V13a10 10 0 0 1 20 0v15M3 29h26M10 28V13a6 6 0 0 1 12 0v15M13 19h9m-4-4 4 4-4 4\"/><path d=\"M16 3v4\"/>",
  "professional": "<rect x=\"5\" y=\"3.5\" width=\"22\" height=\"23\" rx=\"2.5\"/><path d=\"M10 9h12m-12 4h12m-12 4h6\"/><circle cx=\"22\" cy=\"22\" r=\"5\"/><path d=\"m19 26-1 4 4-2 4 2-1-4m-5-4 1.5 1.5 2.5-3\"/>"
};
const categoryIcon=slug=>{
 const id='ge-gold-'+slug;
 return '<span class="ge-category-medallion" data-emblem="'+escape(slug)+'" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="url(#'+id+')" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#fff0ba"/><stop offset=".45" stop-color="#eac477"/><stop offset="1" stop-color="#b78a40"/></linearGradient></defs>'+categoryGlyphs[slug]+'</svg></span>';
};
export const purposeCategories=[
 {slug:'recruitment',emblem:'central',title:'Recruitment Examinations',description:'UPSC, SSC, Railways, Banking, KPSC and other state services, defence, teaching jobs and technical recruitment.'},
 {slug:'entrance',emblem:'entrance',title:'Entrance Examinations',description:'JEE, KCET, CAT, CLAT, CUET and other admissions pathways.'},
 {slug:'eligibility',emblem:'professional',title:'Eligibility & Professional Examinations',description:'CTET, State TET, SET, CA, CS, CMA and professional or skill qualifications.'}
];
const categoryCard=g=>'<a class="directory-card ge-category-card" href="'+escape(path(g.slug))+'">'+categoryIcon(g.emblem||g.slug)+'<span class="eyebrow">Explore category</span><h3>'+escape(g.title)+'</h3><p>'+escape(g.description)+'</p><span class="text-link">Explore '+icon('arrow')+'</span></a>';
export function generalCatalogueSection(){
 return '<div class="exam-directory ge-portal ge-home-catalogue" id="exam-catalogue"><section class="directory-group" aria-label="Examination categories"><h2>Choose your examination</h2>'+grid(purposeCategories.map(categoryCard))+'</section></div>';
}

// These are navigation views, not separate copies of examination or subject content.
const recruitmentLinks=[
 ['Central recruitment','UPSC, SSC, Railways, Banking, insurance and other national organisations.','central','landmark'],
 ['State & UT recruitment','Choose your state or union territory, including Karnataka.','state','globe'],
 ['Defence & security','Armed forces, police and intelligence recruitment.','defence-police','shield'],
 ['Teaching recruitment','School and higher-education recruitment; shared eligibility pathways are cross-linked.','teaching/central-teaching','book'],
 ['Judiciary & legal recruitment','Judicial services and court recruitment, alongside the existing legal directory.','judiciary','scale'],
 ['Engineering & technical recruitment','Engineering services, PSUs and technical organisations; some exams serve more than one purpose.','technical','settings']
];
const eligibilityLinks=[
 ['Teacher eligibility','CTET and state TET pathways.','teaching','book'],
 ['State teacher eligibility','Browse state-level teacher eligibility tests.','teaching/state-teacher-eligibility','book'],
 ['Higher education eligibility','SET and other non-biology eligibility pathways.','teaching/higher-education','book'],
 ['Professional qualifications','CA, CS, CMA, banking and other professional credentials.','professional/professional-qualifications','check'],
 ['Skills and proficiency','Computer, language and departmental proficiency tests.','professional/skills-and-departmental-tests','check'],
 ['Legal qualifications','AIBE and the shared legal directory.','judiciary/judicial-and-legal','book'],
 ['Engineering eligibility','GATE engineering and related technical pathways.','technical/engineering','flask']
];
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
 pages.push(page(path('recruitment'),'Recruitment Examinations','Find employment pathways by recruiting authority, region or sector.',[...base,['Recruitment Examinations']],section('Choose your recruitment pathway',purposeCards(recruitmentLinks))));
 pages.push(page(path('eligibility'),'Eligibility & Professional Examinations','Browse qualification, licensing and proficiency pathways.',[...base,['Eligibility & Professional Examinations']],section('Choose your qualification',purposeCards(eligibilityLinks))));
 const practiceRoot=path('practice');
 const practiceCrumbs=[...base,['Test your preparation',practiceRoot]];
 const practiceBodies={
  'previous-year-papers':notice('Verified general-exam papers have not yet been published in this collection. Papers will be listed only when their source and permitted use are established.')+section('Find your examination',purposeCards([['Recruitment exams','Find UPSC, SSC, state recruitment and other pathways.','recruitment','book'],['Entrance exams','Find admission tests.','entrance','book'],['Eligibility exams','Find qualification tests.','eligibility','book']])),
  'mock-tests':section('Available practice',grid([card('English vocabulary mock tests','Customisable timed vocabulary practice with performance analysis.','/exams/english-practice/','check','Available')]))+notice('Full-length exam-specific mock tests will be added when reviewed and available.'),
  'topic-practice':section('Available topic practice',grid([card('English vocabulary','Choose alphabetical or other supported vocabulary practice settings.','/exams/english-practice/','book','Available'),...kannadaChapters.filter(c=>c.status==='available').map(c=>card(c.title,'General Kannada lesson and original topic exercises.',kn+c.slug+'/','book','Available'))]))+section('Browse shared subjects',grid([card('Shared subject library','Find common subjects for multiple examinations.',path('subjects'),'book','Browse topics')]))
 };
 for(const t of preparationModes)pages.push(page(path('practice',t.slug),t.title,t.description,[...practiceCrumbs,[t.title]],practiceBodies[t.slug]));
 for(const g of groups){
   const url=path(g.slug);
   if(g.slug==='practice'){pages.push(page(url,'Test your preparation','Previous-year papers, mock tests and topic practice.',[...base,['Test your preparation']],preparationCards()));for(const f of g.families)pages.push(page(path(g.slug,f.slug),f.title,'Choose a preparation tool.',[...practiceCrumbs,[f.title]],preparationCards()));}
   else
   if(g.slug==='state'){
     const stateSections=['State','Union territory'].map(kind=>{
       const cards=states.filter(s=>s.kind===kind).map(s=>card(s.title,stateExamNames[s.title].length+' planned recruitment pathways.',path('state',s.slug),'globe',s.kind));
       return section(kind==='State'?'States':'Union territories',grid(cards));
     }).join('');
     pages.push(page(url,g.title,g.description,[...base,[g.title]],stateSections));
   }else{
     const cards=g.families.map(f=>card(f.title,f.entries.length+' planned entries.',path(g.slug,f.slug),'book','Explore directory'));
     pages.push(page(url,g.title,g.description,[...base,[g.title]],notice('Editorial roadmap; names and selection methods require official verification before publishing study material.')+grid(cards)));
     for(const f of g.families){
       pages.push(page(path(g.slug,f.slug),f.title,'Browse proposed study and recruitment pathways.',[...base,[g.title,url],[f.title]],notice('Planned directory only. Some entries are not standalone written examinations or regular recruitment cycles.')+entryList(f.entries)));
     }
   }
 }
 for(const s of states){
   const url=path('state',s.slug);
   const entries=stateExamNames[s.title];
   const featured=s.slug==='karnataka'?section('Featured pathway',grid([card('FDA & SDA','First and Second Division Assistant study outline.',fda,'book','Outline available')])):'';
   pages.push(page(url,s.title+' examinations','Browse proposed state and territorial recruitment pathways.',[...base,['State government exams',stateRoot],[s.title]],notice('Editorial roadmap. Check the official recruitment authority for current notices.')+featured+section('Examination and recruitment directory',entryList(entries))));
 }
 const alphabet=kn+'alphabet/';
 const fdaCrumbs=[...base,['State government exams',stateRoot],['Karnataka',ka],['FDA & SDA',fda]];
 pages.push(page(fda,'Karnataka FDA & SDA','First and Second Division Assistant study pathway.',[...fdaCrumbs.slice(0,-1),['FDA & SDA']],notice('Preparation outline only. Exam pattern, eligibility and dates must be verified against the applicable official recruitment notice before publication.')+section('Study by paper',grid([card('Paper I','General Knowledge; outline in preparation.',null),card('Paper II','General Kannada, English and Computer Knowledge.',p2,'book','Outline available'),card('Compulsory Kannada','Qualifying language pathway in preparation.',null)]))));
 pages.push(page(p2,'Paper II','Explore the proposed language and computer knowledge study subjects.',[...fdaCrumbs,['Paper II']],grid([card('General Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · Chapter directory',kn,'book','Outline available'),card('General English','Grammar, vocabulary and comprehension.',null),card('Computer Knowledge','Computer fundamentals and applications.',null)])));
 pages.push(page(kn,'General Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · A chapter-wise grammar and language study plan.',[...fdaCrumbs,['Paper II',p2],['General Kannada']],notice('Chapters 1–4 are available. Remaining lessons are in preparation.')+'<ol class="ge-chapters">'+kannadaChapters.map(c=>'<li><span class="ge-number">'+String(c.number).padStart(2,'0')+'</span><div>'+(c.status==='available'?'<a href="'+kn+c.slug+'/"><strong>'+escape(c.title)+'</strong></a>':'<strong>'+escape(c.title)+'</strong>')+'<span lang="kn">'+escape(c.kn)+'</span></div><small>'+(c.status==='available'?'Study':'Planned')+'</small></li>').join('')+'</ol>'));
 const lesson=page(alphabet,'Kannada Alphabet — ವರ್ಣಮಾಲೆ','Detailed General Kannada study, interactive letters, articulation and original practice.',[...fdaCrumbs,['Paper II',p2],['General Kannada',kn],['Kannada Alphabet']],kannadaAlphabetBody());
 pages.push({...lesson,indexable:true,scripts:['/js/kannada-alphabet.js'],styles:[...lesson.styles,'/css/kannada-editorial.css']});
 for(const c of grammarChapters){const lesson=page(kn+c.slug+'/',c.title,'ಕರ್ನಾಟಕ ಎಫ್‌ಡಿಎ / ಎಸ್‌ಡಿಎ · ಸಾಮಾನ್ಯ ಕನ್ನಡ · '+c.title,[...fdaCrumbs,['Paper II',p2],['General Kannada',kn],[c.title]],grammarBody(c,kn,grammarChapters));pages.push({...lesson,indexable:true,scripts:['/js/kannada-grammar.js'],styles:[...lesson.styles,'/css/kannada-editorial.css','/css/kannada-grammar.css']});}
 return pages;
}
