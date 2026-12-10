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
        browser.close()
