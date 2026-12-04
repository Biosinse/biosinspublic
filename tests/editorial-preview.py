"""Create page-by-page visual review screenshots from the built website."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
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
 "13-cgl-dashboard":"/exams/general/central/ssc/cgl/",
 "14-gate-xl-dashboard":"/exams/gate-xl/zoology/",
}
def serve(route):
    url=urlsplit(route.request.url)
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
                if label in {"05-individual-exam","13-cgl-dashboard","14-gate-xl-dashboard"}:
                    assert page.locator("body").evaluate("(e)=>e.classList.contains('dashboard-studio-page')")
                    assert page.locator("[data-dashboard-mode]").count()>=4
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),path
                page.screenshot(path=str(OUT/(label+"-"+name+"-"+theme+".png")),animations="disabled",full_page=label in {"01-home","02-biology","03-exam-categories","04-general-exams"})
            ctx.close()
    browser.close()
