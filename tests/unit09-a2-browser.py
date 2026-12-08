"""A2 isolated browser validation of generated pages and actual R2 imagery."""
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes
from playwright.sync_api import sync_playwright, expect
DIST = Path(__file__).resolve().parents[1] / "dist"
ROOT = "/exams/csir-net/life-sciences/unit-09/study/"
ORIGIN = "https://a2-preview.test"
def serve(route):
    url=urlsplit(route.request.url)
    if url.netloc == "media.biosins.com":
        return route.continue_()
    if url.netloc != urlsplit(ORIGIN).netloc:
        return route.abort()
    f=(DIST/url.path.lstrip("/")).resolve()
    if f.is_dir(): f=f/"index.html"
    if DIST not in f.parents or not f.is_file(): return route.fulfill(status=404,body="Missing fixture")
    return route.fulfill(path=f,content_type=mimetypes.guess_type(f)[0] or "application/octet-stream")
Path("a2-preview").mkdir(exist_ok=True)
with sync_playwright() as p:
    browser=p.chromium.launch(args=["--no-sandbox"])
    for width in (390,1440):
        for theme in ("light","dark"):
            ctx=browser.new_context(viewport={"width":width,"height":900},color_scheme=theme)
            ctx.route("**/*",serve)
            page=ctx.new_page()
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.goto(ORIGIN+ROOT)
            expect(page.locator('a[href="'+ROOT+'a1/"]')).to_be_visible()
            page.locator('a[href="'+ROOT+'a2/"]').click()
            expect(page).to_have_url(ORIGIN+ROOT+"a2/")
            toggle=page.locator(".theme-floater [data-theme-choice="+theme+"]")
            expect(toggle).to_be_visible()
            toggle.click()
            expect(toggle).to_have_attribute("aria-pressed","true")
            value=page.evaluate("""()=>{const s=getComputedStyle(document.body).backgroundColor;const rgb=s.match(/\\d+/g);return rgb?rgb.slice(0,3).map(Number).reduce((a,b)=>a+b,0)/3:-1}""")
            assert (value>150 if theme=="light" else 0<=value<100),(theme,value)
            expect(page.locator(".u09a1-reader section[id^='a2-']")).to_have_count(10)
            expect(page.locator(".u09a1-figure")).to_have_count(20)
            expect(page.locator(".u09a1-figure:has(>svg)")).to_have_count(16)
            for section in page.locator(".u09a1-reader section[id^='a2-']").all():
                assert section.locator(".u09a1-figure").count()>0
            assert page.locator("#a2-2 ol").evaluate("e=>getComputedStyle(e).listStyleType")=="decimal"
            expect(page.locator(".u09a1-figure img")).to_have_count(4)
            for img in page.locator(".u09a1-figure img").all():
                img.scroll_into_view_if_needed()
                img.evaluate("i=>i.decode()")
                assert img.evaluate("i=>i.currentSrc.startsWith('https://media.biosins.com/') && i.naturalWidth>0 && getComputedStyle(i).objectFit==='contain' && Math.abs(i.clientWidth/i.clientHeight-i.naturalWidth/i.naturalHeight)<0.03 && i.closest('a').href.startsWith('https://media.biosins.com/')"),img.get_attribute("src")
            expect(page.locator(".u09a1-figure img[srcset]")).to_have_count(2)
            for img in page.locator(".u09a1-figure img[srcset]").all():
                assert img.evaluate("i=>i.currentSrc.endsWith('.webp') && i.closest('a').href.endsWith('.jpg')")
            for fig in page.locator(".u09a1-figure:has(>svg)").all():
                assert fig.locator(":scope > svg text[opacity='.10']").count()==15
                # Every non-watermark label must fit within its SVG viewBox.
                assert fig.locator(":scope > svg").evaluate("""s=>[...s.querySelectorAll('text:not([opacity])')].every(t=>{const b=t.getBBox();return b.x>=0&&b.y>=0&&b.x+b.width<=720&&b.y+b.height<=350})""")
                fig.locator("summary").click()
                expect(fig.locator(".u09a1-zoom")).to_be_visible()
                fig.locator("summary").click()
            if width==390:
                assert page.locator(".u09a1-table").evaluate_all("xs=>xs.every(e=>e.scrollWidth<=e.clientWidth+1)")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            assert not errors,errors
            page.evaluate("window.scrollTo(0,0)")
            page.screenshot(path=f"a2-preview/a2-{width}-{theme}.png",full_page=True)
            ctx.close()
            print("A2 browser passed:",width,theme,flush=True)
    browser.close()
