"""Verify the new eight-section Unit 09 chapter without substituting images."""
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes
import os
from playwright.sync_api import sync_playwright, expect

DIST = Path(__file__).resolve().parents[1] / "dist"
ROOT = "/exams/csir-net/life-sciences/unit-09/study/"
LIVE = os.getenv("BIOSINS_LIVE_ORIGIN")
ORIGIN = LIVE or "https://origin-study-fixture.test"

def serve(route):
    u = urlsplit(route.request.url)
    if u.netloc == "media.biosins.com" or route.request.url in ["https://upload.wikimedia.org/wikipedia/commons/0/0a/Jack_Hills_detrital_zircons_BSE_micrographs.jpg","https://www.csl.noaa.gov/assessments/ozone/2018/twentyquestions/images/rgb/Q2-1rgb.jpg","https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/media/images/Firehole_Spring_landscape_20240905.jpg","https://upload.wikimedia.org/wikipedia/commons/6/69/Montmorillonite1.jpg","https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/styles/full_width/public/media/images/9N%20black%20smoker%20PICT0039.JPG?itok=jjmE9hUQ","https://upload.wikimedia.org/wikipedia/commons/0/0f/Sulis_20180919080019.jpg","https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/thumbnails/image/P7120006e.jpg","https://upload.wikimedia.org/wikipedia/commons/9/90/Hamelin_Pool_Stromatolites.jpg","https://upload.wikimedia.org/wikipedia/commons/b/b3/Banded_iron_formation_%28Temagami_Iron-Formation%2C_Neoarchean%2C_~2.736_Ga%3B_Temagami_North_roadcut%2C_Temagami%2C_Ontario%2C_Canada%29_99_%2847746714582%29.jpg"]:
        return route.continue_()
    if u.netloc != urlsplit(ORIGIN).netloc:
        return route.abort()
    p = (DIST / u.path.lstrip("/")).resolve()
    if p.is_dir():
        p = p / "index.html"
    if DIST not in p.parents or not p.is_file():
        return route.fulfill(status=404, body="Fixture does not exist")
    return route.fulfill(path=p, content_type=mimetypes.guess_type(p)[0] or "application/octet-stream")

