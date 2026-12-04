"""Render the original Unit 09 Section A textbook figures. Requires Pillow."""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from PIL import ImageColor

OUT=Path('assets/csir/unit09/original')
OUT.mkdir(parents=True,exist_ok=True)
N=(1800,1040)
INK='#16384a'; BLUE='#276f9a'; TEAL='#237b73'; GOLD='#ad6534'; RED='#a34453'
BG='#fbfaf6'
def font(size,bold=False):
    return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',size)
def plate(title,subtitle):
    global im,art,background,d,labels
    im=Image.new('RGB',N,BG); background=ImageDraw.Draw(im)
    art=Image.new('RGBA',N); d=ImageDraw.Draw(art); labels=[]
    tx(95,66,'BIOSINS  /  EVOLUTION & DIVERSITY',25,TEAL,True)
    tx(90,118,title,58,INK,True)
    tx(94,201,subtitle,29)
    line((95,263),(1705,263),'#c5d7d6',3)
def tx(x,y,s,size=33,color=INK,bold=False,anchor='lt'):
    labels.append((x,y,s,size,color,bold,anchor))

def line(a,b,c=INK,w=5): d.line([a,b],fill=c,width=w)
def path(points,c=INK,w=5): d.line(points,fill=c,width=w,joint='curve')
def arr(a,b,c=INK,w=5):
    line(a,b,c,w)
    x,y=b; theta=math.atan2(y-a[1],x-a[0]); length=19
    d.polygon([(x,y),(x-length*math.cos(theta-.48),y-length*math.sin(theta-.48)),(x-length*math.cos(theta+.48),y-length*math.sin(theta+.48))],fill=c)
def orb(x,y,r,color):
    rgb=ImageColor.getrgb(color)
    d.ellipse((x-r+3,y-r+12,x+r+3,y+r+12),fill='#d8dfdc')
    for j in range(r,1,-2):
        v=.73+.49*(1-j/r)
        tint=tuple(min(255,int(v*c+24*(1-j/r))) for c in rgb)
        a=int((r-j)*.24)
        d.ellipse((x-j-a,y-j-a,x+j-a,y+j-a),fill=tint)
    d.ellipse((x-r*.48,y-r*.58,x-r*.09,y-r*.37),fill='#eef6ef')
def panel(x,y,w,h):
    background.rounded_rectangle((x+3,y+11,x+w+3,y+h+11),radius=35,fill='#e2e9e3')
    background.rounded_rectangle((x,y,x+w,y+h),radius=35,fill='#f2f6ef',outline='#cadbd5',width=3)
def tag(x,y,s,c=TEAL):
    f=font(23,True); w=d.textlength(s,font=f)+44
    d.rounded_rectangle((x,y,x+w,y+44),radius=20,fill=c)
    tx(x+22,y+11,s,23,'white',True)
def foot(s):
    line((95,916),(1705,916),'#c5d7d6',3)
    fs=27
    while d.textlength(s,font=font(fs,True))>1608: fs-=1
    tx(96,946,s,fs,TEAL,True)
