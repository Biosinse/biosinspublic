"""Audit only the Card/List toggle, on every generated directory that exposes it."""
import json
import mimetypes
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from r2_artwork import serve_r2_artwork

DIST=Path(__file__).resolve().parents[1]/"dist"
OUT=Path("directory-list-preview")
OUT.mkdir(exist_ok=True)
ORIGIN="https://preview.test"
VOID={"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}

class DirectoryDetector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack=[]
        self.counts=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        classes=set(a.get("class","").split())
        if tag=="a" and "directory-card" in classes and self.stack and self.stack[-1][1] is not None:
            self.counts[self.stack[-1][1]]+=1
        if tag not in VOID:
            index=None
            if "directory-grid" in classes:
                index=len(self.counts)
                self.counts.append(0)
            self.stack.append((tag,index))
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
        if tag not in VOID:self.handle_endtag(tag)
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:
                del self.stack[i:]
                break

def routes():
    result=[]
    for file in sorted(DIST.rglob("index.html")):
        source=file.read_text(encoding="utf-8")
        if source.count("directory-card")<7 or "directory-grid" not in source:
            continue
        parser=DirectoryDetector()
        parser.feed(source)
        if max(parser.counts,default=0)>=7:
            relative=file.parent.relative_to(DIST).as_posix()
            result.append("/" if relative=="." else "/"+relative+"/")
    return result

def serve(route):
    # Load exact approved SSC/General Studies PNGs; other local assets are unchanged.
    if serve_r2_artwork(route):return
    url=urlsplit(route.request.url)
    if url.netloc!="preview.test":return route.abort()
    file=(DIST/url.path.lstrip("/")).resolve()
    if file.is_dir():file=file/"index.html"
    if DIST not in file.parents or not file.is_file():
        return route.fulfill(status=404,body="Missing fixture")
    route.fulfill(path=file,content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")

SNAPSHOT="""grids=>grids.map(g=>({
  columns:getComputedStyle(g).gridTemplateColumns,
  cards:[...g.querySelectorAll(':scope > a.directory-card')].map(c=>{
    const r=c.getBoundingClientRect(),s=getComputedStyle(c);
    const rect=e=>{const q=e.getBoundingClientRect();return {x:q.left-r.left,y:q.top-r.top,w:q.width,h:q.height}};
    const art=[...c.querySelectorAll(':scope > :is(.editorial-card-scene,.card-illustration,.editorial-unit-number)')].map(e=>({display:getComputedStyle(e).display,...rect(e)}));
    const text=[...c.querySelectorAll(':scope > :is(h2,h3,h4,p)')].filter(e=>getComputedStyle(e).display!=='none').map(rect);
    return {href:c.getAttribute('href'),x:r.x,y:r.y,w:r.width,h:r.height,display:s.display,art,text};
  })
}))"""
def snap(page):
    return page.locator(".directory-grid[data-view]").evaluate_all(SNAPSHOT)
def check_rows(data,width,path,theme):
    maxw=48 if width<521 else 64
    maxh=42 if width<521 else 52
    for grid in data:
        cards=grid["cards"]
        assert len(cards)>=7,(path,theme,"missing cards")
        for i,c in enumerate(cards):
            assert c["w"]>0 and c["h"]>0,(path,theme,c)
            if i:
                a=cards[i-1]
                assert abs(a["x"]-c["x"])<2 and abs(a["w"]-c["w"])<2 and c["y"]>=a["y"]+a["h"]-1,(path,theme,"not a list",a,c)
            for art in c["art"]:
                assert art["display"]!="none" and 0<art["w"]<=maxw+1 and 0<art["h"]<=maxh+1,(path,theme,"thumbnail",c)
                assert art["x"]>=-1 and art["x"]+art["w"]<=c["w"]+1 and art["y"]>=-1 and art["y"]+art["h"]<=c["h"]+1,(path,theme,"art overflow",c)
                for t in c["text"]:
                    assert t["x"]+t["w"]<=art["x"]+1 or t["x"]>=art["x"]+art["w"]-1 or t["y"]+t["h"]<=art["y"]+1 or t["y"]>=art["y"]+art["h"]-1,(path,theme,"text/art overlap",c)
def geometry(data):
    return [[(c["href"],round(c["w"],1),round(c["h"],1),c["art"]) for c in g["cards"]] for g in data]

paths=routes()
assert "/exams/general/central/ssc/" in paths and "/exams/general/study/" in paths,paths
# SSC first; the rest are discovered from the same DOM criteria used by the toggle.
paths.sort(key=lambda p:(p!="/exams/general/central/ssc/",p))
report=[]
failures=[]
with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width,height in [(1440,1000),(390,844)]:
        ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce",color_scheme="light")
        ctx.route("**/*",serve)
        page=ctx.new_page()
        for path in paths:
            try:
                assert page.goto(ORIGIN+path,wait_until="domcontentloaded").status==200
                controls=page.locator(".directory-view-control")
                controls.wait_for(state="visible",timeout=10000)
                cards=controls.get_by_role("button",name="Card view",exact=True)
                lists=controls.get_by_role("button",name="List view",exact=True)
                for theme in ("light","dark"):
                    page.locator(".theme-floater [data-theme-choice="+theme+"]").click()
                    cards.click()
                    page.evaluate("document.fonts.ready")
                    before=snap(page)
                    lists.click()
                    assert lists.get_attribute("aria-pressed")=="true"
                    after=snap(page)
                    assert len(before)==len(after)>0
                    assert [[c["href"] for c in g["cards"]] for g in before]==[[c["href"] for c in g["cards"]] for g in after]
                    check_rows(after,width,path,theme)
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(path,theme,"page overflow")
                    if path in ("/exams/general/central/ssc/","/exams/general/study/"):
                        page.evaluate("window.scrollTo(0,0)")
                        page.screenshot(path=str(OUT/(path.strip("/").replace("/","-")+f"-{width}-{theme}-list.png")),animations="disabled",full_page=True)
                    cards.click()
                    assert cards.get_attribute("aria-pressed")=="true"
                    assert geometry(before)==geometry(snap(page)),(path,theme,"card view changed after toggle")
                report.append({"path":path,"width":width,"status":"passed"})
                print("PASS",width,path,flush=True)
            except Exception as error:
                failures.append({"path":path,"width":width,"error":str(error)})
                print("FAIL",width,path,str(error),flush=True)
        ctx.close()
    browser.close()
(OUT/"audit.json").write_text(json.dumps({"eligible_pages":paths,"checks":report,"failures":failures},indent=2))
assert not failures,failures
print(f"Card/List review: {len(paths)} eligible pages, {len(report)} desktop/mobile checks; no unrelated regression.")