with sync_playwright() as p:
    launch = {"args": ["--no-sandbox"]}
    if os.getenv("BIOSINS_CHROMIUM"):
        launch["executable_path"] = os.environ["BIOSINS_CHROMIUM"]
    if os.getenv("HTTPS_PROXY"):
        launch["proxy"] = {"server": os.environ["HTTPS_PROXY"]}
    browser = p.chromium.launch(**launch)
    for w, h in ((390, 844), (1440, 900)):
        for mode in ("light", "dark"):
            c = browser.new_context(viewport={"width":w,"height":h}, color_scheme=mode,
                                    ignore_https_errors=bool(os.getenv("BIOSINS_CHROMIUM")))
            if not LIVE:
                c.route("**/*", serve)
            page = c.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(ORIGIN + ROOT, wait_until="domcontentloaded")
            theme = page.locator(f'.theme-floater [data-theme-choice="{mode}"]')
            expect(theme).to_be_visible()
            theme.click()
            expect(theme).to_have_attribute("aria-pressed", "true")
            page.locator(f'a[href="{ROOT}a1/"]').click()
            expect(page).to_have_url(ORIGIN + ROOT + "a1/")
            reader = page.locator("[data-unit09-origin]")
            expect(reader).to_be_visible()
            rgb = page.evaluate("getComputedStyle(document.body).backgroundColor.match(/\\d+/g).slice(0,3).map(Number)")
            assert (sum(rgb)/3 > 150 if mode == "light" else sum(rgb)/3 < 100), (mode,rgb)
            contrast = reader.locator("section p").first.evaluate(r"""e=>{
              const l = color => color.match(/\d+/g).slice(0,3).map((v,i)=>{
                const n=Number(v)/255; return (n<=.04045?n/12.92:((n+.055)/1.055)**2.4)*[.2126,.7152,.0722][i];
              }).reduce((a,b)=>a+b,0);
              const a=l(getComputedStyle(e).color), b=l(getComputedStyle(document.body).backgroundColor);
              return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
            }""")
            assert contrast >= 4.5, (mode,contrast)
            expect(reader.locator("section")).to_have_count(8)
            expect(reader.locator("#origin-introduction h2")).to_have_text("Introduction")
            expect(reader.locator("#origin-1 h4").first).to_have_text("a. Theory of special creation")
            expect(reader.locator("#origin-2 h2")).to_have_text("1.2 Primitive Earth and the Early Atmosphere")
            expect(reader.locator("#origin-3 h2")).to_have_text("1.3 Chemical Evolution and the Miller–Urey Experiment")
            expect(reader.locator("#origin-4 h2")).to_have_text("1.4 Formation of Biological Building Blocks and Polymers")
            expect(reader.locator("#origin-5 h2")).to_have_text("1.5 Coacervates, Microspheres and Protocells")
            expect(reader.locator("#origin-6 h2")).to_have_text("1.6 Origin of Heredity and the RNA World Hypothesis")
            expect(reader.locator("#origin-7 h2")).to_have_text("1.7 Possible Environments for the Origin of Life")
            expect(reader.locator("#origin-7 figure")).to_have_count(11)
            expect(reader.locator("#origin-8 h2")).to_have_text("1.8 Evidence of Early Life")
            expect(reader.locator("#origin-8 figure")).to_have_count(9)
            expect(reader.locator("#origin-1 figure")).to_have_count(5)
            for name in ("redi-realistic.png","needham-spallanzani-realistic.png","pasteur-realistic.png"):
                expect(reader.locator(f'#origin-1 img[src$="{name}"]')).to_have_count(1)
            expect(reader.locator("#origin-2 figure")).to_have_count(10)
            for name in ("early-earth-realistic.png","classical-atmosphere-realistic.png"):
                expect(reader.locator(f'#origin-2 img[src$="{name}"]')).to_have_count(1)
            for url in ["https://upload.wikimedia.org/wikipedia/commons/0/0a/Jack_Hills_detrital_zircons_BSE_micrographs.jpg","https://www.csl.noaa.gov/assessments/ozone/2018/twentyquestions/images/rgb/Q2-1rgb.jpg","https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/media/images/Firehole_Spring_landscape_20240905.jpg","https://upload.wikimedia.org/wikipedia/commons/6/69/Montmorillonite1.jpg"]:
                expect(reader.locator(f'#origin-2 img[src="{url}"]')).to_have_count(1)
            expect(reader.locator("figure")).to_have_count(67)
            expect(reader.locator("table")).to_have_count(50)
            assert reader.locator("strong").count() >= 45
            assert reader.locator("ol[type=a]").count() >= 3
            assert reader.locator("ol[type=a]").first.evaluate("e => getComputedStyle(e).listStyleType") == "lower-alpha"
            assert "**" not in reader.inner_text()
            expect(reader.locator("nav a")).to_have_count(8)
            reader.locator('nav a[href="#origin-6"]').click()
            expect(page).to_have_url(ORIGIN + ROOT + "a1/#origin-6")
            expect(reader.locator("#origin-6 h2")).to_be_in_viewport()
            page.goto(ORIGIN + ROOT + "a1/#a1-10", wait_until="domcontentloaded")
            expect(reader.locator("#origin-8 h2")).to_be_in_viewport()
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            for image in reader.locator("img").all():
                image.scroll_into_view_if_needed()
                image.evaluate("async i => {await i.decode(); if(!i.naturalWidth || !i.naturalHeight) throw Error('image did not decode');}")
                assert image.evaluate("i => getComputedStyle(i).objectFit==='contain'")
                assert image.evaluate("i => {const r=i.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1;}")
            sample = reader.locator('.u09-origin-enlarge[href$="zircon-two-lines-of-evidence.svg"]')
            src = sample.get_attribute("href")
            with page.expect_navigation() as nav:
                sample.click()
            assert nav.value.ok and nav.value.headers["content-type"].startswith("image/svg+xml")
            assert page.url.endswith(src)
            page.goto(ORIGIN + ROOT + "a2/", wait_until="domcontentloaded")
            expect(page.locator('[data-unit09-cellular="1"]')).to_be_visible()
            assert not page.locator('.u09a1-note').count()
            assert not errors, errors
            print(f"Chapter release checks passed: {mode}, {w}px")
            c.close()
    browser.close()
