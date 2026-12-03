import {root,groups,states,karnatakaExams,kannadaChapters} from '../data/general-exams.mjs';
import {escape,pageIntro,icon} from './ui.mjs';
const base=[['General Competitive Exams',root]];
const path=(...parts)=>root+parts.join('/')+'/';
const grid=items=>'<div class="directory-grid">'+items.join('')+'</div>';
const card=(title,description,url,mark='book',meta='Study pathway')=>{
 const inner=icon(mark,'ge-mark')+'<span class="eyebrow">'+escape(meta)+'</span><h3>'+escape(title)+'</h3><p>'+escape(description)+'</p><span class="text-link">'+(url?'Explore '+icon('arrow'):'Planned · not yet available')+'</span>';
 return url?'<a class="directory-card" href="'+escape(url)+'">'+inner+'</a>':'<article class="directory-card ge-planned">'+inner+'</article>';
};
const page=(url,title,description,crumbs,body)=>({path:url,title,description,pillar:'',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / General exam preparation',title:escape(title),description:escape(description),crumbs})+body+'</div>',indexable:true});
const section=(title,body)=>'<section class="directory-group"><h2>'+escape(title)+'</h2>'+body+'</section>';
const notice=copy=>'<div class="directory-notice"><strong>Content status</strong><p>'+escape(copy)+'</p></div>';
export function makeGeneralExamPages(){
 const pages=[];
 const stateRoot=path('state'),ka=path('state','karnataka'),fda=path('state','karnataka','fda-sda'),p2=fda+'paper-2/',kn=p2+'kannada/';
 pages.push(page(root,'General Competitive Examinations','Find your examination, explore the subject library and prepare with purpose.',[['General Competitive Exams']],section('Find your pathway',grid(groups.map(g=>card(g.title,g.description,path(g.slug),'book','Explore category'))))+section('Featured pathway',grid([card('Karnataka FDA & SDA','Paper and subject navigation for the first planned study collection.',fda,'book','Karnataka · outline')]))));
 for(const g of groups){
   const url=path(g.slug);
   if(g.slug==='state'){
     pages.push(page(url,g.title,g.description,[...base,[g.title]],['State','Union territory'].map(kind=>section(kind==='State'?'States':'Union territories',grid(states.filter(s=>s.kind===kind).map(s=>card(s.title,s.slug==='karnataka'?'Explore available examination outlines.':'Exam pathways in preparation.',s.slug==='karnataka'?ka:null,'globe',s.kind)))).join('')));
   }else{
     pages.push(page(url,g.title,g.description,[...base,[g.title]],notice('This category is an editorial roadmap. Study material will be published only after review.')+grid(g.items.map(t=>card(t,'Content in preparation.',null)))));
   }
 }
 pages.push(page(ka,'Karnataka government exams','Find a recruitment pathway for Karnataka.',[...base,['State government exams',stateRoot],['Karnataka']],grid(karnatakaExams.map(e=>card(e.title,e.description||'Content in preparation.',e.slug?fda:null,'book',e.status==='outline'?'Outline available':'Planned')))));
 const fdaCrumbs=[...base,['State government exams',stateRoot],['Karnataka',ka],['FDA & SDA',fda]];
 pages.push(page(fda,'Karnataka FDA & SDA','First and Second Division Assistant study pathway.',[...fdaCrumbs.slice(0,-1),['FDA & SDA']],notice('Preparation outline only. Exam pattern, eligibility and dates must be verified against the applicable official recruitment notice before publication.')+section('Study by paper',grid([card('Paper I','General Knowledge; outline in preparation.',null),card('Paper II','General Kannada, English and Computer Knowledge.',p2,'book','Outline available'),card('Compulsory Kannada','Qualifying language pathway in preparation.',null)]))));
 pages.push(page(p2,'Paper II','Explore the proposed language and computer knowledge study subjects.',[...fdaCrumbs,['Paper II']],grid([card('General Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · Chapter directory',kn,'book','Outline available'),card('General English','Grammar, vocabulary and comprehension.',null),card('Computer Knowledge','Computer fundamentals and applications.',null)])));
 pages.push(page(kn,'General Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · A chapter-wise grammar and language study plan.',[...fdaCrumbs,['Paper II',p2],['General Kannada']],notice('Chapter outline only; detailed lessons and tests are not yet published.')+'<ol class="ge-chapters">'+kannadaChapters.map(c=>'<li><span class="ge-number">'+String(c.number).padStart(2,'0')+'</span><div><strong>'+escape(c.title)+'</strong><span lang="kn">'+escape(c.kn)+'</span></div><small>Planned</small></li>').join('')+'</ol>'));
 return pages;
}
