"""Check responsive, hash-addressable one-liner topic reader, theme and print controls."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

DIST=Path(__file__).resolve().parents[1]/"dist"
ORIGIN="https://one-liners.test"
ROOT="/exams/csir-net/life-sciences/quick-revision/one-liners/"
UNIT=ROOT+"unit-01/"
def serve(route):
    file=(DIST/urlsplit(route.request.url).path.lstrip("/")).resolve()
    if file.is_dir(): file=file/"index.html"
    if DIST not in file.parents or not file.is_file():
        return route.fulfill(status=404,body="Missing fixture")
    route.fulfill(path=file,content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")

with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width,height in [(390,844),(1440,900)]:
        context=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        context.route(ORIGIN+"/**",serve)
        page=context.new_page()
        errors=[]
        page.on("pageerror",lambda error:errors.append(str(error)))
        page.goto(ORIGIN+UNIT)
        expect(page.locator(".one-liner-sidebar")).to_have_count(1)
        expect(page.locator("#atoms-fundamentals")).to_be_visible()
        expect(page.locator("#atoms-isotopes")).to_be_hidden()
        expect(page.locator(".reading-preferences,.workspace-reader,.workspace-prefs")).to_have_count(0)
        expect(page.locator(".one-liner-definition")).to_have_count(733)
        expect(page.locator("#atoms-functional-groups .one-liner-definition")).to_have_count(36)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        menu=page.locator(".one-liner-menu")
        if width<=820: menu.locator(":scope > summary").click()
        page.locator('.one-liner-sidebar a[href="#atoms-quantum-numbers"]').click()
        expect(page.locator("#atoms-quantum-numbers")).to_be_visible()
        expect(page.locator("#atoms-fundamentals")).to_be_hidden()
        expect(page.locator('.one-liner-link[href="#atoms-quantum-numbers"]')).to_have_attribute("aria-current","location")
        expect(page).to_have_url(ORIGIN+UNIT+"#atoms-quantum-numbers")
        if width<=820: expect(menu).not_to_have_attribute("open","")
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-configuration")).to_be_visible()
        page.go_back()
        expect(page.locator("#atoms-quantum-numbers")).to_be_visible()
        page.goto(ORIGIN+UNIT+"#atoms-functional-groups")
        expect(page.locator("#atoms-functional-groups")).to_be_visible()
        expect(page.locator("#atoms-fundamentals")).to_be_hidden()
        expect(page.locator('.one-liner-link[href="#atoms-functional-groups"]')).to_have_attribute("aria-current","location")
        expect(page.locator("#atoms-functional-groups h3")).to_have_text("Biological Functional Groups")
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-stereochemistry")).to_be_visible()
        expect(page.locator("#atoms-stereochemistry .one-liner-definition")).to_have_count(57)
        expect(page.locator("#atoms-functional-groups")).to_be_hidden()
        expect(page.locator('.one-liner-link[href="#atoms-stereochemistry"]')).to_have_attribute("aria-current","location")
        expect(page.locator("#atoms-stereochemistry h3")).to_have_text("Isomerism and Stereochemistry")
        page.goto(ORIGIN+UNIT+"#atoms-stereochemistry")
        expect(page.locator("#atoms-stereochemistry")).to_be_visible()
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-other-chemistry")).to_be_visible()
        expect(page.locator("#atoms-other-chemistry .one-liner-definition")).to_have_count(40)
        expect(page.locator("#atoms-other-chemistry h3")).to_have_text("Chemical Bonds")
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-molecular-fundamentals")).to_be_visible()
        expect(page.locator("#atoms-molecular-fundamentals .one-liner-definition")).to_have_count(11)
        page.goto(ORIGIN+UNIT+"#atoms-bond-types")
        expect(page.locator("#atoms-bond-types .one-liner-definition")).to_have_count(4)
        page.goto(ORIGIN+UNIT+"#interactions")
        expect(page.locator("#interactions")).to_be_visible()
        expect(page.locator("#interactions .one-liner-definition")).to_have_count(38)
        expect(page.locator("#atoms")).to_be_hidden()
        page.goto(ORIGIN+UNIT+"#enzymes")
        expect(page.locator("#enzymes")).to_be_visible()
        expect(page.locator("#atoms")).to_be_hidden()
        page.locator(".theme-floater [data-theme-choice=dark]").click()
        expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        page.emulate_media(media="print")
        expect(page.locator(".one-liner-layout")).to_be_hidden()
        expect(page.locator(".one-liner-print-message")).to_be_visible()
        page.emulate_media(media="screen")
        expect(page.locator("#enzymes")).to_be_visible()
        assert not errors,errors
        context.close()
        print(f"One-liner sidebar passed at {width} × {height}")
    browser.close()
