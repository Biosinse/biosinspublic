"""Focused navigation check: no unrelated learning paths in the shared header."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
DIST=Path(__file__).resolve().parents[1]/"dist"
ORIGIN="https://header.test"
def serve(route):
    u=urlsplit(route.request.url)
    if u.netloc!="header.test":return route.abort()
    f=(DIST/u.path.lstrip("/")).resolve()
    if f.is_dir():f=f/"index.html"
    if DIST not in f.parents or not f.is_file():return route.fulfill(status=404,body="Missing fixture")
    route.fulfill(path=f,content_type=mimetypes.guess_type(f)[0] or "application/octet-stream")
OUT=Path("header-preview")
OUT.mkdir(exist_ok=True)
with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width in (320,390,768,1024,1440,1920):
        ctx=browser.new_context(viewport={"width":width,"height":850},reduced_motion="reduce")
        ctx.route("**/*",serve)
        page=ctx.new_page()
        for theme in ("light","dark"):
            page.goto(ORIGIN+"/",wait_until="domcontentloaded")
            page.locator(".theme-floater [data-theme-choice="+theme+"]").click()
            for path in ("/","/biology/","/exams/general/","/exams/csir-net/life-sciences/","/saved/"):
                assert page.goto(ORIGIN+path,wait_until="domcontentloaded").status==200
                header=page.locator(".site-header")
                expect(header.locator('a[href="/biology/"],a[href="/exams/general/"],a[href="/#select-exam"]')).to_have_count(0)
                for selector in (".brand",".search-link",".saved-link",".account-entry-link"):
                    expect(header.locator(selector)).to_be_visible()
                assert header.evaluate("""h=>{
                    const b=h.querySelector('.brand').getBoundingClientRect(),a=h.querySelector('.header-actions').getBoundingClientRect();
                    return b.right<=a.left+1&&a.right<=innerWidth+1&&b.left>=0&&h.scrollWidth<=innerWidth+1;
                }"""),(width,path,theme)
                if width<=1000:
                    header.locator(".menu-toggle").click()
                    expect(header.locator("#mobile-nav")).to_be_visible()
                    page.keyboard.press("Escape")
                    expect(header.locator("#mobile-nav")).not_to_be_visible()
                else:
                    expect(header.locator(".menu-toggle")).not_to_be_visible()
                if path=="/":
                    expect(page.locator('.studio-portals a[href="/biology/"]')).to_be_visible()
                    expect(page.locator('.studio-portals a[href="/exams/general/"]')).to_be_visible()
                    expect(page.locator("#select-exam")).to_be_visible()
                    header.screenshot(path=str(OUT/f"{width}-{theme}.png"))
                elif path=="/saved/":
                    expect(page.locator("#select-exam")).to_be_visible()
        ctx.close()
    browser.close()
print("Universal header passed all 60 desktop/mobile light/dark route checks.")
