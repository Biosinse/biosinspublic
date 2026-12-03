import hashlib, json, pathlib, re, sys, io
import fitz
from PIL import Image, ImageOps
src=pathlib.Path(sys.argv[1]); assert hashlib.sha256(src.read_bytes()).hexdigest()=="4403de5fb7b6206ccd1ff93062feef37a8779f3e11c39661598d41a01bbca565"
doc=fitz.open(src); base=pathlib.Path("data/papers/csir-2024-december-shift-2"); base.mkdir(parents=True,exist_ok=True); out=base/"original-figures"; out.mkdir(exist_ok=True)
rows=[]; pending=None; originals={}
for pi,page in enumerate(doc):
    if pi==0: continue
    blocks=page.get_text("dict")["blocks"]; heads=[]
    for b in blocks:
        if b["type"]==0:
            t=" ".join("".join(s["text"] for s in l["spans"]) for l in b["lines"]); m=re.search(r"Question No\.\s*(\d+)\s*/ Question ID\s*(\d+)",t)
            if m: heads.append((b["bbox"][1],int(m[1]),m[2]))
    heads.sort()
    for b in sorted([b for b in blocks if b["type"]==1 and abs(b["bbox"][0]-37.383)<2],key=lambda b:b["bbox"][1]):
        h=[h for h in heads if h[0]<b["bbox"][1]]
        if h: q=h[-1][1:]
        elif pending: q=pending
        else: continue
        if rows and rows[-1]["id"]==q[1]: continue
        rect=fitz.Rect(b["bbox"]); lines=[]
        for tb in blocks:
            if tb["type"]!=0: continue
            for l in tb["lines"]:
                box=fitz.Rect(l["bbox"]); t="".join(s["text"] for s in l["spans"]).strip()
                if t and rect.contains(box.tl) and rect.y0<=box.y1<=rect.y1+4: lines.append((round(box.y0,1),round(box.x0,1),t))
        im=ImageOps.flip(Image.open(io.BytesIO(b["image"])).convert("RGB")); n=len(rows)+1; originals[n]=im
        groups=[]
        for y,x,t in sorted(lines):
            if groups and abs(y-groups[-1][0])<=3.5: groups[-1][1].append((x,t))
            else: groups.append([y,[(x,t)]])
        lines=[(round((y-rect.y0)*im.height/rect.height)," ".join(t for _,t in sorted(parts))) for y,parts in groups]
        rows.append(dict(n=n,id=q[1],part="A" if n<=20 else "B" if n<=70 else "C",sectionNumber=q[0],page=pi+1,sourceSize=list(im.size),lines=lines))
    if heads: pending=heads[-1][1:]
assert len(rows)==145 and sorted(int(q["id"]) for q in rows)==list(range(703501,703646))
key=dict(re.findall(r"\b(703\d{3})\s*\n\s*(Drop|[1-4](?: or [1-4])?)\s*\n",doc[-1].get_text()))
assert len(key)==145
# Full-width figure regions, with vertical limits checked against source artwork and question text.
# Graphical answer choices are separate crops rather than whole-question screenshots.
regions={
4:[0,65,672,400],13:[0,85,690,348],16:[0,82,677,228],44:[0,108,748,205],
71:[0,105,763,425],72:[0,85,757,431],75:[0,50,768,391],76:[0,67,804,409],
77:[0,226,784,553],80:[0,85,798,231],83:[0,40,751,335],94:[0,120,760,571],
98:[0,119,755,457],107:[0,70,787,355],115:[0,86,782,433],117:[0,90,743,490],
122:[0,124,794,370],128:[0,79,758,270],132:[0,58,759,325],
133:[0,85,500,512],140:[0,55,728,293],145:[0,100,762,419]}
# Two scientific panels in Q79: both are original source regions, with intervening question text removed.
regions[79]=[0,86,762,657]
option_regions={
8:[[0,105,352,322],[354,105,724,322],[0,324,352,527],[354,324,724,527]],
90:[[78,220,340,478],[380,220,650,478],[78,482,340,756],[380,482,650,756]],
123:[[0,128,380,440],[380,128,763,440],[0,450,380,757],[380,450,763,757]]}
def gitsha(b): return hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
def asset(q,box,option=None):
    im=originals[q["n"]]; x0,y0,x1,y1=box
    assert 0<=x0<x1<=im.width and 0<=y0<y1<=im.height
    assert (x1-x0,y1-y0)!=im.size
    crop=im.crop(box)
    if q["n"]==79 and option is None:
        # Remove only the question-text strip separating the original FACS and blot panels.
        from PIL import ImageDraw
        ImageDraw.Draw(crop).rectangle((0,343-y0,crop.width,439-y0),fill="white")
    name="figure-"+str(q["n"])+(("-option-"+str(option)) if option else "")+".png"; path=out/name
    crop.save(path,format="PNG",optimize=True)
    f=dict(kind="original-crop",page=q["page"],box=box,sourceSize=q["sourceSize"],file="original-figures/"+name,blobSha=gitsha(path.read_bytes()),alt=("Original graphical option "+str(option) if option else "Original scientific figure")+" for question "+str(q["n"]))
    if q["n"]==79 and option is None: f["sourceSegments"]=[[0,86,762,343],[0,439,762,657]]
    return f
