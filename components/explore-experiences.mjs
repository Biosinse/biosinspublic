import {escape as e,breadcrumbs} from './ui.mjs';
import {photos as originalPhotos} from '../js/biology-discovery-data.js';
import {additionalPhotos,stories,storyPathForImage} from '../js/explore-stories-data.js';
import {storyPath} from '../data/catalog.mjs';
import {membraneExplorer} from './diagrams.mjs';
import {readerMinutes} from './explore-reader.mjs';
const photos=[...originalPhotos,...additionalPhotos];
const bySlug=slug=>{const s=stories.find(x=>x.slug===slug);if(!s)throw Error('Missing Explore story '+slug);return s;};
const path=s=>storyPathForImage(s.image);
const photo=(s,cls='')=>{const p=photos[s.image];return '<img class="'+cls+'" src="'+e(p.displayUrl||p.url)+'" width="'+p.width+'" height="'+p.height+'" alt="'+e(p.alt)+'" loading="lazy" decoding="async">';};
const credit=s=>{const p=photos[s.image];return '<small class="ex-credit"><a href="'+e(p.source)+'">'+e(p.author)+'</a> · <a href="'+e(p.licenseUrl)+'">'+e(p.license)+'</a></small>';};
const link=(label,url,cls='ex-link')=>'<a class="'+cls+'" href="'+e(url)+'">'+e(label)+' <span aria-hidden="true">↗</span></a>';
const all=[...stories].reverse();
const natural=all.filter(s=>![14,16,18].includes(s.image)&&s.slug!=='the-microscopic-world');
const research=[bySlug('the-ocean-floor-that-records-earths-magnetic-history'),bySlug('the-air-trapped-in-ancient-ice'),bySlug('a-telescope-that-looks-into-the-past'),bySlug('the-plant-that-counts'),bySlug('the-salamander-that-rebuilds-a-limb')];
const questions=all.flatMap(s=>(s.openQuestions||[]).map(q=>({q,s})));
export const experienceSections=[
 ['wonders','Wonders of Nature','Remarkable organisms and the adaptations that make them extraordinary.'],
 ['visual-science','The Science Behind It','Explore living structures through interactive scientific illustrations.'],
 ['unanswered','The Unanswered','Follow the limits of scientific knowledge.'],
 ['discoveries','Discovery Archives','Experiments and evidence that changed our understanding.'],
 ['scale','A Matter of Scale','Compare the sizes of things from molecules to the observable universe.'],
 ['read','The Reading Room','Find every published magazine article in one independent collection.'],
 ['trails','Curiosity Trails','Follow connections between scientific concepts and stories.'],
 ['notebook','The Open Notebook','Develop and share your own scientific ideas.']
];
const route=key=>'/explore/'+key+'/';
function pictureCard(s){return '<article class="ex-picture"><a href="'+path(s)+'">'+photo(s)+'<div><p class="ex-tag">'+e(s.kicker)+'</p><h3>'+e(s.title)+'</h3><p>'+e(s.deck)+'</p></div></a>'+credit(s)+'</article>';}
function line(s){return '<article class="ex-line" data-ex-search="'+e([s.title,s.kicker,s.deck].join(' ').toLowerCase())+'"><a href="'+path(s)+'">'+photo(s)+'<div><p class="ex-tag">'+e(s.kicker)+' · '+readerMinutes(s.blocks.filter(Array.isArray).map(b=>b.join(' ')))+' min read</p><h3>'+e(s.title)+'</h3><p>'+e(s.deck)+'</p></div><span aria-hidden="true">↗</span></a>'+credit(s)+'</article>';}
const visualLink='<article class="ex-line" data-ex-search="cell living boundary membrane lipids visual science"><a href="'+storyPath+'"><div class="ex-line-symbol" aria-hidden="true">◎</div><div><p class="ex-tag">Interactive visual essay</p><h3>A cell’s living boundary</h3><p>Explore the molecular architecture of the plasma membrane.</p></div><span aria-hidden="true">↗</span></a></article>';
const qList=(list)=>'<ol class="ex-questions">'+list.map(({q,s})=>'<li><a href="'+path(s)+'"><h3>'+e(q)+'</h3><p>'+e(s.title)+' <span aria-hidden="true">↗</span></p></a></li>').join('')+'</ol>';
const scaleData=[
 ['Atom','0.1 nm',-10,'A representative atomic diameter; atoms have no sharply defined boundary.'],
 ['DNA double helix','2 nm',Math.log10(2e-9),'Approximate diameter of the common B-form DNA helix.'],
 ['Virus','100 nm',-7,'A representative viral particle. Actual virus sizes vary considerably.'],
 ['Cell','10 µm',-5,'A representative eukaryotic cell diameter, not a universal cell size.'],
 ['Human','1.7 m',Math.log10(1.7),'An illustrative adult height.'],
 ['Earth','12,742 km',Math.log10(12742000),'Approximate mean diameter of Earth.'],
 ['Observable universe','93 billion light-years',Math.log10(93e9*9.4607e15),'Approximate present-day comoving diameter, not the age of the universe in years.']
];
function scaleGraphic(){return '<svg class="ex-scale-graphic" viewBox="0 0 620 126" role="img" aria-label="Logarithmic scale of approximate sizes in metres, from atom to observable universe"><path d="M30 65H590" stroke="currentColor" stroke-width="2"/>'+[-10,0,10,20,27].map(n=>{const x=30+(n+10)/37*560;return '<path d="M'+x+' 58v14" stroke="currentColor"/><text x="'+x+'" y="91" text-anchor="middle" fill="currentColor" font-size="11">10^'+n+' m</text>';}).join('')+scaleData.map((s,i)=>'<circle data-scale-dot="'+i+'" cx="'+(30+(s[2]+10)/37*560)+'" cy="65" r="5" fill="#e1c17a" stroke="#153443" stroke-width="1.5"/>').join('')+'</svg>';}
const trails=[
 {name:'Life in extreme conditions',intro:'From chemical energy to surviving environmental stress.',steps:[['Life without sunlight','life-without-sunlight','Microbial primary production supports deep-sea food webs.'],['The limits of survival','extreme-survivors','Dormancy is another way to persist when conditions become hostile.'],['The limits of habitability','a-telescope-that-looks-into-the-past','Move from life on Earth to the observational tools used to study distant worlds.']]},
 {name:'Cells that sense and rebuild',intro:'Follow cellular responses from electrical signals to tissue regeneration.',steps:[['A plant that senses touch','the-plant-that-counts','Electrical and calcium signals link touch to a physiological response.'],['Rebuilding a limb','the-salamander-that-rebuilds-a-limb','Cell identity and positional signals coordinate regeneration.'],['Reversing development','the-jellyfish-that-turns-back-time','A distinct example of developmental plasticity.']]},
 {name:'Reading the past',intro:'Three different physical records of events we cannot observe directly.',steps:[['Magnetic stripes','the-ocean-floor-that-records-earths-magnetic-history','Magnetized oceanic rocks preserve evidence of past polarity and plate movement.'],['Ancient air','the-air-trapped-in-ancient-ice','Ice cores preserve climate-related evidence, including gases in trapped bubbles.'],['Distant light','a-telescope-that-looks-into-the-past','Light travel time allows astronomers to observe earlier cosmic epochs.']]}
];
function trailList(){return trails.map(t=>'<section class="ex-trail"><h2>'+e(t.name)+'</h2><p>'+e(t.intro)+'</p><ol>'+t.steps.map(([title,slug,copy])=>'<li><a href="'+path(bySlug(slug))+'"><h3>'+e(title)+'</h3><p>'+e(copy)+'</p><span aria-hidden="true">↗</span></a></li>').join('')+'</ol></section>').join('');}
function gateway(key,title,desc,art,extra=''){return '<section class="ex-gateway ex-'+key+'" data-ex-gateway="'+key+'"><a class="ex-gateway-link" href="'+route(key)+'"><div class="ex-gateway-copy"><h2>'+e(title)+'</h2><p>'+e(desc)+'</p><span class="ex-cta">Explore this collection ↗</span></div>'+art+'</a>'+extra+'</section>';}
const portraits=natural.slice(0,2);
export function experiencePreviews(){return '<div class="ex-preview-stack">'+
gateway('wonders','Wonders of Nature','Extraordinary adaptations, hidden ecosystems and living organisms.', '<div class="ex-portrait-pair">'+portraits.map(s=>'<div>'+photo(s)+'<span>'+e(s.title)+'</span></div>').join('')+'</div>', '<div class="ex-preview-credits">'+portraits.map(credit).join('')+'</div>')+
gateway('visual-science','The Science Behind It','Look inside the structures and mechanisms that make life possible.','<div class="ex-art-diagram" aria-hidden="true"><svg viewBox="0 0 300 130"><g fill="#aad6c7" stroke="#426e7d" stroke-width="2">'+Array.from({length:10},(_,i)=>'<g transform="translate('+(15+i*30)+' 0)"><circle cy="24" r="9"/><path d="M-3 34v31m6-31v31M-3 96V65m6 31V65"/><circle cy="106" r="9"/></g>').join('')+'</g><rect x="120" y="12" width="60" height="106" rx="24" fill="#7975aa"/><rect x="144" y="12" width="12" height="106" fill="#e0e6f2"/></svg><span>Phospholipid bilayer · schematic</span></div>')+
gateway('unanswered','The Unanswered','What we know, where evidence ends, and what remains to be discovered.','<div class="ex-question-preview">'+questions.slice(0,2).map(({q},i)=>'<p><b>0'+(i+1)+'</b> '+e(q)+'</p>').join('')+'</div>')+
gateway('discoveries','Discovery Archives','Follow the observations and experiments behind scientific breakthroughs.','<div class="ex-archive-preview">'+photo(research[0])+'<span>'+e(research[0].title)+'</span></div>',credit(research[0]))+
gateway('scale','A Matter of Scale','From the molecular world to the scale of the cosmos.', '<div class="ex-scale-preview">'+scaleGraphic()+'<span>Atom → Earth → Universe</span></div>')+
gateway('read','The Reading Room','Every magazine article, searchable in one place.','<div class="ex-reading-preview">'+all.slice(0,3).map(s=>'<p>'+e(s.title)+'</p>').join('')+'</div>')+
gateway('trails','Curiosity Trails','Follow the thread from one scientific idea to the next.','<div class="ex-trail-preview"><span>Deep-sea life</span><span>↓</span><span>Extreme survival</span><span>↓</span><span>Habitability</span></div>')+
gateway('daily-why','The Daily Why','Ordinary questions. Extraordinary explanations. An independent collection.','<div class="ex-daily-art"><img src="/assets/daily-why/space.svg" alt="Schematic of Earth’s atmospheric rim against space" width="1200" height="675"></div>')+
gateway('notebook','The Open Notebook','An observation, question, essay or unfinished idea. Everyone is welcome.','<div class="ex-notebook-art" aria-hidden="true"><span>Observation</span><span>Question</span><span>Evidence</span><span>Idea</span></div>')+'</div>';}
function wrap(key,body){const section=experienceSections.find(s=>s[0]===key);return '<div class="container ep-publication ex-page ex-'+key+'" data-ex-page="'+key+'">'+breadcrumbs([['Explore','/explore/'],[section[1]]])+'<header class="ex-page-head"><p class="ex-tag">BioSins Explore</p><h1>'+e(section[1])+'</h1><p>'+e(section[2])+'</p></header>'+body+'<footer class="ex-end">'+link('Back to Explore','/explore/')+link('The Reading Room',route('read'))+'</footer></div>';}
export function experiencePage(key){
 switch(key){
 case 'wonders':return wrap(key,'<div class="ex-gallery">'+natural.map(pictureCard).join('')+'</div>');
 case 'visual-science':return wrap(key,'<section class="ex-lab"><h2>A cell’s living boundary</h2><p>Select a component to inspect how it contributes to the membrane.</p>'+membraneExplorer('explore-visual-lab')+link('Read the complete visual essay',storyPath)+'</section><h2>Look closer</h2><div class="ex-reading-list">'+line(bySlug('the-microscopic-world'))+'</div>');
 case 'unanswered':return wrap(key,'<p class="ex-intro">These questions come from the existing published stories. Their answers are not presented as settled facts; open the research context to distinguish evidence from uncertainty.</p>'+qList(questions));
 case 'discoveries':return wrap(key,'<section class="ex-research"><h2>How the evidence was found</h2>'+research.map(s=>'<article class="ex-research-item"><h3>'+e(s.editorialContext.heading)+'</h3><p>'+e(s.editorialContext.paragraphs[0])+'</p>'+link(s.title,path(s))+'</article>').join('')+'</section><section><h2>All published discoveries</h2><div class="ex-reading-list">'+all.map(line).join('')+visualLink+'</div></section>');
 case 'scale':return wrap(key,'<section class="ex-scale-lab" data-ex-scale><h2>How big is it?</h2><p>Choose a representative size. The ruler is logarithmic: equal distances represent equal ratios, not equal differences.</p>'+scaleGraphic()+'<label for="ex-scale-select">Select an object</label><select id="ex-scale-select" data-scale-select>'+scaleData.map(([name],i)=>'<option value="'+i+'"'+(i===3?' selected':'')+'>'+e(name)+'</option>').join('')+'</select><div class="ex-scale-results" aria-live="polite">'+scaleData.map(([name,size,log,copy],i)=>'<div data-scale-panel="'+i+'"'+(i===3?'':' hidden')+'><h3>'+e(name)+'</h3><strong>'+e(size)+'</strong><p>'+e(copy)+'</p></div>').join('')+'</div><details><summary>All seven representative sizes</summary><dl>'+scaleData.map(([n,s,l,c])=>'<dt>'+e(n)+' — '+e(s)+'</dt><dd>'+e(c)+'</dd>').join('')+'</dl></details></section><h2>Read across scales</h2><div class="ex-reading-list">'+[bySlug('the-microscopic-world'),bySlug('the-ocean-floor-that-records-earths-magnetic-history'),bySlug('a-telescope-that-looks-into-the-past')].map(line).join('')+'</div>');
 case 'read':return wrap(key,'<div class="ex-search" data-ex-filter hidden><label for="ex-reading-search">Search the magazine</label><input id="ex-reading-search" type="search" placeholder="Try cells, ocean or regeneration" data-ex-query><p data-ex-count role="status"></p></div><div class="ex-reading-list" data-ex-list>'+all.map(line).join('')+visualLink+'</div>');
 case 'trails':return wrap(key,trailList());
 case 'notebook':return wrap(key,'<section class="ex-notebook-sheet"><h2>Start with a thought.</h2><p>Share a single sentence, a scientific question, an observation or a full essay. No minimum length or academic qualification. Write privately in our existing draft workspace, then email the editorial team when ready.</p><div class="ex-notebook-actions">'+link('Open the idea notebook','/explore/contribute/idea/')+link('Open the article workspace','/explore/contribute/article/')+'</div><h2>From idea to publication</h2><ol><li>Share your original observation or writing.</li><li>We assess evidence, originality and permissions.</li><li>We agree on substantive changes and credit before publishing.</li></ol><p>Not every submission will be published. The current workflow is email-based, not a public posting system.</p>'+link('Editorial principles','/explore/editorial-policy/')+'</section>');
 default:throw Error('Unknown Explore section '+key);
 }
}
