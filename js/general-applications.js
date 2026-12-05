// Compare local calendar dates in India, independent of device timezone.
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
const part=name=>today.find(p=>p.type===name)?.value;
const iso=[part('year'),part('month'),part('day')].join('-');
const notices=[...document.querySelectorAll('[data-registration-ends]')];
for(const notice of notices)notice.hidden=iso<notice.dataset.applicationOpens||iso>notice.dataset.registrationEnds;
const empty=document.querySelector('[data-application-empty]');
if(empty)empty.hidden=notices.some(n=>!n.hidden);

// Compact filters use the existing verified data; no user information is transmitted.
const filters=[...document.querySelectorAll('[data-notice-filter]')];
const other=document.querySelector('[data-other-notices]'), applicationList=document.querySelector('[data-application-list]'), noticeEmpty=document.querySelector('[data-notices-empty]');
const updates=[...document.querySelectorAll('[data-notice-kind]')];
for(const button of filters)button.addEventListener('click',()=>{
 const kind=button.dataset.noticeFilter;
 for(const b of filters)b.setAttribute('aria-pressed',String(b===button));
 if(applicationList)applicationList.hidden=kind!=='0';
 if(empty)empty.hidden=kind!=='0'||notices.some(n=>!n.hidden);
 if(other)other.hidden=kind==='0';
 for(const n of updates)n.hidden=n.dataset.noticeKind!==kind;
 if(noticeEmpty)noticeEmpty.hidden=kind==='0'||updates.some(n=>!n.hidden);
});
const calendar=document.querySelector('[data-calendar-filter]'), calendarRows=[...document.querySelectorAll('[data-exam-start]')];
function calendarFilter(){
 for(const r of calendarRows)r.hidden=r.dataset.examEnd<iso||(calendar.value!=='all'&&!r.dataset.examStart.startsWith(calendar.value));
 const e=document.querySelector('[data-calendar-empty]');if(e)e.hidden=calendarRows.some(r=>!r.hidden);
}
if(calendar){calendar.addEventListener('change',calendarFilter);calendarFilter();}
const qualification=document.querySelector('[data-qualification-filter]'),agency=document.querySelector('[data-agency-filter]'),finder=[...document.querySelectorAll('[data-min-qualification]')];
function finderFilter(){
 for(const r of finder)r.hidden=(qualification.value!=='all'&&Number(r.dataset.minQualification)>Number(qualification.value))||(agency.value!=='all'&&r.dataset.examAgency!==agency.value);
 const e=document.querySelector('[data-finder-empty]');if(e)e.hidden=finder.some(r=>!r.hidden);
}
if(qualification&&agency){qualification.addEventListener('change',finderFilter);agency.addEventListener('change',finderFilter);finderFilter();}

// Re-evaluate the landing preview on each visit, including after a deadline passes.
for(const panel of document.querySelectorAll('[data-dashboard-preview]')){
 const limit=Number(panel.dataset.previewLimit);let count=0;
 for(const row of panel.querySelectorAll('[data-preview-row]')){
  const active=(!row.dataset.previewStart||row.dataset.previewStart<=iso)&&(!row.dataset.previewEnd||row.dataset.previewEnd>=iso);
  row.hidden=!active||count>=limit;
  if(!row.hidden)count++;
 }
 const empty=panel.querySelector('[data-preview-empty]');if(empty)empty.hidden=count>0;
}
