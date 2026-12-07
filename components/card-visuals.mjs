import {revisionCardArtwork,simplifyRevisionCard} from './revision-card-artwork.mjs';
import {cardSymbol,scientificIcon} from './scientific-icons.mjs';
import {objectScene} from './editorial-art.mjs';
import {categoryStudioScene} from './category-studio-art.mjs';
// The build-time decorator only changes whole-card links, never interactive buttons,
// breadcrumbs, exam actions, official-source links, or scientific lesson diagrams.
const cardClasses=new Set(['directory-card','hub-item','hub-quick-card','level-card','wide-collection','article-card','category-card','biology-pathway-card','up-subject-card','up-unit-card','up-exam-card','gate-xl-card','ecology-section-card','ge-focus-main']);
const footerClasses='text-link|hub-item-link|gate-xl-card-link|up-card-footer';
// Use layout-specific visual treatments, rather than a second enlarged copy of the functional icon.
export function cardTreatment(names,href,title){
 const t=title.toLowerCase();
 if(names.includes('article-card'))return 'editorial';
 if(/\/category\/[^/]+\/$|\/general\/(?:recruitment|entrance|eligibility)\/$/.test(href))return 'collection';
 if(names.includes('ge-category-card')||names.includes('biology-pathway-card'))return 'collection';
 if(/\/unit-\d+\/$|\/syllabus\/u\d+\/$/.test(href)||names.includes('up-unit-card'))return 'unit';
 if(/\/(?:section-[a-z0-9]+|subsection-[a-z0-9]+|table-\d+)\/$/.test(href)||names.includes('ecology-section-card')||/\/(?:kannada|general-kannada)\/.+\/$/.test(href))return 'editorial';
 if(/\/quick-revision\//.test(href))return 'revision';
 if(/\/(?:practice|mock-tests|previous-year-papers|english-practice)\//.test(href))return 'practice';
 if(href.startsWith('/subjects/')||href.startsWith('/exams/general/study/')||names.includes('up-subject-card')||names.includes('gate-xl-card'))return 'subject';
 if(t==='study'||t==='syllabus'||t==='exam pattern')return 'editorial';
 return 'exam';
}
function sceneFor(title,href){
 const t=(title+' '+href).toLowerCase();
 if(/research|phd|applied|postgraduate/.test(t))return 'research';
 if(/undergraduate|academics|teaching|eligibility/.test(t))return 'reading';
 if(/recruitment|competitive|entrance/.test(t))return 'assessment';
 if(/biology|life science|explore/.test(t))return 'biology';
 return 'study';
}
function numberFor(href,title,body){
 const n=href.match(/\/(?:unit-|syllabus\/u)(\d+)\/$/)?.[1]||body.match(/\bUNIT\s*(\d+)/i)?.[1]||title.match(/^(\d+)\s*[.·]/)?.[1];
 return n?String(n).padStart(2,'0'):'';
}
export function decorateCards(html){
 return html.replace(/<a\b([^>]*\bclass="([^"]+)"[^>]*)>([\s\S]*?)<\/a>/gi,(all,attrs,classes,body)=>{
  const names=classes.split(/\s+/);if(!names.some(c=>cardClasses.has(c))||names.includes('hub-feature')||all.includes('data-card-treatment='))return all;
  const href=attrs.match(/\bhref="([^"]+)"/)?.[1]||'';
  const title=(body.match(/<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>/i)?.[1]||href).replace(/<[^>]+>/g,' ').trim();
  const symbol=body.match(/data-science-icon="([^"]+)"/)?.[1]||cardSymbol(title,href);
  if(names.includes('directory-card')&&body.startsWith('<svg')&&body.includes('class="icon ge-mark"'))body=body.replace(/^<svg\b[^>]*>[\s\S]*?<\/svg>/,scientificIcon(symbol));
  body=body.replace(new RegExp('<span class="(?:'+footerClasses+')"[^>]*>[\\s\\S]*?<\\/span>','gi'),'');
  // Remove standalone trailing arrows in compact release cards, not icons inside study content.
  if(names.includes('hub-quick-card'))body=body.replace(/<svg\b[^>]*class="icon [^"]*"[^>]*><path d="M5 12h14m-6-6 6 6-6 6"\/><\/svg>\s*$/,'');
  if(!names.includes('ge-ssc-art-card')&&!/data-science-icon=|ge-category-medallion|hub-letter|biology-pathway-symbol|collection-icon|class="card-art|class="icon /.test(body))body=scientificIcon(symbol)+body;
  const treatment=cardTreatment(names,href,title);
  const revisionArt=revisionCardArtwork(href);
  if(names.includes('directory-card'))body=simplifyRevisionCard(href,body);
  const num=numberFor(href,title,body);
  const studio=(names.includes('level-card')||treatment==='collection'||href==='/exams/general/study/'||/\/previous-year-papers\/$/.test(href))?categoryStudioScene(href):null;
  const art=revisionArt?'<span class="editorial-card-scene hy-card-artwork" aria-hidden="true"><img src="'+revisionArt+'" alt="" width="640" height="440" loading="lazy" decoding="async"></span>':(names.includes('ge-ssc-card')||names.includes('ge-study-card'))?'':(studio||treatment==='collection')?'<span class="editorial-card-scene" aria-hidden="true">'+(studio?studio.svg:objectScene(sceneFor(title,href)))+'</span>':treatment==='unit'&&num?'<span class="editorial-unit-number" aria-hidden="true">'+num+'</span>':'';
  return '<a'+attrs+' data-card-treatment="'+treatment+'" data-card-tone="'+symbol+'"'+(studio?' data-category-studio="'+studio.kind+'"':'')+(revisionArt?' data-hy-artwork="true"':'')+'>'+body+art+'</a>';
 });
}
