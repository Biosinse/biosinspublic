import {contactEmail,emailLink} from './contact.mjs';
import {objectScene} from './editorial-art.mjs';
import {decorateCards} from './card-visuals.mjs';
export const escape = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function icon(name='arrow', cls='') {
  const paths = {
    arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
    account:'<circle cx="12" cy="8" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    search:'<circle cx="10.7" cy="10.7" r="6.7"/><path d="m16 16 4.5 4.5"/>',
    book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/><path d="M12 6v14"/>',
    flask:'<path d="M9 3h6m-5 0v7l-6 9a1.4 1.4 0 0 0 1.2 2h13.6a1.4 1.4 0 0 0 1.2-2l-6-9V3M7 15h10"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4V3Z"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    cell:'<ellipse cx="12" cy="12" rx="9" ry="8" transform="rotate(-25 12 12)"/><ellipse cx="12" cy="12" rx="3" ry="4"/><path d="M6 10h.01M17 14h.01M10 6h.01"/>',
    leaf:'<path d="M20 3C7 1 1 8 6 16s16 3 14-13Z"/><path d="m4 21 12-12"/>',
    dna:'<path d="M7 2c0 7 10 13 10 20M17 2c0 7-10 13-10 20M8 5h8M9 9h6M9 15h6M8 19h8"/>',
    branch:'<path d="M12 21V10M12 14 5 8V3M12 10l7-5V2M12 17l7-4v-3"/><circle cx="5" cy="3" r="1"/>',
    heart:'<path d="M12 21 3.5 12.5C-3 5 7-2 12 6c5-8 15-1 8.5 6.5L12 21Z"/>',
    organism:'<path d="M5 7C1 11 3 19 10 20s13-5 10-11S9 2 5 7Z"/><path d="M8 10h.01M15 13h.01M11 16h.01M5 4 3 2M20 17l2 2"/>',
    spark:'<path d="m12 2 2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8L12 2Z"/>',
    question:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 1.5-2 3M12 17h.01"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'
  };
  return `<svg class="icon ${cls}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.arrow}</svg>`;
}
export function logo(){return `<a class="brand" href="/" aria-label="BioSins home"><svg width="29" height="37" viewBox="0 0 29 37" fill="none" aria-hidden="true"><path d="M7 2c0 11 15 22 15 33M22 2C22 13 7 24 7 35" stroke="currentColor" stroke-width="2.3"/><path d="M8 6h13M11 12h7M11 25h7M8 31h13" stroke="currentColor" stroke-width="1.5"/><circle cx="14.5" cy="18.5" r="2" fill="currentColor"/></svg><span>Bio<span class="brand-light">Sins</span><i></i></span></a>`;}
export function breadcrumbs(items=[]){
 const trail=items.filter(([label],i)=>label&&label!==items[i-1]?.[0]);
 if(trail.length<=1)return '';
 if(trail.length===2&&trail[0][1])return '<nav class="breadcrumbs breadcrumb-back" aria-label="Parent page"><a href="'+escape(trail[0][1])+'"><span aria-hidden="true">←</span> '+escape(trail[0][0])+'</a></nav>';
 return '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a>'+trail.map(([label,url],i)=>'<span aria-hidden="true">›</span>'+(url&&i!==trail.length-1?'<a href="'+escape(url)+'">'+escape(label)+'</a>':'<span aria-current="page">'+escape(label)+'</span>')).join('')+'</nav>';
}
export function button(label,href,kind='primary',extra=''){return `<a class="button button-${kind}" href="${href}" ${extra}>${label}${icon('arrow')}</a>`;}
export function tag(text,kind=''){return `<span class="tag ${kind}">${escape(text)}</span>`;}
export function preparationBanner(href='/library/',label='Explore available topics'){return `<section class="preparation-banner" aria-label="Something's cooking"><span class="editorial-preparation-art" aria-hidden="true">${objectScene('study')}</span><div><h2>Something’s cooking!</h2><p>We’re preparing this page carefully.<br>Stay tuned!</p>${button(escape(label),escape(href),'outline')}</div></section>`;}
export function pageIntro({eyebrow,title,description,crumbs=[],extra=''}){
 const plain=value=>String(value||'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const label=plain(eyebrow),heading=plain(title);
 const redundant=/^biosins(?:\s|$)/i.test(label)||Boolean(label&&heading.includes(label))||(crumbs.length>1&&String(eyebrow||'').includes('/'));
 return `${breadcrumbs(crumbs)}<header class="page-intro">${eyebrow&&!redundant?'<p class="eyebrow">'+eyebrow+'</p>':''}<h1>${title}</h1>${description?'<p class="lede">'+description+'</p>':''}${extra}</header>`;
}
export function articleCard(item,featured=false){return `<a class="article-card ${featured?'featured':''}" href="${item.url}"><div class="card-art art-${item.mode}">${icon(item.mode==='academics'?'cell':item.mode==='exams'?'flask':'compass')}<span>${item.type}</span></div><div class="article-card-body"><p class="eyebrow">${item.scopeLabel}</p><h3>${escape(item.title)}</h3><p>${escape(item.subtitle)}</p></div></a>`;}
export function shell({title,description,content,pillar='',bodyClass='',path='/',origin='',indexable=true,styles=[],scripts=[],colorScheme='light',bundles=null,includeReadingTools=true}){
const generalArea=['/exams/general/','/exams/english-practice/','/exams/static-gk/'].some(prefix=>path.startsWith(prefix));
const fullTitle=title==='BioSins'?'BioSins — Free education for everyone':`${title} · BioSins`;
const ogImage=origin?`${origin}/assets/og-biosins.png`:'';
const segs=path.split('/').filter(Boolean);
const crumbLd=origin&&indexable&&segs.length?{
 '@context':'https://schema.org',
 '@type':'BreadcrumbList',
 itemListElement:[
  {'@type':'ListItem',position:1,name:'Home',item:origin+'/'},
  ...segs.map((s,i)=>({'@type':'ListItem',position:i+2,name:i===segs.length-1?title:s.replaceAll('-',' ').replace(/\b\w/g,c=>c.toUpperCase()),item:origin+'/'+segs.slice(0,i+1).join('/')+'/'}))
 ]
}:null;
const isLearningResource=indexable&&/^\/(academics|exams|explore|tools)\//.test(path);
const jsonLd=origin&&indexable?(path==='/'?JSON.stringify([
 {'@context':'https://schema.org','@type':'EducationalOrganization',name:'BioSins',url:origin+'/',email:contactEmail,description:'Free, notes-first educational platform for Biology, Life Sciences and general competitive examinations.'},
 {'@context':'https://schema.org','@type':'WebSite',name:'BioSins',url:origin+'/',potentialAction:{'@type':'SearchAction',target:{'@type':'EntryPoint',urlTemplate:origin+'/library/?q={search_term_string}'},'query-input':'required name=search_term_string'}}
]):JSON.stringify([
 {'@context':'https://schema.org','@type':isLearningResource?'LearningResource':'WebPage',name:fullTitle,description,url:origin+path,...(isLearningResource?{isAccessibleForFree:true,inLanguage:'en',provider:{'@type':'Organization',name:'BioSins',url:origin+'/'}}:{}),isPartOf:{'@type':'WebSite',name:'BioSins',url:origin+'/'}},
 ...(crumbLd?[crumbLd]:[])
])).replaceAll('<','\\u003c'):'';
const heroPreload=path==='/'?'<link rel="preload" as="image" href="/assets/home-artwork-01-option-3.webp" fetchpriority="high">':'';
const baseStyles=bundles?.coreBase?`<link rel="stylesheet" href="${escape(bundles.coreBase)}">`:'<link rel="stylesheet" href="/css/site.css"><link rel="stylesheet" href="/css/premium.css"><link rel="stylesheet" href="/css/open-library.css">';
const themeStyles=bundles?.coreTheme?`<link rel="stylesheet" href="${escape(bundles.coreTheme)}">`:'<link rel="stylesheet" href="/css/navigation-cards.css"><link rel="stylesheet" href="/css/reading-theme.css"><link rel="stylesheet" href="/css/editorial-design.css"><link rel="stylesheet" href="/css/content-reading-contrast.css?v=2"><link rel="stylesheet" href="/css/quick-search.css"><link rel="stylesheet" href="/css/print.css">';
const readingAssets=includeReadingTools?(bundles?.readingTools?`<link rel="stylesheet" href="${escape(bundles.readingTools)}">`:'<link rel="stylesheet" href="/css/study-canvas.css"><link rel="stylesheet" href="/css/reading-navigation.css"><link rel="stylesheet" href="/css/reading-outline.css"><link rel="stylesheet" href="/css/study-index.css"><link rel="stylesheet" href="/css/reading-aids.css">')+'<script type="module" src="/js/study-canvas.js"></script><script type="module" src="/js/reading-navigation.js"></script><script type="module" src="/js/reading-outline.js"></script><script type="module" src="/js/reading-aids.js"></script>':'';

return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(fullTitle)}</title><meta name="description" content="${escape(description)}"><meta name="theme-color" content="#163d32"><meta name="color-scheme" content="${escape(colorScheme)}"><meta name="robots" content="${indexable?'index, follow':'noindex, follow'}"><link rel="icon" type="image/svg+xml" href="/assets/favicon.svg"><link rel="manifest" href="/assets/manifest.webmanifest"><link rel="alternate" type="application/rss+xml" title="BioSins Library Updates" href="/feed.xml">${heroPreload}<script src="/js/theme-init.js?v=2"></script>${baseStyles}${styles.map(url=>`<link rel="stylesheet" href="${escape(url)}">`).join('')}${themeStyles}<script type="module" src="/js/app.js"></script><script type="module" src="/js/open-library.js"></script><script type="module" src="/js/study-workspace.js"></script><script type="module" src="/js/quick-search.js"></script>${readingAssets}${scripts.map(url=>`<script type="module" src="${escape(url)}"></script>`).join('')}${origin?`<link rel="canonical" href="${escape(origin+path)}"><meta property="og:url" content="${escape(origin+path)}"><meta property="og:image" content="${escape(ogImage)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="BioSins — Free education for everyone">`:''}<meta property="og:site_name" content="BioSins"><meta property="og:locale" content="en_IN"><meta property="og:title" content="${escape(fullTitle)}"><meta property="og:description" content="${escape(description)}"><meta property="og:type" content="website"><meta name="twitter:card" content="${ogImage?'summary_large_image':'summary'}"><meta name="twitter:title" content="${escape(fullTitle)}"><meta name="twitter:description" content="${escape(description)}">${ogImage?`<meta name="twitter:image" content="${escape(ogImage)}">`:''}${jsonLd?`<script type="application/ld+json">${jsonLd}</script>`:''}</head><body class="${bodyClass}" data-pillar="${pillar}"><a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="header-inner">${logo()}<div class="header-actions"><a class="icon-button search-link" href="/library/" aria-label="Search BioSins">${icon('search')}</a><a class="saved-link" href="/saved/" aria-label="My Preparation">${icon('bookmark')}<span>My Preparation</span><span data-saved-count class="saved-count" hidden>0</span></a><a class="icon-button account-entry-link" href="/account/" aria-label="Accounts — privacy first" title="Accounts">${icon('account')}</a><button class="icon-button menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button></div></div><nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation" hidden><a href="/library/">Search${icon('search')}</a><a href="/saved/">My Preparation${icon('bookmark')}</a><a href="/tools/">Bio-Tools${icon('flask')}</a><a href="/about/">About BioSins${icon('arrow')}</a><a href="/account/">Accounts${icon('account')}</a><a href="/privacy/">Privacy commitment${icon('arrow')}</a><a href="/support/">Support BioSins${icon('arrow')}</a></nav></header><main id="main" tabindex="-1">${decorateCards(content)}</main><nav class="mobile-quick-nav" aria-label="Quick navigation"><a href="/">${icon('book')}<span>Home</span></a><a href="/library/">${icon('search')}<span>Search</span></a><a href="${generalArea?'/exams/general/':'/biology/'}">${icon('flask')}<span>Study</span></a><a href="/saved/">${icon('bookmark')}<span>Preparation</span></a></nav><footer class="site-footer"><div class="footer-top">${logo()}<p>A little curiosity goes a long way.</p><a href="/support/" class="footer-support">Free to learn. Built with care.${icon('arrow')}</a></div><div class="footer-bottom"><span>© 2026–2027 BioSins · Free learning.</span><nav aria-label="Footer"><a href="/about/">About</a><a href="/tools/">Tools</a><a href="/support/">Support</a><a href="/privacy/">Privacy commitment</a><a href="/account/">Accounts</a><a href="/terms/">Terms</a><a href="/accessibility/">Accessibility</a></nav><a href="/updates/">Library updates</a><a href="${emailLink('BioSins content correction','Page: '+path+'\nDescribe the issue: ')}">Report an error</a><a href="mailto:${contactEmail}">${contactEmail}</a>${path.includes('/quick-revision/one-liners/')?'':`<details class="reading-preferences"><summary>Reading preferences</summary><div class="reading-controls"><label>Text size <select data-reading-size><option value="normal">Standard</option><option value="large">Large</option><option value="larger">Extra large</option></select></label><label>Appearance <select data-reading-theme><option value="light">Light mode</option><option value="dark">Dark mode</option><option value="system">Use device setting</option></select></label><label><input type="checkbox" data-reading-focus> Focus mode</label><label><input type="checkbox" data-reading-motion> Reduce motion</label></div></details>`}</div></footer><div class="toast" role="status" aria-live="polite" hidden></div></body></html>`;
}
