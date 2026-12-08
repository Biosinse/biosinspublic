"""Quick Revision cards: navigation, content availability and both reading themes."""
import mimetypes
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
from r2_artwork import serve_r2_artwork

DIST = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = os.environ.get("BIOSINS_REVISION_ORIGIN", "https://revision.test").rstrip("/")
LOCAL = ORIGIN == "https://revision.test"
ROOTS = {
    "/exams/csir-net/life-sciences/quick-revision/": ["Comparison Tables", "Pointers", "Mechanisms & Processes", "Formulas & Calculations", "Flashcards"],
    "/exams/gate-xl/chemistry/quick-revision/": [],
    "/exams/general/central/ssc/cgl/quick-revision/": ["Formulas & Calculations", "Flashcards"],
    "/exams/general/central/railways/ntpc-graduate/quick-revision/": ["Formulas & Calculations"],
    "/exams/general/state/karnataka/fda-sda/quick-revision/": ["Vocabulary"],
    "/exams/general/central/ssc/cht/quick-revision/": [],
}
def serve(route):
    if serve_r2_artwork(route): return
    url = urlsplit(route.request.url)
    if url.netloc != "revision.test": return route.abort()
    file = (DIST / url.path.lstrip("/")).resolve()
    if file.is_dir(): file = file / "index.html"
    if DIST not in file.parents or not file.is_file(): return route.fulfill(status=404,body="Missing fixture")
    route.fulfill(path=file,content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")
def check_width(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), page.url

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width in (390, 1440):
        context = browser.new_context(viewport={"width":width,"height":850},reduced_motion="reduce")
        if LOCAL: context.route("**/*",serve)
        page = context.new_page()
        errors = []
        page.on("pageerror",lambda e: errors.append(str(e)))
        for theme in ("light","dark"):
            for root, titles in ROOTS.items():
                response = page.goto(ORIGIN+root,wait_until="domcontentloaded")
                assert response and response.ok,root
                page.locator(f".theme-floater [data-theme-choice={theme}]").click()
                expect(page.locator("html")).to_have_attribute("data-reading-dark","true" if theme=="dark" else "false")
                cards = page.locator("main a.directory-card")
                expect(cards).to_have_count(len(titles))
                assert cards.locator("h3").all_text_contents()==titles, (root,theme)
                check_width(page)
                for title in titles:
                    card = page.locator("main a.directory-card").filter(has=page.get_by_role("heading",name=title,exact=True))
                    href=card.get_attribute("href")
                    expect(card).to_be_visible()
                    card.click()
                    expect(page).to_have_url(ORIGIN+href)
                    assert "Something’s cooking!" not in page.locator("main").inner_text(),href
                    check_width(page)
                    expect(page.locator("html")).to_have_attribute("data-reading-dark","true" if theme=="dark" else "false")
                    page.go_back(wait_until="domcontentloaded")
                    expect(page).to_have_url(ORIGIN+root)
        assert not errors,errors
        context.close()
    browser.close()
print("Quick Revision navigation passed at mobile and desktop widths in both themes.")
