"""Render the remaining Unit 09 plates from hand-authored, labeled scientific schematics."""
import importlib.util
import math
from pathlib import Path
P=Path(__file__).with_name('csir-unit09-a.py')
S=importlib.util.spec_from_file_location('plates',P); p=importlib.util.module_from_spec(S); S.loader.exec_module(p)
T=p.TEAL; B=p.BLUE; A=p.GOLD; R=p.RED; I=p.INK
TA='#92c2aa'; BA='#b1d6e3'; AA='#eed8a8'; RA='#e8afb4'; ST='#f2f6ef'
def shape(pts,color,outline=I,width=4):
    p.d.polygon(pts,fill=color)
    p.path(pts+[pts[0]],outline,width)
def ell(x,y,rx,ry,fill,stroke=I,width=4):
    p.d.ellipse((x-rx,y-ry,x+rx,y+ry),fill=fill,outline=stroke,width=width)
def box(x,y,w,h,fill,outline=I,r=14):
    p.d.rounded_rectangle((x,y,x+w,y+h),radius=r,fill=fill,outline=outline,width=3)
def small(x,y,s,c=I):p.tx(x,y,s,24,c,True)
def call(x,y,ax,ay,s,c=I):
    p.line((x+4,y+31),(ax,ay),c,3);ell(ax,ay,4,4,c,c,1);small(x,y,s,c)
def frame(title,sub,panels=3):
    p.plate(title,sub)
    w=(1590-22*(panels-1))//panels
    xs=[108+(w+22)*i for i in range(panels)]
    for x in xs:p.panel(x,335,w,512)
    return xs,w
def heading(x,s,color=T):p.tag(x+25,369,s,color)
def caption(x,s,t=''):
    small(x+25,749,s)
    if t:p.tx(x+25,791,t,21)
def line(points,c=I,w=5):p.path(points,c,w)
def arrow(a,b,c=T,w=5):p.arr(a,b,c,w)
def end(slug,summary):
    p.foot(summary);p.save(slug)
def crest(x,y,r=64,c=TA):
    ell(x,y,r,r,c)
    ell(x,y,r-12,r-12,None,'#f5f9f1',3)
