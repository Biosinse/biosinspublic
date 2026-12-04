import {cardSymbol,cardIllustration,scientificIcon} from './scientific-icons.mjs';
// The build-time decorator only changes whole-card links, never interactive buttons,
// breadcrumbs, exam actions, official-source links, or scientific lesson diagrams.
const cardClasses=new Set(['directory-card','hub-item','hub-quick-card','level-card','wide-collection','article-card','category-card','biology-pathway-card','up-subject-card','up-unit-card','up-exam-card','gate-xl-card','ecology-section-card','ge-focus-main']);
const footerClasses='text-link|hub-item-link|gate-xl-card-link|up-card-footer';
export function decorateCards(html){
 return html.replace(/<a\b([^>]*\bclass="([^"]+)"[^>]*)>([\s\S]*?)<\/a>/gi,(all,attrs,classes,body)=>{
  const names=classes.split(/\s+/);if(!names.some(c=>cardClasses.has(c))||names.includes('hub-feature')||body.includes('data-card-art='))return all;
  const href=attrs.match(/\bhref="([^"]+)"/)?.[1]||'';
  const title=(body.match(/<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>/i)?.[1]||href).replace(/<[^>]+>/g,' ').trim();
  const symbol=body.match(/data-science-icon="([^"]+)"/)?.[1]||cardSymbol(title,href);
  if(names.includes('directory-card')&&body.startsWith('<svg')&&body.includes('class="icon ge-mark"'))body=body.replace(/^<svg\b[^>]*>[\s\S]*?<\/svg>/,scientificIcon(symbol));
  body=body.replace(new RegExp('<span class="(?:'+footerClasses+')"[^>]*>[\\s\\S]*?<\\/span>','gi'),'');
  // Remove standalone trailing arrows in compact release cards, not icons inside study content.
  if(names.includes('hub-quick-card'))body=body.replace(/<svg\b[^>]*class="icon [^"]*"[^>]*><path d="M5 12h14m-6-6 6 6-6 6"\/><\/svg>\s*$/,'');
  if(!/data-science-icon=|ge-category-medallion|hub-letter|biology-pathway-symbol|collection-icon|class="card-art|class="icon /.test(body))body=scientificIcon(symbol)+body;
  return '<a'+attrs+'>'+body+cardIllustration(symbol)+'</a>';
 });
}
