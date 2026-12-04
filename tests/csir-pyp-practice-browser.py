"""CSIR practice browser regression against npm-built routes; network-injected answers are test fixtures only."""
import mimetypes
import os
import shutil
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

DIST = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = "https://pace.test"
ROOT = "/exams/csir-net/life-sciences/"
PATH = ROOT + "practice/"
BANK = "/data/csir-pyp-practice-bank.json"
ASSET = "/fixture-figure.svg"
SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="50"><circle cx="20" cy="20" r="10"/></svg>'
TAXONOMY = [
    {"id":"u01","label":"Unit 01 · Biomolecules","sections":[{"id":"u01-a","label":"Section A","subsections":[{"id":"u01-a-01","label":"Subsection 1"}]}]},
    {"id":"u02","label":"Unit 02 · Cellular Organization","sections":[{"id":"u02-a","label":"Section A","subsections":[{"id":"u02-a-01","label":"Subsection 1"}]}]},
]
reader_path = ROOT + "previous-year-papers/2024/june/shift-1/view/#question-21"
origin = {"session":"June 2024 Shift 1","questionNumber":21,"readerUrl":reader_path,"keyUrl":"https://csirhrdg.res.in/final-key.pdf"}

def record(identifier, part, u, official, stem, **question):
    uid = f"u0{u}"
    return {"id":identifier,"part":part,"primary":{"unitId":uid,"sectionId":uid+"-a","subsectionId":uid+"-a-01"},
        "related":[],"question":{"stem":stem,"optionText":["one","two","three","four"],**question},
        "origins":[origin],"provenance":{"reviewStatus":"reviewed"},
        "grading":{"acceptedChoices":official,"positive":2 if part=="B" else 4,"negative":.5 if part=="B" else 1}}

figure = {"image":ASSET,"width":120,"height":50,"figureAlt":"Original test illustration"}
a = record("first","B",1,[2],"Synthetic nonproduction question.\n\n[[figure]]\n\n| Group | Value |\n| A | 2 |", **figure, optionFigures={"1":figure})
b = record("second","C",1,[2,4],"Another synthetic nonproduction question.")
c = record("third","C",2,[1],"Question for the unit route.")
HOLD = {**c,"id":"unreviewed","provenance":{"reviewStatus":"unreviewed"}}
FIXTURE = {"taxonomy":TAXONOMY,"records":[a,b,c,{**a},HOLD],"coverage":{}}

def run(browser, width):
    context = browser.new_context(viewport={"width":width,"height":900})
    failed = False
    def serve(route):
        url = urlsplit(route.request.url)
        if url.netloc != "pace.test":
            route.abort()
        elif url.path == BANK:
            route.fulfill(status=503) if failed else route.fulfill(json=FIXTURE)
        elif url.path == ASSET:
            route.fulfill(body=SVG,content_type="image/svg+xml")
        else:
            file = (DIST / url.path.lstrip("/")).resolve()
            if file.is_dir():
                file = file / "index.html"
            if DIST not in file.parents or not file.is_file():
                route.fulfill(status=404,body="Missing fixture")
            else:
                route.fulfill(path=file,content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")
    context.route("**/*", serve)
    page = context.new_page()
    errors = []
    page.on("pageerror",lambda error:errors.append(str(error)))
    page.goto(ORIGIN+PATH)
    q = lambda name: page.locator(f"[data-csir-pace] [data-{name}]")
    expect(q("availability")).to_contain_text("3 unique reviewed questions")
    q("unit").select_option("u01")
    q("section").select_option("u01-a")
    q("subsection").select_option("u01-a-01")
    q("part").select_option("C")
    expect(q("availability")).to_contain_text("1 unique reviewed question")
    q("count").fill("3")
    expect(q("start")).to_be_disabled()
    expect(q("availability")).to_contain_text("Enter a whole number from 1 to 1")
    q("use-max").click()
    expect(q("count")).to_have_value("1")
    q("part").select_option("both")
    q("count").fill("2")
    q("order").select_option("bank")
    q("start").click()
    expect(q("progress")).to_be_focused()
    expect(q("question").get_by_role("table")).to_be_visible()
    expect(q("question").get_by_alt_text(figure["figureAlt"])).to_be_visible()
    expect(q("options").get_by_alt_text(figure["figureAlt"])).to_be_visible()
    expect(q("origins").get_by_role("link")).to_have_attribute("href",ORIGIN+reader_path)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    page.get_by_role("radio",name="A. one").check()
    expect(q("answer-count")).to_have_text("1 of 2 answered")
    q("next").click()
    q("pause").click()
    expect(q("resume")).to_be_visible()
    page.reload()
    expect(q("resume")).to_be_visible()
    q("resume").click()
    expect(q("progress")).to_have_text("Question 2 of 2")
    q("prev").click()
    expect(page.get_by_role("radio",name="A. one")).to_be_checked()
    q("next").click()
    q("finish").click()
    expect(q("confirm-text")).to_contain_text("1 question unanswered")
    q("confirm-no").click()
    page.get_by_role("radio",name="D. four").check()
    q("finish").click()
    expect(q("results-title")).to_be_focused()
    expect(q("score")).to_contain_text("3.5 / 6 marks")
    expect(q("score")).to_contain_text("50% accuracy")
    expect(q("topic-summary")).to_contain_text("Topic performance")
    expect(q("retry-mistakes")).to_be_visible()
    q("show-review").click()
    expect(q("review").get_by_role("table")).to_be_visible()
    expect(q("review").get_by_role("link",name="Official answer key",exact=False)).to_have_count(2)
    expect(q("review").get_by_text("four (official answer, your answer)")).to_be_visible()
    q("retry-mistakes").click()
    expect(q("progress")).to_have_text("Question 1 of 1")
    q("bookmark-question").click()
    expect(q("bookmark-question")).to_have_attribute("aria-pressed","true")
    q("exit").click()
    expect(q("unit")).to_be_focused()
    expect(q("history-items")).to_contain_text("3.5 / 6 marks")
    q("practise-bookmarks").click()
    expect(q("progress")).to_have_text("Question 1 of 1")
    expect(q("bookmark-question")).to_have_attribute("aria-pressed","true")
    q("exit").click()
    page.goto(ORIGIN+ROOT+"unit-02/practice/")
    expect(q("unit")).to_have_value("u02")
    expect(q("history")).to_be_hidden()
    expect(q("availability")).to_contain_text("1 unique reviewed question")
    q("part").select_option("B")
    expect(q("availability")).to_contain_text("No reviewed, officially keyed")
    expect(q("start")).to_be_disabled()
    failed = True
    page.goto(ORIGIN+PATH)
    expect(q("availability")).to_contain_text("could not load")
    failed = False
    q("retry").click()
    expect(q("availability")).to_contain_text("3 unique reviewed questions")
    assert not errors,errors
    context.close()

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("BIOSINS_CHROMIUM") or shutil.which("google-chrome") or shutil.which("chromium"),args=["--no-sandbox"])
    for width in [360,1280]:
        run(browser,width)
        print(f"CSIR practice browser passed at {width}px")
    browser.close()
