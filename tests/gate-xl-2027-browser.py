"""Browser QA for GATE XL links, official sections, anchor navigation and mobile layout."""
import mimetypes
import os
import shutil
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / 'dist'
ORIGIN = 'https://gate-xl.test'
ROOT = '/exams/gate-xl/'
SHOTS = os.environ.get('BIOSINS_GATEXL_SCREENSHOTS')

def local_route(route):
    path = urlsplit(route.request.url)
    if path.netloc != 'gate-xl.test':
        return route.abort()
    output = (DIST / path.path.lstrip('/')).resolve()
    if output.is_dir():
        output = output / 'index.html'
    if DIST not in output.parents or not output.is_file():
        return route.fulfill(status=404, body='Missing local route')
    return route.fulfill(path=output,content_type=mimetypes.guess_type(output)[0] or 'application/octet-stream')

def no_overflow(page):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),page.url

def capture(page,id,width):
    if SHOTS:
        page.locator('[data-gate-xl]').first.screenshot(path=Path(SHOTS)/f'xl-{id}-{width}.png')

def run(browser,width):
    ctx = browser.new_context(viewport={'width':width,'height':870},reduced_motion='reduce')
    ctx.route('**/*',local_route)
    page = ctx.new_page()
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(ORIGIN+ROOT)
    expect(page.get_by_role('heading',name='Compulsory components')).to_be_visible()
    expect(page.get_by_role('heading',name='Choose any two electives')).to_be_visible()
    expect(page.locator('[data-xl-subject]')).to_have_count(7)
    no_overflow(page)
    capture(page,'hub',width)
    page.locator('[data-xl-subject="GA"]').click()
    expect(page).to_have_url(ORIGIN+ROOT+'general-aptitude/')
    page.get_by_role('navigation',name='General Aptitude preparation methods').get_by_role('link',name='Study').click()
    expect(page).to_have_url(ORIGIN+ROOT+'general-aptitude/study/')
    expect(page.locator('.gate-xl-section-nav li')).to_have_count(4)
    no_overflow(page)
    page.goto(ORIGIN+ROOT)
    page.locator('[data-xl-subject="XL4"]').click()
    expect(page).to_have_url(ORIGIN+ROOT+'zoology/')
    expect(page.get_by_role('link',name='Official XL4 syllabus',exact=False)).to_have_attribute('href','https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/XL4_GATE2027_Syllabus.pdf')
    expect(page.locator('.gate-xl-section-nav li')).to_have_count(0)
    page.get_by_role('navigation',name='Zoology preparation methods').get_by_role('link',name='Study').click()
    expect(page).to_have_url(ORIGIN+ROOT+'zoology/study/')
    expect(page.locator('.gate-xl-section-nav li')).to_have_count(11)
    no_overflow(page)
    capture(page,'subject',width)
    page.locator('.gate-xl-section-nav a').first.click()
    expect(page).to_have_url(ORIGIN+ROOT+'zoology/study/section-01/')
    page.get_by_text('Jump to a topic',exact=True).click()
    page.locator('.gate-xl-topic-index ol li a').first.click()
    expect(page).to_have_url(ORIGIN+ROOT+'zoology/study/section-01/#topic-01')
    expect(page.locator('#topic-01')).to_be_visible()
    no_overflow(page)
    capture(page,'section',width)
    page.get_by_role('link',name='Next section',exact=False).click()
    expect(page).to_have_url(ORIGIN+ROOT+'zoology/study/section-02/')
    page.get_by_role('link',name='All XL4 sections').click()
    expect(page).to_have_url(ORIGIN+ROOT+'zoology/study/')
    page.goto(ORIGIN+ROOT+'zoology/unit-01/study/')
    expect(page.get_by_text('This address is retained',exact=False)).to_be_visible()
    expect(page.get_by_role('link',name='Open the official 2027 syllabus map')).to_have_attribute('href',ROOT+'zoology/study/')
    page.goto(ORIGIN+ROOT+'chemistry/previous-year-papers/')
    expect(page.get_by_role('link',name='Open official GATE downloads',exact=False)).to_have_attribute('href','https://gate2027.iitm.ac.in/download')
    expect(page.get_by_text('BioSins has not imported full GATE XL papers here.',exact=False)).to_be_visible()
    page.goto(ORIGIN+ROOT+'chemistry/quick-revision/')
    expect(page.locator('main a.directory-card')).to_have_count(0)
    # Empty revision categories are hidden, but legacy direct links remain valid.
    page.goto(ORIGIN+ROOT+'chemistry/quick-revision/high-yield-tables/')
    expect(page.get_by_text('Something’s cooking!',exact=True)).to_be_visible()
    page.goto(ORIGIN+ROOT+'general-aptitude/practice/')
    expect(page.get_by_text('Something’s cooking!',exact=True)).to_be_visible()
    no_overflow(page)
    assert not errors,errors
    ctx.close()

with sync_playwright() as p:
    browser=p.chromium.launch(
        executable_path=os.environ.get('BIOSINS_CHROMIUM') or shutil.which('google-chrome') or shutil.which('chromium'),
        args=['--no-sandbox'])
    for width in (360,390,1280):
        run(browser,width)
        print(f'GATE XL browser QA passed at {width}px')
    browser.close()
