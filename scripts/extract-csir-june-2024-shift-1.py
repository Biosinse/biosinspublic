"""Build the reviewed native release from the exact supplied PDF, never serve whole question scans."""
import hashlib, json, pathlib, sys, io
import fitz
from PIL import Image, ImageOps
base=pathlib.Path("data/papers/csir-2024-june-shift-1")
idx=json.loads((base/"source-index.draft.json").read_text())
draft=json.loads((base/"native-transcription.draft.json").read_text())["rows"]
src=pathlib.Path(sys.argv[1])
assert hashlib.sha256(src.read_bytes()).hexdigest()==idx["sourceSha256"]
doc=fitz.open(src)
out=base/"original-figures";out.mkdir(exist_ok=True)
# Crop coordinates in the original embedded English artwork, except the three page-render crops documented below.
boxes={13:[65,130,900,720],14:[0,70,718,340],16:[0,85,725,335],19:[0,65,730,353],31:[220,215,870,685],41:[0,190,860,435],51:[50,120,1220,755],58:[0,80,881,300],82:[70,295,1200,925],86:[0,585,862,810],89:[60,205,1210,940],95:[0,150,860,490],96:[50,135,1220,667],102:[70,125,1200,880],107:[105,310,955,550],108:[60,185,1200,335],117:[65,250,880,865],120:[400,235,900,675],126:[60,230,1200,550],136:[60,225,1220,640],137:[60,210,1220,785],139:[60,210,1220,750],140:[235,340,855,760],144:[0,65,817,410]}
option_boxes={91:[[0,105,861,245],[0,250,861,385],[0,392,861,537],[0,544,861,691]],104:[[80,110,350,300],[370,110,650,300],[80,301,350,495],[370,301,650,495]],127:[[80,315,1200,580],[80,590,1200,825],[80,830,1200,1065],[80,1072,1200,1310]]}
# Q107 and Q140: matching bilingual counterpart has legible original scientific artwork, with English labels.
# Q117: stem and graph are on page 142; the English options are on page 143.
rendered={107:(129,150/72),140:(182,150/72),117:(142,1.6)}
def gitsha(b):return hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
def image_for(n):
    q=idx["rows"][n-1]
    if n in rendered:
        page,scale=rendered[n]
        pix=doc[page-1].get_pixmap(matrix=fitz.Matrix(scale,scale),alpha=False)
        return Image.frombytes("RGB",(pix.width,pix.height),pix.samples),page
    page=q["page"]; rect=fitz.Rect(q["sourceBox"])
    matches=[b for b in doc[page-1].get_text("dict")["blocks"] if b["type"]==1 and max(abs(x-y) for x,y in zip(b["bbox"],rect))<0.1]
    assert len(matches)==1,(n,page,len(matches))
    im=Image.open(io.BytesIO(matches[0]["image"])).convert("RGB")
    return (im if q["fullPageScan"] else ImageOps.flip(im)),page
def asset(n,box,alt,option=None):
    im,page=image_for(n);x0,y0,x1,y1=box
    assert 0<=x0<x1<=im.width and 0<=y0<y1<=im.height,(n,im.size,box)
    assert (x1-x0,y1-y0)!=im.size
    name=f"figure-{n}"+(f"-option-{option}" if option else "")+".png"
    path=out/name
    if n==13 and option is None:
        # The two original figures straddle a question sentence, already rendered as native text.
        # Copy only the two scientific panels at their exact source offsets onto the crop canvas.
        crop=Image.new("RGB",(x1-x0,y1-y0),"white")
        for top,bottom in [(y0,370),(435,y1)]:
            crop.paste(im.crop((x0,top,x1,bottom)),(0,top-y0))
    else:
        crop=im.crop(box)
    crop.save(path,format="PNG",optimize=True)
    return dict(kind="original-crop",page=page,box=box,sourceSize=list(im.size),file="original-figures/"+name,blobSha=gitsha(path.read_bytes()),alt=alt)
# Official NTA final key, 11 September 2024, page 5, 26 July first shift.
key_columns=[
"3 1 4 1 2 3 4 4 1 3 2 3 4 3 2 4 3 1 2 1 4 4 1 3 4 3 3 3 4 2 4 3 2 4 4 2 3 4 1 4 2 1 2 2 1 1 3 3 3 2",
"1 3 4 3 4 1 2 1 2 2 2 3 4 2 1 2 3 1 2 2 4 3 2 3 2 1 3 4 3 2 3 4 1 3 3 2 3 3 4 2 2 2 1 2 2 2 4 1 2 2",
"4 3 1 4 2 2 2 4 3 2 3 4 3 2 1 4 4 1 3 4 2 2 1 4 1 3 1 1 2 1/2 3 4 4 3 2 3 1 3 3 1 4 2 2 2 3"]
key={}
for start,col in zip([703501,703551,703601],key_columns):
    for i,ans in enumerate(col.split()):key[str(start+i)]=[int(x) for x in ans.split("/")]
assert len(key)==145 and key["703630"]==[1,2]
rows=[]
for i,q in enumerate(draft):
    n=i+1; assert q["n"]==n and q["id"]==idx["rows"][i]["id"]
    assert q["part"]==("A" if n<=20 else "B" if n<=70 else "C")
    assert q["stem"].strip() and len(q["optionText"])==4 and len(set(q["optionText"]))==4 and all(x.strip() for x in q["optionText"])
    assert bool(q.get("figureRequired"))==(n in boxes)
    assert bool(q.get("optionFiguresRequired"))==(n in option_boxes)
    r={k:q[k] for k in ("n","id","part","stem","optionText","options")}
    r["optionIdStatus"]="Original option IDs not printed; internal identifiers preserve original option positions."
    if n in boxes:r["figure"]=asset(n,boxes[n],q["figureAlt"])
    if n in option_boxes:r["optionFigures"]=[asset(n,b,f"Original graphical choice {j} for question {n}",j) for j,b in enumerate(option_boxes[n],1)]
    rows.append(r)
assert len(rows)==145 and len(list(out.glob("*.png")))==36
def jsonbytes(x):return (json.dumps(x,ensure_ascii=False,indent=2)+"\n").encode()
data=jsonbytes(rows);(base/"native-questions.json").write_bytes(data)
manifest=dict(format="native-v2",reviewStatus="approved",figurePolicy="original-crops-only",nativeBlobSha=gitsha(data),source="User-supplied June 2024 Shift 1, 26 July 2024; original English question order and IDs. Source PDF checksum verified. Figure-only original artwork; Q107 and Q140 use matching legible English-labelled figures from the bilingual counterpart, Q117 figure from preceding source page. Q13 joins the two original figure panels without the intervening sentence. Original option IDs absent; local option identifiers preserve printed order. Targeted editorial proofreading, not a second independent full audit.",keySource="https://www.nta.ac.in/Download/Notice/Notice_20240911185103.pdf#page=5",answerKeyType="official-source-copy",answerKey={r["id"]:[r["options"][j-1] for j in key[r["id"]]] for r in rows},answerNotes={"703630":"NTA final answer key dated 11 September 2024 accepts option 1 or option 2."})
(base/"manifest.json").write_bytes(jsonbytes(manifest))
print("Native questions",len(rows),"options",sum(len(r["optionText"]) for r in rows),"original figure assets",len(list(out.glob("*.png"))),"official key entries",len(key))
