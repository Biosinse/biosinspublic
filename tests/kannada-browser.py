"""Cross-browser regression for Kannada grammar lessons using generated static files."""
from pathlib import Path
import os
import mimetypes
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

DIST = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = "https://kannada.test"
ROOT = "/exams/general/state/karnataka/fda-sda/paper-2/kannada/"
LANG_KEY = "biosins.general.kannada.language.v1"

def serve(route):
    file = (DIST / urlsplit(route.request.url).path.lstrip("/")).resolve()
    if file.is_dir():
        file = file / "index.html"
    if DIST not in file.parents or not file.is_file():
        route.fulfill(status=404, body="Missing fixture")
    else:
        route.fulfill(path=file, content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")

def select_mode(page, selector, mode):
    page.wait_for_load_state("load")
    toggle = page.locator(selector)
    expect(toggle).to_be_enabled()
    toggle.click()
    expect(toggle).to_have_attribute("aria-pressed", "true")
    page.wait_for_function("([key, value]) => localStorage.getItem(key) === value", arg=[LANG_KEY, mode])

def run(browser, width, height):
    ctx = browser.new_context(viewport={"width": width, "height": height})
    ctx.route("**/*", lambda r: serve(r) if r.request.url.startswith(ORIGIN+"/") else r.abort())
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(ORIGIN + ROOT + "alphabet/")
    expect(page.locator("[data-ka-mode=kn]")).to_be_visible()
    select_mode(page, "[data-ka-mode=kn]", "kn")
    order = ["spelling","nouns","gender","number","pronouns","adjectives","verbs","tenses","case-suffixes","indeclinables","sandhi","samasa","tadbhava-tatsama","synonyms","antonyms","multiple-meanings","idioms","proverbs","figures-of-speech","sentence-correction","comprehension","prosody","kannada-literature","authors-and-works","literary-awards"]
    expect(page.locator("[data-kg-next]")).to_have_attribute("href", ROOT + "spelling/")
    page.locator("[data-kg-next]").click()
    expect(page).to_have_url(ORIGIN + ROOT + "spelling/")
    for index, slug in enumerate(order):
        count = 12 if slug in ("sandhi","samasa","tadbhava-tatsama") else 24 if slug == "nouns" else 28
        print(f"{browser.browser_type.name} at {width} x {height}: {slug}", flush=True)
        page.goto(ORIGIN + ROOT + slug + "/")
        expect(page.locator("[data-kg-mode=kn]")).to_have_attribute("aria-pressed","true")
        expect(page.locator(".kg-english").first).to_be_hidden()
        select_mode(page, "[data-kg-mode=bilingual]", "bilingual")
        expect(page.locator(".kg-english").first).to_be_visible()
        expect(page.locator("[data-kg-question], #ge-quiz")).to_have_count(0)
        practice_path = "/subjects/general-kannada/practice/?topic=" + slug
        expect(page.locator("[data-kp-chapter-link]")).to_have_attribute("href", practice_path)
        page.locator("[data-kp-chapter-link]").click()
        expect(page).to_have_url(ORIGIN + practice_path)
        expect(page.locator('[name="topic"]')).to_have_value(slug)
        expect(page.locator("[data-kp-status]")).to_have_text(str(count) + " eligible questions available.")
        expect(page.locator("[data-kp-start]")).to_be_enabled()
        page.goto(ORIGIN + ROOT + slug + "/")
        if slug == "tadbhava-tatsama":
            pair = page.locator("[data-kg-pair]").first
            expect(pair.locator("[data-kg-prompt]")).to_have_text("ಆಕಾಶ")
            page.locator("[data-kg-direction]").select_option("1")
            expect(pair.locator("[data-kg-prompt]")).to_have_text("ಆಗಸ")
            pair.locator("summary").click()
            expect(pair.locator("[data-kg-answer]")).to_be_visible()
        if slug == "nouns":
            expect(page.locator(".kg-compass .ka-letter")).to_have_count(9)
            check=page.locator("[data-kg-check]").first
            check.check()
            page.reload()
            expect(page.locator("[data-kg-check]").first).to_be_checked()
        if slug == "pronouns":
            expect(page.locator("[data-kg-visual=roles] + .ge-table table")).to_be_visible()
        if slug == "verbs":
            expect(page.locator("[data-kg-visual=verb-roles] + .ge-table table")).to_be_visible()
        if slug == "adjectives":
            expect(page.locator("[data-kg-visual=adjective-scene] + .ge-table table")).to_be_visible()
        if slug == "gender":
            expect(page.locator("[data-kg-visual=gender-agreement] + .ge-table table")).to_be_visible()
        if slug == "number":
            expect(page.locator("[data-kg-visual=number-orchard] + .ge-table table")).to_be_visible()
        if slug == "case-suffixes":
            expect(page.locator("[data-kg-visual=case-library] + .ge-table table")).to_be_visible()
        if slug == "tenses":
            expect(page.locator("[data-kg-visual=tense-timeline] + .ge-table table")).to_be_visible()
        if slug == "indeclinables":
            expect(page.locator("[data-kg-visual=indeclinable-rain] + .ge-table table")).to_be_visible()
        if slug == "synonyms":
            expect(page.locator("[data-kg-visual=synonym-paths] + .ge-table table")).to_be_visible()
            bank_path = "/subjects/general-kannada/reference/" + slug + "/"
            page.locator(".ge-lesson a[href=\""+bank_path+"\"]").click()
            expect(page).to_have_url(ORIGIN + bank_path)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            expect(page.locator("[data-kg-bank-row]")).to_have_count(120)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            expect(page.locator("[data-kg-bank-english]").first).to_be_visible()
            select_mode(page, "[data-kg-mode=kn]", "kn")
            expect(page.locator("[data-kg-bank-english]").first).to_be_hidden()
            select_mode(page, "[data-kg-mode=bilingual]", "bilingual")
            expect(page.locator("[data-kg-bank-english]").first).to_be_visible()
            search.fill("the moon;")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 120")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಚಂದ್ರ")
            search.fill("ಶಶಿ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 120")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಚಂದ್ರ")
            search.fill("qqqq")
            expect(page.locator("[data-kg-bank-empty]")).to_be_visible()
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-empty]")).to_be_hidden()
            page.locator("[data-kg-bank-filter]").select_option("1")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("20 / 120")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("120 / 120")
            page.locator(".ge-lesson a[href=\""+ROOT+slug+"/\"]").click()
            expect(page).to_have_url(ORIGIN + ROOT + slug + "/")
        if slug == "antonyms":
            expect(page.locator("[data-kg-visual=antonym-axis] + .ge-table table")).to_be_visible()
            bank_path = "/subjects/general-kannada/reference/" + slug + "/"
            page.locator(".ge-lesson a[href=\""+bank_path+"\"]").click()
            expect(page).to_have_url(ORIGIN + bank_path)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            expect(page.locator("[data-kg-bank-row]")).to_have_count(120)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಕೃತಘ್ನ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 120")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಕೃತಜ್ಞ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("120 / 120")
            page.locator(".ge-lesson a[href=\""+ROOT+slug+"/\"]").click()
            expect(page).to_have_url(ORIGIN + ROOT + slug + "/")
        if slug == "multiple-meanings":
            expect(page.locator("[data-kg-visual=meaning-fork] + .ge-table table")).to_be_visible()
            bank_path = "/subjects/general-kannada/reference/" + slug + "/"
            page.locator(".ge-lesson a[href=\""+bank_path+"\"]").click()
            expect(page).to_have_url(ORIGIN + bank_path)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            expect(page.locator("[data-kg-bank-row]")).to_have_count(79)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಆರೋಗ್ಯ ಖಾತೆ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 79")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಖಾತೆ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("79 / 79")
            page.locator(".ge-lesson a[href=\""+ROOT+slug+"/\"]").click()
            expect(page).to_have_url(ORIGIN + ROOT + slug + "/")
        if slug == "idioms":
            expect(page.locator("[data-kg-visual=idiom-horizon] + .ge-table table")).to_be_visible()
            bank_path = "/subjects/general-kannada/reference/" + slug + "/"
            page.locator(".ge-lesson a[href=\""+bank_path+"\"]").click()
            expect(page).to_have_url(ORIGIN + bank_path)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            expect(page.locator("[data-kg-bank-row]")).to_have_count(72)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಭಗೀರಥ ಪ್ರಯತ್ನ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 72")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಹಸ್ತಪ್ರತಿ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("72 / 72")
            page.locator(".ge-lesson a[href=\""+ROOT+slug+"/\"]").click()
            expect(page).to_have_url(ORIGIN + ROOT + slug + "/")
        if slug == "proverbs":
            expect(page.locator("[data-kg-visual=proverb-drops] + .ge-table table")).to_be_visible()
            bank_path = "/subjects/general-kannada/reference/" + slug + "/"
            page.locator(".ge-lesson a[href=\""+bank_path+"\"]").click()
            expect(page).to_have_url(ORIGIN + bank_path)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            expect(page.locator("[data-kg-bank-row]")).to_have_count(58)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಕುಂಬಾರ ವರುಷ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 58")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ದೊಣ್ಣೆ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("58 / 58")
            page.locator(".ge-lesson a[href=\""+ROOT+slug+"/\"]").click()
            expect(page).to_have_url(ORIGIN + ROOT + slug + "/")
        if slug == "figures-of-speech":
            expect(page.locator("[data-kg-visual=figures-river] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=figures-river] + .ge-table table tbody tr")).to_have_count(2)
        if slug == "prosody":
            expect(page.locator("[data-kg-visual=prosody-beats] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=prosody-beats] + .ge-table table tbody tr")).to_have_count(2)
        if slug == "sentence-correction":
            expect(page.locator("[data-kg-visual=sentence-proof] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=sentence-proof] + .ge-table table tbody tr")).to_have_count(3)
        if slug == "spelling":
            expect(page.locator("[data-kg-visual=spelling-signs] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=spelling-signs] + .ge-table table tbody tr")).to_have_count(3)
        if slug == "kannada-literature":
            expect(page.locator("[data-kg-visual=literature-timeline] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=literature-timeline] + .ge-table table tbody tr")).to_have_count(3)
        if slug == "authors-and-works":
            expect(page.locator("[data-kg-visual=author-work-map] + .ge-table table")).to_be_visible()
            bank_path = "/subjects/general-kannada/reference/" + slug + "/"
            page.locator(".ge-lesson a[href=\""+bank_path+"\"]").click()
            expect(page).to_have_url(ORIGIN + bank_path)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            expect(page.locator("[data-kg-bank-row]")).to_have_count(100)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಗದುಗಿನ ಭಾರತ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 100")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಕುಮಾರವ್ಯಾಸ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("100 / 100")
            page.locator(".ge-lesson a[href=\""+ROOT+slug+"/\"]").click()
            expect(page).to_have_url(ORIGIN + ROOT + slug + "/")
        if slug == "literary-awards":
            expect(page.locator("[data-kg-visual=award-record-map] + .ge-table table")).to_be_visible()
            bank_path = "/subjects/general-kannada/reference/" + slug + "/"
            page.locator(".ge-lesson a[href=\""+bank_path+"\"]").click()
            expect(page).to_have_url(ORIGIN + bank_path)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            expect(page.locator("[data-kg-bank-row]")).to_have_count(120)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("2025 ದಡ ಸೇರಿಸು ತಂದೆ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 120")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಅಮರೇಶ ನುಗಡೋಣಿ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("120 / 120")
            page.locator(".ge-lesson a[href=\""+ROOT+slug+"/\"]").click()
            expect(page).to_have_url(ORIGIN + ROOT + slug + "/")
        if slug == "comprehension":
            expect(page.locator("[data-kg-visual=reading-evidence] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-passage], [data-kg-reread]")).to_have_count(0)
        # Check every previous/next destination and the terminal return link.
        previous = "alphabet" if index == 0 else order[index-1]
        expect(page.locator("[data-kg-prev]")).to_have_attribute("href", ROOT + previous + "/")
        page.locator("[data-kg-prev]").click()
        expect(page).to_have_url(ORIGIN + ROOT + previous + "/")
        page.locator("[data-kg-next]").click()
        expect(page).to_have_url(ORIGIN + ROOT + slug + "/")
        if index + 1 < len(order):
            expect(page.locator("[data-kg-next]")).to_have_attribute("href", ROOT + order[index+1] + "/")
            expect(page.locator("[data-kg-finish]")).to_have_count(0)
        else:
            expect(page.locator("[data-kg-next]")).to_have_count(0)
            page.locator("[data-kg-finish]").click()
            expect(page).to_have_url(ORIGIN + ROOT)
            page.goto(ORIGIN + ROOT + slug + "/")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (slug,width,page.evaluate("[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&getComputedStyle(e).position!=='fixed').slice(0,15).map(e=>[e.tagName,e.className,e.outerHTML.slice(0,180)])"))
        select_mode(page, "[data-kg-mode=kn]", "kn")
    # Exercise the shared bank as a learner, including resuming and a verified-PYQ empty state.
    page.goto(ORIGIN + "/subjects/general-kannada/practice/?topic=comprehension")
    expect(page.locator('[name="topic"]')).to_have_value("comprehension")
    expect(page.locator("[data-kp-start]")).to_be_enabled()
    page.locator('[name="source"]').select_option("pyq")
    expect(page.locator("[data-kp-start]")).to_be_disabled()
    expect(page.locator("[data-kp-status]")).to_contain_text("No verified PYQs")
    page.locator('[name="source"]').select_option("original")
    page.locator('[name="exam"]').select_option("fda-sda")
    page.locator('[name="order"]').select_option("bank")
    page.locator('[name="count"]').fill("2")
    page.locator("[data-kp-start]").click()
    expect(page.locator("[data-kp-progress]")).to_have_text("Question 1 / 2")
    expect(page.locator("[data-kp-passage]")).to_be_visible()
    page.locator('[name="kp-answer"]').first.check()
    expect(page.locator("[data-kp-meter]")).to_have_js_property("value", 1)
    page.locator("[data-kp-next]").click()
    expect(page.locator("[data-kp-progress]")).to_have_text("Question 2 / 2")
    page.locator("[data-kp-pause]").click()
    expect(page.locator("[data-kp-resume]")).to_be_visible()
    page.reload()
    page.locator("[data-kp-resume]").click()
    expect(page.locator("[data-kp-progress]")).to_have_text("Question 2 / 2")
    page.locator("[data-kp-prev]").click()
    expect(page.locator('[name="kp-answer"]').first).to_be_checked()
    page.locator("[data-kp-finish]").click()
    page.locator("[data-kp-confirm-yes]").click()
    expect(page.locator("[data-kp-score]")).to_contain_text("1 skipped")
    expect(page.locator(".kp-review-card")).to_have_count(2)
    page.locator("[data-kp-retry]").click()
    expect(page.locator("[data-kp-progress]")).to_contain_text("Question 1 /")
    page.locator("[data-kp-discard]").click()
    page.locator("[data-kp-confirm-yes]").click()
    expect(page.locator("[data-kp-builder]")).to_be_visible()
    expect(page.locator("[data-kp-resume]")).to_be_hidden()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    # Check the independently attributed dictionary reference and full data loading.
    page.goto(ORIGIN + "/subjects/general-kannada/dictionary/")
    expect(page.locator("[data-alar-search]")).to_be_enabled(timeout=60000)
    expect(page.locator("[data-alar-status]")).to_contain_text("4,047 matching headwords")
    expect(page.locator(".alar-entry")).to_have_count(25)
    expect(page.locator("[data-alar-page]")).to_have_text("Page 1 of 162")
    page.locator("[data-alar-next]").click()
    expect(page.locator("[data-alar-page]")).to_have_text("Page 2 of 162")
    page.locator("[data-alar-field]").select_option("word")
    page.locator("[data-alar-search]").fill("ಅಂಕಗಣಿತ")
    expect(page.locator(".alar-entry h3").first).to_have_text("ಅಂಕಗಣಿತ")
    expect(page.locator("[data-alar-editorial]").first).to_contain_text("ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಅವುಗಳ ಲೆಕ್ಕಾಚಾರಗಳನ್ನು")
    expect(page.locator("[data-alar-editorial]").first).to_contain_text("ಉದಾಹರಣೆ:")
    page.locator("[data-alar-search]").fill("ಮತ್ತು")
    expect(page.locator(".alar-entry h3").first).to_have_text("ಮತ್ತು")
    page.locator("[data-alar-type]").select_option("conjunction")
    expect(page.locator(".alar-entry h3").first).to_have_text("ಮತ್ತು")
    expect(page.locator(".alar-entry").first).to_contain_text("as well as; and.")
    expect(page.locator(".alar-entry .alar-entry-head a").first).to_have_attribute("href", "https://alar.ink/dictionary/kannada/english/%E0%B2%AE%E0%B2%A4%E0%B3%8D%E0%B2%A4%E0%B3%81")
    page.locator("[data-alar-search]").fill("zzzzzzzz-not-a-kannada-word")
    expect(page.locator("[data-alar-status]")).to_contain_text("No matching headwords")
    page.locator("[data-alar-reset]").click()
    expect(page.locator("[data-alar-status]")).to_contain_text("4,047 matching headwords")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    assert not errors, errors
    ctx.close()

with sync_playwright() as p:
    for name in os.environ.get("KANNADA_TEST_BROWSERS","chromium,firefox,webkit").split(","):
        options = {"executable_path":os.environ["KANNADA_CHROMIUM_PATH"]} if name == "chromium" and "KANNADA_CHROMIUM_PATH" in os.environ else {}
        browser = getattr(p,name).launch(**options)
        for width,height in [(390,844),(1280,900)]:
            run(browser,width,height)
            print(f"{name}: Kannada lessons passed at {width} x {height}")
        browser.close()
