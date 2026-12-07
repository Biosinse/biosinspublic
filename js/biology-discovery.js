import {storyPathForImage} from './explore-stories-data.js';
import {photos,facts,quizzes,dayIndex} from './biology-discovery-data.js';
const root=document.querySelector('.bio-curiosity');
if(root){
 const f=facts[dayIndex(new Date(),facts.length)],q=quizzes[dayIndex(new Date(),quizzes.length)],photo=photos[f.image];
 const put=(key,value)=>{root.querySelector('[data-'+key+']').textContent=value};
 for(const [key,value] of Object.entries({'fact-tag':f.tag,'fact-title':f.title,'fact-text':f.text,'quiz-question':q.q}))put(key,value);
 root.querySelector('[data-fact-link]').href=storyPathForImage(f.image);root.querySelector('[data-fact-image-link]').href=storyPathForImage(f.image);
 const figure=root.querySelector('[data-fact-photo]'),img=figure.querySelector('img');
 if(img.getAttribute('src')!==photo.url){img.width=photo.width;img.height=photo.height;img.alt=photo.alt;img.src=photo.url;}
 const caption=figure.querySelector('figcaption'),source=document.createElement('a'),license=document.createElement('a');
 source.href=photo.source;source.textContent=photo.author;license.href=photo.licenseUrl;license.textContent=photo.license;caption.replaceChildren(source,' · ',license);
 const buttons=[...root.querySelectorAll('[data-quiz-option]')],feedback=root.querySelector('[data-quiz-feedback]'),retry=root.querySelector('[data-quiz-retry]');
 buttons.forEach((b,i)=>{const marker=document.createElement('span');marker.textContent=String.fromCharCode(65+i);b.replaceChildren(marker,document.createTextNode(q.o[i]));b.addEventListener('click',()=>{
  buttons.forEach((x,j)=>{x.disabled=true;x.setAttribute('aria-pressed',String(i===j));x.dataset.result=j===q.a?'correct':j===i?'incorrect':''});
  feedback.hidden=false;feedback.dataset.result=i===q.a?'correct':'incorrect';feedback.textContent=(i===q.a?'Correct! ':'Correct answer: '+q.o[q.a]+'. ')+q.e;retry.hidden=false;
 });});
 retry.addEventListener('click',()=>{buttons.forEach(b=>{b.disabled=false;b.setAttribute('aria-pressed','false');delete b.dataset.result});feedback.hidden=true;retry.hidden=true;buttons[0].focus();});
}
