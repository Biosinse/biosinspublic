import {quiz as alphabetQuiz} from './kannada-alphabet.mjs';
import {whyKn} from './kannada-localisation.mjs';
import {grammarChapters} from './kannada-grammar.mjs';
import {kannadaChapters} from './general-exams.mjs';
// Questions already present in the study chapters. These are study questions,
// not authenticated previous-year questions. Keep exact stems, choices and keys.
const originalRecords=[
 ...alphabetQuiz.map((q,i)=>({id:'kn-alphabet-'+(i+1),topic:'alphabet',source:'original',exam:null,q:q.q,options:q.options,a:q.a,why:whyKn[i],english:q.why})),
 ...grammarChapters.flatMap(c=>c.quiz.map((q,i)=>{
  const passage=(c.passages||[]).filter(p=>p.start<=i).at(-1);
  return {id:'kn-'+c.slug+'-'+(i+1),topic:c.slug,source:'original',exam:null,q:q.q,options:q.options,a:q.a,why:q.why,english:q.english,...(passage?{passage:{title:passage.title,body:passage.body,englishTitle:passage.englishTitle,english:passage.english}}:{})};
 }))
];
// Only add verified records with exact paper origin, exam, year and key here.
export const kannadaVerifiedPyqs=[];
export const kannadaPracticeRecords=[...originalRecords,...kannadaVerifiedPyqs];
export const kannadaPracticeTopics=kannadaChapters.map(c=>({slug:c.slug,title:c.kn,english:c.title,number:c.number}));
export const kannadaPracticeExams=[
 {slug:'fda-sda',title:'FDA & SDA'},{slug:'vao',title:'VAO'},{slug:'pdo',title:'PDO'},
 {slug:'kpsc-kas',title:'KPSC KAS'},{slug:'group-c',title:'Karnataka Group C'},{slug:'police',title:'Karnataka Police'}
];
export const kannadaWrittenExercises=grammarChapters.flatMap(c=>c.sections.filter(section=>section.answers.length).map(section=>({topic:c.slug,title:section.title,body:section.body,english:section.english,answers:section.answers})));
export function kannadaPracticeData(){return {topics:kannadaPracticeTopics,exams:kannadaPracticeExams,records:kannadaPracticeRecords};}