# Native tables: manually verified against the original embedded artwork.
def table(head,rr): return "\n".join("| "+" | ".join(x)+" |" for x in [head]+rr)
tables={
34:(57,205,table(["Column X: Eukaryotic DNA polymerase","Column Y: Function"],[["A. δ","i. Base excision repair"],["B. ε","ii. Thymine dimer bypass"],["C. β","iii. Lagging strand"],["D. η","iv. Leading strand"]])),
40:(80,252,table(["Column X","Column Y"],[["A. TLR5","i. Profilin"],["B. TLR3","ii. Unmethylated CpG DNA"],["C. TLR12","iii. Flagellin"],["D. TLR9","iv. dsRNA"],["E. TLR4","v. ssRNA"],["F. TLR7","vi. LPS"]])),
84:(73,210,table(["Species","Intrinsic growth rate (r)","Carrying capacity (K)"],[["A","2.5","500"],["B","0.8","1000"]])),
93:(83,270,table(["Column X","Column Y"],[["A. Phylloclade","I. Acacia"],["B. Cladode","II. Euphorbia"],["C. Phyllode","III. Pistia"],["D. Inflated petiole","IV. Opuntia"]])),
99:(87,300,table(["Column X","Column Y"],[["A. Paramylon","I. Bacillariophyceae"],["B. Starch","II. Phaeophyceae"],["C. Laminarin","III. Charophyceae"],["D. Chrysolaminarin","IV. Euglenophyceae"]])),
105:(83,340,table(["Column X","Column Y"],[["A. Gleization","I. Low rainfall arid climates"],["B. Laterization","II. High rainfall or low-lying areas associated with poor drainage"],["C. Podzolization","III. Humid environments in the tropical and subtropical regions"],["","IV. Cool, moist climates of the mid-latitude regions"]])),
113:(66,405,table(["Surgical experiments","Outcomes"],[["A. Early wing bud progress zone is transplanted to a late wing bud after the formation of zeugopod","An extra set of ulna and radius is formed"],["B. An extra ZPA is transplanted to anterior limb bud mesoderm after the formation of stylopod","Pattern duplication of ulna, radius and digits occurs"],["C. Late wing bud progress zone, after the formation of zeugopod, is transplanted to an early wing bud that has just formed stylopod","Formation of autopod will be affected"],["D. Early leg mesenchyma is transplanted just beneath the wing AER after the formation of stylopod","Distal leg structures develop at the end of the wing"]])),
125:(85,310,table(["Column X","Column Y"],[["A. Black-tailed Godwit","I. Arctic Tundra"],["B. Comb Duck","II. Iceland or Russia"],["C. Ruff","III. Madagascar and South Asia"],["D. Spotted Redshank","IV. Scandinavia"]])),
130:(80,300,table(["Column X","Column Y"],[["A. Bacillus subtilis","i. Albert stain"],["B. Mycobacterium leprae","ii. Malachite green"],["C. Pseudomonas flagella","iii. Lactophenol cotton blue"],["D. Volutin granules of C. diphtheriae","iv. Gram stain"],["E. Cultured fungi","v. Silver stain"],["F. Klebsiella capsule","vi. Ziehl Neelsen stain"],["G. Clostridium endospore","vii. India ink"]])),
137:(65,350,table(["Column X","Column Y"],[["A. Translated protein acts as a repressor (translational feedback)","i. Stringent response"],["B. Production of ppGpp in response to amino acid starvation, which in turn regulates transcription by binding to β subunit of RNA polymerase","ii. Ribosomal protein operon regulation"],["C. Regulation of bacterial mRNA translation in cis","iii. sRNA (small RNA) and chaperone require pairing with mRNA"],["D. Regulation of bacterial mRNA translation in trans","iv. Riboswitches that bind a ligand"]])),
138:(54,285,table(["Column X","Column Y"],[["A. Thrips","i. Blattodea"],["B. Lacewings","ii. Dermaptera"],["C. Termites","iii. Phasmatodea"],["D. Earwigs","iv. Thysanoptera"],["E. Stick insects","v. Neuroptera"]])),
139:(173,335,table(["Prey type","Energy gained","Handling time","Search time"],[["Prey₁","E₁","h₁","S₁"],["Prey₂","E₂","h₂","S₂"]])),
142:(79,260,table(["Post-translational modification","Amino acid residue(s)"],[["A. Phosphorylation","Histidine"],["B. Ubiquitination","Lysine, N-terminal Methionine"],["C. O-linked glycosylation","Asparagine"],["D. Hydroxylation","Proline, Cysteine"]]))}
# Explicit stems/options for graphical choices and source math/table OCR errors.
stems={
1:"(2025)²⁰²⁵ − (2025)²⁰²⁴ is NOT divisible by",
2:"Choose the arrangement in the increasing order of size for an average human being:-\n\nA: arm, B: toe, C: head, D: heart.",
3:"Three positive integers a, b, c, have a sum of 15. Then the minimum value of (a−2)² + (b−2)² + (c−2)² would be",
4:"The diagram shows the rate of diamonds of different sizes. Of what size is the largest diamond that can be purchased for Rs. 4.5 lakh?\n\n[[figure]]",
8:"The masses and weights of some objects on the Moon were plotted against the same quantities on the Earth. The two graphs would appear as",
13:"The bubble plot shows the relationship of Crop yield with precipitation and temperature. The size of the bubble is proportional to temperature. Which one of the following inferences CANNOT be drawn from the given plot?\n\n[[figure]]",
16:"Starting with a single triangle, every iteration adds smaller triangles at each of the vertices inside the previous triangle as shown in the figure. The number of vertices in the next iteration is:\n\n[[figure]]",
20:"Waters having three different colours (Red-R, Green-G, Blue-B) and temperatures: 4°C (R), 8°C (G) & 2°C (B), are put in a jar. How would these colours appear in the jar initially?",
75:"ΔG° of a reaction shows the following temperature dependence.\n\n[[figure]]\n\nWhat is the expected dependence of Kₑq of the reaction on the temperature, where C is a temperature-independent constant?",
79:"Breast cancer stem cells may be identified by analyzing the CD24/CD44 phenotype of a breast tumor. CD24/CD44 stained cells were analyzed by flow cytometry and the analysis is shown below.\n\nFurther analyses of the sorted cells from different quadrants (Q1 to Q4) by immunoblotting revealed the following results. The dotted lines represent lanes with negligible signal.\n\n[[figure]]\n\nBased on the above results, which phenotype is associated with the maximum number of breast cancer stem cells?",
90:"If planaria is cut in transverse, active Wnt signaling in the posterior side of the head piece is essential for the regeneration of a tail. Students were investigating the role of gene abc in this process. They find that overexpressing abc in the head piece blocks tail regeneration. However, overexpressing constitutively active β-catenin along with abc in the severed head piece allows tail formation.\n\nWhich one of the following pathways correctly depicts the role of abc and β-catenin in planarian tail regeneration?",
123:"Presence of E-cadherin activates the Hippo pathway in the inner cell mass (ICM). Experimentally eliminating E-cadherin disrupts both apicobasal polarity and specification of the ICM and trophoectoderm lineages. Which one of the following schemes leads to pluripotency?",
133:"The phylogeny given below depicts the evolutionary relationships and branch lengths of species found in three spider communities, X, Y, and Z, along with a table showing their absence (0) and presence (1) in these communities.\n\n[[figure]]\n\n"+table(["Species","X","Y","Z"],[["1","1","1","1"],["2","0","1","1"],["3","0","1","0"],["4","0","0","0"],["5","0","0","0"],["6","1","0","0"],["7","1","0","1"]])+"\n\nWhich one of the following options gives the correct values of phylogenetic diversity for these communities?",
145:"The figure below shows the genes (a, b, c, d, f, l, m, n) that are expressed in cell types 1, 2, and 3 because of the concentration of morphogen signaling received by these cells.\n\n[[figure]]\n\nWhich one of the following statements is correct about the pattern of gene expression induced by the morphogen?\n\nThe transcription factor activated by the morphogen has:"}
opts={
2:["A, B, C, D","B, D, C, A","A, B, D, C","B, C, D, A"],
4:["1.5 carat","2.25 carat","2.5 carat","4.5 carat"],
8:["Graph pair 1","Graph pair 2","Graph pair 3","Graph pair 4"],
9:["314 cm²","392.5 cm²","471 cm²","785 cm²"],
20:["Top to bottom: R, G, B","Top to bottom: G, B, R","Top to bottom: B, G, R","Top to bottom: G, R, B"],
34:["A (iii), B (iv), C (i), D (ii)","A (iv), B (iii), C (i), D (ii)","A (iv), B (iii), C (ii), D (i)","A (iii), B (iv), C (ii), D (i)"],
40:["A-iii, B-v, C-i","A-iii, D-ii, F-v","C-i, D-ii, F-iv","B-iv, E-vi, F-i"],
56:["10⁶","10⁸","10⁹","10¹⁰"],
75:["Kₑq = C","Kₑq = C × e^(1/T)","Kₑq = C × e^(−T)","Kₑq = −RT ln(C)"],
76:["It contains only β sheets.","It has to be an alternate α/β fold.","It has to be a mixed α+β fold.","It belongs to either alternate α/β or mixed α+β fold."],
77:["T, T, T","T, T, F","T, F, T","F, T, T"],
79:["CD24⁻/CD44⁻","CD24⁺/CD44⁺","CD24⁻/CD44⁺","CD24⁺/CD44⁻"],
90:["Pathway 1","Pathway 2","Pathway 3","Pathway 4"],
93:["A-I, B-II, C-III, D-IV","A-II, B-III, C-I, D-IV","A-II, B-IV, C-I, D-III","A-III, B-IV, C-II, D-I"],
99:["A-II, B-III, C-I, D-IV","A-IV, B-III, C-II, D-I","A-III, B-II, C-I, D-IV","A-I, B-IV, C-III, D-II"],
105:["A-I, B-III, C-II","A-III, B-II, C-IV","A-I, B-IV, C-III","A-II, B-III, C-IV"],
123:["Scheme 1","Scheme 2","Scheme 3","Scheme 4"],
125:["A-III, B-IV, C-I, D-II","A-II, B-III, C-I, D-IV","A-I, B-II, C-III, D-IV","A-II, B-III, C-IV, D-I"],
128:["A – C2′-exo; B – O4′-exo; C – C3′-endo; D – O4′-endo","A – C2′-endo; B – O4′-endo; C – C3′-endo; D – O4′-exo","A – C2′-endo; B – O4′-exo; C – C3′-exo; D – O4′-exo","A – C2′-exo; B – O4′-endo; C – C3′-exo; D – O4′-endo"],
130:["A-iv, C-iii, E-v","B-vi, F-ii, A-i","A-i, B-vi, F-vii","E-iii, C-v, D-i"],
133:["X=7.0, Y=4.5, Z=8.0","X=8.0, Y=6.0, Z=7.0","X=7.0, Y=4.0, Z=7.0","X=7.0, Y=3.5, Z=6.0"],
137:["A (iv), B (i), C (ii), D (iii)","A (i), B (iv), C (ii), D (iii)","A (iv), B (ii), C (i), D (iii)","A (ii), B (i), C (iv), D (iii)"],
138:["A-ii, B-iii, C-iv, D-v, E-i","A-iii, B-i, C-v, D-iv, E-ii","A-i, B-iv, C-ii, D-iii, E-v","A-iv, B-v, C-i, D-ii, E-iii"],
139:["Only when S₁ < [(E₁h₂) / E₂] − h₁","Only when S₁ > [(E₁h₂) / E₂] − h₁","Whenever S₂ < [(E₁h₂) / E₂] − h₁","Whenever S₂ > [(E₁h₂) / E₂] − h₁"]}
fix={"quickliy":"quickly","andi weights":"and weights","cyliinder":"cylinder","U1e":"the","ptanted":"planted","sapl:ings":"saplings","liand":"land","not ess":"not less","'nferences":"inferences","triang.les":"triangles","B!ue":"Blue","Eukarvotic":"Eukaryotic","La ooing":"Lagging","alll":"all","a~I":"all","Filaqelli:n":"Flagellin","dsiRNA":"dsRNA","we:ls":"wells","wens":"wells","hadl":"had","foUowing":"following","aUosteric":"allosteric","alllosteric":"allosteric","feedback-·nsensitive":"feedback-insensitive","feedback-'nsensitive":"feedback-insensitive","transienUy":"transiently","enzyma ic":"enzymatic","reactiions":"reactions","underest:imated":"underestimated","interterence":"interference","Haldane1s":"Haldane's","~ncrease":"increase","Strutevant":"Sturtevant","ceUs":"cells","analys,is":"analysis","conduded":"concluded","at east":"at least","fo.llowing":"following","mutatiions":"mutations","th's":"this","fo~lowing":"following","cystelne":"cysteine","leudne":"leucine","praline":"proline","fol ow":"follow","opf on":"option","opfon":"option","structurail":"structural","p~ant":"plant","w'th":"with","lnnated":"Inflated","drcular":"circular","folilowed":"followed","perlormed":"performed","descr:ibes":"describes","Hindlll":"HindIII","s.ite":"site","'in palisade":"in palisade","foillowing":"following","Lowlight":"Low light","be1low":"below","tab!le":"table","dimatic":"climatic","ra·nfall":"rainfall","rainfaU":"rainfall","Co:lumn":"Column","be:low":"below","cytop:lasmic":"cytoplasmic","potentia~":"potential","ext,inction":"extinction","represen s":"represents","statemenUs":"statements","onily":"only","matjngs":"matings","maile":"male","dep.icted":"depicted","fema~e":"female","selectab!le":"selectable","I-Seel":"I-SceI","ce:11s":"cells","wm be":"will be","w·m":"will","GFP-pos.itive":"GFP-positive","neomycin-res;istant":"neomycin-resistant","a1II":"all","Don y":"D only","tab e":"table","folllowing":"following","adds (labeled":"acids (labeled","spedfic":"specific","lep,rae":"leprae","flaQella":"flagella","Q reen":"green","funqi":"fungi","Olostridium":"Clostridium","vatues":"values","un·ts":"units","dep;icts":"depicts","ac s":"acts","hinding":"binding","smaill":"small","liaand":"ligand","Co1lumn":"Column","HandUng":"Handling","beiow":"below","fi:ltration":"filtration","SOS-PAGE":"SDS-PAGE","rkely":"likely","ilinked":"linked","comp!lex":"complex","!list":"list","res.idues":"residues","N-terminaf":"N-terminal","O-lin ked":"O-linked","Pro line":"Proline","Cystei ne":"Cysteine","typicaUy":"typically","fthan":"f than", "Band":"B and","Aand":"A and","Cand":"C and","Dand":"D and","Conly":"C only","Aonly":"A only","Bonly":"B only","Donly":"D only"}
def clean(t):
    for a,b in fix.items(): t=t.replace(a,b)
    t=re.sub(r"\s+([,.;:?!])",r"\1",t)
    return re.sub(r"[ \t]+"," ",t).strip()
