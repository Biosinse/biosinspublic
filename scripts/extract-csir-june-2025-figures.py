"""One-time source-verified extraction; never publish the PDF or question artwork."""
import hashlib, json, pathlib, sys
import fitz
from PIL import Image, ImageOps
source=pathlib.Path(sys.argv[1])
expected="9820e91f20d226697a60a1c383691b2dd6a9de80121a2474e74ac33cf6659161"
if hashlib.sha256(source.read_bytes()).hexdigest()!=expected:
    raise SystemExit("PDF bytes differ from the uploaded, reviewed source")
base=pathlib.Path("data/papers/csir-2025-june")
spec=json.loads((base/"figure-index.draft.json").read_text())["assets"]
xrefs={5:1598,20:1583,22:1462,72:1090,74:1290,77:1272,86:1174,88:1097,96:1278,97:1181,102:1137,109:1104,113:1316,114:1252,118:1168,122:1232,125:1193,131:1246,133:1053,141:1225,143:1265}
doc=fitz.open(source)
out=base/"original-figures"
out.mkdir(exist_ok=True)
for asset in spec:
    n=asset["n"]
    pix=fitz.Pixmap(doc,xrefs[n])
    if pix.colorspace.n!=3:
        pix=fitz.Pixmap(fitz.csRGB,pix)
    image=ImageOps.flip(Image.frombytes("RGB",(pix.width,pix.height),pix.samples))
    if list(image.size)!=asset["sourceSize"]:
        raise SystemExit(f"Wrong source dimensions: Q{n}")
    crop=image.crop(asset["box"])
    if crop.width<=0 or crop.height<=0 or crop.size==image.size:
        raise SystemExit(f"Unsafe crop: Q{n}")
    name=pathlib.Path(asset["path"]).name
    crop.save(out/name,format="PNG",optimize=True)
    print(name,crop.size)
assert len(list(out.glob("*.png")))==29
