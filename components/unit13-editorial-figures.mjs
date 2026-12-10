// Original scientific teaching figures. Schematic geometry, not molecular structures or experimental data.
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const label=(x,y,s,size=23,fill='#163849',anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-family="system-ui,sans-serif" font-size="'+size+'" fill="'+fill+'">'+esc(s)+'</text>';
const line=(x1,y1,x2,y2,stroke='#35669b',width=4,dash='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const rect=(x,y,w,h,fill,stroke='#8cb0b7',rx=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const circle=(x,y,r,fill,stroke='#8cb0b7')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const dna=(x,y,w)=>line(x,y,x+w,y)+line(x,y+24,x+w,y+24)+Array.from({length:Math.max(2,Math.floor(w/22))},(_,i)=>line(x+10+i*20,y+4,x+10+i*20,y+20,'#aac4db',2)).join('');
const cut=(x,y)=>line(x-7,y-10,x+7,y+34,'#b34438',5);
const arrow=(x1,y,x2,color='#536d7b')=>line(x1,y,x2,y,color,3)+'<path d="M'+(x2-10)+' '+(y-7)+'L'+x2+' '+y+'L'+(x2-10)+' '+(y+7)+'" fill="none" stroke="'+color+'" stroke-width="3"/>';
const mark=(x,y)=>circle(x,y,9,'#21866b','#176d57');
const panel=(x,y,w,h,title,lines)=>rect(x,y,w,h,'#fff')+label(x+w/2,y+32,title,23)+lines.map((v,i)=>label(x+w/2,y+64+i*27,v,18)).join('');
const cleavageRow=(y,name,top,bottom,a,b,result)=>label(42,y+12,name,22,'#163849','start')+label(202,y,'5′',21)+label(202,y+33,'3′',21)+label(550,y,'3′',21)+label(550,y+33,'5′',21)+Array.from(top,(base,i)=>label(250+i*50,y,27)+label(250+i*50,y+33,bottom[i],27)).join('')+line(225+a*50,y-23,225+a*50,y+6,'#b34438',4)+line(225+b*50,y+12,225+b*50,y+39,'#b34438',4)+label(360,y+62,result,18,'#176d57');
const fig=(id,title,h,body,caption)=>'<figure class="u13-diagram" data-u13-rebuild-figure="'+id+'"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 '+h+'" role="img" aria-label="'+esc(title)+'"><rect width="720" height="'+h+'" rx="16" fill="#f2f7f8"/>'+body+label(698,h-12,'BioSins.com',13,'#708893','end')+'</svg><figcaption>'+esc(caption)+' — Original BioSins schematic.</figcaption></figure>';
export const rmFigures={
 baseFlip:fig('rm-base-flip','Conceptual methyltransferase base flipping',340,
 label(360,34,'Base flipping and methyl transfer',26)+
 dna(55,115,250)+rect(126,70,105,80,'#d2e9e1','#369178',24)+label(179,96,'MTase',18)+circle(180,127,12,'#f4b563','#bc7929')+
 label(180,186,'Target base in DNA',20)+arrow(310,126,395)+
 dna(415,115,250)+rect(485,53,120,100,'#d2e9e1','#369178',24)+label(545,81,'MTase',18)+line(545,115,545,97,'#c67d29',3)+circle(545,99,12,'#f4b563','#bc7929')+label(575,103,'CH₃',17,'#a36018')+
 label(540,186,'Target rotated into pocket',20)+
 rect(80,226,560,65,'#fff')+label(360,266,'DNA base + SAM → methylated base + SAH',22),
 'Conceptual methyltransferase base-flipping model; the target nucleotide remains part of the DNA chain. SAM donates a methyl group to the base.'),
 hostHistory:fig('rm-host-history','Host-controlled phage infectivity',382,
 label(360,33,'Host-controlled modification',26)+
 panel(32,54,300,100,'Phage from host A',['A-type protective marks'])+
 panel(388,54,300,100,'Phage from host B',['B-type protective marks'])+
 line(182,155,182,178,'#536d7b',3)+line(538,155,538,178,'#536d7b',3)+
 panel(32,180,300,126,'Infect host A',['A-derived: higher survival','B-derived: restricted'])+
 panel(388,180,300,126,'Infect host B',['A-derived: restricted','B-derived: higher survival'])+
 label(360,340,'Same phage lineage; different DNA modification history',19),
 'Idealized reciprocal host-range experiment with distinct R–M specificities. Relative survival is qualitative, not measured plaque data.'),
 addiction:fig('rm-system-loss','Postsegregational killing in selected restriction modification systems',360,
 label(360,34,'Loss of an R–M system',26)+
 panel(34,55,652,88,'1. Before loss',['Restriction enzyme and methyltransferase coexist'])+
 dna(250,153,220)+mark(295,149)+mark(430,181)+
 panel(34,195,312,117,'2. Modification declines',['New sites lose protection','after replication'])+
 panel(374,195,312,117,'3. Restriction persists',['Residual restriction activity','can damage host DNA'])+
 arrow(349,252,370)+label(360,336,'Outcome depends on enzyme persistence and system regulation',18),
 'Conditional genetic addiction model: after system loss, protective modification can decline before residual restriction activity. Not universal to all systems.')
};
export const classFigures={
 positions:fig('re-cut-positions','Restriction cleavage positions relative to recognition sites',374,
 label(360,34,'Recognition site versus cleavage position',26)+
 label(32,83,'Type I',22,'#163849','start')+dna(190,67,476)+rect(220,62,84,34,'#cce9df','#29876e',5)+cut(560,67)+label(454,119,'Variable, distant',18)+
 label(32,155,'Type IIP',22,'#163849','start')+dna(190,139,476)+rect(373,134,84,34,'#cce9df','#29876e',5)+cut(415,139)+label(415,191,'Within recognition site',18)+
 label(32,227,'Type IIS',22,'#163849','start')+dna(190,211,476)+rect(320,206,84,34,'#cce9df','#29876e',5)+cut(465,211)+label(454,263,'Defined external offset',18)+
 label(32,299,'Type III',22,'#163849','start')+dna(190,283,476)+rect(250,278,84,34,'#cce9df','#29876e',5)+cut(480,283)+label(452,335,'Short defined offset',18),
 'Green blocks represent recognition regions; red marks represent cleavage positions. Distances are schematic, not to scale.'),
 typeI:fig('re-type-i','Type I DNA translocation and restriction',345,
 label(360,32,'Type I: recognition and ATP-driven DNA movement',24)+
 dna(60,94,600)+rect(290,65,140,76,'#d2e9e1','#369178',24)+label(360,93,'R₂M₂S',23)+label(360,119,'Site-bound complex',16)+
 label(360,165,'ATP hydrolysis drives DNA movement',20)+
 '<path d="M85 235H240Q278 235 278 197Q278 175 300 175Q322 175 322 197V246Q322 275 354 275Q386 275 386 246V197Q386 175 408 175Q430 175 430 197Q430 235 470 235H660" fill="none" stroke="#35669b" stroke-width="5"/>'+
 rect(320,208,100,58,'#d2e9e1','#369178',20)+label(370,244,'R–M–S',19)+cut(540,223)+label(360,310,'Stalling or interaction can trigger distant cleavage',20),
 'Conceptual Type I restriction model. DNA movement and cleavage are represented schematically; this is not a structural or kinetic measurement.'),
 typeII:fig('re-type-ii-ends','Three representative Type II cleavage geometries',364,
 label(360,32,'Strand-specific cleavage in Type II enzymes',25)+
 cleavageRow(76,'EcoRI','GAATTC','CTTAAG',1,5,'4-base 5′ overhang')+
 cleavageRow(177,'EcoRV','GATATC','CTATAG',3,3,'Blunt ends')+
 cleavageRow(278,'PstI','CTGCAG','GACGTC',5,1,'4-base 3′ overhang'),
 'Red marks indicate breaks in the displayed strands. The order of the aligned cuts, not the recognition sequence symmetry, determines the end geometry.'),
 typeIII:fig('re-type-iii','Type III recognition-site orientation',362,
 label(360,34,'Type III: orientation-dependent communication',25)+
 label(360,76,'Inverted sites (representative head-to-head arrangement)',19)+dna(65,104,590)+rect(130,89,102,55,'#cce9df','#29876e')+rect(488,89,102,55,'#cce9df','#29876e')+arrow(145,116,215,'#176d57')+line(575,116,505,116,'#176d57',3)+'<path d="M515 109L505 116L515 123" fill="none" stroke="#176d57" stroke-width="3"/>'+cut(460,104)+label(360,171,'ATP-dependent activation and site communication',19)+
 label(360,218,'Direct repeat orientation',19)+dna(65,244,590)+rect(130,229,102,55,'#cce9df','#29876e')+rect(488,229,102,55,'#cce9df','#29876e')+arrow(145,256,215,'#176d57')+arrow(503,256,573,'#176d57')+label(360,320,'Generally inefficient for canonical two-site cleavage',19),
 'Orientation comparison for representative Type III restriction enzymes. Single-site and other context-dependent cleavage are documented exceptions.'),
 typeIV:fig('re-type-iv','Modified DNA recognition by a representative Type IV system',315,
 label(360,34,'McrBC: modified-DNA restriction',25)+dna(65,114,590)+mark(150,110)+mark(535,110)+label(150,87,'RmC',22,'#176d57')+label(535,87,'RmC',22,'#176d57')+
 rect(88,152,125,53,'#d2e9e1','#369178')+label(150,184,'McrB',21)+rect(474,152,125,53,'#d2e9e1','#369178')+label(537,184,'McrB',21)+line(150,139,150,152,'#536d7b',3)+line(537,139,537,152,'#536d7b',3)+
 rect(279,159,162,60,'#f5e5d6','#bc7929')+label(360,183,'McrC',21)+label(360,204,'Nuclease',16)+cut(398,114)+label(360,263,'GTP-dependent system; variable cleavage position',19),
 'McrB recognizes suitable modified DNA and has GTPase activity; McrC contributes nuclease activity. Component positions are schematic.')
};
