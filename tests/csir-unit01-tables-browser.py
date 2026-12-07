"""Focused browser checks of actual Unit 01 continuous reader pages."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
DIST=Path(__file__).resolve().parents[1]/"dist"
ORIGIN="https://unit01-tables.test"
ROOT="/exams/csir-net/life-sciences/quick-revision/high-yield-tables/unit-01/"
def serve(route):
    file=(DIST/urlsplit(route.request.url).path.lstrip("/")).resolve()
    if file.is_dir(): file=file/"index.html"
    if DIST not in file.parents or not file.is_file():
        return route.fulfill(status=404,body="Missing fixture")
    return route.fulfill(path=file,content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")
with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width,height in [(390,844),(1440,900)]:
        context=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        context.route(ORIGIN+"/**",serve)
        page=context.new_page()
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(ORIGIN+ROOT)
        expect(page.locator('a[href="'+ROOT+'chemical-bonds/"]').first).to_be_visible()
        page.locator('a[href="'+ROOT+'chemical-bonds/"]').first.click()
        expect(page).to_have_url(ORIGIN+ROOT+"chemical-bonds/")
        expect(page.locator(".unit01-table-block")).to_have_count(24)
        expect(page.locator(".hy-table")).to_have_count(24)
        expect(page.locator(".hy-original-figure img")).to_have_count(24)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        page.locator(".unit01-table-index summary").click()
        expect(page.locator('.unit01-table-index a[href="#table-24"]')).to_be_visible()
        page.locator('.unit01-table-index a[href="#table-24"]').click()
        expect(page).to_have_url(ORIGIN+ROOT+"chemical-bonds/#table-24")
        expect(page.locator("#table-24")).to_be_visible()
        # Force lazy images to load and verify intrinsic image dimensions.
        page.evaluate("Promise.all(Array.from(document.querySelectorAll('.hy-original-figure img'), im=>{im.loading='eager';return im.decode()}))")
        assert page.evaluate("Array.from(document.querySelectorAll('.hy-original-figure img')).every(im=>im.naturalWidth>0)")
        page.locator(".theme-floater [data-theme-choice=dark]").click()
        expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        page.goto(ORIGIN+ROOT+"atoms-and-molecular-structure/")
        expect(page.locator(".unit01-table-block")).to_have_count(18)
        assert not errors,errors
        context.close()
        print(f"Unit 01 table reader passed at {width} × {height}")
    browser.close()
