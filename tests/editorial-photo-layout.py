"""Check only scientific/editorial image presentation, not unrelated site pages."""
import json
import mimetypes
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright

DIST=Path(__file__).resolve().parents[1]/"dist"
OUT=Path("editorial-photo-preview")
OUT.mkdir(exist_ok=True)
ORIGIN="https://preview.test"
SELECTOR=":is(.home-story-media,.dw-feature-media,.dw-card-media,.dw-hero,.dw-mechanism,.ep-image,.ex-gateway,.ex-picture,.ex-line,.bio-story-figure,.bio-story-card-link,.bio-fact-image,.bio-discover-card figure) img"
# Use the actual key photos, with a dimension-matched fixture for unavailable external
# assets. Geometry tests remain deterministic and never edit source image bytes.
class Photos(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sizes={}
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="img" and a.get("src","").startswith("https://"):
            try:self.sizes[a["src"]]=(int(a["width"]),int(a["height"]))
            except (KeyError,ValueError):pass

paths=["/","/biology/"]
paths.extend("/"+f.parent.relative_to(DIST).as_posix()+"/" for f in sorted((DIST/"explore").rglob("index.html")))
sizes={}
for path in paths:
    f=DIST/path.strip("/")/"index.html"
    parser=Photos()
    parser.feed(f.read_text(encoding="utf-8"))
    sizes.update(parser.sizes)
actual={}
fallback=set()
def serve(route):
    url=urlsplit(route.request.url)
    if url.netloc=="preview.test":
        file=(DIST/url.path.lstrip("/")).resolve()
        if file.is_dir():file=file/"index.html"
        if DIST not in file.parents or not file.is_file():return route.fulfill(status=404,body="Missing fixture")
        return route.fulfill(path=file,content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")
    if route.request.resource_type!="image":return route.abort()
    key=route.request.url
    if key not in sizes:return route.abort()
    if "hydrothermal-vent" in key or "Axolot" in unquote(key):
        if key not in actual:
            try:
                response=route.fetch(timeout=12000)
                if response.ok and response.headers.get("content-type","").startswith("image/"):
                    actual[key]=(response.body(),response.headers["content-type"])
                else:actual[key]=None
            except Exception:actual[key]=None
        if actual[key]:
            body,ctype=actual[key]
            return route.fulfill(status=200,body=body,content_type=ctype)
    w,h=sizes[key]
    fallback.add(key)
    # The colored perimeter makes any clipping or distortion apparent in test screenshots.
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><rect width="{w}" height="{h}" fill="#587b6b"/><rect x="2%" y="2%" width="96%" height="96%" fill="#d8e8d9" stroke="#d09236" stroke-width="{min(w,h)*.025}"/><path d="M0 0L{w} {h}M0 {h}L{w} 0" stroke="#284739" stroke-width="{min(w,h)*.015}"/></svg>'
    return route.fulfill(status=200,body=svg,content_type="image/svg+xml")
CHECK="""img=>{
 const r=img.getBoundingClientRect(),s=getComputedStyle(img);
 const ratio=img.naturalWidth/img.naturalHeight, displayed=r.width/r.height;
 const bad=[];
 if(!img.complete||!img.naturalWidth||!r.width||!r.height)bad.push('not loaded');
 if(s.objectFit!=='contain')bad.push('object-fit '+s.objectFit);
 if(Math.abs(displayed/ratio-1)>.035)bad.push('distorted or letterboxed dimensions');
 if(parseFloat(s.borderTopLeftRadius)<8)bad.push('missing rounded corners');
 if(s.clipPath!=='none'||s.maskImage!=='none')bad.push('clipping or masking');
 for(let a=img.parentElement;a&&a!==document.body;a=a.parentElement){
   const p=getComputedStyle(a),b=a.getBoundingClientRect();
   if(['hidden','clip'].includes(p.overflowX)&&(r.left<b.left-1||r.right>b.right+1))bad.push('horizontal clipping '+a.className);
   if(['hidden','clip'].includes(p.overflowY)&&(r.top<b.top-1||r.bottom>b.bottom+1))bad.push('vertical clipping '+a.className);
 }
 return {src:img.getAttribute('src'),ratio,displayed,fit:s.objectFit,radius:s.borderTopLeftRadius,bad};
}"""
report=[]
failures=[]
with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width,height in [(1440,1000),(390,844)]:
        ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce",color_scheme="light")
        ctx.route("**/*",serve)
        page=ctx.new_page()
        for theme in ("light","dark"):
            page.goto(ORIGIN+"/",wait_until="domcontentloaded")
            page.locator(".theme-floater [data-theme-choice="+theme+"]").click()
            for path in paths:
                try:
                    assert page.goto(ORIGIN+path,wait_until="domcontentloaded").status==200
                    page.evaluate("document.fonts.ready")
                    images=page.locator(SELECTOR)
                    checked=0
                    for img in images.all():
                        if not img.is_visible():continue
                        img.scroll_into_view_if_needed()
                        img.evaluate("i=>i.decode()")
                        result=img.evaluate(CHECK)
                        if result["bad"]:failures.append({"path":path,"width":width,"theme":theme,**result})
                        checked+=1
                    if checked:
                        report.append({"path":path,"width":width,"theme":theme,"images":checked})
                    if path in ("/","/explore/","/explore/wonders/","/explore/discoveries/the-salamander-that-rebuilds-a-limb/"):
                        page.evaluate("window.scrollTo(0,0)")
                        page.screenshot(path=str(OUT/((path.strip("/").replace("/","-") or "home")+f"-{width}-{theme}.png")),animations="disabled",full_page=True)
                except Exception as error:
                    failures.append({"path":path,"width":width,"theme":theme,"error":str(error)})
        ctx.close()
    browser.close()
summary={"checks":report,"actual_key_photos":[url for url,data in actual.items() if data],"dimension_fixtures":sorted(fallback),"failures":failures}
(OUT/"audit.json").write_text(json.dumps(summary,indent=2))
print(json.dumps({"pages":len({c["path"] for c in report}),"image_checks":sum(c["images"] for c in report),"actual_key_photos":summary["actual_key_photos"],"failures":failures},indent=2),flush=True)
assert report and not failures,failures
