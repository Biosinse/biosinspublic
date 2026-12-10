"""Exercise sticky reading progress and sitewide back-to-top on generated pages."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright

class QuietServer(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

DIST = Path(__file__).resolve().parents[1] / 'dist'
reader = '/exams/csir-net/life-sciences/unit-09/study/a8/'
landing = '/exams/csir-net/life-sciences/'
with ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietServer, directory=DIST)) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    origin = 'http://127.0.0.1:' + str(server.server_port)
    with sync_playwright() as playwright:
        launch = {'args':['--no-sandbox']}
        if os.getenv('BIOSINS_CHROMIUM'):
            launch['executable_path'] = os.environ['BIOSINS_CHROMIUM']
        browser = playwright.chromium.launch(**launch)
        for width,theme in ((390,'light'),(1440,'dark')):
            page = browser.new_page(viewport={'width':width,'height':760}, reduced_motion='reduce', color_scheme=theme)
            page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin) else route.abort())
            assert page.goto(origin+reader).ok
            bar = page.get_by_role('progressbar',name='Reading progress')
            top = page.get_by_role('button',name='Back to top',exact=True)
            expect(bar).to_have_count(1)
            expect(top).to_be_hidden()
            contents = page.get_by_role('navigation', name='Chapter contents')
            expect(contents).to_have_count(1)
            expect(contents).to_have_css('position', 'sticky' if width >= 1200 else 'static')
            contents.locator('a[href="#human-evolution-3"]').click()
            expect(page).to_have_url(origin+reader+'#human-evolution-3')
            expect(page.locator('#human-evolution-3 h2')).to_be_in_viewport()
            if width >= 1200:
                assert contents.bounding_box()['y'] < 30
                assert contents.bounding_box()['x'] < page.locator('#human-evolution-3').bounding_box()['x']
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
            page.evaluate('window.scrollTo(0, document.documentElement.scrollHeight)')
            expect(top).to_be_visible()
            expect(bar).to_have_js_property('value',100)
            expect(bar).to_have_css('position','fixed')
            assert abs(bar.bounding_box()['y']) < 1
            theme_switch=page.locator('.theme-floater').bounding_box()
            button=top.bounding_box()
            assert theme_switch is None or button['y']+button['height'] <= theme_switch['y']
            top.focus()
            top.press('Enter')
            expect(page.locator('h1').first).to_be_focused()
            expect(bar).to_have_js_property('value',0)
            expect(top).to_be_hidden()
            assert page.evaluate('scrollY') == 0
            page.close()
        page=browser.new_page(viewport={'width':390,'height':640}, reduced_motion='reduce')
        page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin) else route.abort())
        assert page.goto(origin+landing).ok
        expect(page.get_by_role('progressbar',name='Reading progress')).to_have_count(0)
        page.evaluate('window.scrollTo(0, document.documentElement.scrollHeight)')
        top=page.get_by_role('button',name='Back to top',exact=True)
        expect(top).to_be_visible()
        top.click()
        expect(top).to_be_hidden()
        samples = [
            ('/exams/csir-net/life-sciences/unit-13/study/a/01/02/', 'In this lesson', True),
            ('/academics/undergraduate/cell-biology/cell-membrane/', 'On this page', False),
            ('/exams/general/state/karnataka/fda-sda/paper-2/kannada/alphabet/', 'Chapter contents', False),
        ]
        for route,label,improved in samples:
            pg=browser.new_page(viewport={'width':1440,'height':840}, reduced_motion='reduce')
            pg.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin) else route.abort())
            assert pg.goto(origin+route).ok
            nav=pg.get_by_role('navigation',name=label,exact=True)
            expect(nav).to_have_count(1)
            expect(pg.locator('main nav.reading-outline')).to_have_count(int(improved))
            assert nav.locator('a[href^="#"]').count() >= 3
            if improved:
                expect(nav).to_have_css('position','sticky')
            pg.close()
        browser.close()
