import {kannadaAlphabetBody} from './kannada-alphabet.mjs';
import {root,groups,states,kannadaChapters,stateExamNames,catalogueEntryCount} from '../data/general-exams.mjs';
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
export function generalCatalogueSection(){
 return '<div class="exam-directory ge-portal ge-home-catalogue" id="exam-catalogue">'+section('Browse the complete catalogue',notice(catalogueEntryCount+' editorial catalogue entries including cross-listed recruitment, subjects and practice resources. Planned does not mean applications are open.')+grid(groups.map(g=>card(g.title,g.description,path(g.slug),'book','Explore category'))))+'</div>';
}
export function makeGeneralExamPages(){
 const pages=[];
 const stateRoot=path('state'),ka=path('state','karnataka'),fda=path('state','karnataka','fda-sda'),p2=fda+'paper-2/',kn=p2+'kannada/';
 for(const g of groups){
   const url=path(g.slug);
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
 pages.push(page(kn,'General Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · A chapter-wise grammar and language study plan.',[...fdaCrumbs,['Paper II',p2],['General Kannada']],notice('Chapter 1 is available. Remaining lessons are in preparation.')+'<ol class="ge-chapters">'+kannadaChapters.map(c=>'<li><span class="ge-number">'+String(c.number).padStart(2,'0')+'</span><div>'+(c.status==='available'?'<a href="'+alphabet+'"><strong>'+escape(c.title)+'</strong></a>':'<strong>'+escape(c.title)+'</strong>')+'<span lang="kn">'+escape(c.kn)+'</span></div><small>'+(c.status==='available'?'Study':'Planned')+'</small></li>').join('')+'</ol>'));
 const lesson=page(alphabet,'Kannada Alphabet — ವರ್ಣಮಾಲೆ','Detailed General Kannada study, interactive letters, articulation and original practice.',[...fdaCrumbs,['Paper II',p2],['General Kannada',kn],['Kannada Alphabet']],kannadaAlphabetBody());
 pages.push({...lesson,indexable:true,scripts:['/js/kannada-alphabet.js'],styles:[...lesson.styles,'/css/kannada-editorial.css']});
 return pages;
}
