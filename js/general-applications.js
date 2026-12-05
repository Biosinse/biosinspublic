// Compare local calendar dates in India, independent of device timezone.
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
const part=name=>today.find(p=>p.type===name)?.value;
const iso=[part('year'),part('month'),part('day')].join('-');
const notices=[...document.querySelectorAll('[data-registration-ends]')];
for(const notice of notices)notice.hidden=iso<notice.dataset.applicationOpens||iso>notice.dataset.registrationEnds;
const empty=document.querySelector('[data-application-empty]');
if(empty)empty.hidden=notices.some(n=>!n.hidden);
