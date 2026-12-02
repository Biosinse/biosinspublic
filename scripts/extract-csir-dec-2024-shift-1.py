import hashlib,json,pathlib,sys
import fitz
from PIL import Image,ImageOps
base=pathlib.Path("data/papers/csir-2024-december-shift-1")
spec=json.loads((base/"figure-index.draft.json").read_text())
pdf=pathlib.Path(sys.argv[1])
assert hashlib.sha256(pdf.read_bytes()).hexdigest()==spec["sourceSha256"]
doc=fitz.open(pdf)
out=base/"original-figures"
out.mkdir(exist_ok=True)
for a in spec["assets"]:
    pix=fitz.Pixmap(doc,a["xref"])
    if pix.colorspace.n!=3: pix=fitz.Pixmap(fitz.csRGB,pix)
    im=ImageOps.flip(Image.frombytes("RGB",(pix.width,pix.height),pix.samples))
    assert list(im.size)==a["sourceSize"]
    x0,y0,x1,y1=a["box"]
    assert 0<=x0<x1<=im.width and 0<=y0<y1<=im.height
    crop=im.crop(a["box"])
    assert crop.size!=im.size
    crop.save(out/a["path"],format="PNG",optimize=True)
assert len(list(out.glob("*.png")))==28
