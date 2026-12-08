"""Validate both route navigation and every original-sized image for the Chapter 7 reader."""
import hashlib
import mimetypes
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import expect, sync_playwright

DIST = Path(__file__).resolve().parents[1] / 'dist'
ROOT = '/exams/csir-net/life-sciences/unit-09/study/'
LIVE = os.environ.get('BIOSINS_LIVE_ORIGIN')
ORIGIN = LIVE or 'https://coevolution-fixture.test'
ENGINE = os.environ.get('BIOSINS_BROWSER_ENGINE', 'chromium')


def serve(route):
    u = urlsplit(route.request.url)
    if u.netloc == 'media.biosins.com':
        return route.continue_()
    if u.netloc != urlsplit(ORIGIN).netloc:
        return route.abort()
    p = (DIST / u.path.lstrip('/')).resolve()
    if p.is_dir():
        p = p / 'index.html'
    if DIST not in p.parents or not p.is_file():
        return route.fulfill(status=404, body='Missing fixture')
    return route.fulfill(path=p, content_type=mimetypes.guess_type(p)[0] or 'application/octet-stream')


with sync_playwright() as p:
    launch = {}
    if ENGINE == 'chromium':
        launch['args'] = ['--no-sandbox']
        if os.getenv('BIOSINS_CHROMIUM'):
            launch['executable_path'] = os.environ['BIOSINS_CHROMIUM']
    if os.getenv('HTTPS_PROXY'):
        launch['proxy'] = {'server': os.environ['HTTPS_PROXY']}
    browser = getattr(p, ENGINE).launch(**launch)
    for width,height in ((390,844),(1440,900)):
        for theme in ('light','dark'):
            context = browser.new_context(viewport={'width':width,'height':height}, color_scheme=theme,
                                          ignore_https_errors=bool(os.environ.get('BIOSINS_CHROMIUM')))
            if not LIVE:
                context.route('**/*', serve)
            page = context.new_page()
            page.set_default_navigation_timeout(60000)
            errors = []
            failed_images = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.on('requestfailed', lambda req: failed_images.append((req.url, req.failure)) if req.resource_type == 'image' else None)
            page.on('response', lambda res: failed_images.append((res.url, res.status)) if res.request.resource_type == 'image' and res.status >= 400 else None)
            page.goto(ORIGIN + ROOT, wait_until='domcontentloaded')
            theme_button=page.locator(f'.theme-floater [data-theme-choice="{theme}"]')
            theme_button.click()
            expect(theme_button).to_have_attribute('aria-pressed','true')
            page.locator(f'a[href="{ROOT}a7/"]').click()
            expect(page).to_have_url(ORIGIN+ROOT+'a7/')
            expect(theme_button).to_have_attribute('aria-pressed','true')
            reader=page.locator('[data-unit09-coevolution="1"]')
            expect(reader.locator('section')).to_have_count(6)
            expect(reader.locator('img')).to_have_count(8)
            expect(reader.locator('nav[aria-label="Chapter contents"] a')).to_have_count(6)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            rgb=page.locator('body').evaluate(r"e=>getComputedStyle(e).backgroundColor.match(/\d+/g).slice(0,3).map(Number)")
            assert sum(rgb)/3>150 if theme=='light' else sum(rgb)/3<100
            reader.locator('nav a[href="#coevolution-5"]').click()
            expect(reader.locator('#coevolution-5 h2')).to_be_in_viewport()
            expect(reader.get_by_role('group',name='Compare crossbill and lodgepole cone').locator('img')).to_have_count(2)
            for img in reader.locator('img').all():
                img.scroll_into_view_if_needed()
                # Firefox can defer the initial lazy-image request after scrolling.
                # Wait for actual loaded dimensions before checking the decoder.
                image_handle = img.element_handle()
                try:
                    page.wait_for_function("i=>i.complete && i.currentSrc && i.naturalWidth>0 && i.naturalHeight>0",
                                           arg=image_handle, timeout=45000)
                    assert img.evaluate("async i=>{await i.decode();return i.naturalWidth>0 && i.naturalHeight>0}")
                except Exception as exc:
                    raise AssertionError((img.evaluate("i=>({src:i.src,currentSrc:i.currentSrc,complete:i.complete,width:i.naturalWidth})"), failed_images)) from exc
                assert img.evaluate("i=>{const r=i.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&getComputedStyle(i).objectFit==='contain'}")
            for i in range(8):
                link=reader.locator('.u09-origin-enlarge').nth(i)
                src=link.get_attribute('href')
                # Wait for the image document response, not Chromium's optional
                # standalone image viewer load event. Validate the received bytes.
                with page.expect_navigation(wait_until="commit") as nav:
                    link.click(no_wait_after=True)
                response=nav.value
                assert response.ok and response.headers['content-type'].startswith('image/')
                data=response.body()
                if urlsplit(src).netloc == 'media.biosins.com':
                    digest=urlsplit(src).path.split('/')[3]
                    assert hashlib.sha256(data).hexdigest()==digest,src
                else:
                    assert b'<svg' in data[:500],src
                assert page.url.endswith(src)
                page.goto(ORIGIN+ROOT+'a7/',wait_until='domcontentloaded')
            reader.locator('nav[aria-label="Chapter navigation"] a[href$="a6/"]').click()
            expect(page.locator('[data-unit09-radiation="1"]')).to_be_visible()
            page.get_by_role('navigation',name='Chapter navigation').get_by_role('link',name='Next: Coevolution and Evolutionary Arms Races').click()
            expect(reader).to_be_visible()
            assert not errors,errors
            print(f'{ENGINE}: {theme}, {width}px passed')
            context.close()
    browser.close()
