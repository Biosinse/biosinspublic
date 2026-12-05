import {alarReferencePath,alarReferencePanel,alarReferenceManifest} from './alar-reference.mjs';
import {batch02Banks} from '../data/kannada-mega-batch02.mjs';
import {kannadaPracticePath,kannadaPracticePanel,kannadaWrittenPath,kannadaWrittenPanel} from './kannada-practice.mjs';
import {states,kannadaChapters} from '../data/general-exams.mjs';
import {grammarChapters} from '../data/kannada-grammar.mjs';
import {andhraSections,andhraPhotos} from '../data/state-gk-andhra-pradesh.mjs';
import {studyBank} from './kannada-study-bank.mjs';
import {extraKannadaBanks} from '../data/kannada-mega-banks.mjs';
import {escape as e,icon,pageIntro,preparationBanner} from './ui.mjs';
export const subjectRoot='/subjects/';
export const kannadaRoot=subjectRoot+'general-kannada/';
export const legacyKannada='/exams/general/state/karnataka/fda-sda/paper-2/kannada/';
export const stateGkRoot=subjectRoot+'state-gk/';
export const apRoot=stateGkRoot+'andhra-pradesh/';
const card=(title,description,url,mark='book')=>'<a class="directory-card" href="'+e(url)+'">'+icon(mark,'ge-mark')+'<h3>'+e(title)+'</h3><p>'+e(description)+'</p></a>';
const grid=cards=>'<div class="directory-grid">'+cards.join('')+'</div>';
const section=(title,html)=>'<section class="directory-group"><h2>'+e(title)+'</h2>'+html+'</section>';
const page=(path,title,description,crumbs,body,extra={})=>({path,title,description,pillar:'exams',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css','/css/learning-hubs.css','/css/shared-subjects.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'BioSins / Shared subject library',title:e(title),description:e(description),crumbs})+body+'</div>',indexable:true,...extra});
const base=[['Subject library',subjectRoot]];
const gkCrumbs=[...base,['State & UT GK',stateGkRoot]];
const knCrumbs=[...base,['General Kannada',kannadaRoot]];
const apCrumbs=[...gkCrumbs,['Andhra Pradesh',apRoot]];
const num=n=>String(n).padStart(2,'0');
const apPath=n=>apRoot+num(n)+'/';
export const sharedSubjects=[
 ['General Kannada','ಸಾಮಾನ್ಯ ಕನ್ನಡ · 26 chapters and searchable reference banks',kannadaRoot,'book'],
 ['English vocabulary','Searchable study and custom vocabulary practice.','/exams/english-practice/','book'],
 ['State & UT General Knowledge','Explore regional history, geography, culture and administration.',stateGkRoot,'globe'],
 ['Static General Knowledge','National general knowledge subject outline.','/exams/static-gk/','globe'],
 ['General Study','Browse quantitative aptitude, reasoning, languages and other common subjects.','/exams/general/study/','branch'],
 ['General Awareness','Browse history, geography, polity and economy.','/exams/general/study/general-awareness/','globe'],
 ['Teaching and research aptitude','UGC NET Paper I study outline.','/exams/ugc-net-paper-1/','book']
];
export function sharedSubjectCards(){return grid(sharedSubjects.map(s=>card(...s)));}
const figure=p=>'<figure class="state-gk-photo"><a href="'+e(p.source)+'"><img src="'+e(p.image)+'" alt="'+e(p.caption)+'" loading="lazy" decoding="async"></a><figcaption><strong>'+e(p.caption)+'</strong><br>Photograph: '+e(p.author)+' · <a href="'+e(p.source)+'">Original source</a> · <a href="'+e(p.licenseUrl)+'">'+e(p.license)+'</a>. Display scaled to fit; no cropping or retouching.</figcaption></figure>';
// Import the source's column-separated tables as accessible HTML; preserve text and wrap cells.
export function renderStateText(source){
 const lines=source.split('\n');let result='',paragraph=[],rows=[],starts=[];
 const flushParagraph=()=>{if(paragraph.length){result+='<p>'+e(paragraph.join(' '))+'</p>';paragraph=[];}};
 const flushTable=()=>{if(!rows.length)return;const width=starts.length;if(width>1&&rows.length>1){result+='<div class="ge-table"><table><thead><tr>'+rows[0].map(x=>'<th scope="col">'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(1).map(row=>'<tr>'+row.map(x=>'<td>'+e(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}else result+=rows.map(row=>'<p>'+e(row.join(' '))+'</p>').join('');rows=[];starts=[];};
 for(const raw of lines){const line=raw.trim();if(!line){flushParagraph();continue;}
  if(/^<PARSED TEXT|^<IMAGE FOR PAGE|^STATIC GK MASTER TEXTBOOK|^DECEMBER 2026\s*[•·]/.test(line))continue;
  const cells=[...raw.matchAll(/\S(?:.*?\S)?(?=\s{2,}|$)/g)].map(m=>({text:m[0],index:m.index}));
  if(/^\s{2,}\S/.test(raw)&&(cells.length>1||rows.length)){
   flushParagraph();if(!rows.length&&cells.length>1){starts=cells.map(c=>c.index);rows.push(cells.map(c=>c.text));continue;}
   if(rows.length){const row=Array(starts.length).fill('');for(const cell of cells){let ix=0;for(let j=1;j<starts.length;j++)if(cell.index>=starts[j]-3)ix=j;row[ix]+=(row[ix]?' ':'')+cell.text;}
    if(cells[0].index>starts[0]+3){for(let j=0;j<row.length;j++)if(row[j])rows[rows.length-1][j]+=' '+row[j];}
    else rows.push(row);continue;}
  }
  flushTable();
  if(/^\d+\.\d+\s|^District \d+\s*[·•]|^Primary sources for this section|^Primary reference sources|^Photo attribution index/.test(line)){flushParagraph();result+='<h3>'+e(line)+'</h3>';}
  else if(/^•\s/.test(line)){flushParagraph();result+='<p class="state-gk-bullet">'+e(line)+'</p>';}
  else paragraph.push(line);
 }
 flushParagraph();flushTable();return result;
}
const references=[
 ['Government of Andhra Pradesh','https://www.ap.gov.in/'],['Census of India','https://censusindia.gov.in/'],['Andhra Pradesh Forest Department','https://forests.ap.gov.in/'],['National Tiger Conservation Authority','https://ntca.gov.in/'],['Archaeological Survey of India','https://asi.nic.in/'],['UNESCO World Heritage Centre','https://whc.unesco.org/en/statesparties/in'],['IP India – registered GI products','https://www.ipindia.gov.in/pages/gi/track/registered-gi-list'],['ISRO','https://www.isro.gov.in/'],['Press Information Bureau','https://pib.gov.in/'],['District Government Portals','https://andhrapradesh.s3waas.gov.in/'],['AP Socio-Economic Survey 2024–25','https://s3.ap-south-1.amazonaws.com/apfinance.gov.in/uploads/index-docs/AP_Socio_Economic_Survey_2024_25.pdf'],['NIC district directory','https://igod.gov.in/sg/AP/E042/organizations']
];
export function makeSharedSubjectPages(){
 const pages=[];
 pages.push(page(subjectRoot,'Shared subject library','Learn and practise reusable subjects. Previous-year papers and full examination mocks belong to their respective examination pathways.',[['Subject library']],sharedSubjectCards()));
 const banks=grammarChapters.filter(c=>c.bank?.groups?.length);const supplementary=[...extraKannadaBanks,...batch02Banks].map(bank=>({slug:bank.slug,title:bank.title,bank,supplementary:true}));const allBanks=[...banks,...supplementary];
 pages.push(page(kannadaRoot,'General Kannada — ಸಾಮಾನ್ಯ ಕನ್ನಡ','A common Kannada learning library for Karnataka competitive examinations.',[...base,['General Kannada']],section('ಮುಕ್ತ ನಿಘಂಟು · Open dictionary',grid([card('ಕನ್ನಡ–ಇಂಗ್ಲಿಷ್ ನಿಘಂಟು',alarReferenceManifest.stats.headwords.toLocaleString('en-IN')+' attributed Alar headwords · English definitions',alarReferencePath,'book')]))+section('ಅಭ್ಯಾಸ',grid([card('Practice at your pace','Select question source, exam, chapter and number of questions.',kannadaPracticePath,'book')]))+section('ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು',grid(kannadaChapters.map(c=>card(num(c.number)+' · '+c.kn,c.title,legacyKannada+c.slug+'/'))))+section('ಪದಸಂಪತ್ತು ಮತ್ತು ಉಲ್ಲೇಖ ಸಂಗ್ರಹ',grid(allBanks.map(c=>card(c.bank.title,c.bank.groups.reduce((n,g)=>n+g.rows.length,0)+' ದಾಖಲೆಗಳು',kannadaRoot+'reference/'+c.slug+'/'))))));
 const dictionary=page(alarReferencePath,'Kannada–English dictionary reference','Selected Alar headwords, source definitions and grammatical categories. Separate from the BioSins exam-focused reference banks.',[...knCrumbs,['Dictionary']],alarReferencePanel());pages.push({...dictionary,styles:[...dictionary.styles,'/css/alar-reference.css'],scripts:['/js/alar-reference.js'],indexable:true});
 const practice=page(kannadaPracticePath,'General Kannada · Practice at your pace','Build a custom Kannada test from the shared question bank.',[...knCrumbs,['Practice']],kannadaPracticePanel());pages.push({...practice,styles:[...practice.styles,'/css/kannada-practice.css'],scripts:['/js/kannada-practice.js'],indexable:false});
 const written=page(kannadaWrittenPath,'General Kannada · Written practice','Original written exercises and model answers, organised by chapter.',[...knCrumbs,['Practice',kannadaPracticePath],['Written exercises']],kannadaWrittenPanel());pages.push({...written,styles:[...written.styles,'/css/kannada-practice.css'],indexable:false});
 for(const c of allBanks){const path=kannadaRoot+'reference/'+c.slug+'/';const body='<div class="ge-study ka-editorial kg-study" data-kg-chapter="bank-'+e(c.slug)+'" data-ka-language="bilingual"><article class="ge-lesson" lang="kn"><div class="ka-language-control"><button type="button" data-kg-mode="kn" disabled aria-pressed="false">ಕನ್ನಡ</button><button type="button" data-kg-mode="bilingual" disabled aria-pressed="true">ಕನ್ನಡ + ಇಂಗ್ಲಿಷ್</button></div>'+studyBank(c.bank,{englishLabel:['authors-and-works','literary-awards'].includes(c.slug)?'English reference notes':'English meaning'})+(c.bank.refs?.length?'<section class="ge-study-section"><h2>ಆಕರಗಳು</h2><ul>'+c.bank.refs.map(ref=>'<li><a href="'+e(ref.url)+'">'+e(ref.title)+'</a></li>').join('')+'</ul></section>':'')+'<p><a class="text-link" href="'+(c.supplementary&&c.slug!=='tadbhava-tatsama'?kannadaRoot:legacyKannada+c.slug+'/')+'">'+(c.supplementary&&c.slug!=='tadbhava-tatsama'?'ಎಲ್ಲ ಪದಸಂಗ್ರಹಗಳು':'ಅಧ್ಯಾಯಕ್ಕೆ ಹಿಂತಿರುಗಿ')+' '+icon('arrow')+'</a></p></article></div>';const p=page(path,c.bank.title,'Search and revise the original reviewed reference collection.',[...knCrumbs,[c.title]],body);pages.push({...p,styles:[...p.styles,'/css/kannada-editorial.css','/css/kannada-grammar.css'],scripts:['/js/kannada-grammar.js']});}
 const regionCards=kind=>grid(states.filter(s=>s.kind===kind).map(s=>card(s.title,s.slug==='andhra-pradesh'?'30-section state master reference':'Regional study library',stateGkRoot+s.slug+'/','globe')));
 pages.push(page(stateGkRoot,'State & UT General Knowledge','Choose a region. Learn state-specific geography, history, culture and administration.',[...base,['State & UT GK']],section('States',regionCards('State'))+section('Union Territories',regionCards('Union territory'))));
 for(const state of states){if(state.slug==='andhra-pradesh')continue;pages.push(page(stateGkRoot+state.slug+'/',state.title+' General Knowledge','Explore regional general knowledge.',[...gkCrumbs,[state.title]],preparationBanner(stateGkRoot,'Browse other regions'),{indexable:false,libraryHidden:true}));}
 pages.push(page(apRoot,'Andhra Pradesh — State Master Reference','December 2026 source edition · 30 sections · district profiles, geography, history, culture and economy.',[...gkCrumbs,['Andhra Pradesh']],figure(andhraPhotos[0])+section('Study sections',grid(andhraSections.map(s=>card(num(s.number)+' · '+s.title,'Study reference',apPath(s.number)))))));
 for(const s of andhraSections){const photos=andhraPhotos.filter(p=>p.section===s.number);const extra=s.number===30?'<h3>Original source links</h3><ul>'+references.map(([label,url])=>'<li><a href="'+e(url)+'">'+e(label)+'</a></li>').join('')+'</ul>'+andhraPhotos.map(figure).join(''):'';
  const adjacent='<nav class="state-gk-adjacent" aria-label="Study navigation">'+(s.number>1?'<a href="'+apPath(s.number-1)+'">← Previous section</a>':'')+'<a href="'+apRoot+'">All sections</a>'+(s.number<30?'<a href="'+apPath(s.number+1)+'">Next section →</a>':'')+'</nav>';
  const body='<article class="content-prose state-gk-content"><p class="small muted">Adapted to native HTML from the supplied December 2026 master reference. Dated figures retain their original data baseline.</p>'+photos.map(figure).join('')+renderStateText(s.lines)+extra+adjacent+'</article>';
  pages.push(page(apPath(s.number),num(s.number)+' · '+s.title,'Andhra Pradesh · State master reference',[...apCrumbs,[s.title]],body));}
 return pages;
}