def save(slug):
    # Bake the repeat into the central background, below all diagrams and labels.
    import random
    rng=random.Random(slug)
    alpha=Image.new('RGBA',N)
    tile=Image.new('RGBA',(310,66)); md=ImageDraw.Draw(tile)
    md.text((10,8),'Biosins.com',font=font(31,True),fill=(23,69,87,45),
            stroke_width=1,stroke_fill=(255,255,249,58))
    tile=tile.rotate(24,expand=True,resample=Image.Resampling.BICUBIC)
    from PIL import ImageChops
    stamp=tile.getchannel('A')
    stamp_area=sum(stamp.histogram()[1:])
    placed=[]
    visible=0
    occupied=art.getchannel('A').point(lambda n: 255 if n else 0)
    od=ImageDraw.Draw(occupied)
    for x,y,s,size,color,bold,anchor in labels:
        od.rectangle(d.textbbox((x,y),s,font=font(size,bold),anchor=anchor,spacing=10),fill=255)
    def mark_at(x,y,min_fraction):
        nonlocal visible
        if any((x-px)**2+(y-py)**2<162**2 for px,py in placed):
            return False
        conflict=ImageChops.multiply(occupied.crop((x,y,x+tile.width,y+tile.height)),stamp)
        fraction=1-sum(conflict.histogram()[1:])/stamp_area
        if fraction<min_fraction:
            return False
        alpha.alpha_composite(tile,(x,y))
        placed.append((x,y))
        if fraction>=.88: visible+=1
        return True
    for row, y in enumerate((300,451,602,754)):
        for x in (96,390,680,970,1260,1465):
            target=(x+rng.randint(-24,24)+(row%2)*20,y+rng.randint(-21,21))
            for ox,oy in [(0,0),(0,-35),(0,35),(-34,0),(34,0),(-43,41),(38,-45)]:
                if mark_at(target[0]+ox,target[1]+oy,.88): break
    if visible<12:
        free=[(x,y) for y in range(282,824,46) for x in range(90,1480,55)]
        rng.shuffle(free)
        for x,y in free:
            mark_at(x,y,.88)
            if visible>=12: break
    if visible<12:
        raise ValueError(f'{slug}: only {visible} readable background watermarks')
    im.paste(alpha,(0,0),alpha)
    im.paste(art,(0,0),art)
    final=ImageDraw.Draw(im)
    for x,y,s,size,color,bold,anchor in labels:
        final.text((x,y),s,font=font(size,bold),fill=color,anchor=anchor,spacing=10)
    im.save(OUT/(slug+'-biosins.webp'),quality=93,method=6)

def molecule(cx,cy,c=TEAL):
    for x,y in [(-42,-16),(14,-35),(42,25),(-21,42)]: line((cx,cy),(cx+x,cy+y),c,6);orb(cx+x,cy+y,15,c)
    orb(cx,cy,19,BLUE)

