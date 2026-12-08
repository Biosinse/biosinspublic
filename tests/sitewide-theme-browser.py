"""Theme persistence, shared reader controls, and contrast audit across the published site families."""
import json
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = "https://theme.test"
CSIR = "/exams/csir-net/life-sciences/"
KANNADA = "/exams/general/state/karnataka/fda-sda/paper-2/kannada/"
PAGES = [
    "/", "/biology/", "/academics/", "/academics/undergraduate/cell-biology/cell-membrane/",
    "/explore/visual-biology/a-cells-living-boundary/", "/exams/", "/exams/category/research/",
    CSIR, CSIR+"practice/", CSIR+"quick-revision/high-yield-tables/unit-02/",
    CSIR+"quick-revision/high-yield-tables/unit-02/section-a/subsection-a1/table-01/",
    CSIR+"ecology/a1-ecology-and-levels-of-organisation/",
    CSIR+"ecology/a2-physical-environment/",
    CSIR+"ecology/a3-ecological-factors-and-organism-responses/",
    "/exams/gate-xl/zoology/", "/exams/gate-xl/zoology/study/section-01/",
    "/exams/upessc/zoology/cell-membrane/", "/exams/general/",
    KANNADA, KANNADA+"alphabet/", KANNADA+"sandhi/", KANNADA+"literary-awards/",
    "/exams/english-practice/", "/library/", "/saved/", "/about/"
]

def serve(route):
    path = (DIST / urlsplit(route.request.url).path.lstrip("/")).resolve()
    if path.is_dir():
        path = path / "index.html"
    if DIST not in path.parents or not path.is_file():
        return route.fulfill(status=404, body="Missing fixture")
    return route.fulfill(path=path, content_type=mimetypes.guess_type(path)[0] or "application/octet-stream")

# WCAG contrast calculation for opaque solid backgrounds. Complex illustrations,
# gradients and composited/translucent surfaces are deliberately reported separately.
AUDIT = """() => {
 const rgb=s=>{const m=s.match(/^rgba?\\(([^)]+)\\)$/);return m?m[1].split(/[, ]+/).filter(Boolean).map(Number):null;};
 const lum=c=>c.slice(0,3).map(n=>{const x=n/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;}).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
 const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 const issues=[];let checked=0,complex=0;
 for(const el of document.querySelectorAll('main h1,main h2,main h3,main p,main td,main th,main label,main button,main a')){
  if(el.closest('svg,figure,[hidden],dialog:not([open])')||!el.getClientRects().length||!el.textContent.trim()||el.children.length>4)continue;
  const st=getComputedStyle(el);if(st.visibility!=='visible'||st.opacity==='0'||st.display==='none')continue;
  const fg=rgb(st.color);if(!fg||fg.length>3&&fg[3]<1)continue;
  let bg=null;for(let parent=el;parent;parent=parent.parentElement){const ps=getComputedStyle(parent);if(ps.backgroundImage!=='none'){complex++;break;}const c=rgb(ps.backgroundColor);if(!c||c.length>3&&c[3]===0)continue;if(c.length>3&&c[3]<1){complex++;break;}bg=c;break;}
  if(!bg)continue;checked++;
  const limit=parseFloat(st.fontSize)>=24||parseFloat(st.fontSize)>=18.66&&Number(st.fontWeight)>=700?3:4.5;
  const r=ratio(fg,bg);if(r+0.03<limit&&issues.length<12)issues.push({element:el.tagName,class:el.className,text:el.textContent.trim().slice(0,70),ratio:Math.round(r*100)/100,required:limit});
 }
 return {checked,complex,issues};
}"""

def run(browser, width):
    context = browser.new_context(viewport={"width":width,"height":850},color_scheme="light",reduced_motion="reduce")
    context.route(ORIGIN+"/**",serve)
    page = context.new_page()
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    reports=[]
    for path in PAGES:
        response=page.goto(ORIGIN+path,wait_until="domcontentloaded")
        assert response and response.ok, path
        dark=page.locator(".theme-floater [data-theme-choice=dark]")
        light=page.locator(".theme-floater [data-theme-choice=light]")
        expect(dark).to_be_visible()
        dark.click()
        expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
        expect(dark).to_have_attribute("aria-pressed","true")
        if "/a2-physical-environment/" in path:
            expect(page.locator("body")).to_have_attribute("data-a2-theme","dark")
        if "/a3-ecological-factors" in path:
            expect(page.locator("body")).to_have_attribute("data-a3-theme","dark")
        if page.locator(".ka-language-control").count():
            assert page.locator(".theme-floater").evaluate("(e)=>e.getBoundingClientRect().bottom<=document.querySelector('.ka-language-control').getBoundingClientRect().top+1"), path
        reports.append({"path":path,"theme":"dark",**page.evaluate(AUDIT)})
        page.reload(wait_until="domcontentloaded")
        expect(dark).to_have_attribute("aria-pressed","true")
        light.click()
        expect(page.locator("html")).to_have_attribute("data-reading-dark","false")
        reports.append({"path":path,"theme":"light",**page.evaluate(AUDIT)})
    # Select once and follow links without touching the appearance controls again.
    page.goto(ORIGIN+'/')
    page.locator('.theme-floater [data-theme-choice=dark]').click()
    for path in PAGES:
        page.goto(ORIGIN+path,wait_until='domcontentloaded')
        expect(page.locator('html')).to_have_attribute('data-reading-dark','true')
        expect(page.locator('.theme-floater [data-theme-choice=dark]')).to_have_attribute('aria-pressed','true')
    page.go_back(wait_until='domcontentloaded')
    expect(page.locator('html')).to_have_attribute('data-reading-dark','true')
    page.locator('.theme-floater [data-theme-choice=light]').click()
    page.go_forward(wait_until='domcontentloaded')
    expect(page.locator('html')).to_have_attribute('data-reading-dark','false')
    # No localStorage theme: root-scoped cookie still restores the selected mode.
    page.locator('.theme-floater [data-theme-choice=dark]').click()
    page.evaluate("localStorage.removeItem('biosins.theme.v2'); localStorage.removeItem('biosins.reading.v1')")
    page.goto(ORIGIN+'/exams/',wait_until='domcontentloaded')
    expect(page.locator('html')).to_have_attribute('data-reading-dark','true')
    assert not errors, errors
    print(json.dumps({"width":width,"reports":reports},ensure_ascii=False),flush=True)
    context.close()

with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width in (390,1440):
        run(browser,width)
    browser.close()
