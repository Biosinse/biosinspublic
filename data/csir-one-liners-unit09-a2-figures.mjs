// Original flat A2 schematics; fixed neutral background, large labels and 15 subtle watermarks.
const ink='#243944', teal='#63998e', blue='#598dac', gold='#bf8f52', purple='#8e79ac';
const T=(x,y,s,size=28,anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+ink+'" font-size="'+size+'" text-anchor="'+anchor+'">'+s+'</text>';
const L=(x1,y1,x2,y2,c=ink)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="3" stroke-linecap="round"/>';
const P=(d,c=ink)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const C=(x,y,r,c,stroke=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="2"/>';
const R=(x,y,w,h,c,rx=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'" stroke="'+ink+'" stroke-width="1.5"/>';
const E=(x,y,rx,ry,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+ink+'" stroke-width="2"/>';
const A=(x,y,X,Y,c=ink)=>{const a=Math.atan2(Y-y,X-x),d=12;return L(x,y,X,Y,c)+P('M'+(X-d*Math.cos(a-.5))+' '+(Y-d*Math.sin(a-.5))+' L'+X+' '+Y+' L'+(X-d*Math.cos(a+.5))+' '+(Y-d*Math.sin(a+.5)),c)};
const F=(id,title,caption,body,h)=>({id,caption,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 '+h+'" width="640" height="'+h+'" role="img" aria-labelledby="'+id+'-title" font-family="system-ui,sans-serif"><title id="'+id+'-title">'+title+'</title><rect width="640" height="'+h+'" rx="12" fill="#f7faf9"/><g opacity=".10" fill="#344e57" font-size="12" aria-hidden="true">'+Array.from({length:15},(_,i)=>'<text x="'+(24+i%5*122)+'" y="'+(35+Math.floor(i/5)*(h-70)/2)+'">BioSins.com</text>').join('')+'</g>'+body+'</svg>'});

const title=(s,y=35)=>T(320,y,s,30);
const dots=(xs,y,colors)=>xs.map((x,i)=>C(x,y,10,colors[i])).join('');
const domains=F('a2-domains','Three-domain and two-domain evolutionary trees','Rooted, simplified models of nuclear-lineage ancestry. The two-domain model places the eukaryotic nuclear lineage within archaeal diversity. The bacterial contribution to eukaryotes through mitochondrial endosymbiosis is not represented. Branch lengths are not time or genetic distance.',
title('Three-domain model')+
T(100,94,'Bacteria',28)+T(320,94,'Archaea',28)+T(530,94,'Eukaryotes',28)+
dots([100,320,530],115,[teal,gold,purple])+
P('M315 260 V230 H100 V125 M315 230 H425 V185 H320 V125 M425 185 H530 V125')+
C(315,260,5,ink)+T(315,298,'Root',26)+L(24,321,616,321,'#aebfc4')+
title('Two-domain model',360)+T(90,414,'Bacteria',27)+T(250,397,'Archaea',26)+T(250,426,'lineage 1',26)+T(410,397,'Archaea',26)+T(410,426,'lineage 2',26)+T(555,414,'Eukaryotes',26)+
dots([90,250,410,555],451,[teal,gold,gold,purple])+
P('M315 586 V558 H90 V461 M315 558 H365 V523 H250 V461 M365 523 H482 V492 H410 V461 M482 492 H555 V461')+
C(315,586,5,ink)+T(315,622,'Root',26)+T(320,660,'Eukaryotes within archaeal diversity',27),685);
const stem=F('a2-stem','From FECA to LECA','FECA is shown as the start of the archaeal-derived eukaryotic stem, not a fully formed modern eukaryote. LECA already had mitochondria. A bacterial partner was acquired on the stem; the location of the arrow is schematic and does not resolve the order of mitochondrial acquisition, nuclear origin or other innovations.',
title('Eukaryotic stem lineage')+T(320,80,'Ancestral split',27)+C(320,105,7,gold)+
P('M320 105 V128 H104 V445 M320 128 H435 V175')+C(435,175,11,purple)+T(435,158,'FECA',27)+
L(435,186,435,355,purple)+R(183,221,187,85,'#e2e9ee')+T(276,254,'Mitochondrial',26)+T(276,284,'acquisition',26)+A(370,263,424,263,purple)+
C(435,366,11,purple)+T(409,373,'LECA',27,'end')+
P('M435 377 V412 H350 V445 M435 412 V445 M435 412 H520 V445')+
dots([104,350,435,520],455,[gold,purple,purple,purple])+
T(104,497,'Archaeal',27)+T(104,529,'sister lineage',26)+T(435,497,'Living eukaryotes',27)+
T(320,583,'Order of other innovations',27)+T(320,615,'remains unresolved',27),642);
const transfer=F('a2-gene-transfer','Endosymbiotic gene transfer and protein import','In an integrated eukaryotic cell, some ancestral mitochondrial genes have become nuclear genes. Their protein products are synthesized in the cytosol and targeted back to mitochondria; the mitochondrion retains a reduced genome. The drawing does not establish whether a nucleus existed before mitochondrial acquisition.',
title('Integrated eukaryotic cell')+E(320,262,280,191,'#e9f2f3')+
C(158,238,69,'#e6ddef')+T(158,236,'Nuclear',27)+T(158,268,'genome',27)+
E(478,238,80,58,'#ead8b6')+E(478,238,69,47,'#f8edda')+P('M444 238 Q460 214 478 238 T512 238',gold)+
T(320,131,'Gene transfer',28)+A(434,193,213,193,purple)+
A(219,282,300,317,blue)+T(320,378,'Cytosolic protein',27)+C(320,320,12,teal)+
A(332,320,435,275,teal)+T(477,329,'Protein import',26)+
T(320,490,'Mitochondrion retains a reduced genome',26),515);
const donor=(x,y,i,scale=1)=> {
 const q=n=>n*scale;
 if(i===0)return E(x,y,q(35),q(23),'#9bc6a6')+P('M'+(x-q(17))+' '+(y-q(5))+' H'+(x+q(17))+' M'+(x-q(17))+' '+(y+q(5))+' H'+(x+q(17)),teal);
 return C(x,y,q(36),'#e4eef1')+C(x-q(12),y-q(13),q(9),purple)+(i===2?E(x+q(11),y+q(9),q(18),q(16),'#e5d8ef'):'')+E(x+q(11),y+q(9),q(12),q(8),'#9bc6a6');
};
const orders=F('a2-plastid-orders','Primary, secondary and tertiary endosymbiosis','Each row shows the type of donor at incorporation, before subsequent organelle reduction. Primary: cyanobacterium; secondary: eukaryotic alga with a primary plastid; tertiary: eukaryotic alga with a secondary plastid. A retained nucleus or any particular final envelope count is not implied.',
title('Host + donor → incorporation')+
[['Primary','Cyanobacterium'],['Secondary','Alga with primary plastid'],['Tertiary','Alga with secondary plastid']].map(([label,name],i)=>{
 const y=55+i*190,cy=y+98;
 return T(26,y+31,label,28,'start')+C(108,cy,42,'#e4eef1')+C(94,cy-13,12,purple)+T(191,cy+10,'+',30)+donor(292,cy,i)+A(342,cy,444,cy)+C(524,cy,60,'#e4eef1')+C(495,cy-25,12,purple)+donor(541,cy+13,i,.69)+T(320,y+171,name,27)+(i<2?L(20,y+186,620,y+186,'#aebfc4'):'');
}).join(''),631);
const photosystems=F('a2-photosystems','Reaction-centre diversity and coupling','Type I and Type II anoxygenic reaction centres are evolutionarily related to PSI and PSII, respectively. In oxygenic photosynthesis, water oxidation at PSII releases oxygen and supplies electrons; these pass through carriers to PSI and ultimately ferredoxin. Light drives both photosystems. Modern anoxygenic examples are not asserted to be direct ancestors of cyanobacteria.',
title('Anoxygenic examples')+
R(27,63,275,130,'#dcebe3')+R(338,63,275,130,'#e7dfee')+
T(164,101,'Type I centre',28)+T(164,140,'Green sulfur',26)+T(164,169,'bacteria',26)+T(476,101,'Type II centre',28)+T(476,140,'Purple',26)+T(476,169,'bacteria',26)+
L(24,212,616,212,'#aebfc4')+title('Oxygenic photosynthesis',253)+
T(213,293,'Light',26)+T(465,293,'Light',26)+A(213,302,213,337,gold)+A(465,302,465,337,gold)+
R(20,340,111,84,'#e2eef5')+T(75,370,'H₂O',27)+T(75,404,'O₂',27)+
R(160,340,110,84,'#e7dfee')+T(215,373,'PSII',29)+T(215,405,'Type II',26)+
R(410,340,110,84,'#dcebe3')+T(465,373,'PSI',29)+T(465,405,'Type I',26)+
A(132,382,158,382)+A(272,382,408,382)+T(340,368,'Carriers',26)+A(522,382,574,382)+T(595,391,'Fd',27)+
T(76,464,'Water',26)+T(76,495,'oxidation',26)+T(320,535,'Electron flow →',27)+T(320,577,'Fd = ferredoxin',26),602);
export const a2Figures={'a2-domains':domains,'a2-stem':stem,'a2-gene-transfer':transfer,'a2-plastid-orders':orders,'a2-photosystems':photosystems};
