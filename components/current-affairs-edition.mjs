import { escape as e } from './ui.mjs';
import { landPath } from '../data/current-affairs-atlas-land.mjs';

export const editions={
 ssc:{title:'SSC & Railways',detail:'Awards, sports, observances and places. Start with the facts most worth recalling.'},
 upsc:{title:'UPSC & State PSC',detail:'Connect policies, institutions and international events to the static syllabus.'},
 banking:{title:'Banking & Insurance',detail:'Follow RBI decisions, financial inclusion, markets and the economy.'}
};
const pathways={
 'Awards & Honours':['ssc'],Sports:['ssc'],'Important Days':['ssc'],'Art & Culture':['ssc','upsc'],
 'Nation & Governance':['ssc','upsc'],'International Affairs':['ssc','upsc'],'Reports & Indices':['ssc','upsc','banking'],
 'Science & Technology':['ssc','upsc'],Space:['ssc','upsc'],'Environment & Ecology':['ssc','upsc'],
 'Planet & Environment':['upsc'],'Defence & Security':['ssc'],'Economy':['upsc','banking']
};
export const examFits=(s,key)=>(s.exams??pathways[s.category]??[]).includes(key);
export const examCards=(root,stories)=>'<div class="ca-edition-tracks">'+Object.entries(editions).map(([key,v])=>'<a class="ca-track" href="'+root+'exams/'+key+'/"><span class="ca-track-kicker">'+e(key==='upsc'?'Concepts & context':key==='banking'?'Economy & finance':'Facts & recall')+'</span><strong>'+e(v.title)+'</strong><span>'+e(v.detail)+'</span><small>'+stories.filter(s=>examFits(s,key)).length+' selected topics <span aria-hidden="true">↗</span></small></a>').join('')+'</div>';

export const places=[
 ['wto-mc14','Yaoundé, Cameroon',11.52,3.87],['cop31-antalya','Antalya, Türkiye',30.71,36.90],
 ['dakar-youth-olympics','Dakar, Senegal',-17.45,14.69],['winter-olympics-2026','Milan, Italy',9.19,45.46],
 ['winter-olympics-2026','Cortina d’Ampezzo, Italy',12.14,46.54],['australian-open-2026','Melbourne, Australia',144.98,-37.82],
 ['t20-world-cup-2026','Ahmedabad, India',72.60,23.09],['brics-summit-new-delhi','New Delhi, India',77.21,28.61],
 ['asean-india-summit-manila','Manila, Philippines',120.98,14.60],['g20-miami-2026','Miami, United States',-80.19,25.76],
 ['cosmos-mysuru-planetarium','Mysuru, India',76.64,12.30],['ramsar-surha-tal-100','Ballia, India',84.15,25.76],
 ['india-oman-cepa-entry-into-force','Muscat, Oman',58.41,23.59],['fifa-world-cup-2026','East Rutherford, United States',-74.07,40.81],
 ['asian-games-aichi-nagoya-2026','Nagoya, Japan',136.91,35.18],
 ['unesco-henna-india-2026','Xiamen, China',118.09,24.48],
 ['bangkok-space-applications-declaration-2026','Bangkok, Thailand',100.50,13.76]
];
const locationsNote='Markers show selected host cities or reference locations, not every venue. Ballia marks the district, not the boundary of Surha Tal.';
export const renderAtlas=(root,stories)=>{
 const byId=new Map(stories.map(s=>[s.id,s]));
 const rows=places.filter(([id])=>byId.has(id));
 const grid=[-120,-60,0,60,120].map(l=>{const x=(l+180)*2;return '<path d="M'+x+' 0v360"/>'}).join('')+[-60,-30,0,30,60].map(l=>{const y=(90-l)*2;return '<path d="M0 '+y+'h720"/>'}).join('');
 return '<section class="ca-atlas"><p class="ca-lede">See where the year’s stories happened. Pick a location to connect it to a study topic.</p><figure class="ca-atlas-map"><svg viewBox="0 0 720 360" role="group" aria-label="World map of selected Current Affairs locations"><rect class="ca-atlas-water" width="720" height="360"/><g class="ca-graticule" aria-hidden="true">'+grid+'</g><path class="ca-atlas-land" aria-hidden="true" fill-rule="evenodd" d="'+landPath+'"/>'+rows.map(([id,city,lon,lat],i)=>'<a href="#ca-place-'+(i+1)+'" aria-label="'+e(city)+'"><circle cx="'+((lon+180)*2).toFixed(1)+'" cy="'+((90-lat)*2).toFixed(1)+'" r="4.8"/></a>').join('')+'</svg><figcaption>'+locationsNote+' Basemap: <a href="https://www.naturalearthdata.com/about/terms-of-use/">Natural Earth, public domain</a>.</figcaption></figure><ol class="ca-atlas-list">'+rows.map(([id,city],i)=>'<li id="ca-place-'+(i+1)+'"><strong>'+e(city)+'</strong><a href="'+root+id+'/">'+e(byId.get(id).title)+'</a></li>').join('')+'</ol></section>';
};

