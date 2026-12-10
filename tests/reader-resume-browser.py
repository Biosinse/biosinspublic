"""Verify modern readers share the account-free desk without erasing an unvisited position."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect,sync_playwright

class QuietServer(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

reader='/exams/csir-net/life-sciences/unit-09/study/a8/'
dist=Path(__file__).resolve().parents[1]/'dist'
with ThreadingHTTPServer(('127.0.0.1',0),partial(QuietServer,directory=dist)) as server:
    Thread(target=server.serve_forever,daemon=True).start()
    origin='http://127.0.0.1:'+str(server.server_port)
    with sync_playwright() as p:
        engine=os.environ.get('BIOSINS_CHROMIUM')
        browser=p.chromium.launch(args=['--no-sandbox'], **({'executable_path':engine} if engine else {}))
        page=browser.new_page(viewport={'width':390,'height':780},reduced_motion='reduce')
        page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
        assert page.goto(origin+reader).ok
        expect(page.get_by_role('button',name='Save lesson')).to_be_visible()
        page.get_by_role('button',name='Save lesson').click()
        page.evaluate('scrollTo(0,900)')
        page.wait_for_function("path=>JSON.parse(localStorage.getItem('biosins.workspace.v1')).recent.some(r=>r.path===path&&r.scroll===900)",arg=reader)
        page.goto(origin+'/about/')
        page.goto(origin+reader)
        resume=page.get_by_role('button',name='Return to last reading position')
        expect(resume).to_be_visible()
        expect(page.get_by_role('button',name='Saved ✓')).to_have_attribute('aria-pressed','true')
        page.goto(origin+'/about/')
        page.goto(origin+reader)
        expect(resume).to_be_visible()
        resume.click()
        page.wait_for_function('scrollY === 900')
        expect(page.get_by_role('progressbar',name='Reading progress')).to_have_count(1)
        page.goto(origin+'/explore/daily-why/why-is-space-black/')
        expect(page.get_by_role('progressbar',name='Reading progress')).to_have_count(1)
        expect(page.get_by_role('button',name='Save lesson')).to_be_visible()
        page.goto(origin+reader)
        settings=page.get_by_role('button',name='Reading settings',exact=True)
        settings.click()
        prefs=page.locator('.workspace-prefs')
        expect(settings).to_have_attribute('aria-expanded','true')
        prose=page.locator('.u09-textbook p').last
        original=float(prose.evaluate("el=>parseFloat(getComputedStyle(el).fontSize)"))
        prefs.get_by_label('Text size').select_option('larger')
        assert float(prose.evaluate("el=>parseFloat(getComputedStyle(el).fontSize)")) > original
        contents=page.get_by_role('navigation',name='Chapter contents')
        expect(contents).to_be_visible()
        prefs.get_by_label('Focus mode').check()
        expect(contents).to_be_hidden()
        prefs.get_by_label('Focus mode').uncheck()
        expect(contents).to_be_visible()
        assert page.locator('.workspace-actions').get_by_role('link',name='Report an error').get_attribute('href').startswith('mailto:')
        page.goto(origin+'/explore/discoveries/life-without-sunlight/')
        expect(page.get_by_role('button',name='Save article',exact=True)).to_have_count(1)
        expect(page.get_by_role('button',name='Save lesson',exact=True)).to_have_count(0)
        article_progress=page.get_by_role('progressbar',name='Article reading progress',exact=True)
        expect(article_progress).to_have_count(1)
        expect(article_progress).to_have_css('position','fixed')
        context=browser.new_context(viewport={'width':390,'height':780},reduced_motion='reduce')
        context.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
        first,second=context.new_page(),context.new_page()
        academic='/academics/undergraduate/cell-biology/cell-membrane/'
        assert first.goto(origin+reader).ok
        assert second.goto(origin+academic).ok
        expect(second.locator('[data-complete]')).to_have_count(1)
        expect(second.get_by_role('button',name='Mark lesson complete')).to_have_count(0)
        first.get_by_role('button',name='Mark lesson complete').click()
        expect(first.get_by_role('button',name='Lesson completed ✓')).to_have_attribute('aria-pressed','true')
        first.goto(origin+'/saved/')
        expect(first.locator('[data-workspace-completed] a[href="'+reader+'"]')).to_have_count(1)
        second.get_by_role('button',name='Save lesson').click()
        first.reload()
        expect(first.locator('[data-workspace-completed] a[href="'+reader+'"]')).to_have_count(1)
        expect(first.locator('[data-workspace-saved] a[href="'+academic+'"]')).to_have_count(1)
        first.goto(origin+reader)
        first.get_by_role('button',name='Lesson completed ✓').click()
        expect(first.get_by_role('button',name='Mark lesson complete')).to_have_attribute('aria-pressed','false')
        related=first.get_by_role('navigation',name='More from this unit')
        expect(related).to_have_count(1)
        expect(related.get_by_role('link')).to_have_count(3)
        assert first.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
        related.get_by_role('link',name='Practise this unit').click()
        expect(first).to_have_url(origin+'/exams/csir-net/life-sciences/unit-09/practice/')
        expect(first.locator('[data-csir-pace]')).to_have_count(1)
        browser.close()
