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
    for slug, count in [("sandhi",12),("samasa",12),("tadbhava-tatsama",12),("nouns",24),("pronouns",28),("verbs",28),("adjectives",28),("gender",28),("number",28),("case-suffixes",28),("tenses",28),("indeclinables",28),("synonyms",28),("antonyms",28),("multiple-meanings",28),("idioms",28),("proverbs",28),("figures-of-speech",28),("prosody",28),("sentence-correction",28),("spelling",28),("kannada-literature",28),("authors-and-works",28)]:
        print(f"{browser.browser_type.name} at {width} x {height}: {slug}", flush=True)
        page.goto(ORIGIN + ROOT + slug + "/")
        expect(page.locator("[data-kg-mode=kn]")).to_have_attribute("aria-pressed","true")
        expect(page.locator(".kg-english").first).to_be_hidden()
        select_mode(page, "[data-kg-mode=bilingual]", "bilingual")
        expect(page.locator(".kg-english").first).to_be_visible()
        expect(page.locator("[data-kg-question]")).to_have_count(count)
        expect(page.locator("[data-kg-progress]")).to_have_attribute("max",str(count))
        first = page.locator("[data-kg-question]").first
        correct = first.get_attribute("data-correct")
        first.locator("input[value='"+correct+"']").check()
        expect(first.locator(".ge-explanation")).to_be_visible()
        expect(page.locator("[data-kg-progress]")).to_have_js_property("value",1)
        expect(page.locator("[data-kg-score]")).to_contain_text("1")
        page.locator(".kg-reset").click()
        expect(first.locator(".ge-explanation")).to_be_hidden()
        expect(page.locator("[data-kg-progress]")).to_have_js_property("value",0)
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
            expect(page.locator(".kg-adjacent").get_by_text("ಕ್ರಿಯಾಪದ")).to_be_visible()
            second = page.locator("[data-kg-question]").nth(1)
            wrong = (int(second.get_attribute("data-correct")) + 1) % 4
            second.locator(f'input[value="{wrong}"]').check()
            expect(second.locator(".ge-explanation")).to_be_visible()
            expect(page.locator("[data-kg-score]")).to_have_text("ಸರಿಯಾದ ಉತ್ತರಗಳು: 0 / 28 · ಉತ್ತರಿಸಿದವು: 1")
            expect(page.locator("[data-kg-progress]")).to_have_js_property("value",1)
            page.reload()
            expect(second.locator(f'input[value="{wrong}"]')).to_be_checked()
            expect(page.locator("[data-kg-progress]")).to_have_js_property("value",1)
            page.locator(".kg-reset").click()
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "nouns/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "pronouns/")
        if slug == "verbs":
            expect(page.locator("[data-kg-visual=verb-roles] + .ge-table table")).to_be_visible()
            expect(page.locator(".kg-adjacent").get_by_text("ಗುಣವಾಚಕ")).to_be_visible()
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "pronouns/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "verbs/")
        if slug == "adjectives":
            expect(page.locator("[data-kg-visual=adjective-scene] + .ge-table table")).to_be_visible()
            expect(page.locator(".kg-adjacent").get_by_text("ಲಿಂಗ")).to_be_visible()
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "verbs/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "adjectives/")
        if slug == "gender":
            expect(page.locator("[data-kg-visual=gender-agreement] + .ge-table table")).to_be_visible()
            expect(page.locator(".kg-adjacent").get_by_text("ವಚನ")).to_be_visible()
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "adjectives/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "gender/")
        if slug == "number":
            expect(page.locator("[data-kg-visual=number-orchard] + .ge-table table")).to_be_visible()
            expect(page.locator(".kg-adjacent").get_by_text("ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ")).to_be_visible()
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "gender/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "number/")
        if slug == "case-suffixes":
            expect(page.locator("[data-kg-visual=case-library] + .ge-table table")).to_be_visible()
            expect(page.locator(".kg-adjacent").get_by_text("ಕಾಲಗಳು")).to_be_visible()
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "number/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "case-suffixes/")
        if slug == "tenses":
            expect(page.locator("[data-kg-visual=tense-timeline] + .ge-table table")).to_be_visible()
            expect(page.locator(".kg-adjacent").get_by_text("ಅವ್ಯಯಗಳು")).to_be_visible()
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "case-suffixes/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "tenses/")
        if slug == "indeclinables":
            expect(page.locator("[data-kg-visual=indeclinable-rain] + .ge-table table")).to_be_visible()
            expect(page.locator(".kg-adjacent").get_by_text("ಸಮಾನಾರ್ಥಕ ಪದಗಳು")).to_be_visible()
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "tenses/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "indeclinables/")
        if slug == "synonyms":
            expect(page.locator("[data-kg-visual=synonym-paths] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-bank-row]")).to_have_count(120)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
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
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "indeclinables/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "synonyms/")
        if slug == "antonyms":
            expect(page.locator("[data-kg-visual=antonym-axis] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-bank-row]")).to_have_count(120)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಕೃತಘ್ನ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 120")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಕೃತಜ್ಞ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("120 / 120")
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "synonyms/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "antonyms/")
        if slug == "multiple-meanings":
            expect(page.locator("[data-kg-visual=meaning-fork] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-bank-row]")).to_have_count(79)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಆರೋಗ್ಯ ಖಾತೆ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 79")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಖಾತೆ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("79 / 79")
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "antonyms/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "multiple-meanings/")
        if slug == "idioms":
            expect(page.locator("[data-kg-visual=idiom-horizon] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-bank-row]")).to_have_count(72)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಭಗೀರಥ ಪ್ರಯತ್ನ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 72")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಹಸ್ತಪ್ರತಿ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("72 / 72")
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "multiple-meanings/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "idioms/")
        if slug == "proverbs":
            expect(page.locator("[data-kg-visual=proverb-drops] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-bank-row]")).to_have_count(58)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಕುಂಬಾರ ವರುಷ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 58")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ದೊಣ್ಣೆ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("58 / 58")
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "idioms/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "proverbs/")
        if slug == "figures-of-speech":
            expect(page.locator("[data-kg-visual=figures-river] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=figures-river] + .ge-table table tbody tr")).to_have_count(2)
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "proverbs/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "figures-of-speech/")
        if slug == "prosody":
            expect(page.locator("[data-kg-visual=prosody-beats] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=prosody-beats] + .ge-table table tbody tr")).to_have_count(2)
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "figures-of-speech/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "prosody/")
        if slug == "sentence-correction":
            expect(page.locator("[data-kg-visual=sentence-proof] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=sentence-proof] + .ge-table table tbody tr")).to_have_count(3)
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "prosody/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "sentence-correction/")
        if slug == "spelling":
            expect(page.locator("[data-kg-visual=spelling-signs] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=spelling-signs] + .ge-table table tbody tr")).to_have_count(3)
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "sentence-correction/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "spelling/")
        if slug == "kannada-literature":
            expect(page.locator("[data-kg-visual=literature-timeline] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-visual=literature-timeline] + .ge-table table tbody tr")).to_have_count(3)
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "spelling/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "kannada-literature/")
        if slug == "authors-and-works":
            expect(page.locator("[data-kg-visual=author-work-map] + .ge-table table")).to_be_visible()
            expect(page.locator("[data-kg-bank-row]")).to_have_count(100)
            search = page.locator("[data-kg-bank-search]")
            expect(search).to_be_enabled()
            search.fill("ಗದುಗಿನ ಭಾರತ")
            expect(page.locator("[data-kg-bank-count]")).to_have_text("1 / 100")
            expect(page.locator("[data-kg-bank-row]:visible")).to_contain_text("ಕುಮಾರವ್ಯಾಸ")
            page.locator("[data-kg-bank-reset]").click()
            expect(page.locator("[data-kg-bank-count]")).to_have_text("100 / 100")
            page.locator("[data-kg-prev]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "kannada-literature/")
            page.locator("[data-kg-next]").click()
            expect(page).to_have_url(ORIGIN + ROOT + "authors-and-works/")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (slug,width)
        select_mode(page, "[data-kg-mode=kn]", "kn")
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