if __name__ == '__main__':
    plate('How could life begin?','Four evidence streams; no arrow implies a proven historical order.')
    for i,(heading,sub) in enumerate([('Building blocks','Can organic compounds form?'),('Catalytic RNA','Can a molecule store and act?'),('Compartments','Can boundaries retain contents?'),('Heredity','Can variants leave descendants?')]):
        x=105+i*406; panel(x,346,370,483); tag(x+25,376,'EVIDENCE '+str(i+1))
        tx(x+25,699,heading,34,INK,True); tx(x+25,756,sub,20)
        cx=x+183; cy=560
        if i==0:
            molecule(cx-65,cy+21);molecule(cx+79,cy-32,GOLD)
        if i==1:
            path([(cx-118+k*25,cy+int(44*math.sin(k*.75))) for k in range(10)],BLUE,9)
            for k in range(10): orb(cx-118+k*25,cy+int(44*math.sin(k*.75)),13,TEAL if k%2==0 else GOLD)
        if i==2:
            d.ellipse((cx-114,cy-103,cx+114,cy+103),fill='#d5e8ea',outline=BLUE,width=12)
            d.ellipse((cx-99,cy-88,cx+99,cy+88),outline='#79aeb3',width=5)
            molecule(cx,cy)
        if i==3:
            orb(cx-83,cy,28,BLUE);arr((cx-45,cy),(cx+45,cy-50),TEAL);arr((cx-45,cy),(cx+45,cy+50),TEAL)
            orb(cx+80,cy-52,26,BLUE);orb(cx+80,cy+52,26,GOLD)
    foot('LUCA is the last shared ancestor of cellular life today, not necessarily the first living system.')
    save('origin-of-life')

    plate('The rise of oxygen','Microbial activity, local oxygen production and atmospheric change are distinct.')
    panel(104,324,1592,504)
    arr((196,642),(1605,642),INK,6)
    for x,h,sub in [(282,'Early microbes','Atmosphere largely anoxic'),(716,'Oxygen production','Oxygen can react locally'),(1205,'Great Oxidation Event','~2.4–2.3 billion years ago')]:
        line((x,622),(x,667),INK,6); tx(x-92,696,h,31,INK,True);tx(x-92,747,sub,24)
    tx(240,374,'Local source',33,BLUE,True); tx(634,374,'Chemical sinks',33,GOLD,True); tx(1090,374,'Net accumulation',33,TEAL,True)
    for j in range(6): orb(298+j*40,482-(j%2)*14,15,BLUE)
    for j in range(3): arr((535,464+j*15),(618,464+j*15),BLUE)
    for j in range(5): orb(655+j*50,492,20,GOLD)
    for j in range(8): orb(1150+j*45,543-int(j*j*2.8),16,TEAL)
    foot('Atmospheric oxygen rises when sources outweigh sinks; that need not be when oxygen production began.')
    save('rise-of-oxygen')

    plate('Endosymbiosis in eukaryotes','Trace the identity of the partner; membrane counts alone do not settle ancestry.')
    for i,(h,sub) in enumerate([('Mitochondrion','Ancestral bacterial partner'),('Primary plastid','Cyanobacterial partner'),('Secondary plastid','Alga with a primary plastid')]):
        x=111+i*528; panel(x,328,510,519); tag(x+30,356,'EVENT '+str(i+1))
        d.ellipse((x+147,460,x+393,693),fill='#d5e9e8',outline=BLUE,width=8)
        d.ellipse((x+300,518,x+353,572),fill='#8cabc3',outline=BLUE,width=4)
        arr((x+42,585),(x+171,585),TEAL,6)
        color=(GOLD,TEAL,TEAL)[i]
        if i==2:
            d.ellipse((x+200,523,x+301,627),fill='#ede1ad',outline=GOLD,width=5)
            d.ellipse((x+216,540,x+285,607),outline=TEAL,width=5)
        d.rounded_rectangle((x+227,550,x+273,600),radius=18,fill=color)
        path([(x+237,559),(x+260,568),(x+236,581),(x+259,590)],'#fff1da',4)
        tx(x+30,721,h,34,INK,True);tx(x+30,779,sub,25)
    foot('Primary plastid: a bacterium was incorporated. Secondary plastid: a photosynthetic eukaryote was incorporated.')
    save('organelle-endosymbiosis')

    plate('Two routes to multicellularity','The initial cells can stay together after division or come together from separate positions.')
    for i,name in enumerate(('Clonal development','Aggregation')):
        x=110+i*803;panel(x,335,775,510);tag(x+30,365,name)
        tx(x+36,440,('One starting cell','Separate starting cells')[i],27,INK,True)
        tx(x+438,440,('Attached descendants','Assembled group')[i],27,INK,True)
        if not i: orb(x+168,612,58,BLUE)
        else:
            for xx,yy,c in [(109,552,TEAL),(168,642,BLUE),(223,567,GOLD),(124,704,GOLD)]: orb(x+xx,yy,31,c)
        arr((x+283,609),(x+424,609),TEAL,7)
        for j in range(7):
            a=j*math.tau/7
            orb(x+587+int(76*math.cos(a)),610+int(76*math.sin(a)),40,[BLUE,TEAL,GOLD][j%3] if i else BLUE)
        orb(x+587,610,40,TEAL)
        tx(x+35,778,('Daughter cells stay connected.','Previously separate cells assemble.')[i],25)
    foot('Both routes can support specialized cells; the routes differ in how the partners first become a group.')
    save('multicellular-origins')

    plate('Three patterns of natural selection','These curves show relative fitness, not the frequency of phenotypes.')
    for i,h in enumerate(('Directional','Stabilizing','Disruptive')):
        x=112+i*529;panel(x,330,507,530)
        tag(x+24,356,h);tx(x+65,429,'Relative fitness',24,INK,True)
        arr((x+69,751),(x+69,480),INK,4);arr((x+69,751),(x+459,751),INK,4)
        points=[]
        for j in range(370):
            z=j/370
            value=(.15+.75*z,.22+.68*math.exp(-12*(z-.50)**2),.20+.69*(2*z-1)**2)[i]
            points.append((x+75+j,743-int(value*241)))
        path(points,(BLUE,TEAL,GOLD)[i],9)
        tx(x+66,779,'Low',22);tx(x+189,779,'Trait value',25);tx(x+396,779,'High',22)
    foot('Check which phenotypes contribute most to the next generation, not which phenotypes are currently common.')
    save('selection-and-fitness')

    plate('Genetic drift is a sampling effect','Illustrative counts; the two colors are neutral allele copies, not fitness classes.')
    for i,(h,n,m) in enumerate([('Source gene pool',12,6),('Founder sample',4,3),('Bottleneck survivors',4,1)]):
        x=111+i*528;panel(x,340,510,489);tag(x+25,367,h)
        for j in range(n):
            orb(x+63+(j%6)*74,512+(j//6)*95,28,BLUE if j<m else GOLD)
        tx(x+29,737,f'Blue allele: {m}/{n} copies',29,INK,True)
    foot('The founder sample goes elsewhere; the bottleneck sample remains after severe population loss.')
    save('genetic-drift')

    plate('Four forces of evolution','Follow the allele: was it created, moved, favored, or sampled by chance?')
    for i,(h,sub,c) in enumerate([('Mutation','Creates a new variant',GOLD),('Gene flow','Moves alleles between pools',TEAL),('Selection','Changes expected reproduction',BLUE),('Drift','Changes the realized sample',RED)]):
        x=112+(i%2)*803;y=329+(i//2)*265
        panel(x,y,775,228);tag(x+26,y+28,h,c);tx(x+26,y+157,sub,25,INK,True)
        if i==1:
            for j in range(3):orb(x+468,y+80+j*43,14,c);orb(x+716,y+80+j*43,14,GOLD)
            arr((x+500,y+127),(x+686,y+127),c,6)
        else:
            for j in range(4): orb(x+528+j*53,y+130-(j%2)*44,17,c if (j+i)%3 else TEAL)
    foot('Recombination is a separate process: it can reshuffle existing alleles without making a novel allele.')
    save('evolutionary-forces')

    plate('Speciation and reproductive barriers','Classify the barrier by where it acts relative to fertilization.')
    panel(109,351,1580,477)
    positions=[(227,'Encounter'),(596,'Mating'),(980,'Zygote'),(1370,'Fertile descendants')]
    for x,label in positions:orb(x,550,45,BLUE if x<900 else TEAL);tx(x,624,label,29,INK,True,'mt')
    for (a,_),(b,_) in zip(positions,positions[1:]):arr((a+55,550),(b-59,550),BLUE)
    line((192,720),(893,720),GOLD,7);line((965,720),(1554,720),RED,7)
    tx(546,748,'Prezygotic: before a zygote forms',28,GOLD,True,'mt')
    tx(1266,748,'Postzygotic: after a zygote forms',28,RED,True,'mt')
    foot('Geography describes where divergence occurs, not which type of reproductive barrier evolves.')
    save('speciation-barriers')

    plate('Extinction and recovery','Conceptual fossil ranges, not a dated record of a specific event.')
    panel(110,330,1580,530)
    base=750; end=380; boundary=552
    arr((195,782),(195,377),INK,5);tx(147,799,'Older',24);tx(143,345,'Younger',24)
    d.rectangle((253,532,1609,566),fill='#ecd5c9')
    tx(1145,541,'Extinction interval',21,RED,True)
    for j,(a,b,col) in enumerate([(746,553,RED),(727,557,RED),(679,624,GOLD),(747,511,TEAL),(694,421,TEAL),(746,555,RED),(511,405,BLUE),(473,393,BLUE)]):
        x=300+j*163;line((x,a),(x,b),col,8)
        for yy in range(b+15,a,33):orb(x,yy,10,col)
    tx(268,800,'Background turnover',24,INK,True);tx(835,800,'Surviving ranges',24,TEAL,True);tx(1270,800,'Later diversification',24,BLUE,True)
    foot('A fossil range records observations; the last observed fossil can be older than the true extinction.')
    save('extinction-and-recovery')

    plate('Radiation is not convergence','The same tree-reading rules tell two different evolutionary stories.')
    for i,name in enumerate(('Adaptive radiation','Convergent evolution')):
        x=108+i*803;panel(x,335,780,521);tag(x+24,364,name)
        if not i:
            for k,c in enumerate([BLUE,TEAL,GOLD]):
                y=481+k*129;path([(x+88,634),(x+288,634),(x+288,y),(x+587,y)],c,7);orb(x+621,y,27,c)
                tx(x+455,y-48,('Niche A','Niche B','Niche C')[k],24,c,True)
            tx(x+41,662,'Shared ancestor',22,INK,True)
        else:
            for k,c in enumerate([BLUE,GOLD]):
                y=526+k*173
                arr((x+86,y),(x+600,y),c,6);orb(x+647,y,32,TEAL)
                tx(x+90,y-45,('Lineage 1','Lineage 2')[k],26,c,True)
                tx(x+527,y+49,'Similar trait',23,TEAL,True)
    foot('A similar trait can arise independently. A radiation starts with a shared ancestor and yields different niches.')
    save('radiation-and-convergence')

    plate('When two species coevolve','A match is a clue; there must be a fitness effect in both directions.')
    panel(109,339,1582,504)
    cx,cy=447,600
    for j in range(5):
        ang=math.tau*j/5-math.pi/2;orb(cx+int(62*math.cos(ang)),cy+int(62*math.sin(ang)),48,RED)
    orb(cx,cy,37,GOLD)
    line((447,667),(447,736),TEAL,13)
    for x,y,rx,ry,c in [(1393,604,108,54,GOLD),(1342,555,45,30,BLUE),(1444,550,53,33,BLUE),(1294,603,39,37,INK)]:
        d.ellipse((x-rx,y-ry,x+rx,y+ry),fill=c)
    for x in (1358,1402,1444): line((x,565),(x,639),INK,12)
    path([(1266,604),(1233,628),(1203,628)],GOLD,8)
    arr((563,555),(1200,555),BLUE,7);arr((1200,649),(563,649),TEAL,7)
    tx(875,511,'Flowers affect pollinator fitness',28,BLUE,True,'mt')
    tx(875,679,'Pollinators affect plant fitness',28,TEAL,True,'mt')
    tx(444,778,'Flower shape',29,INK,True,'mt');tx(1389,778,'Pollinator structures',29,INK,True,'mt')
    foot('Two selective directions can favor matching traits. A one-way response does not demonstrate coevolution.')
    save('reciprocal-selection')

    plate('Human evolution is a branching history','Illustrative relationships; branch lengths do not represent dates.')
    panel(110,330,1581,524)
    path([(192,629),(386,629),(386,474),(842,474)],BLUE,7)
    path([(386,629),(548,629),(548,727),(842,727)],TEAL,8)
    tx(198,661,'Shared extinct',24,INK,True);tx(198,696,'ancestor',24,INK,True)
    tx(861,459,'Chimpanzee lineage',30,BLUE,True)
    path([(842,727),(931,727),(931,603),(1110,603)],TEAL,8)
    path([(931,727),(1144,727),(1144,693),(1268,693)],TEAL,8)
    path([(1144,727),(1144,769),(1427,769)],TEAL,8)
    tx(1124,583,'Other hominins',27,TEAL,True)
    tx(1282,679,'Archaic Homo',27,TEAL,True)
    tx(1440,754,'Homo sapiens',27,TEAL,True)
    arr((1260,705),(1394,753),GOLD,5)
    tx(1048,803,'Gene flow shown schematically',21,GOLD,True)
    foot('Human and chimpanzee lineages share an ancestor; ancient Homo lineages sometimes interbred.')
    save('human-evolution')
