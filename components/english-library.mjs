import {generalVocabularyRoot,generalVocabularySpellings as combinedSpellingBank} from '../data/general-vocabulary.mjs';
import {escape as e,pageIntro} from './ui.mjs';
import {studyIndex} from './study-index.mjs';
import {englishChapters,englishQuestions,englishPointers,englishWords} from '../data/english-library.mjs';
export const englishRoot='/exams/general/study/english/';
export const mbookPath=englishRoot+'mbook/';
const base=[['General Competitive Exams','/exams/general/'],['General Studies','/exams/general/study/'],['English',englishRoot]];
const link=(title,desc,href)=>'<a class="study-index-link" href="'+e(href)+'"><h3>'+e(title)+'</h3><p>'+e(desc)+'</p></a>';
const section=(title,body)=>'<section class="content-prose"><h2>'+e(title)+'</h2>'+body+'</section>';
const page=(path,title,description,crumbs,body,extra={})=>({path,title,description,pillar:'exams',bodyClass:'general-exams-page',styles:['/css/exam-directory.css','/css/general-exams.css','/css/learning-hubs.css','/css/english-library.css'],content:'<div class="container exam-directory ge-portal">'+pageIntro({eyebrow:'General Studies / English',title:e(title),description:e(description),crumbs})+body+'</div>',indexable:true,...extra});
export function makeEnglishLibraryPages(){
 const pages=[];
 const studyLinks=englishChapters.map(c=>link(c.title,c.desc,englishRoot+c.slug+'/'));
 pages.push(page(englishRoot,'English','Study grammar, vocabulary, reading and writing, and practise what you learn.',base.slice(0,-1).concat([['English']]),section('Study',studyIndex(studyLinks,'English study chapters'))+section('Quick Revision',studyIndex([link('Pointers','Review core rules and concepts.',englishRoot+'quick-revision/')],'Quick Revision'))+section('Word Banks',studyIndex([link('General Vocabulary Bank','Browse the complete General Studies vocabulary collection.',generalVocabularyRoot),link('English word bank','Meanings, synonyms, antonyms and examples.',englishRoot+'word-bank/'),link('Spelling Bank','Correct spellings, accepted variants and difficult spelling patterns.',englishRoot+'spelling-bank/')],'Word Banks'))+section('Practice',studyIndex([link('Topic-wise practice','Original practice questions with explanations.',englishRoot+'practice/'),link('Mbook','The existing vocabulary mock tests, question bank and test history.',mbookPath)],'English practice'))));
 for(const c of englishChapters){
  const entries=c.chapters.map(([title,body,example])=>'<section class="english-topic"><h2>'+e(title)+'</h2><p>'+e(body)+'</p><p><strong>Example:</strong> '+e(example)+'</p></section>').join('');
  pages.push(page(englishRoot+c.slug+'/',c.title,c.desc,[...base,[c.title]],'<article class="content-prose">'+entries+'</article>'));
 }
 pages.push(page(englishRoot+'quick-revision/','English Quick Revision','Review essential rules with examples.',[...base,['Quick Revision']],'<article class="content-prose"><h2>Pointers</h2><ul>'+englishPointers.map(([t,p])=>'<li><strong>'+e(t)+':</strong> '+e(p)+'</li>').join('')+'</ul></article>'));
 pages.push(page(englishRoot+'word-bank/','English Word Bank','Learn words in context.',[...base,['Word Bank']],'<article class="content-prose">'+englishWords.map(([word,pos,meaning,syn,ant,example])=>'<section class="english-topic"><h2>'+e(word)+' <small>('+e(pos)+')</small></h2><p>'+e(meaning)+'</p><p><strong>Synonyms:</strong> '+e(syn)+'<br><strong>Antonyms:</strong> '+e(ant)+'</p><p><strong>Example:</strong> '+e(example)+'</p></section>').join('')+'</article>'));
 const letters=[...new Set(combinedSpellingBank.map(row=>row.word[0].toUpperCase()))];
 const spellingContent='<nav aria-label="Spelling alphabet"><p>'+letters.map(letter=>'<a href="#spell-'+letter+'">'+letter+'</a>').join(' · ')+'</p></nav>'+letters.map(letter=>'<section class="english-topic" id="spell-'+letter+'"><h2>'+letter+'</h2><ul>'+combinedSpellingBank.filter(row=>row.word[0].toUpperCase()===letter).map(row=>'<li><strong>'+e(row.word)+'</strong>'+(row.variant?' (also '+e(row.variant)+')':'')+(row.note?' <span>'+e(row.note)+'</span>':'')+'</li>').join('')+'</ul></section>').join('');
 pages.push(page(englishRoot+'spelling-bank/','Spelling Bank','Study '+combinedSpellingBank.length+' English spellings alphabetically. Accepted regional variants are included where useful.',[...base,['Spelling Bank']],'<p><a href="'+generalVocabularyRoot+'">General Vocabulary Bank</a></p><article class="content-prose">'+spellingContent+'</article>'));
 const groups=[...new Set(englishQuestions.map(q=>q[0]))];
 const practice=groups.map(group=>section(group,englishQuestions.filter(q=>q[0]===group).map(([topic,stem,options,correct,why],i)=>'<article class="english-question"><p><strong>'+e(stem)+'</strong></p><ol type="A">'+options.map(option=>'<li>'+e(option)+'</li>').join('')+'</ol><details><summary>Show answer and explanation</summary><p><strong>'+e(options[correct])+'</strong></p><p>'+e(why)+'</p></details></article>').join(''))).join('');
 pages.push(page(englishRoot+'practice/','English Practice','Original topic-wise questions. Reveal each answer when ready.',[...base,['Practice']],practice));
 pages.push(page(mbookPath,'Mbook','Vocabulary mock tests, question bank and test history.',[...base,['Mbook']],'<p><a href="/exams/english-practice/">Open vocabulary practice</a></p>'));
 return pages;
}
