"""Browser smoke tests for the Current Affairs study workspace."""
import base64
import mimetypes
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

DIST=Path(__file__).resolve().parents[1]/"dist"
OUT=Path("ca-study-preview")
OUT.mkdir(exist_ok=True)
ORIGIN="https://preview.test"
ROOT="/exams/general/study/general-awareness/current-affairs/yearly/2026/"

def serve(route):
    url=urlsplit(route.request.url)
    if url.netloc in {"thumb.wikimedia.org","upload.wikimedia.org","static.pib.gov.in"}:
        # A deterministic local fixture exercises the loaded-image UI.
        return route.fulfill(body=base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aaksAAAAASUVORK5CYII="),content_type="image/png")
    if url.netloc!="preview.test":
        return route.abort()
    f=(DIST/url.path.lstrip("/")).resolve()
    if f.is_dir():
        f=f/"index.html"
    if DIST not in f.parents or not f.is_file():
        return route.fulfill(status=404,body="Missing fixture")
    return route.fulfill(path=f,content_type=mimetypes.guess_type(f)[0] or "application/octet-stream")

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ["CA_CHROMIUM"],args=["--no-sandbox"]) if os.environ.get("CA_CHROMIUM") else p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for label,width,height in [("desktop",1440,960),("mobile",390,844),("small-mobile",360,780)]:
        ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        ctx.route("**/*",serve)
        page=ctx.new_page()
        errors=[]
        page.on("pageerror",lambda err:errors.append(str(err)))
        def go(path=""):
            assert page.goto(ORIGIN+ROOT+path,wait_until="domcontentloaded").status==200
            expect(page.locator(".ca-library")).to_be_visible()
        def no_overflow():
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
            assert page.locator(".ca-library").evaluate("e=>e.scrollWidth<=e.clientWidth+1")
        go()
        expect(page.locator("[data-ca-personal]")).to_be_visible()
        expect(page.locator(".ca-subject-row").first).to_be_visible()
        expect(page.locator(".ca-story-link")).to_have_count(0)
        no_overflow()
        page.screenshot(path=str(OUT/f"{label}-home-light.png"),animations="disabled")
        page.locator("#ca-find-input").fill("12.22 lakh")
        expect(page.locator("[data-ca-results]")).to_contain_text("Union Budget")
        page.locator("[data-ca-clear-search]").click()
        expect(page.locator("[data-ca-results]")).to_be_hidden()
        go("topics/economy/")
        expect(page.locator("[data-ca-controls]")).to_be_visible()
        page.locator("#ca-notes-filter").fill("Union Budget 2026")
        note=page.locator('[data-ca-note="union-budget-2026-27"]')
        expect(note).to_be_visible()
        note.locator('[data-ca-action="learned"]').click()
        expect(note.locator('[data-ca-action="learned"]')).to_have_attribute("aria-pressed","true")
        note.locator('[data-ca-action="save"]').click()
        expect(note.locator('[data-ca-action="save"]')).to_have_attribute("aria-pressed","true")
        page.locator("#ca-status-filter").select_option("saved")
        expect(page.locator(".ca-note:visible")).to_have_count(1)
        page.locator("[data-ca-expand]").click()
        expect(note.locator("details")).to_have_attribute("open","")
        no_overflow()
        page.screenshot(path=str(OUT/f"{label}-study-light.png"),animations="disabled")
        go("saved/")
        expect(page.locator("[data-ca-saved]")).to_contain_text("Union Budget 2026")
        go()
        expect(page.locator("[data-ca-progress]")).to_have_attribute("value","1")
        go("practice/")
        expect(page.locator("[data-ca-studio]")).to_be_visible()
        page.locator("[data-ca-session-mode]").select_option("saved")
        page.locator("[data-ca-start]").click()
        expect(page.locator(".ca-session-header")).to_contain_text("1 of 1")
        session=page.locator("[data-ca-session]")
        session.get_by_role("button",name="Reveal answer",exact=True).click()
        expect(session.locator(".ca-session-answer")).to_be_visible()
        session.get_by_role("button",name="Remembered · 3 days").click()
        expect(session).to_contain_text("Session complete")
        go("practice/")
        page.locator("[data-ca-session-mode]").select_option("due")
        page.locator("[data-ca-start]").click()
        expect(page.locator("[data-ca-session]")).to_contain_text("No questions match")
        go()
        page.evaluate("localStorage.setItem('biosins.theme.v2','dark')")
        page.reload(wait_until="domcontentloaded")
        expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
        no_overflow()
        assert page.locator(".ca-library").evaluate("e=>getComputedStyle(e).backgroundColor")=="rgb(28, 48, 38)"
        page.screenshot(path=str(OUT/f"{label}-home-dark.png"),animations="disabled")
        go("topics/economy/")
        no_overflow()
        page.screenshot(path=str(OUT/f"{label}-study-dark.png"),animations="disabled")
        go("exams/banking/")
        expect(page.locator('.ca-note[data-ca-note="rbi-digital-payments-index-march-2026"]')).to_be_visible()
        page.get_by_role("link",name="Practice this track").click()
        expect(page.locator("[data-ca-session-exam]")).to_have_value("banking")
        no_overflow()
        go("visuals/")
        page.locator("[data-ca-media-kind]").select_option("photo")
        expect(page.locator(".ca-visual-item:visible")).to_have_count(43)
        page.locator("[data-ca-media-subject]").select_option("Sports")
        expect(page.locator(".ca-visual-item:visible")).to_have_count(6)
        photo=page.locator(".ca-visual-item:visible [data-ca-image-open]").first
        photo.scroll_into_view_if_needed()
        expect(photo.locator("img")).to_be_visible()
        photo.locator("img").evaluate("i=>i.decode()")
        photo.click()
        expect(page.get_by_role("dialog")).to_be_visible()
        page.keyboard.press("Escape")
        expect(page.get_by_role("dialog")).to_be_hidden()
        expect(photo).to_be_focused()
        no_overflow()
        go("visuals/")
        page.locator("[data-ca-media-kind]").select_option("render")
        expect(page.locator(".ca-visual-item:visible")).to_have_count(2)
        render=page.locator(".ca-visual-item:visible .ca-render img").first
        render.scroll_into_view_if_needed()
        assert render.evaluate("async i=>{await i.decode();return i.naturalWidth===1200}")
        no_overflow()
        go("cosmos-mysuru-planetarium/")
        expect(page.locator(".ca-photo figcaption")).to_contain_text("13 November 2026")
        expect(page.get_by_role("link",name="Official source",exact=True)).to_be_visible()
        go("atlas/")
        expect(page.locator(".ca-atlas-list li")).to_have_count(17)
        page.get_by_role("link",name="Yaoundé, Cameroon",exact=True).focus()
        page.keyboard.press("Enter")
        expect(page.locator("#ca-place-1:target")).to_be_visible()
        no_overflow()
        page.screenshot(path=str(OUT/f"{label}-atlas-dark.png"),animations="disabled")
        assert not errors,errors
        ctx.close()
    browser.close()
print("CA study workspace: search, saved progress, notes, review sessions, light/dark and responsive layout passed.")
