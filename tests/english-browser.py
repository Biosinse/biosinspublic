"""Offline browser regression suite. Run after npm run build with Playwright and Chromium installed."""
import json
import mimetypes
import shutil
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
URL = "https://practice.test/exams/english-practice/"
SAMPLES = []
ERRORS = []


def serve(route):
    relative = urlsplit(route.request.url).path.strip("/")
    path = (DIST / relative).resolve()
    if path.is_dir():
        path = path / "index.html"
    if DIST not in path.parents or not path.is_file():
        route.fulfill(status=404, body="Missing fixture")
        return
    route.fulfill(status=200, path=path, content_type=mimetypes.guess_type(path)[0] or "application/octet-stream")


def open_page(context):
    page = context.new_page()
    page.set_default_timeout(5000)
    page.on("pageerror", lambda err: ERRORS.append(str(err)))
    page.on("console", lambda msg: ERRORS.append(msg.text) if msg.type == "error" else None)
    page.goto(URL)
    expect(page.locator("#startBtn")).to_be_visible()
    return page


def choose(page, name, value):
    page.locator(f'input[name="{name}"][value="{value}"] + span').click()


def no_overflow(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (page.url, page.viewport_size)


def finish(page):
    page.locator("#finishBtn").click()
    expect(page.get_by_role("dialog")).to_be_visible()
    page.locator("#confirmFinish").click()
    expect(page.get_by_role("heading", name="Test analysis")).to_be_visible()


def lifecycle(browser, width, height):
    ctx = browser.new_context(viewport={"width":width,"height":height},has_touch=width<900)
    ctx.route("https://practice.test/**",serve)
    page = open_page(ctx)
    no_overflow(page)
    expect(page.locator(".builder-art svg")).to_be_visible()
    assert page.locator(".topic-icon svg").count() > 0
    assert page.locator(".builder-art svg").get_attribute("aria-hidden") == "true"
    page.locator('[data-toggle-cfg="A1"]').click()
    alphabet=page.get_by_role("group",name="Choose starting letters")
    page.locator('[data-letter="A"]').click()
    expect(page.locator('[data-letter="A"]')).to_have_attribute("aria-pressed","true")
    expect(page.locator('#letterSelection')).to_have_text("Letter A")
    page.locator('[data-range="1,100"]').click()
    choose(page,"countMode","all")
    a_count=int(page.locator(".summary-metrics dd").first.inner_text())
    assert 0 < a_count <= 100
    page.locator('[data-letter="Z"]').click()
    expect(page.locator('[data-letter="A"]')).to_have_attribute("aria-pressed","true")
    expect(page.locator('[data-letter="Z"]')).to_have_attribute("aria-pressed","true")
    expect(page.locator('#letterSelection')).to_have_text("Letters A, Z")
    assert int(page.locator(".summary-metrics dd").first.inner_text()) == a_count
    page.locator('[data-letter="A"]').click()
    expect(page.locator('[data-letter="Z"]')).to_have_attribute("aria-pressed","true")
    expect(page.locator('[data-letter="A"]')).to_have_attribute("aria-pressed","false")
    expect(page.locator("#startBtn")).to_be_disabled()
    choose(page,"mode","original")
    expect(alphabet).to_have_count(0)
    choose(page,"mode","drills")
    expect(page.locator('[data-letter="Z"]')).to_have_attribute("aria-pressed","true")
    page.locator('[data-letter=""]').click()
    expect(page.locator('#letterSelection')).to_have_text("A–Z")
    page.locator('[data-range="301,500"]').click()
    choose(page,"countMode","all")
    # Two quarantined source positions (468 and 485) fall in this inclusive range.
    expect(page.locator(".summary-metrics dd")).to_have_text(["198","198","01:06:00"])
    no_overflow(page)
    choose(page,"mode","original")
    choose(page,"mode","drills")
    assert page.locator('[data-cfg="from"][data-leaf="A1"]').input_value()=="301"
    page.locator('[data-range="1,100"]').click()
    choose(page,"countMode","preset-10")
    choose(page,"order","source")
    page.locator("#startBtn").click()
    expect(page.locator("#qCard")).to_contain_text("storm")
    expect(page.locator("#markBtn svg")).to_be_visible()
    expect(page.locator("#markBtn")).to_have_attribute("aria-pressed","false")
    assert not page.locator("#qCard").get_by_text("When a storm abates",exact=False).count()
    page.locator(".opt").nth(1).click()
    page.locator(".opt").nth(2).click()
    expect(page.locator("#answerProgress")).to_have_attribute("value","1")
    page.locator("#markBtn").click()
    expect(page.locator("#markBtn")).to_have_attribute("aria-pressed","true")
    expect(page.locator('[data-goto="0"]')).to_have_attribute("aria-label","Question 1, answered, marked for review")
    page.locator("#clearBtn").click()
    expect(page.locator('[data-goto="0"]')).to_have_attribute("aria-label","Question 1, visited, marked for review")
    page.locator(".opt").filter(has_text="Abate").click()
    page.locator("#nextBtn").click()
    page.locator("#prevBtn").click()
    page.locator('[data-goto="3"]').click()
    page.locator("#finishBtn").click()
    page.locator("#cancelFinish").click()
    expect(page.get_by_role("dialog")).not_to_be_visible()
    page.reload()
    expect(page.locator(".question-number")).to_contain_text("Question 4")
    page.locator("#saveExitBtn").click()
    expect(page.locator("#resumeBtn")).to_be_visible()
    page.close()
    page = open_page(ctx)
    expect(page.locator("#resumeBtn")).to_be_visible()
    page.locator("#clearSelBtn").click()
    page.locator("#leafSearch").fill("B1")
    page.locator('[data-leaf-check="B1"]').check()
    page.locator('[data-letter="B"]').click()
    page.locator('[data-letter="C"]').click()
    expect(page.locator('#letterSelection')).to_have_text("Letters B, C")
    choose(page,"countMode","preset-10")
    page.once("dialog",lambda dialog:dialog.dismiss())
    page.locator("#startBtn").click()
    expect(page.locator("#resumeBtn")).to_be_visible()
    page.locator("#resumeBtn").click()
    expect(page.locator(".question-number")).to_contain_text("Question 4")
    page.locator('[data-goto="0"]').click()
    expect(page.locator(".opt.selected")).to_contain_text("Abate")
    page.locator("#saveExitBtn").click()
    page.once("dialog",lambda dialog:dialog.accept())
    page.locator("#startBtn").click()
    expect(page.locator(".question-direction")).to_contain_text("idiom")
    expect(page.locator(".question-number")).to_contain_text("Question 1")
    assert page.locator(".opt.selected").count()==0
    assert page.locator(".pal.marked").count()==0
    page.locator(".opt").first.click()
    page.locator("#markBtn").click()
    no_overflow(page)
    finish(page)
    no_overflow(page)
    page.locator('[data-filter="marked"]').click()
    expect(page.locator(".review")).to_have_count(1)
    page.get_by_role("button",name="Practise this selection (1)").click()
    expect(page.locator(".question-number")).to_contain_text("Question 1 / 1")
    finish(page)
    with page.expect_download() as dl:
        page.locator("#dlBtn").click()
    saved = json.loads(Path(dl.value.path()).read_text())
    assert len(saved["questions"])==1 and saved["retryOf"]
    assert saved["scope"]["initialLetters"]==["B","C"]
    q=saved["questions"][0]
    assert q["leafId"]=="B1"
    source=json.loads((ROOT/"apps/kaala-kitab/editorial/source-bank.json").read_text())
    row=next(leaf for leaf in source["leaves"] if leaf["id"]=="B1")["rows"][q["pos"]-1]
    assert row[6].upper().startswith(("B","C")), row

    page.locator('a[data-nav="myresults"]').click()
    expect(page.locator('#myList a')).to_have_count(2)
    expect(page.locator('#myList')).to_contain_text('Letters B, C')
    page.locator("#importBackupInput").set_input_files({"name":"result.json","mimeType":"application/json","buffer":json.dumps(saved).encode()})
    expect(page.locator("#myMsg")).to_contain_text("Already saved")
    page.locator('#myList a').first.click()
    page.go_back()
    expect(page.locator('#myList')).to_be_visible()
    page.go_forward()
    expect(page.locator('#chartsWrap')).to_be_visible()
    ctx.close()


def reduced_motion_feedback(browser):
    ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
    ctx.route("https://practice.test/**",serve)
    page=open_page(ctx)
    key=page.locator('[data-letter="A"]')
    key.click()
    expect(key).to_have_attribute("aria-pressed","true")
    assert key.evaluate("(el) => getComputedStyle(el).transitionDuration") == "0s"
    assert page.locator(".studio-ripple").count()==0
    page.locator('[data-letter="B"]').click()
    expect(page.locator("#letterSelection")).to_have_text("Letters A, B")
    choose(page,"countMode","custom")
    page.locator("#customCount").fill("1")
    page.locator("#startBtn").click()
    expect(page.locator("#qCard")).to_be_visible()
    finish(page)
    expect(page.locator(".saved-indicator")).to_be_visible()
    assert page.locator(".donut").evaluate("(el) => getComputedStyle(el).animationName") == "none"
    no_overflow(page)
    ctx.close()


def flexible_pause_and_theme(browser):
    ctx=browser.new_context(viewport={"width":390,"height":844})
    ctx.route("https://practice.test/**",serve)
    page=open_page(ctx)
    theme=page.locator("select[data-reading-theme]")
    page.locator(".theme-floater [data-theme-choice=dark]").click()
    expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
    page.reload()
    expect(theme).to_have_value("dark")
    expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
    theme.select_option("light")
    expect(page.locator("html")).to_have_attribute("data-reading-dark","false")
    choose(page,"countMode","preset-10")
    page.locator("#timingMode").select_option("flexible")
    page.locator("#startBtn").click()
    expect(page.locator("#qCard")).to_be_visible()
    page.locator(".opt").first.click()
    page.locator("#nextBtn").click()
    def seconds():
        s=page.locator("#timerEl").inner_text()
        return sum(int(v)*60**i for i,v in enumerate(reversed(s.split(":"))))
    before=seconds()
    page.locator("#saveExitBtn").click()
    expect(page.locator("#resumeBtn")).to_be_visible()
    page.wait_for_timeout(3500)
    page.reload()
    expect(page.locator("#resumeBtn")).to_be_visible()
    page.locator("#resumeBtn").click()
    expect(page.locator(".question-number")).to_contain_text("Question 2")
    assert abs(seconds()-before)<=2, (seconds(),before)
    page.locator("#prevBtn").click()
    expect(page.locator(".opt.selected")).to_have_count(1)
    no_overflow(page)
    ctx.close()


def every_subsection(browser):
    """Use a fresh browser profile per subsection and drive the real test builder."""
    leaves=json.loads((ROOT/"apps/kaala-kitab/editorial/source-bank.json").read_text())["leaves"]
    for leaf in leaves:
        print("Checking subsection",leaf["id"],flush=True)
        ctx=browser.new_context(viewport={"width":390,"height":844})
        ctx.route("https://practice.test/**",serve)
        page=open_page(ctx)
        if leaf["kind"].startswith("practice") or leaf["kind"]=="delhi":
            choose(page,"mode","original")
        page.locator("#clearSelBtn").click()
        page.locator("#leafSearch").fill(leaf["code"])
        page.locator(f'[data-leaf-check="{leaf["id"]}"]').check()
        choose(page,"countMode","custom")
        page.locator("#customCount").fill("1")
        choose(page,"order","source")
        page.locator("#startBtn").click()
        expect(page.locator("#qCard")).to_be_visible()
        no_overflow(page)
        stem=page.locator(".question-stem").inner_text()
        assert stem.strip(),leaf["id"]
        choices=page.locator(".option-text").all_inner_texts()
        if choices:
            assert len(choices)==len(set(choices))==4,leaf["id"]
        SAMPLES.append({"subsection":leaf["id"],"stem":stem,"options":choices})
        ctx.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser=playwright.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"),args=["--no-sandbox"])
        for size in [(390,844),(844,390),(1280,800)]:
            lifecycle(browser,*size)
            print("Passed lifecycle",size,flush=True)
        reduced_motion_feedback(browser)
        flexible_pause_and_theme(browser)
        every_subsection(browser)
        browser.close()
    assert not ERRORS,ERRORS
    print(json.dumps(SAMPLES,ensure_ascii=False,indent=2))
