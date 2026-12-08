"""Create page-by-page visual review screenshots from the built website."""
import mimetypes
import os
from pathlib import Path
from urllib.parse import urlsplit
from r2_artwork import serve_r2_artwork
from playwright.sync_api import sync_playwright
DIST=Path(__file__).resolve().parents[1]/"dist"
OUT=Path("design-preview")
ORIGIN="https://preview.test"
PAGES={
 "01-home":"/",
 "02-biology":"/biology/",
 "03-exam-categories":"/exams/",
 "04-general-exams":"/exams/general/",
 "05-individual-exam":"/exams/csir-net/life-sciences/",
 "06-general-study":"/exams/general/study/",
 "07-revision":"/exams/csir-net/life-sciences/quick-revision/",
 "08-unit-grid":"/exams/csir-net/life-sciences/quick-revision/high-yield-tables/",
 "09-syllabus":"/exams/csir-net/life-sciences/syllabus/",
 "10-kannada":"/subjects/general-kannada/",
 "11-practice":"/exams/csir-net/life-sciences/practice/",
 "12-english-practice":"/exams/english-practice/",
 "13-state-recruitment":"/exams/general/state/",
 "14-ssc":"/exams/general/central/ssc/",
 "15-general-study-languages":"/exams/general/study/languages/",
}
if os.environ.get("BIOSINS_PREVIEW_HOME_ONLY")=="true":
    PAGES={"01-home":"/"}

def serve(route):
    if serve_r2_artwork(route): return
    url=urlsplit(route.request.url)
    if url.netloc=="media.biosins.com" and url.path.endswith("/assets/biology-discovery/hydrothermal-vent.jpg"):
        return route.continue_()
    if url.netloc!="preview.test":return route.abort()
    f=(DIST/url.path.lstrip("/")).resolve()
    if f.is_dir():f=f/"index.html"
    if DIST not in f.parents or not f.is_file():return route.fulfill(status=404,body="Missing fixture")
    route.fulfill(path=f,content_type=mimetypes.guess_type(f)[0] or "application/octet-stream")
OUT.mkdir(exist_ok=True)
with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for name,width,height in [("desktop",1440,1000),("mobile",390,844)]:
        for theme in ["light","dark"]:
            ctx=browser.new_context(viewport={"width":width,"height":height},device_scale_factor=1,reduced_motion="reduce",color_scheme=theme)
            ctx.route("**/*",serve)
            page=ctx.new_page()
            page.goto(ORIGIN+"/")
            page.locator(".theme-floater [data-theme-choice="+theme+"]").click()
            for label,path in PAGES.items():
                response=page.goto(ORIGIN+path,wait_until="networkidle")
                assert response.status==200,(path,response.status)
                if path=="/":
                    assert page.locator(".home-access-note").inner_text()=="Free access · No compulsory registration"
                    assert page.locator(".home-principles dt").count()==4
                    assert page.locator(".home-explore,.dw-home,#my-exams").count()==0
                    assert page.locator(".studio-portals .hub-feature").count()==2
                    assert page.locator("main a[href='/subjects/general-kannada/']").is_visible()
                    assert page.locator("main a[href='/exams/general/study/']").is_visible()
                    page.locator(".open-stats").wait_for(state="visible")
                    assert page.locator(".open-stats [data-stat]").count()==3
                    for image in page.locator(".studio-hero-landscape,.studio-portals .hub-feature-art img").all():
                        image.evaluate("i=>i.decode()")
                        assert image.evaluate("i=>i.naturalWidth>0")
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
                if label in ('06-general-study','14-ssc','15-general-study-languages'):
                    images=page.locator('img.ge-study-artwork,img.ge-ssc-artwork')
                    assert images.count()=={'06-general-study':10,'14-ssc':10,'15-general-study-languages':1}[label]
                    for image in images.all():
                        image.scroll_into_view_if_needed()
                        image.evaluate("image=>image.decode()")
                        assert image.evaluate("image=>image.naturalWidth===Number(image.getAttribute('width')) && image.naturalHeight===Number(image.getAttribute('height'))")
                    page.evaluate('window.scrollTo(0,0)')
                page.screenshot(path=str(OUT/(label+"-"+name+"-"+theme+".png")),animations="disabled",full_page=label in {"01-home","02-biology","03-exam-categories","04-general-exams"})
            ctx.close()
    browser.close()