def polar(x,y,a,r):return x+math.cos(a)*r,y+math.sin(a)*r
def polygon(x,y,r,n,offset=0):return [polar(x,y,math.tau*i/n+offset,r) for i in range(n)]
def tree(x,y,tips,dy=68,dx=310,depth=68):
    for i,(label,color) in enumerate(tips):
        yy=y+i*dy
        xx=x+min(i,len(tips)-2)*depth
        if i<len(tips)-1: line([(xx,yy+dy//2),(xx,yy),(x+dx,yy)],color,5)
        else:line([(xx,yy-dy//2),(xx,yy),(x+dx,yy)],color,5)
        if i+1<len(tips)-1: line([(xx,yy+dy//2),(xx+depth,yy+dy//2),(xx+depth,yy+dy+dy//2)],I,5)
        p.orb(x+dx,yy,10,color)
        small(x+dx+24,yy-13,label,color)
def sprig(x,y,scale=1,color=T):
    s=scale
    line([(x,y+76*s),(x,y-90*s)],color,6)
    for a in [-61,-15,33,61]:
        for sign in (-1,1):
            end=(x+sign*(47 if a%2 else 35)*s,y+(a-21)*s)
            ell(*end,22*s,12*s,TA,color,2)
            line([(x,y+a*s),end],color,3)
def bristles(x,y,rx,ry,n=24,c=B):
    for i in range(n):
        a=math.tau*i/n
        u=x+rx*math.cos(a);v=y+ry*math.sin(a)
        p.line((u,v),(u+math.cos(a)*16,v+math.sin(a)*16),c,3)
def capsule(x,y,w,h,fill=TA,r=45):box(x-w//2,y-h//2,w,h,fill,r=r)
def group(x,y,n=6,c=B):
    for i in range(n):
        a=i*math.tau/n
        p.orb(x+int(46*math.cos(a)),y+int(42*math.sin(a)),19,c)
def mold(x,y,c=T):
    for sign in (-1,1):
        for j in range(1,5):
            line([(x,y+78),(x+sign*j*22,y+17),(x+sign*j*30,y-48+j*3)],c,5)
            line([(x+sign*j*22,y+17),(x+sign*j*30+sign*22,y-12)],c,3)
def twig(x,y,c=T): 
    line([(x,y+94),(x,y-60)],c,7)
    for j in range(4):
        for k in (-1,1):line([(x,y+54-39*j),(x+k*(88-j*15),y+20-36*j)],c,5)
def simple_blossom(x,y,s=1):
    for i in range(5):
        xx,yy=polar(x,y,math.tau*i/5,51*s)
        ell(xx,yy,35*s,33*s,RA,R,3)
    p.orb(x,y,int(26*s),A)
def fish_icon(x,y,c=B,fins=1):
    ell(x,y,89,36,BA,c,4)
    shape([(x-72,y),(x-126,y-39),(x-125,y+39)],BA,c)
    if fins:
        shape([(x-26,y-30),(x-3,y-63),(x+24,y-31)],BA,c)
        shape([(x+23,y+8),(x-18,y+58),(x-9,y+10)],TA,c)
    ell(x+50,y-10,6,6,I,I)
    line([(x+42,y-21),(x+32,y),(x+39,y+22)],c,3)

xs,w=frame('Which evidence defines a species?','Four criteria, with different strengths and limits.',4)
for i,(x,(h,a,b)) in enumerate(zip(xs,[('Biological','Reproductive isolation','Can populations interbreed?'),('Morphological','Diagnostic form','Which traits separate them?'),('Phylogenetic','Distinct ancestry','Which clade is supported?'),('Ecological','Distinct niche','Which resource or habitat?')])):
    heading(x,h,[B,T,A,R][i]);cx=x+w//2
    if i==0:
        group(cx-65,568,4,B);group(cx+65,568,4,T);p.line((cx,512),(cx,626),R,7)
    elif i==1:
        ell(cx-58,568,44,65,TA,T);shape([(cx+66,502),(cx+104,576),(cx+60,631),(cx+19,573)],AA,A)
    elif i==2:
        line([(cx-104,598),(cx-36,598),(cx-36,521),(cx+95,521)],A,6);line([(cx-36,598),(cx+95,598)],A,6);p.orb(cx+95,521,14,T);p.orb(cx+95,598,14,T)
    else:
        line([(cx-119,625),(cx-70,553),(cx-13,625),(cx+55,504),(cx+118,625)],R,6);ell(cx-53,580,14,14,A,A);ell(cx+65,541,14,14,B,B)
    caption(x,a,b)
end('species-concepts','A fossil can offer morphological evidence without directly revealing reproductive isolation.')

xs,w=frame('Read the node, not the tip order','Rotating branches does not change their ancestry.',2)
x=xs[0];heading(x,'A rooted tree');tree(x+64,505,[('Outgroup',A),('Species A',B),('Species B',T),('Species C',T)],70,353)
call(x+43,745,x+64,544,'Rootward branch')
x=xs[1];heading(x,'Sisters and a clade');box(x+392,510,300,231,'#e4efe4','#a3c4b1',25)
line([(x+66,613),(x+260,613),(x+260,558),(x+505,558)],T,7)
line([(x+260,613),(x+260,679),(x+505,679)],T,7)
p.orb(x+260,613,12,T);small(x+529,547,'Species B',T);small(x+529,668,'Species C',T)
small(x+398,752,'Clade includes both tips',T);call(x+53,760,x+260,613,'Shared ancestor',B)
end('clades-and-tree-reading','Sister groups share the most recent immediate branching node in the depicted tree.')

xs,w=frame('A name is anchored to a type','The type fixes application of a name, rather than defining every member’s appearance.')
for i,(x,(h,a,b)) in enumerate(zip(xs,[('Binomial','Genus + epithet','Two parts of one species name'),('Type specimen','Reference specimen','Not an average of the species'),('Applicable code','Rule and priority','Code differs among domains')])):
    heading(x,h,[T,B,A][i]); cx=x+w//2
    if i==0:
        box(cx-166,500,332,133,'#f7efe0',A,10);small(cx-124,544,'Homo sapiens');p.line((cx-123,584),(cx+22,584),T,3)
    elif i==1:
        box(cx-114,480,228,201,'#e1e9da',T,10);sprig(cx,578,.9);box(cx+37,623,63,39,AA,A,4)
    else:
        for j,s in enumerate(('ICZN','ICN','ICNP')):box(cx-138+j*16,473+j*62,234,53,[BA,TA,AA][j]);small(cx-112+j*16,485+j*62,s)
    caption(x,a,b)
end('names-and-types','Naming and deciding which populations belong to a species are different tasks.')

xs,w=frame('Similarity versus shared ancestry','A data matrix is useful only after the question being tested is clear.',2)
x=xs[0];heading(x,'Character matrix')
for i,v in enumerate(('Taxon','C1','C2','C3')):small(x+63+i*150,486,v)
for j,row in enumerate([('A','0','1','0'),('B','1','1','1'),('C','1','0','1')]):
    for i,v in enumerate(row):
        box(x+54+i*150,535+j*72,117,54,(BA if v=='1' else ST),'#b9cbcb',8);small(x+69+i*150,549+j*72,v)
caption(x,'Score a defined state','Treat missing data and correlated traits explicitly.')
x=xs[1];heading(x,'Cladistic interpretation')
tree(x+70,516,[('Outgroup A',A),('Taxon B',T),('Taxon C',T)],78,358)
call(x+74,761,x+180,629,'Shared derived state',B)
end('taxonomy-methods','Overall similarity can cluster taxa; a mapped shared derived state tests an ancestry hypothesis.')

xs,w=frame('Integrative taxonomy','Independent evidence streams can support, complicate or contradict one another.',2)
x=xs[0];heading(x,'Evidence streams')
for j,(h,c,fill) in enumerate([('Morphology',B,BA),('Independent genetic loci',T,TA),('Ecology and distribution',A,AA)]):
    box(x+45,475+104*j,365,63,fill,c,12);small(x+64,492+104*j,h,c)
    arrow((x+430,505+104*j),(x+644,609),c)
x=xs[1];heading(x,'Inference',B)
box(x+101,511,580,168,BA,B,22);p.tx(x+130,554,'Identify an unknown specimen',29,I,True);small(x+130,615,'OR test a species boundary')
caption(x,'Different questions','A one-marker cutoff is not a universal species definition.')
end('integrative-taxonomy','Evidence from a gene tree is relevant, but its history need not be the entire species history.')

xs,w=frame('Bacterial and archaeal envelopes','These are representative membrane patterns; several kinds of coverings exist.',2)
for i,x in enumerate(xs):
    heading(x,('Bacterial pattern','Archaeal pattern')[i],[B,T][i])
    c=[B,T][i]
    for side,yy in enumerate((552,685)):
        for j in range(10):
            xx=x+79+j*65
            p.orb(xx,yy,13,c)
            if i:
                line([(xx,yy+16*(1-2*side)),(xx+13,yy+29*(1-2*side)),(xx-5,yy+40*(1-2*side)),(xx+13,yy+52*(1-2*side))],c,4)
            else:
                for du in (-7,7):line([(xx+du,yy+8*(1-2*side)),(xx+du+6,yy+49*(1-2*side))],c,4)
    call(x+54,467,x+198,549,('Polar heads','Polar heads')[i],c)
    caption(x,('Ester-linked fatty acid tails','Ether-linked isoprenoid tails')[i],('Many also have peptidoglycan.','Bacterial peptidoglycan is absent.')[i])
end('bacteria-and-archaea','Lipid linkage, tail chemistry and wall polymers are separate traits.')

xs,w=frame('Read energy and carbon separately','A two-by-two matrix keeps nutritional classifications independent.',1)
x=xs[0];heading(x,'Metabolic mode matrix')
for j,(h,c) in enumerate([('Light energy',B),('Chemical energy',A)]):
    small(x+64,548+j*125,h,c)
for i,h in enumerate(['Inorganic carbon','Organic carbon']):small(x+450+i*540,477,h)
for j,row in enumerate([('Photoautotroph','Photoheterotroph'),('Chemoautotroph','Chemoheterotroph')]):
 for i,h in enumerate(row):
    xx=x+432+i*535;yy=526+j*125;box(xx,yy,487,93,[[BA,TA],[AA,RA]][j][i]);small(xx+28,yy+30,h)
end('microbial-metabolism','The terms photo and chemo describe energy, while auto and hetero describe the source of biomass carbon.')

xs,w=frame('Virus structure: a conceptual cutaway','Two generic particles, without named pathogens.',2)
for i,x in enumerate(xs):
    heading(x,('Capsid without envelope','Capsid with outer envelope')[i],[B,T][i]); cx=x+365;cy=609
    if i:
        ell(cx,cy,145,117,TA,T,7);ell(cx,cy,129,101,ST,T,5)
    shape(polygon(cx,cy,83,6,math.pi/6),BA,B,6)
    line([(cx-42,cy-11),(cx-13,cy-36),(cx+21,cy+22),(cx+49,cy-15)],R,7)
    call(x+39,461,cx-29,cy-11,'Genome',R);call(x+555,482,cx+67,cy-53,'Capsid',B)
    if i:call(x+556,720,cx+132,cy+39,'Envelope',T)
    caption(x,('Protein enclosure','Optional lipid outer layer')[i])
end('virus-architecture','DNA versus RNA and segmentation are distinct descriptions; particle architecture is another level.')

xs,w=frame('Viral effects in aquatic food webs','A conceptual recycling pathway, not a replication procedure.',1)
x=xs[0];heading(x,'Ecological pathways')
for xx,yy,h,c,fill in [(256,542,'Microbial biomass',B,BA),(712,542,'Grazers',T,TA),(712,691,'Dissolved material',A,AA),(1190,691,'Recycling',R,RA)]:
    box(xx,yy,360,72,fill,c,20);small(xx+26,yy+24,h,c)
arrow((626,579),(702,579),T);arrow((551,625),(703,711),A);arrow((1085,726),(1180,726),R)
small(238,724,'Viral turnover',A)
end('viral-ecology','Some cellular material enters dissolved pools instead of passing directly to large consumers.')

xs,w=frame('Four contexts for microbial activity','An ecological or industrial role belongs to a process, not to every member of a group.',4)
for j,(x,(h,a,b)) in enumerate(zip(xs,[('Food','Fermentation','Texture, acidity, flavor'),('Industry','Bioproducts','Organic acids or enzymes'),('Environment','Waste treatment','Community nutrient cycling'),('Health','Host association','Benefit, colonization or injury')])):
    cx=x+w//2; heading(x,h,[B,T,A,R][j])
    if j==0:
        box(cx-71,510,142,159,AA,A,20);box(cx-81,477,162,42,BA,B,7)
        for q in range(5):p.orb(cx-41+(q%3)*40,552+q*18,9,T)
    elif j==1:
        box(cx-67,497,134,168,BA,B,45);line([(cx,476),(cx,620),(cx-47,620)],T,7)
    elif j==2:
        ell(cx,620,102,60,BA,B);group(cx,565,6,T)
    else:
        for q in range(5):ell(cx-90+q*46,638-(q%2)*12,28,28,RA,R)
        group(cx,556,5,B)
    caption(x,a,b)
end('microbial-roles','Presence is not causation, and an association can have different consequences in different contexts.')

xs,w=frame('Protists are not one clade','Traditionally grouped examples appear in different lineages of eukaryotes.',1)
x=xs[0];heading(x,'Selected lineages, not a complete tree')
for j,(label,col) in enumerate([('Archaeplastida: green and red algae',T),('Stramenopiles: diatoms and water molds',A),('Alveolates: ciliates and dinoflagellates',B),('Amoebozoa: several amoebae and slime molds',R)]):
    yy=489+j*80
    line([(x+205,609),(x+370,yy),(x+570,yy)],col,6)
    small(x+605,yy-12,label,col)
small(x+65,645,'Eukaryotes')
end('protist-tree','These examples show distinct groups; the schematic does not resolve deep eukaryotic branching order.')

xs,w=frame('Algal pigments and plastid histories','Representative examples, not a key based on visual color alone.')
for i,(x,(h,a,b,col,fill)) in enumerate(zip(xs,[('Green algae','Chlorophylls a and b','Green lineage',T,TA),('Red algae','Phycobiliproteins','Typical red algal plastid',R,RA),('Stramenopiles','Fucoxanthin common','Red-related plastids in many',A,AA)])):
    heading(x,h,col);cx=x+w//2
    if i==2:
        shape([(cx-96,571),(cx-60,493),(cx+67,493),(cx+97,571),(cx+67,650),(cx-60,650)],fill,col,6)
        for j in range(8):p.line((cx-65+j*18,518),(cx-64+j*18,624),col,3)
    else:
        ell(cx,570,105,77,fill,col,6)
        for j in range(5): ell(cx-67+j*34,580-(j%2)*30,15,21,ST,col,3)
    caption(x,a,b)
end('algal-diversity','A plastid’s lineage and the host cell’s lineage can be different.')

xs,w=frame('How representative protists move','These structures are diagnostic in context, not universal ancestry markers.')
for i,(x,(h,a,b,c)) in enumerate(zip(xs,[('Amoeboid form','Pseudopodia','Temporary projections',T),('Flagellated form','Flagellum','One long projection shown',B),('Ciliate form','Rows of cilia','Short coordinated projections',A)])):
    heading(x,h,c);cx=x+w//2
    if i==0:shape([(cx-95,560),(cx-123,498),(cx-62,530),(cx-21,489),(cx+17,532),(cx+96,511),(cx+60,581),(cx+99,637),(cx+28,624),(cx-28,652),(cx-44,611),(cx-95,610)],TA,T,5)
    else:
        ell(cx,574,88,62,BA if i==1 else AA,c,5)
        if i==1:line([(cx+83,574),(cx+128,548),(cx+166,563),(cx+202,540)],c,6)
        else:bristles(cx,574,88,62,34,c)
    ell(cx-13,572,23,19,ST,c,4)
    caption(x,a,b)
end('protist-locomotion','Use multiple characters or phylogeny before claiming that similarly moving organisms share close ancestry.')

xs,w=frame('Not all molds are fungi','Three different organizations can look superficially alike.')
for i,(x,(h,a,b,c)) in enumerate(zip(xs,[('Plasmodial slime mold','One multinucleate mass','Nuclei share continuous cytoplasm',A),('Cellular slime mold','An aggregate of cells','Individual boundaries persist',T),('Water mold','Filamentous stramenopile','Not a true fungus',B)])):
    heading(x,h,c);cx=x+w//2
    if i==0:
        ell(cx,576,128,54,AA,A,5)
        for j in range(8):ell(cx-94+j*26,577-(j%2)*19,8,8,A,A)
    elif i==1:
        for j in range(11):p.orb(cx-74+j%5*36,542+j//5*39,18,T)
    else:mold(cx,567,B)
    caption(x,a,b)
end('slime-and-water-molds','A plasmodium shares cytoplasm; a cellular aggregation retains the boundaries between cells.')

xs,w=frame('Protists and aquatic energy flow','Arrows show transfer of organic material, not simply which organism is bigger.',1)
x=xs[0];heading(x,'Food web and recycling')
for xx,yy,h,c,fill in [(183,506,'Photosynthetic producers',T,TA),(666,506,'Microbial grazers',B,BA),(1152,506,'Larger consumers',A,AA),(666,698,'Recycled nutrients',R,RA)]:
    box(xx,yy,421,74,fill,c,16);small(xx+23,yy+23,h,c)
arrow((616,543),(653,543),T);arrow((1096,543),(1137,543),B)
arrow((935,590),(935,690),R);arrow((664,730),(426,587),R)
small(228,655,'Nutrients support production',R)
end('protist-food-webs','Photosynthetic and heterotrophic protists can occupy different positions in the same aquatic food web.')

xs,w=frame('How fungi are organized','The absorptive network is distinct from any short-lived reproductive structure.')
for i,(x,(h,a,b)) in enumerate(zip(xs,[('Hypha','Filament with a growing tip','Septa may retain pores'),('Mycelium','A spread of branching hyphae','One network occupies substrate'),('Absorption','Digestion outside the cell','Small solutes are absorbed')])):
    heading(x,h);cx=x+w//2
    if i==0:
        capsule(cx,573,319,73,TA,34)
        for j in range(4):line([(cx-108+j*67,540),(cx-108+j*67,566)],T,4);line([(cx-108+j*67,583),(cx-108+j*67,606)],T,4)
    elif i==1:mold(cx,576,T)
    else:
        capsule(cx,631,270,69,TA)
        for j in range(4):p.orb(cx-70+j*47,521,11,A);arrow((cx-70+j*47,544),(cx-70+j*47,588),T,3)
    caption(x,a,b)
end('fungal-organization','A spore-bearing fruiting structure is not the entire fungus.')

xs,w=frame('Chytrids: two contrasting stages','A representative zoospore and an attached feeding stage.',2)
x=xs[0];heading(x,'Motile zoospore',B)
ell(x+361,575,91,69,BA,B,6);ell(x+353,561,34,30,ST,B,4)
line([(x+443,575),(x+485,560),(x+532,581),(x+585,559),(x+634,577)],B,7)
call(x+483,480,x+535,579,'Posterior flagellum',B);caption(x,'Motile cell','The flagellum supports dispersal.')
x=xs[1];heading(x,'Attached stage',T)
ell(x+376,520,102,79,TA,T,6);mold(x+376,633,T)
p.line((x+165,715),(x+601,715),A,7)
call(x+528,613,x+445,640,'Rhizoids',T);caption(x,'Attachment and feeding','Stages can look strikingly different.')
end('chytrid-zoospores','A single motile stage does not establish that all zoosporic fungi belong to one modern clade.')

xs,w=frame('Former zygomycetes and arbuscules','A historical category and a root exchange structure answer different questions.',2)
x=xs[0];heading(x,'The historical grouping',A)
for j,(h,fill,col) in enumerate([('Former Zygomycota',AA,A),('Mucor-related lineages',TA,T),('Zoopag-related lineages',BA,B)]):
    box(x+65+j*33,480+95*j,470,62,fill,col);small(x+84+j*33,500+95*j,h,col)
caption(x,'Use tree-based groups','Do not treat the old category as one natural clade.')
x=xs[1];heading(x,'An arbuscule in root cortex',T)
box(x+102,478,521,215,'#ddede0',T,34);box(x+118,493,490,185,'#ebf3e8','#88af9e',27);mold(x+359,576,T)
call(x+447,514,x+420,569,'Fine branches',T);caption(x,'Exchange interface','Fungal and plant cytoplasm stay separate.')
end('former-zygomycetes-and-arbuscules','An arbuscule is an interface; its branching increases the area available for exchange.')

xs,w=frame('Asci, basidia and paired nuclei','Sexual spore position distinguishes the two main groups of Dikarya.')
for i,(x,(h,a,b,c)) in enumerate(zip(xs,[('Ascus','Spores on the inside','Sac-like cell',B),('Basidium','Spores on the outside','Spore-bearing projections',T),('Dikaryon','Two separate nuclei','n + n is not 2n',A)])):
    heading(x,h,c);cx=x+w//2
    if i==0:
        box(cx-59,477,118,221,BA,B,56)
        for j in range(8):p.orb(cx-19+(j%2)*38,513+j//2*44,11,B)
    elif i==1:
        box(cx-48,560,96,135,TA,T,38)
        for j in range(4):
            xx=cx-84+j*56;line([(cx-33+j*22,565),(xx,522)],T,4);p.orb(xx,501,15,T)
    else:
        capsule(cx,579,271,130,AA,57);p.orb(cx-59,579,30,B);p.orb(cx+57,579,30,A)
    caption(x,a,b)
end('asci-and-basidia','Plasmogamy joins cytoplasm; karyogamy joins nuclei. They need not happen at the same time.')

xs,w=frame('Fungal roles depend on the association','Separate breakdown of dead matter, mutual exchange and injury to a living host.')
for i,(x,(h,a,b,c)) in enumerate(zip(xs,[('Decomposer','Dead organic matter','Recycles material',A),('Mutualist','A living partner','Can exchange nutrients',T),('Pathogen','An injured host','Presence alone is not proof',R)])):
    heading(x,h,c);cx=x+w//2
    if i==0:
        shape([(cx-115,632),(cx-65,522),(cx+101,506),(cx+78,596)],AA,A);line([(cx-98,624),(cx+78,524)],A,5);mold(cx-18,577,T)
    elif i==1:
        sprig(cx,521,.68,T);mold(cx,632,A)
    else:
        ell(cx,579,111,76,TA,T);line([(cx-93,599),(cx+91,542)],T,5)
        for j in range(3):ell(cx-50+j*53,575+(j%2)*22,18,13,RA,R)
    caption(x,a,b)
end('fungi-and-health','A symptom may have several causes; infer an association only from appropriate evidence.')

xs,w=frame('Alternation of generations','Plants alternate between multicellular haploid and diploid generations.',1)
x=xs[0];heading(x,'Plant life cycle')
for xx,yy,h,c,fill in [(238,489,'Sporophyte (2n)',B,BA),(1046,489,'Spores (n)',T,TA),(1046,707,'Gametophyte (n)',T,TA),(238,707,'Zygote (2n)',B,BA)]:
    box(xx,yy,447,71,fill,c,16);small(xx+27,yy+22,h,c)
arrow((707,524),(1033,524),B);small(760,480,'Meiosis',B)
arrow((1270,578),(1270,687),T);small(1299,616,'Mitosis',T)
arrow((1028,740),(705,740),T);p.tx(733,775,'Gametes form by mitosis; then fertilize',20,T,True)
arrow((459,695),(459,577),B);small(317,615,'Mitosis',B)
end('land-plant-life-cycle','Meiosis makes spores. Fertilization combines gametes to produce a zygote.')

xs,w=frame('Mosses, liverworts and hornworts','The attached sporophyte and green gametophyte are separate generations.')
for i,(x,(h,a,b)) in enumerate(zip(xs,[('Moss','Capsule on a seta','Leaves belong to the gametophyte'),('Liverwort','Thalloid example','Gemma cups occur in some groups'),('Hornwort','Elongated sporophyte','Growth occurs from near the base')])):
    heading(x,h);cx=x+w//2
    if i==0:
        for z in range(3):sprig(cx-77+z*66,638-z*10,.6)
        line([(cx+8,640),(cx+22,489)],A,7);ell(cx+39,486,35,22,AA,A,4)
        call(x+43,459,cx+26,485,'Spore capsule',A)
    else:
        for z in range(4):ell(cx-90+z*57,653-(z%2)*23,65,25,TA,T,4)
        if i==1:
            for z in range(3):ell(cx-48+z*48,624-(z%2)*8,24,15,AA,A);ell(cx-48+z*48,620-(z%2)*8,9,6,T,T)
            call(x+55,542,cx,620,'Gemma cup',A)
        else:
            for z in range(3):line([(cx-55+z*56,644),(cx-75+z*62,489+z*30)],T,14)
            call(x+43,468,cx-62,515,'Horn-like sporophyte',A)
    caption(x,a,b)
end('bryophyte-comparison','Bryophytes do not produce seeds. The structure releasing spores belongs to the sporophyte.')

xs,w=frame('Seedless vascular plants','Vascular tissue, spore types and seed formation are separate evolutionary characters.')
for i,(x,(h,a,b)) in enumerate(zip(xs,[('Lycophyte','Microphylls','A representative single vein'),('Fern','Frond and sori','Sori are groups of sporangia'),('Spore types','One type or two types','Heterospory does not imply seeds')])):
    heading(x,h);cx=x+w//2
    if i==0:
        sprig(cx,591,1.12);call(x+40,474,cx+42,521,'Microphyll',T)
    elif i==1:
        twig(cx,588,T)
        for j in range(4):
            for z in (-1,1):
                ell(cx+z*(72-j*12),600-36*j,25,11,TA,T,2)
                ell(cx+z*(72-j*12),601-36*j,8,6,A,A,2)
        call(x+38,481,cx+49,528,'Sorus',A)
    else:
        p.orb(cx-93,563,31,B);p.orb(cx+15,563,15,T);p.orb(cx+90,563,42,A)
        small(cx-139,628,'One type',B);small(cx+7,628,'Two types',T)
    caption(x,a,b)
end('seedless-vascular-plants','Fern sori bear spores. A lycophyte’s leaf size alone does not determine its identity.')

xs,w=frame('Gymnosperms and the seed habit','Pollen, an ovule and a mature seed are not the same structure.')
for i,(x,(h,a,b)) in enumerate(zip(xs,[('Pollen','Male gametophyte','Enclosed by a pollen wall'),('Ovule','Ovule on cone scale','Not enclosed in an ovary'),('Seed','Embryo + reserves','Maternal tissues form the coat')])):
    heading(x,h);cx=x+w//2
    if i==0:
        ell(cx-52,572,49,59,AA,A);ell(cx+52,572,49,59,AA,A);ell(cx,572,48,63,RA,R)
    elif i==1:
        shape([(cx-134,669),(cx-104,604),(cx+135,557),(cx+103,637)],TA,T,5)
        ell(cx,578,41,62,AA,A);call(x+37,485,cx-20,556,'Ovule',A)
    else:
        ell(cx,583,112,65,AA,A,8)
        line([(cx-53,599),(cx-6,556),(cx+36,569),(cx+43,600)],T,9)
        call(x+47,474,cx-7,561,'Embryo',T)
    caption(x,a,b)
end('gymnosperm-seed-habit','Gymnosperm ovules are not enclosed in an ovary; a cone scale can still cover or protect them.')

xs,w=frame('Two fertilizations, two products','Common angiosperm pattern; endosperm ploidy can vary among lineages.',1)
x=xs[0];heading(x,'Fertilization inside the ovule')
ell(886,631,156,142,TA,T,6);ell(886,631,133,118,'#e8f1df',T,4)
ell(858,574,28,22,BA,B);ell(940,665,33,24,AA,A)
line([(427,629),(707,629),(736,600)],T,9)
arrow((743,605),(831,577),B);arrow((743,629),(901,661),A)
call(535,493,695,628,'Pollen tube',T)
small(1230,505,'Egg + sperm → zygote (2n)',B);small(1166,683,'Central cell + sperm',A);small(1166,723,'→ typically endosperm (3n)',A)
line([(884,574),(1196,525)],B,3);line([(974,665),(1145,696)],A,3)
end('double-fertilization','The seed coat develops from maternal integuments, not from either fusion product.')

xs,w=frame('Recognizing plant organs','Position and connections reveal identity even when organs are modified.',1)
x=xs[0];heading(x,'Anatomical landmarks')
line([(896,664),(896,479)],T,15)
for j,(yy,sign) in enumerate([(507,1),(568,-1),(635,1)]):
    line([(896,yy),(896+sign*100,yy-24)],T,6)
    ell(896+sign*134,yy-37,61,22,TA,T,4)
    p.orb(896+sign*16,yy-15,10,A);p.line((878,yy),(913,yy),I,4)
for sign in (-1,1):
    line([(895,661),(895,712),(895+sign*53,750),(895+sign*71,792)],A,7)
    line([(895,711),(895+sign*83,724),(895+sign*126,758)],A,4)
call(1085,475,912,491,'Axillary bud',A);call(574,542,873,568,'Stem node',T)
call(1142,552,1026,600,'Leaf blade',T);call(560,742,824,790,'Growing root tip',A)
end('plant-organ-morphology','An underground structure with nodes and buds can be a stem, even when it looks like a root.')

xs,w=frame('Plant tissues and growth in thickness','Cross section of a schematic woody stem; ring widths are not to scale.',1)
x=xs[0];heading(x,'Representative woody stem')
for r,fill,c in [(172,AA,A),(149,TA,T),(130,'#dce7ce',T),(122,BA,B),(84,'#d8e6e6',B),(55,'#e9efea',B)]:
    ell(850,614,r,r,fill,c,4)
call(1060,451,930,465,'Protective outer tissue',A)
call(1090,526,994,585,'Secondary phloem',T)
call(1088,656,979,632,'Vascular cambium',T)
call(475,553,753,615,'Secondary xylem',B)
small(1083,753,'Wood inward · phloem outward',I)
end('plant-tissues-and-growth','The vascular cambium adds secondary xylem on its inner side and secondary phloem on its outer side.')

xs,w=frame('Reproduction versus movement','Pollination, fertilization and dispersal are distinct events; vegetative growth bypasses them.')
for i,(x,(h,a,b)) in enumerate(zip(xs,[('Pollination','Pollen reaches stigma','Transfer does not guarantee fusion'),('Fertilization','Gametes fuse','Zygote forms after transfer'),('Dispersal','Propagule moves','Seed, fruit or other propagule')])):
    heading(x,h);cx=x+w//2
    if i==0:
        simple_blossom(cx+44,586,.8)
        for j in range(4):p.orb(cx-131+j*24,542-j*7,9,A)
        arrow((cx-36,530),(cx+25,553),A)
    elif i==1:
        ell(cx,574,91,70,TA,T,5);p.orb(cx+27,578,26,B);arrow((cx-126,579),(cx-6,578),A)
    else:
        for j in range(3):ell(cx-81+j*80,635-j*43,29,16,AA,A)
        arrow((cx-122,544),(cx+121,502),B)
    caption(x,a,b)
end('plant-reproduction-and-dispersal','Runners and other vegetative structures can establish new plants without any of these sexual steps.')

xs,w=frame('Representative early animal body plans','Compare feeding and locomotor anatomy instead of arranging animals by complexity.')
for i,(x,(h,t,b,c)) in enumerate(zip(xs,[('Sponge','Internal channels','Water flow through the body',A),('Cnidarian','Tentacles and body cavity','Cnidocytes aid feeding or defense',R),('Ctenophore','Comb rows','Coordinated cilia support swimming',B)])):
    heading(x,h,c);cx=x+w//2
    if i==0:
        shape([(cx-55,674),(cx-99,516),(cx-45,487),(cx+53,520),(cx+77,659)],AA,A,6)
        ell(cx-15,511,70,23,ST,A,6)
        for j in range(6):ell(cx-53+j%3*32,558+j//3*46,7,9,ST,A)
        arrow((cx-12,612),(cx-12,521),B,4);call(x+18,447,cx-33,506,'Osculum',B)
    elif i==1:
        ell(cx,576,70,87,RA,R,5);ell(cx,563,33,51,ST,R,4)
        for j in range(7):line([(cx-34+j*11,528),(cx-94+j*31,479),(cx-117+j*39,510)],R,4)
    else:
        ell(cx,579,97,106,BA,B,5)
        for j in range(-3,4):
            for k in range(8):
                u=cx+j*19;v=513+k*16
                p.line((u-6,v),(u+7,v),B,3)
        call(x+47,452,cx+52,529,'Ciliary comb rows',B)
    caption(x,t,b)
end('early-animal-body-plans','Sponge canals, cnidarian tentacles and ctenophore combs point to different functional adaptations.')

xs,w=frame('Major bilaterian relationships','Usual developmental traits are not exceptionless diagnoses for all descendants.',1)
x=xs[0];heading(x,'Study tree')
line([(246,608),(529,608),(529,505),(759,505)],I,7)
line([(529,608),(529,734),(759,734)],I,7)
small(232,639,'Bilateria')
line([(759,505),(759,464),(1200,464)],B,6);line([(759,505),(759,555),(1200,555)],T,6)
line([(759,734),(759,676),(1200,676)],A,6);line([(759,734),(759,781),(1200,781)],R,6)
small(565,463,'Protostomes',B);small(562,773,'Deuterostomes',A)
for yy,h,c in [(464,'Spiralia',B),(555,'Ecdysozoa',T),(676,'Ambulacraria',A),(781,'Chordata',R)]:
    p.orb(1200,yy,11,c);small(1235,yy-14,h,c)
end('bilaterian-relationships','Use the branch for ancestry questions and the observed developmental character for process questions.')

xs,w=frame('Spiralian invertebrate body plans','Representative forms; each group includes important exceptions.')
for i,(x,(h,t,b,c)) in enumerate(zip(xs,[('Flatworm','Flattened body','Branched gut in this example',A),('Mollusc','Mantle and foot','A shell is not universal',T),('Annelid','Serial segments','Chaetae in many lineages',B)])):
    heading(x,h,c);cx=x+w//2
    if i==0:
        shape([(cx-122,573),(cx-76,532),(cx+67,535),(cx+105,506),(cx+118,544),(cx+151,574),(cx+111,610),(cx+84,642),(cx+61,612),(cx-75,621)],AA,A,6)
        line([(cx-81,575),(cx+96,575)],R,6)
        for j in range(5):
            for sign in (-1,1):line([(cx-60+j*30,575),(cx-41+j*30,575+sign*28)],R,3)
    elif i==1:
        ell(cx-18,565,87,73,TA,T,7);p.d.arc((cx-63,526,cx+34,602),0,320,fill=T,width=5)
        capsule(cx+16,632,246,39,AA,18);line([(cx+105,620),(cx+128,588)],T,5)
    else:
        capsule(cx,575,335,70,BA,35)
        for j in range(9):
            xx=cx-136+j*32;line([(xx,545),(xx,606)],B,4);line([(xx,608),(xx-4,628)],B,3)
    caption(x,t,b)
end('spiralian-body-plans','A radula is not universal in molluscs, and a segmented animal is not automatically an arthropod.')

xs,w=frame('Ecdysozoans: nematode and arthropod','The shared evidence is molting, not jointed appendages in every member.',2)
x=xs[0];heading(x,'Representative nematode',B)
pts=[(x+67+k*8,590+int(43*math.sin(k/12))) for k in range(75)]
line(pts,B,32);line(pts,BA,23);line(pts,'#d8ebee',10)
call(x+73,470,x+271,619,'Cuticle',B);caption(x,'Unsegmented body','A flexible covering is periodically shed.')
x=xs[1];heading(x,'Representative arthropod',T)
cx=x+w//2
for j,(rx,ry) in enumerate([(49,39),(57,46),(80,49)]):ell(cx-104+j*93,573,rx,ry,TA,T,5)
for j in range(4):
    xx=cx-64+j*44
    for sign in (-1,1):line([(xx,573+sign*29),(xx+37,573+sign*72),(xx-46,573+sign*101)],T,6)
call(x+530,691,cx+50,664,'Jointed appendage',T)
caption(x,'Regionalized body','Segmented ancestry and paired appendages.')
end('ecdysozoan-body-plans','Arthropod appendages differ across lineages; chelicerates, for example, do not have antennae.')

xs,w=frame('Echinoderm and chordate landmarks','Useful traits depend on life stage and specimen orientation.',2)
x=xs[0];heading(x,'Echinoderm adult',B)
cx=x+360;cy=597
star=[polar(cx,cy,-math.pi/2+j*math.pi/5,133 if j%2==0 else 58) for j in range(10)]
shape(star,BA,B,6)
for j in range(5):
    a=-math.pi/2+j*math.tau/5; line([(cx,cy),polar(cx,cy,a,113)],B,4)
    for k in range(3):ell(*polar(cx,cy,a,43+22*k),6,6,ST,B,2)
call(x+36,456,cx,518,'Radial canal',B);caption(x,'Adult radial organization','Representative larvae are bilateral.')
x=xs[1];heading(x,'Chordate cutaway',T)
capx=x+408;capsule(capx,572,592,145,TA,65)
line([(x+152,537),(x+667,537)],B,7);line([(x+168,561),(x+672,561)],A,8)
for j in range(5):line([(x+205+j*21,578),(x+211+j*21,618)],T,5)
line([(x+166,627),(x+566,627)],R,5)
call(x+36,467,x+256,537,'Dorsal nerve cord',B);call(x+517,466,x+601,563,'Notochord',A)
call(x+76,671,x+263,606,'Pharyngeal slits',T);call(x+498,672,x+651,612,'Post-anal tail',T)
end('echinoderm-and-chordate-plan','An adult tunicate may lose conspicuous larval chordate features without ceasing to be a chordate.')

xs,w=frame('The early branches of vertebrates','Tetrapods are nested within lobe-finned ancestry.',1)
x=xs[0];heading(x,'Selected vertebrate lineages')
tree(277,470,[('Cyclostomes: hagfishes and lampreys',A),('Cartilaginous fishes',B),('Ray-finned fishes',T),('Lobe-finned vertebrates, including tetrapods',R)],93,520,95)
fish_icon(1519,568,B);fish_icon(1519,665,T)
end('vertebrate-fish-tree','The number of visible fins and overall silhouette are not substitutes for phylogenetic relationships.')

xs,w=frame('The membranes of an amniotic egg','Representative shelled egg; membrane arrangement varies across amniotes.',1)
x=xs[0];heading(x,'Amniotic egg cutaway')
ell(874,628,305,164,'#f5e6c4',A,8);ell(874,628,284,145,'#f7f3d7',T,5)
ell(799,666,118,81,AA,A,5);ell(901,565,116,63,BA,B,6);ell(1029,684,76,51,RA,R,5)
line([(867,585),(844,568),(861,540),(897,530),(929,549),(916,570)],T,9)
call(325,467,600,590,'Chorion',T);call(1098,469,976,530,'Amnion',B)
call(316,680,722,689,'Yolk sac',A);call(1312,711,1093,691,'Allantois',R)
small(700,804,'Eggshell is outside the membranes',A)
end('amniote-membranes','The amnion surrounds the embryo; amniotic development is not defined by the presence of a shell.')

xs,w=frame('Birds and mammals in the amniote tree','Birds are reptiles in cladistic classification; mammals belong to the synapsid branch.',1)
x=xs[0];heading(x,'Selected amniote branches')
line([(225,616),(427,616),(427,506),(632,506)],I,7)
line([(427,616),(427,708),(632,708)],I,7)
line([(632,506),(632,470),(875,470)],T,6)
line([(632,506),(632,554),(940,554),(940,524),(1157,524)],T,6)
line([(940,554),(940,592),(1157,592)],B,6)
small(252,655,'Amniota');small(450,469,'Sauropsids',T);small(462,739,'Synapsids',A)
small(897,457,'Other reptile lineages',T);small(1173,512,'Crocodilian branch',T);small(1173,578,'Birds',B)
line([(632,708),(848,708),(848,667),(1112,667)],A,6)
line([(848,708),(848,758),(987,758),(987,720),(1112,720)],A,6)
line([(987,758),(987,786),(1112,786)],R,6)
small(1123,654,'Monotremes',A);small(1123,707,'Marsupials',A);small(1123,772,'Placentals',R)
end('reptile-bird-mammal-tree','Egg-laying monotremes are mammals; living crocodilians share a more recent ancestor with birds than with lizards.')
