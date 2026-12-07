"""Focused light/dark theme geometry and artwork checks for General Studies."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from r2_artwork import serve_r2_artwork

DIST = Path(__file__).resolve().parents[1] / "dist"
OUT = Path("general-study-preview")
OUT.mkdir(exist_ok=True)
ORIGIN = "https://preview.test"

def serve(route):
    if serve_r2_artwork(route):
        return
    url = urlsplit(route.request.url)
    if url.netloc != "preview.test":
        return route.abort()
    f = (DIST / url.path.lstrip("/")).resolve()
    if f.is_dir():
        f = f / "index.html"
    if DIST not in f.parents or not f.is_file():
        return route.fulfill(status=404, body="Missing fixture")
    route.fulfill(path=f, content_type=mimetypes.guess_type(f)[0] or "application/octet-stream")

def geometry(page):
    return page.locator("a.ge-study-art-card").evaluate_all("""cards => cards.map(card => {
      const c = card.getBoundingClientRect();
      const relative = e => {
        const r = e.getBoundingClientRect();
        return [r.left-c.left,r.top-c.top,r.width,r.height];
      };
      return {
        href:card.getAttribute('href'),
        art:relative(card.querySelector('img.ge-study-artwork')),
        emblem:relative(card.querySelector('.ge-category-medallion')),
        size:[c.width,c.height],
        bg:getComputedStyle(card).backgroundImage
      };
    })""")

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for name, width, height in [("desktop",1440,1000),("mobile",390,844)]:
        ctx = browser.new_context(viewport={"width":width,"height":height},device_scale_factor=1,reduced_motion="reduce",color_scheme="light")
        ctx.route("**/*",serve)
        page=ctx.new_page()
        for label,path,count in [("general-studies","/exams/general/study/",10),("languages","/exams/general/study/languages/",1)]:
            assert page.goto(ORIGIN+path,wait_until="networkidle").status==200
            page.locator(".theme-floater [data-theme-choice=light]").click()
            images=page.locator("img.ge-study-artwork")
            assert images.count()==count
            for img in images.all():
                img.scroll_into_view_if_needed()
                img.evaluate("i=>i.decode()")
                assert img.evaluate("i=>i.naturalWidth===Number(i.getAttribute('width')) && i.naturalHeight===Number(i.getAttribute('height'))")
            page.evaluate("window.scrollTo(0,0)")
            page.evaluate("document.fonts.ready")
            light=geometry(page)
            page.screenshot(path=str(OUT/f"{label}-{name}-light.png"),animations="disabled",full_page=True)
            page.locator(".theme-floater [data-theme-choice=dark]").click()
            page.wait_for_function("document.documentElement.dataset.readingDark === 'true'")
            page.evaluate("document.fonts.ready")
            dark=geometry(page)
            assert len(light)==len(dark)==count
            for a,b in zip(light,dark):
                assert a["href"]==b["href"]
                for key in ("art","emblem","size"):
                    assert all(abs(x-y)<=2 for x,y in zip(a[key],b[key])),(name,a["href"],key,a[key],b[key])
                assert "rgb(119, 121, 110)" in b["bg"],b
                assert a["bg"]!=b["bg"]
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
            page.screenshot(path=str(OUT/f"{label}-{name}-dark.png"),animations="disabled",full_page=True)
            page.locator(".theme-floater [data-theme-choice=light]").click()
        ctx.close()
    browser.close()
print("General Studies: all artwork and emblem positions stable across light/dark theme on desktop and mobile.")