const measurements={
 'rbi-digital-payments-index-march-2026':{title:'RBI Digital Payments Index',context:'March 2018 = 100; readings are index points, not percentages.',max:600,ticks:[0,200,400,600],values:[['Mar 2018',100],['Sep 2025',516.76],['Mar 2026',536.85]],unit:''},
 'november-retail-inflation-2026':{title:'November retail and food inflation',context:'Year-on-year rates. November readings are provisional.',max:10,ticks:[0,2,4,6,8,10],values:[['Urban CPI',5.46],['Headline CPI',6.17],['Rural CPI',6.74],['Food index',9.04]],unit:'%'},
 'rbi-december-mpc-2026':{title:'The December policy rate decision',context:'The repo rose by 50 basis points, from 5.50% to 6.00%.',max:7,ticks:[0,2,4,6],values:[['Previous repo',5.50],['New repo',6],['SDF',5.75],['MSF',6.25]],unit:'%',fixed:2},
 'sixteenth-finance-commission-devolution':{title:'Vertical split of the divisible pool',context:'Does not show horizontal distribution among states or include Finance Commission grants.',max:100,ticks:[0,25,50,75,100],values:[['States combined',41],['Union share',59]],unit:'%'},
 'inflation-target-2026-2031':{title:'India’s inflation target and tolerance band',context:'Headline CPI inflation; effective from April 2026 to March 2031.',max:8,ticks:[0,2,4,6,8],values:[['Lower tolerance',2],['Target',4],['Upper tolerance',6]],unit:'%'}
};
const processes={
 'delimitation-laws-2026':{title:'When does the reservation provision apply?',nodes:[['Assent and commencement','12 December 2026'],['First delimitation','After commencement'],['Reservation applies','After that delimitation']]},
 'heritage-public-private-partnerships-2026':{title:'Who does what under the Heritage PPP policy?',nodes:[['Government','Conserves and regulates'],['Heritage Investment Cell','Supports ASI projects'],['Private partners','Develop visitor services']]},
 'panchayat-advancement-index-3-2026':{title:'From local indicators to village planning',nodes:[['Gram Panchayat','Collect local indicators'],['PAI 3.0','Identify gaps by theme'],['Development Plan','Prioritise actions']]},
 'bangkok-space-applications-declaration-2026':{title:'How Earth observation supports decisions',nodes:[['Earth observation','Repeated measurements'],['Analysis','Detect change over time'],['Applications','Disaster risk and crops']]},
 'india-myanmar-coastal-shipping-2026':{title:'Distinguish the treaty milestones',nodes:[['Cabinet approval','9 December 2026'],['Signing and ratification','Separate steps'],['Entry into force','Check treaty provisions']]},

 'financial-inclusion-saturation-2026':{title:'Four routes to financial inclusion',nodes:[['Bank account','PMJDY'],['Life insurance','PMJJBY'],['Accident cover','PMSBY'],['Pension','APY']]},
 'ibc-amendment-2026':{title:'From assent to commencement',nodes:[['Assent','6 April 2026'],['Notification','Government sets date'],['Commencement','Specified provisions apply']]},
 'india-canada-cepa-negotiations-2026':{title:'A trade deal has separate milestones',nodes:[['Negotiations','Conclusion announced'],['Signature','Separate milestone'],['Entry into force','After required procedures']]},
 'sebi-mutual-fund-regulations-2026':{title:'Regulations and directions',nodes:[['Notification','14 January'],['Master circular','20 March'],['Effective date','1 April']]}
};
export const richMediaType=id=>measurements[id]?'chart':processes[id]?'diagram':'';
const marks=(x,y)=>Array.from({length:15},(_,i)=>'<text class="ca-graphic-watermark" x="'+(42+(i%5)*125)+'" y="'+((Math.floor(i/5)+1)*y/4)+'" transform="rotate(-20 '+(42+(i%5)*125)+' '+((Math.floor(i/5)+1)*y/4)+')">BioSins.com</text>').join('');
export function richMedia(id){
 const m=measurements[id];
 if(m){
  const height=89+42*m.values.length, scale=v=>v/m.max*330;
  const title='<title>'+e(m.title)+'</title><desc>'+e(m.values.map(([label,value])=>label+': '+value+m.unit).join('; '))+'.</desc>';
  return '<figure class="ca-data ca-graphic"><svg viewBox="0 0 620 '+height+'" role="img">'+title+'<rect class="ca-graphic-paper" width="620" height="'+height+'" rx="12"/>'+marks(620,height)+'<text class="ca-graphic-title" x="24" y="32">'+e(m.title)+'</text>'+m.ticks.map(v=>'<path class="ca-graphic-grid" d="M'+(207+scale(v))+' 56v'+(height-88)+'"/><text class="ca-graphic-axis" text-anchor="middle" x="'+(207+scale(v))+'" y="'+(height-13)+'">'+v+'</text>').join('')+m.values.map(([label,value],i)=>{const y=67+42*i;return '<text class="ca-graphic-label" x="24" y="'+(y+16)+'">'+e(label)+'</text><rect class="'+(i%2?'ca-graphic-bar ca-graphic-bar-b':'ca-graphic-bar')+'" x="207" y="'+y+'" width="'+scale(value)+'" height="21" rx="4"/><text class="ca-graphic-value" x="'+(215+scale(value))+'" y="'+(y+16)+'">'+(m.fixed?value.toFixed(m.fixed):value)+m.unit+'</text>'}).join('')+'</svg><figcaption>'+e(m.context)+'</figcaption></figure>';
 }
 const p=processes[id];if(!p)return '';
 const size=560/p.nodes.length;
 return '<figure class="ca-data ca-graphic"><svg viewBox="0 0 620 154" role="img"><title>'+e(p.title)+'</title><desc>'+e(p.nodes.map(x=>x.join(': ')).join('; '))+'.</desc><rect class="ca-graphic-paper" width="620" height="154" rx="12"/>'+marks(620,154)+'<text class="ca-graphic-title" x="24" y="31">'+e(p.title)+'</text>'+p.nodes.map(([label,detail],i)=>{const x=28+i*size;return '<rect class="ca-graphic-node" x="'+x+'" y="62" width="'+(size-15)+'" height="61" rx="10"/><text class="ca-graphic-label" x="'+(x+(size-15)/2)+'" y="84" text-anchor="middle">'+e(label)+'</text><text class="ca-graphic-detail" x="'+(x+(size-15)/2)+'" y="105" text-anchor="middle">'+e(detail)+'</text>'}).join('')+'</svg><figcaption>Original BioSins teaching diagram.</figcaption></figure>';
}
