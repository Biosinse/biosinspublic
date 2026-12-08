"""Generate separate high-quality WebP display renditions from byte-verified R2 originals.
Never modify originals, crop pixels, stretch proportions, or upscale.
"""
import hashlib
import io
import json
from pathlib import Path
from urllib.request import Request, urlopen
from PIL import Image, ImageOps, ImageChops, ImageStat

BASE = "https://media.biosins.com/media/v1/"
SOURCES = {
    "lost-city": ("74472f5afb625812c5b2599d2ed2eacf4df27092227fb48f81871fa9cc6b2639", (2048,1536)),
    "murchison": ("9d263d88fb326acbfa4a037e72980a3cf034ac543f121fb30a737bd9ba3119e3", (5000,3370)),
    "stromatolite": ("c86f5725c7b77204cf75ef7852a3b2e120050cd1647dc5d2be2adb8bcc8feeb7", (3190,2377)),
}
folder = Path("assets/study/unit09/a1/display")
folder.mkdir(parents=True, exist_ok=True)
report = {}
for name, (digest, dimensions) in SOURCES.items():
    url = f"{BASE}{digest}/assets/study/unit09/a1/{name}.jpg"
    with urlopen(Request(url, headers={"User-Agent":"BioSins image quality audit"}),timeout=60) as response:
        raw = response.read()
    assert hashlib.sha256(raw).hexdigest() == digest, name
    with Image.open(io.BytesIO(raw)) as source:
        assert source.size == dimensions, (name, source.size)
        source = ImageOps.exif_transpose(source)
        profile = source.info.get("icc_profile")
        source = source.convert("RGB")
        report[name] = {"original_url":url,"original_sha256":digest,"original_bytes":len(raw),"variants":[]}
        for width in (768, 1440):
            target = source.copy()
            target.thumbnail((width,round(source.height*width/source.width)),Image.Resampling.LANCZOS)
            assert abs(target.width/target.height-source.width/source.height)<0.005
            file = folder / f"{name}-{width}.webp"
            options = {"quality":95,"method":6}
            if profile: options["icc_profile"]=profile
            target.save(file,"WEBP",**options)
            with Image.open(file) as variant:
                assert variant.size == target.size
                diff = ImageStat.Stat(ImageChops.difference(target,variant.convert("RGB")))
                mean_error = sum(diff.mean)/3
                assert mean_error<3.0, (name,width,mean_error)
            size=file.stat().st_size
            assert size<len(raw), (name,width,size,len(raw))
            report[name]["variants"].append({"path":file.as_posix(),"width":target.width,"height":target.height,"bytes":size,"mean_channel_error":round(mean_error,3)})
Path("a1-display-quality.json").write_text(json.dumps(report,indent=2)+"\n")
print(json.dumps(report,indent=2))