def reflow(lines):
    result=[]
    for y,t in lines:
        t=clean(t)
        if not t: continue
        if t.startswith("|") or t=="[[figure]]": result.append("\n"+t+"\n"); continue
        if re.match(r"^[A-Ha-h][.)]\s",t) or re.match(r"^(Which |Choose |Select |Based on |Following |The following |What |Further |Given below )",t): result.append("\n"+t)
        else: result.append(t)
    return re.sub(r"\n{3,}","\n\n"," ".join(result).replace(" \n","\n").replace("\n ","\n")).strip()
draft=[]
for q in rows:
    n=q["n"]
    if q["id"] == "703589":
        draft.append(dict(n=n,id=q["id"],part=q["part"],options=[],optionText=[],
                          stem="This question is not displayed or scored.",withheld=True))
        key[q["id"]]="excluded"
        continue
    lines=q["lines"]; marks=[(i,int(m[1])) for i,(_,t) in enumerate(lines) if (m:=re.match(r"^([1-4])\s*\.{1,2}\s*",t))]
    seq=next((marks[i:i+4] for i in range(len(marks)-3) if [x[1] for x in marks[i:i+4]]==[1,2,3,4]),None)
    if not seq and n not in opts: raise ValueError(("Missing choices",n))
    stemlines=lines[:seq[0][0]] if seq else []
    choices=[]
    if seq:
        for j,(idx,_) in enumerate(seq):
            end=seq[j+1][0] if j<3 else len(lines)
            text=" ".join(t for _,t in lines[idx:end])
            choices.append(clean(re.sub(r"^[1-4]\s*\.{1,2}\s*","",text)))
    if n in regions:
        box=regions[n]; lo,hi=box[1],box[3]
        before=[(y,t) for y,t in stemlines if y<lo]
        after=[(y,t) for y,t in stemlines if y>=hi]
        stem=reflow(before)+"\n\n[[figure]]"+("\n\n"+reflow(after) if after else "")
    elif n in tables:
        lo,hi,t=tables[n]; stem=reflow([(y,s) for y,s in stemlines if y<lo])+"\n\n"+t+"\n\n"+reflow([(y,s) for y,s in stemlines if y>=hi])
    else: stem=reflow(stemlines)
    stem=stems.get(n,stem); choices=opts.get(n,choices)
    assert stem.strip() and len(choices)==4 and all(t.strip() for t in choices),(n,stem,choices)
    record=dict(n=n,id=q["id"],part=q["part"],sectionNumber=q["sectionNumber"],options=[q["id"]+"-local-"+str(i) for i in range(1,5)],optionIdStatus="Original option IDs not printed; internal identifiers preserve printed choice positions.",stem=stem,optionText=choices)
    if n in regions: record["figure"]=asset(q,regions[n])
    if n in option_regions: record["optionFigures"]=[asset(q,box,i) for i,box in enumerate(option_regions[n],1)]
    draft.append(record)
# The draft is intentionally not a release manifest. Editorial verification must precede publication.
(base/"native-transcription.draft.json").write_text(json.dumps(draft,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
(base/"printed-key.draft.json").write_text(json.dumps(key,indent=2)+"\n")
print("Draft questions",len(draft),"options",sum(len(x["optionText"]) for x in draft),"source figures",len(list(out.glob("*.png"))),"printed keys",len(key))
