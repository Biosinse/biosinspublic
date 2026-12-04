"""Cross-width navigation and whole-card interaction smoke tests."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
DIST = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = "https://navigation.test"
CSIR = "/exams/csir-net/life-sciences/"
KANNADA = "/exams/general/state/karnataka/fda-sda/paper-2/kannada/"
def serve(route):
    url = urlsplit(route.request.url)
    if url.netloc != "navigation.test":
        return route.abort()
    file = (DIST / url.path.lstrip("/")).resolve()
    if file.is_dir():
        file = file / "index.html"
    if DIST not in file.parents or not file.is_file():
        return route.fulfill(status=404, body="Missing fixture")
    route.fulfill(path=file, content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")
def check(page, path):
    expect(page).to_have_url(ORIGIN + path)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (page.url, page.evaluate("[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&getComputedStyle(e).position!=='fixed').slice(0,15).map(e=>[e.tagName,e.className,e.getBoundingClientRect().right,e.outerHTML.slice(0,180),e.parentElement?.className])"))
def run(browser, width):
    ctx = browser.new_context(viewport={"width": width, "height": 850}, reduced_motion="reduce")
    ctx.route("**/*", serve)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(ORIGIN + "/biology/")
    page.locator('a[href="/exams/"].biology-pathway-card').click()
    check(page, "/exams/")
    expect(page.locator("main a.directory-card")).to_have_count(5)
    expect(page.locator("main a.directory-card > .card-illustration")).to_have_count(5)
    expect(page.locator("main a.directory-card > .text-link")).to_have_count(0)
    assert page.locator("main a.directory-card").evaluate_all("cards=>cards.every(c=>{const art=c.querySelector(\x27.card-illustration\x27).getBoundingClientRect(),h=c.querySelector(\x27h3\x27).getBoundingClientRect();return art.bottom<=h.top+2||art.top>=h.bottom;})"), "Illustration overlaps card heading"
    expect(page.locator(".theme-floater")).to_be_visible()
    page.locator(".theme-floater [data-theme-choice=dark]").click()
    expect(page.locator(".theme-floater [data-theme-choice=dark]")).to_have_attribute("aria-pressed","true")
    expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
    page.locator(".reading-preferences summary").click()
    expect(page.locator(".reading-preferences [data-reading-theme]")).to_have_value("dark")
    page.locator(".theme-floater [data-theme-choice=light]").click()
    expect(page.locator(".reading-preferences [data-reading-theme]")).to_have_value("light")
    expect(page.locator("html")).to_have_attribute("data-reading-dark","false")
    page.locator('main a[href="/exams/category/research/"]').click()
    check(page, "/exams/category/research/")
    page.locator('main a[href="'+CSIR+'"]').click()
    check(page, CSIR)
    expect(page.locator("main a.directory-card")).to_have_count(4)
    page.locator(".workspace-favourite").click()
    expect(page.locator(".workspace-favourite")).to_have_attribute("aria-pressed","true")
    page.get_by_role("button",name="List view",exact=True).click()
    expect(page.locator(".directory-actions")).to_have_attribute("data-view","list")
    check(page, CSIR)
    expect(page.locator(".directory-actions .card-illustration")).to_have_count(4)
    page.get_by_role("button",name="Card view",exact=True).click()
    page.locator('main a[href="'+CSIR+'quick-revision/"]').click()
    check(page, CSIR+"quick-revision/")
    expect(page.locator("main a.directory-card")).to_have_count(10)
    page.locator('main a[href="'+CSIR+'quick-revision/high-yield-tables/"]').click()
    check(page, CSIR+"quick-revision/high-yield-tables/")
    expect(page.locator("main a.directory-card")).to_have_count(14)
    page.locator('main a[href="'+CSIR+'quick-revision/high-yield-tables/unit-02/"]').click()
    check(page, CSIR+"quick-revision/high-yield-tables/unit-02/")
    page.goto(ORIGIN+CSIR+"previous-year-papers/")
    expect(page.locator("main a.directory-card")).to_have_count(2)
    page.locator('main a[href="'+CSIR+'previous-year-papers/by-unit/"]').click()
    check(page, CSIR+"previous-year-papers/by-unit/")
    expect(page.locator("main a.directory-card")).to_have_count(14)
    page.goto(ORIGIN+KANNADA)
    if width>=1366:
        assert page.locator(".ge-portal").evaluate("(e)=>e.getBoundingClientRect().width >= innerWidth - 90")
    check(page, KANNADA)
    revision_link = page.locator('main a.directory-card[href="'+KANNADA+'quick-revision/"]')
    expect(revision_link).to_have_count(1)
    revision_link.click()
    check(page, KANNADA+"quick-revision/")
    expect(page.locator("main a.directory-card")).to_have_count(9)
    page.goto(ORIGIN+KANNADA)
    chapters = page.locator('main a.directory-card:not([href="'+KANNADA+'quick-revision/"])')
    expect(chapters).to_have_count(26)
    expect(chapters.locator(".card-illustration")).to_have_count(26)
    assert not page.locator("main").get_by_text("Content status",exact=True).count()
    assert not page.locator("main").get_by_text("Study · Available",exact=True).count()
    assert chapters.first.evaluate("(e)=>getComputedStyle(e,'::after').animationName") == "none"
    chapters.first.click(position={"x":12,"y":12})
    check(page, KANNADA+"alphabet/")
    page.locator('[data-kg-next][href="'+KANNADA+'spelling/"]').click()
    check(page, KANNADA+"spelling/")
    assert not errors, errors
    ctx.close()
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for width in (320, 360, 390, 768, 1366, 1440, 1920, 2560):
        run(browser, width)
        print(f"Site navigation browser QA passed at {width}px")
    browser.close()
