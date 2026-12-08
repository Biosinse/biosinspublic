// Owner-requested publication hold. No study content is deleted from source or R2.
// This policy is applied to the published pages and discovery indices only.
// Keep Kannada, revision, practice, exam syllabi, previous-year papers and Explore.
import {notePath,examNotePath} from '../data/catalog.mjs';
import {ecologyRoot,ecologyNotes} from '../data/ecology.mjs';
import {escape,pageIntro,preparationBanner} from '../components/ui.mjs';

const evolution='/exams/csir-net/life-sciences/unit-09/study/';
const andhra='/subjects/state-gk/andhra-pradesh/';
const ecologyAvailable=new Set(ecologyNotes.filter(n=>n.available).map(n=>n.url));
const protectedRoute=p=>/(?:^|\/)(?:general-kannada|kannada|quick-revision|practice|previous-year-papers)(?:\/|$)/i.test(p)||p===examNotePath||p.startsWith('/explore/');
export function shouldWithdrawStudyPage(page){
 const p=page.path;
 if(protectedRoute(p))return false;
 if(p===notePath||p===ecologyRoot||ecologyAvailable.has(p))return true;
 if(p===evolution||p.startsWith(evolution))return true;
 if(p===andhra||/^\/subjects\/state-gk\/andhra-pradesh\/\d+\/$/.test(p))return true;
 // Catch academic or examination reading pages, including older standalone notes.
 if(/^\/(?:academics|exams|subjects)\//.test(p)&&/(?:^|\s)note-page(?:\s|$)/.test(page.bodyClass||''))return true;
 return false;
}
const backPath=page=>{
 if(page.path===evolution)return evolution.replace(/study\/$/,'');
 if(page.path.startsWith(evolution))return evolution;
 if(page.path===ecologyRoot)return '/exams/csir-net/life-sciences/';
 if(page.path.startsWith(ecologyRoot))return ecologyRoot;
 if(page.path.startsWith(andhra))return page.path===andhra?'/subjects/state-gk/':andhra;
 return page.path.replace(/[^/]+\/$/,'');
};
export function applyStudyPublicationHold(pages){
 return pages.map(page=>{
  if(!shouldWithdrawStudyPage(page))return page;
  const title=String(page.title||'Study');
  const href=backPath(page);
  const description='Study material is currently unavailable.';
  return {...page,description,content:'<div class="container narrow">'+pageIntro({title:escape(title),description,crumbs:[[title]]})+preparationBanner(href,'Back to topics')+'</div>',indexable:false,libraryHidden:true,bodyClass:'study-publication-hold',scripts:[],styles:[]};
 });
}
