// Standalone vector reconstructions of source figures. No full-question artwork.
// Coordinates for unlabeled commodity-price points are traced visually, not asserted as exact data.
const svg=(w,h,body)=>({width:w,height:h,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="100%" height="100%" fill="white"/><g font-family="Arial,sans-serif" font-size="13" fill="#17221d">${body}</g></svg>`});
const text=(x,y,t,more='')=>`<text x="${x}" y="${y}" ${more}>${t}</text>`;
const line=(x1,y1,x2,y2,more='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#26332b" ${more}/>`;
const rect=(x,y,w,h,fill='white')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#26332b"/>`;
const path=(d,color='#26332b',width=2)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
const arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),d=7;return line(x1,y1,x2,y2)+path(`M${x2-d*Math.cos(a-.5)} ${y2-d*Math.sin(a-.5)} L${x2} ${y2} L${x2-d*Math.cos(a+.5)} ${y2-d*Math.sin(a+.5)}`);};
const center=(x,y,t)=>text(x,y,t,'text-anchor="middle"');
const series=(pts,style)=>path('M'+pts.map(p=>p.join(' ')).join(' L'),style,1.8);
const figures={};
{
 const x=i=>55+i*33,y=v=>245-v*2.6;
 let b='';for(let v=0;v<=80;v+=10)b+=line(55,y(v),418,y(v),'opacity=".45"')+text(45,y(v)+4,v,'text-anchor="end"');
 for(let i=0;i<=10;i++)b+=line(x(i),245,x(i),250)+center(x(i),266,i);
 b+=line(55,37,55,245)+line(55,245,418,245)+series([[0,0],[1,20],[2,20],[4,60],[6,60],[7,70],[9,50],[10,20]].map(([i,v])=>[x(i),y(v)]),'#26332b')+center(220,290,'Time (hrs)')+text(15,145,'Speed (kmph)','transform="rotate(-90 15 145)" text-anchor="middle"');
 figures[4]=svg(440,305,b);
}
figures[6]=svg(340,270,arrow(48,230,315,230)+arrow(48,230,48,12)+path('M90 29 C87 115 90 192 273 217')+path('M120 29 C116 112 120 180 282 197')+path('M151 29 C148 101 150 165 289 176')+text(165,109,'T₁')+text(131,132,'T₂')+text(96,159,'T₃')+center(185,255,'Volume (v) (dm³)')+text(17,120,'Pressure (p) (bar)','transform="rotate(-90 17 120)" text-anchor="middle"'));
{
 let b='';const nodes=[[180,15,'Immigration','(I)'],[25,115,'Natality','(B)'],[180,115,'N',''],[335,115,'Mortality','(D)'],[180,215,'Emigration','(E)']];
 for(const [x,y,a,c] of nodes)b+=rect(x,y,100,55)+center(x+50,y+(c?23:32),a)+(c?center(x+50,y+40,c):'');
 b+=arrow(230,70,230,110)+text(214,93,'+')+arrow(125,142,175,142)+text(146,134,'+')+arrow(280,142,330,142)+text(300,134,'−')+arrow(230,170,230,210)+text(242,191,'−');
 figures[9]=svg(460,285,b);
}
{
 const x=i=>60+i*48,y=v=>238-v*2.85;let b='';
 for(let v=0;v<=70;v+=10)b+=line(60,y(v),310,y(v),'opacity=".5"')+text(49,y(v)+4,v,'text-anchor="end"');
 for(let i=0;i<6;i++)b+=center(x(i),260,2020+i);
 const sets=[[12,10,13,14,13,17],[22,24,23,27,29,27],[33,26,40,34,30,33],[48,38,70,50,41,44],[69,58,60,61,37,47]];
 const marks=['◆','●','■','×','▲'];for(let j=0;j<5;j++){const pts=sets[j].map((v,i)=>[x(i),y(v)]);b+=series(pts,'#303b35');for(const [px,py] of pts)b+=center(px,py+4,marks[j]);b+=line(340,54+j*27,370,54+j*27)+center(355,58+j*27,marks[j])+text(383,58+j*27,'ABCDE'[j]);}
 b+=line(60,38,60,238)+line(60,238,310,238)+center(182,284,'Year')+text(16,145,'Price (Rs.)','transform="rotate(-90 16 145)" text-anchor="middle"')+text(333,26,'Commodities');
 figures[14]=svg(440,300,b);
}
{
 const a=[41,42,60,45,65,63],b=[45,40,60,65,80,84], y=v=>235-2*v;let body='';
 for(let v=0;v<=100;v+=20)body+=line(48,y(v),470,y(v),'opacity=".22"')+text(40,y(v)+4,v,'text-anchor="end"');
 for(let i=0;i<6;i++){const x=65+i*67;body+=rect(x,y(a[i]),20,235-y(a[i]),'#c6a45d')+rect(x+23,y(b[i]),20,235-y(b[i]),'#285893')+center(x+10,y(a[i])-5,a[i])+center(x+33,y(b[i])-5,b[i])+center(x+21,253,2020+i);}
 body+=line(48,35,48,235)+line(48,235,470,235)+rect(155,10,12,12,'#c6a45d')+text(171,21,'State A')+rect(247,10,12,12,'#285893')+text(263,21,'State B')+center(255,275,'Population of two states')+center(255,292,'(All values in multiples of 10 lakhs)');
 figures[16]=svg(490,306,body);
}
{
 let b=line(55,20,55,230)+line(55,230,375,230)+text(14,120,'v₀')+center(215,270,'[Aspartate] (mM)');
 for(let i=0;i<=40;i+=10)b+=line(55+i*8,230,55+i*8,235)+center(55+i*8,249,i);
 b+=path('M55 230 C85 205 90 130 125 85 S230 28 375 25','#9b442d',2.5)+path('M55 230 C95 218 109 150 151 100 S239 43 375 43','#694061',2.5)+path('M55 230 C110 225 130 190 170 125 S260 26 375 25','#42633a',2.5)+text(83,55,'a')+line(89,60,112,100)+text(300,95,'b')+line(290,90,290,43)+text(179,177,'c')+line(177,163,158,139);
 figures[81]=svg(400,285,b);
}
{
 const heavy='#2361a3', light='#e3eaf0';
 const arm=(x,y,side)=>path(`M${x} ${y} l${side*39} -60`,heavy,10)+path(`M${x+side*15} ${y+5} l${side*39} -60`,'#8297ac',8);
 const bond=(x,y)=>line(x-5,y,x+5,y,'stroke-dasharray="2 1"');
 let b=center(125,23,'IgG')+arm(120,100,-1)+arm(135,100,1)+path('M120 96 L120 164',heavy,10)+path('M135 96 L135 164',heavy,10)+bond(128,103)+bond(128,110)+text(136,48,'Disulfide bonds')+line(150,53,129,101)+text(192,78,'L chain')+text(44,149,'H chain')+line(88,146,114,146);
 b+=arrow(148,141,258,141)+center(204,133,'a')+arrow(128,173,128,220)+text(139,203,'b');
 b+=arm(318,150,-1)+arm(333,150,1)+bond(326,148)+bond(326,155)+center(326,90,'F(ab′)₂')+center(326,175,'+ Fc fragments')+center(326,197,'I');
 b+=arm(106,305,-1)+arm(151,305,1)+center(78,244,'Fab')+center(175,244,'Fab')+path('M120 328 L120 392',heavy,10)+path('M135 328 L135 392',heavy,10)+bond(128,333)+text(145,365,'Fc')+center(128,416,'II');
 figures[99]=svg(425,432,b);
}
{
 let b='';for(let i=0;i<4;i++)b+=rect(16+i*130,55,130,18);
 b+=center(81,96,'a')+center(211,43,'Transcription factor')+center(341,96,'c')+center(471,43,'GFP');
 figures[103]=svg(552,115,b);
}
{
 let b=line(15,65,535,65)+rect(60,56,45,18)+rect(230,56,45,18)+rect(350,56,6,18)+rect(356,56,45,18)+path('M464 65 V30 H505')+arrow(475,30,505,30)+text(478,25,'a')+center(83,46,'f')+center(253,46,'e')+center(351,46,'c')+center(380,46,'b')+center(463,86,'+1')+arrow(279,90,347,90)+arrow(347,90,279,90)+center(313,108,'d');
 figures[128]=svg(550,125,b);
}
figures[141]=svg(400,115,rect(35,45,120,17,'#000')+text(17,43,'5′')+text(17,77,'3′')+text(157,43,'3′')+text(157,77,'5′')+center(192,66,'+')+rect(245,45,53,18,'#d5d5d5')+rect(298,45,30,54,'#d5d5d5')+text(219,43,'OH')+text(335,43,'OH')+text(269,104,'OH')+text(335,104,'P'));
const products=[['lower','OH','P','P','OH'],['upper','OH','P','P','OH'],['upper','P','OH','OH','P'],['lower','P','OH','OH','P']];
export const optionFigures141=products.map(([side,leftTop,leftBottom,rightTop,rightBottom])=>{
 let b=rect(95,29,32,27,'#ccc')+rect(127,29,150,27,'#000')+rect(277,29,32,27,'#ccc')+rect(23,side==='upper'?29:43,72,13,'#ddd')+rect(309,43,72,13,'#ddd');
 b+=text(side==='upper'?13:75,24,leftTop)+text(side==='upper'?75:13,72,leftBottom)+text(312,24,rightTop)+text(384,72,rightBottom);
 return svg(420,84,b);
});
export const nativeFigures=Object.freeze(figures);
