
import {starterQuestions} from '../data/biology-practice-bank.mjs';
import {ecologySections} from '../data/ecology.mjs';
import {zoologyUnits} from '../data/upessc.mjs';
import {escape} from './ui.mjs';
const normal=s=>s.toLowerCase().trim();
export function practiceConfig(exam,paper){
 const units=paper.units.map((title,i)=>({id:String(i+1).padStart(2,'0'),title,sections:[]}));
 const questions=[];
 for(const unit of units){
  // Preserve the existing approved teaching sections and note codes where present.
  const legacy=exam.slug==='upessc'?zoologyUnits.find(u=>u.number===unit.id):null;
  const ecology=exam.slug==='csir-net'&&unit.id==='10';
  if(legacy)unit.sections=legacy.sections.map(s=>({id:s.letter,title:s.title,subunits:s.notes.map(n=>({id:n.code,title:n.title}))}));
  if(ecology)unit.sections=ecologySections.map(s=>({id:s.code,title:s.title,subunits:s.notes.map(n=>({id:n.id,title:n.title}))}));
  for(const q of starterQuestions.filter(q=>q.units.some(t=>normal(t)===normal(unit.title)))){
   // Specific legacy codes are used only for matching mapped lessons.
   let section=(legacy||ecology)&&q.legacyCode?unit.sections.find(s=>s.subunits.some(n=>n.id===q.legacyCode)):null;
   let sub=section?.subunits.find(n=>n.id===q.legacyCode);
   if(!section){
    section=unit.sections.find(s=>normal(s.title)===normal(q.section));
    if(!section){section={id:'topic-'+(unit.sections.length+1),title:q.section,subunits:[]};unit.sections.push(section);}
    sub=section.subunits.find(n=>normal(n.title)===normal(q.subunit));
    if(!sub){sub={id:'topic-'+(section.subunits.length+1),title:q.subunit};section.subunits.push(sub);}
   }
   questions.push({...q,id:unit.id+'-'+q.id,unit:unit.id,section:section.id,subunit:sub.id});
  }
 }
 return {key:exam.slug+'/'+paper.slug,title:paper.name,units,questions};
}
export function practicePanel(exam,paper,selectedUnit=''){
 const config=practiceConfig(exam,paper);
 return '<section class="biology-practice" data-biology-practice data-config="'+escape(JSON.stringify(config))+'" data-selected-unit="'+escape(selectedUnit)+'">'+
 '<div class="practice-intro"><strong>Make your own practice session</strong><p>Choose the syllabus scope and question count. Start without a timer, or set a time limit. Original starter questions are not previous-year papers.</p></div>'+
 '<noscript>Enable JavaScript to configure and run a practice session.</noscript>'+
 '<form class="practice-builder" data-builder><div class="practice-fields">'+
 '<label>Unit<select data-unit><option value="">All units</option></select></label>'+
 '<label>Section<select data-section><option value="">All sections</option></select></label>'+
 '<label>Subunit / topic<select data-subunit><option value="">All subunits</option></select></label>'+
 '<label>Number of questions<input type="number" data-count min="1" step="1" value="10" required></label>'+
 '<label>Practice mode<select data-mode><option value="untimed">Self-paced · no time limit</option><option value="timed">Strict timed · 60 seconds per question</option><option value="flexible">Flexible timed · pause timer when saved</option></select></label>'+
 '</div><div class="quick-presets" aria-label="Quick question counts"><span>Quick count</span><button type="button" data-preset-count="10" disabled>10</button><button type="button" data-preset-count="25" disabled>25</button><button type="button" data-preset-count="50" disabled>50</button></div><p class="practice-availability" data-availability role="status"></p><button class="practice-primary" type="submit" data-start disabled>Start practice →</button> <button type="button" data-resume hidden>Resume saved practice</button><button type="button" data-practise-bookmarks hidden>Practise saved questions</button><p data-save-status role="status"></p></form>'+
 '<section data-session hidden aria-label="Active practice"><div class="practice-top"><strong data-progress></strong><span data-clock hidden></span><button type="button" data-pause>Pause &amp; save</button><button type="button" data-bookmark-question aria-pressed="false">Save difficult question</button><button type="button" data-exit>Discard session</button></div><p data-question-tag class="practice-tag"></p><h2 data-question></h2><div data-options class="practice-options"></div><div class="practice-nav"><button type="button" data-prev>Previous</button><button type="button" data-next>Next / skip</button><button type="button" class="practice-primary" data-submit>Finish practice</button></div></section>'+
 '<section data-results hidden aria-label="Practice results"><h2>Session results</h2><p data-score role="status"></p><div class="practice-nav"><button type="button" data-restart class="practice-primary">New practice session</button><button type="button" data-retry-mistakes hidden>Retry incorrect &amp; skipped</button><button type="button" data-review-toggle>Review answers</button></div><div class="practice-topic-summary" data-topic-summary></div><div data-review hidden></div></section>'+
 '<section class="practice-history" data-history hidden><h2>Recent practice</h2><p>Saved on this device.</p><div data-history-items></div></section></section>';
}
