"""Cross-width navigation and whole-card interaction smoke tests."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from r2_artwork import serve_r2_artwork
from playwright.sync_api import sync_playwright, expect
DIST = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = "https://navigation.test"
CSIR = "/exams/csir-net/life-sciences/"
KANNADA = "/exams/general/state/karnataka/fda-sda/paper-2/kannada/"
def serve(route):
    if serve_r2_artwork(route): return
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
    page.goto(ORIGIN + "/")
    check(page, "/")
    expect(page.locator(".studio-hero-art")).to_be_visible()
    assert page.locator(".studio-home").evaluate("(e)=>e.getBoundingClientRect().width<=innerWidth")
    expect(page.locator(".studio-portals .hub-feature")).to_have_count(2)
    expect(page.locator(".open-community .open-actions > .button")).to_have_count(3)
    expect(page.locator(".home-shared-subjects")).to_have_count(0)
    expect(page.locator("#my-exams")).to_be_visible()
    expect(page.locator("[data-workspace-recent]")).to_have_count(0)
    expect(page.locator("[data-workspace-favourites]")).to_have_count(0)
    picker = page.locator("[data-exam-selector]")
    page.locator("[data-exam-select-open]").click()
    expect(picker).to_be_visible()
    def choose(label):
        picker.get_by_text(label, exact=True).click()
        picker.locator("[data-exam-next]").click()
    choose("Biology & Life Sciences")
    choose("Research & PhD examinations")
    choose("Joint CSIR–UGC NET")
    expect(page.locator("[data-selected-exams] a")).to_have_count(1)
    page.locator("[data-exam-select-open]").click()
    choose("General Competitive Exams")
    choose("Recruitment Examinations")
    choose("SSC")
    choose("SSC CGL")
    expect(page.locator("[data-selected-exams] a")).to_have_count(2)
    page.reload()
    expect(page.locator("[data-selected-exams] a")).to_have_count(2)
    page.locator("[data-selected-exams] a").filter(has_text="SSC CGL").click()
    check(page, "/exams/general/central/ssc/cgl/")
    page.goto(ORIGIN + "/")
    expect(page.locator("[data-selected-exams] a")).to_have_count(2)
    page.get_by_role("button", name="Remove SSC CGL").click()
    expect(page.locator("[data-selected-exams] a")).to_have_count(1)
    page.goto(ORIGIN + "/exams/general/")
    check(page, "/exams/general/")
    catalogue = page.locator(".ge-home-catalogue a[data-category-studio]")
    assert set(catalogue.evaluate_all("cards => cards.map(card => card.getAttribute('href'))")) == {
        "/exams/general/recruitment/", "/exams/general/study/",
    }
    page.goto(ORIGIN + "/exams/general/recruitment/")
    check(page, "/exams/general/recruitment/")
    reference_card = page.locator('main a[href="/exams/general/central/ssc/"]')
    layout_metrics = """el => {
        const s = getComputedStyle(el);
        const icon = el.querySelector('.ge-category-medallion'), scene = el.querySelector('.editorial-card-scene');
        const i = getComputedStyle(icon), a = getComputedStyle(scene), img = getComputedStyle(scene.querySelector('img'));
        return {display:s.display, columns:s.gridTemplateColumns, rows:s.gridTemplateRows, gap:s.gap,
          minHeight:s.minHeight, padding:s.padding, background:s.backgroundImage,
          iconWidth:i.width, iconHeight:i.height, iconColumn:i.gridColumn, iconRow:i.gridRow,
          sceneColumn:a.gridColumn, sceneRow:a.gridRow, sceneAlign:a.alignSelf, maxHeight:img.maxHeight, fit:img.objectFit};
    }"""
    reference = reference_card.evaluate(layout_metrics)
    assert reference["iconWidth"] == "46px" and reference["iconHeight"] == "46px", reference
    page.goto(ORIGIN + "/exams/general/central/ssc/")
    check(page, "/exams/general/central/ssc/")
    expect(page.locator("main a.ge-ssc-card")).to_have_count(10)
    expect(page.locator("main a.ge-ssc-card > .ge-category-medallion")).to_have_count(10)
    expect(page.locator("main a.ge-ssc-card > .editorial-card-scene")).to_have_count(10)
    for exam in ("cgl", "chsl", "mts", "gd", "cpo", "je", "selection-post", "stenographer", "cht", "delhi-police"):
        card = page.locator(f'main a[href="/exams/general/central/ssc/{exam}/"]')
        artwork = card.locator("img.ge-ssc-artwork")
        artwork.scroll_into_view_if_needed()
        expect(artwork).to_be_visible()
        artwork.evaluate("image => image.decode()")
        assert artwork.evaluate("image => image.naturalWidth === Number(image.getAttribute('width'))")
        actual = card.evaluate(layout_metrics)
        for key in reference:
            if key not in ("columns", "rows"):
                assert actual[key] == reference[key], (exam, width, key, actual, reference)
        assert card.evaluate("""c => {
            const r=c.getBoundingClientRect(), a=c.querySelector('.editorial-card-scene').getBoundingClientRect();
            const h=c.querySelector('h3').getBoundingClientRect(), p=c.querySelector('p').getBoundingClientRect();
            return a.width>0 && a.height>0 && a.right<=r.right+1 && a.bottom<=r.bottom+1 && a.left>=Math.max(h.right,p.right)-1;
        }"""), (exam, width)
    page.goto(ORIGIN + "/biology/")
    expect(page.locator(".biology-pathway-grid [data-category-studio]")).to_have_count(3)
    assert set(page.locator(".biology-pathway-grid a").evaluate_all("cards=>cards.map(c=>c.getAttribute('href'))")) == {"/academics/","/exams/","/explore/"}
    page.locator('a[href="/academics/"].biology-pathway-card').click()
    check(page, "/academics/")
    expect(page.locator("main a.level-card")).to_have_count(7)
    page.goto(ORIGIN+"/biology/")
    page.locator('a[href="/explore/"].biology-pathway-card').click()
    check(page, "/explore/")
    page.goto(ORIGIN+"/biology/")
    page.locator('a[href="/exams/"].biology-pathway-card').click()
    check(page, "/exams/")
    assert set(page.locator("main a.directory-card").evaluate_all("cards=>cards.map(c=>c.getAttribute('href'))")) == {"/exams/category/ug/","/exams/category/pg/","/exams/category/research/","/exams/category/teaching/"}
    expect(page.locator("main a.directory-card")).to_have_count(4)
    expect(page.locator("main a.directory-card[data-category-studio] > .editorial-card-scene")).to_have_count(4)
    expect(page.locator("main a.directory-card > .text-link")).to_have_count(0)
    assert page.locator("main a.directory-card").evaluate_all("cards=>cards.every(c=>{const art=c.querySelector(\x27.editorial-card-scene\x27).getBoundingClientRect(),h=c.querySelector(\x27h3\x27).getBoundingClientRect();return art.bottom<=h.top+2||art.top>=h.bottom;})"), "Illustration overlaps card heading"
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
    expect(page.get_by_role("button",name="List view",exact=True)).to_have_count(0)
    expect(page.locator(".directory-actions [data-card-treatment]")).to_have_count(4)
    expect(page.locator(".directory-actions .card-illustration")).to_have_count(0)
    page.locator('main a[href="'+CSIR+'quick-revision/"]').click()
    check(page, CSIR+"quick-revision/")
    expect(page.locator("main a.directory-card")).to_have_count(5)
    # Compact hubs below the seven-card directory threshold have no view toggle.
    expect(page.get_by_role("button",name="List view",exact=True)).to_have_count(0)
    page.locator('main a[href="'+CSIR+'quick-revision/high-yield-tables/"]').click()
    check(page, CSIR+"quick-revision/high-yield-tables/")
    expect(page.locator("main a.directory-card")).to_have_count(14)
    # Exercise both layouts on the eligible 14-unit directory instead.
    page.get_by_role("button",name="List view",exact=True).click()
    expect(page.locator(".directory-grid[data-view=list]").first).to_be_visible()
    expect(page.locator("main a.directory-card")).to_have_count(14)
    page.get_by_role("button",name="Card view",exact=True).click()
    expect(page.locator(".directory-grid[data-view=cards]").first).to_be_visible()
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
    expect(revision_link).to_have_count(0)
    page.goto(ORIGIN+"/exams/general/state/karnataka/fda-sda/")
    page.locator('main a[href="/exams/general/state/karnataka/fda-sda/quick-revision/"]').click()
    check(page, "/exams/general/state/karnataka/fda-sda/quick-revision/")
    expect(page.locator("main a.directory-card")).to_have_count(1)
    page.goto(ORIGIN+KANNADA)
    chapters = page.locator('main .study-index > li > a')
    expect(chapters).to_have_count(26)
    expect(page.locator("main .study-index > li")).to_have_count(26)
    assert chapters.evaluate_all("links=>links.every((a,i)=>!i||a.getBoundingClientRect().top>=links[i-1].getBoundingClientRect().bottom-1)")
    expect(chapters.locator(".card-illustration")).to_have_count(0)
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
