"""Navigation-only QA for all unit workspaces and preserved individual routes."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
DIST=Path(__file__).resolve().parents[1]/"dist"
ORIGIN="https://workspace.test"
ROOT="/exams/csir-net/life-sciences/quick-revision/high-yield-tables/"
def serve(route):
    u=urlsplit(route.request.url)
    if u.netloc!="workspace.test":return route.abort()
    f=(DIST/u.path.lstrip("/")).resolve()
    if f.is_dir():f=f/"index.html"
    if DIST not in f.parents or not f.is_file():return route.fulfill(status=404,body="Missing fixture")
    route.fulfill(path=f,content_type=mimetypes.guess_type(f)[0] or "application/octet-stream")
with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width in (390,1440):
        ctx=browser.new_context(viewport={"width":width,"height":850},reduced_motion="reduce")
        ctx.route("**/*",serve)
        page=ctx.new_page()
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(ORIGIN+"/exams/csir-net/life-sciences/")
        page.locator('main a[href="/exams/csir-net/life-sciences/quick-revision/"]').click()
        page.locator('main a[href="'+ROOT+'"]').click()
        page.locator('main a[href="'+ROOT+'unit-03/"]').click()
        root=page.locator("[data-revision-workspace]")
        expect(root.locator(".hy-table-panel")).to_be_visible()
        expect(root.locator("[data-rw-unit] option")).to_have_count(14)
        first=root.locator("[data-rw-title]").inner_text()
        root.locator("[data-rw-next]").first.click()
        expect(root.locator("[data-rw-title]")).not_to_have_text(first)
        second=root.locator("[data-rw-title]").inner_text()
        page.reload()
        expect(root.locator("[data-rw-title]")).to_have_text(second)
        root.locator("[data-rw-prev]").first.click()
        expect(root.locator("[data-rw-title]")).to_have_text(first)
        page.go_back()
        expect(root.locator("[data-rw-title]")).to_have_text(second)
        root.locator("[data-rw-search]").fill("transcription")
        expect(root.locator("[data-rw-results] a").first).to_be_visible()
        result=root.locator("[data-rw-results] a").first.inner_text()
        root.locator("[data-rw-results] a").first.click()
        expect(root.locator("[data-rw-title]")).to_have_text(result)
        expect(root.locator("[data-hy-view=cards]")).to_be_visible()
        root.locator("[data-hy-view=cards]").click()
        expect(root.locator(".hy-table-panel")).to_have_class("hy-table-panel hy-cards")
        page.locator(".theme-floater [data-theme-choice=dark]").click()
        for i in range(1,15):
            path=ROOT+f"unit-{i:02d}/"
            root.locator("[data-rw-unit]").select_option(path)
            expect(page).to_have_url(ORIGIN+path)
            expect(root.locator(".hy-table-panel")).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(width,path)
            assert root.locator("[data-rw-title]").evaluate("(e)=>getComputedStyle(e).fontFamily") == root.locator("[data-rw-unit]").evaluate("(e)=>getComputedStyle(e).fontFamily")
        assert not errors,errors
        ctx.close()
    browser.close()
print("Workspace navigation, table selection, history, search and all fourteen units passed.")
