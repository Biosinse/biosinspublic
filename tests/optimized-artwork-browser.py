"""Verify actual generated delivery assets, quality gates, and cold browser layout."""
import json
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/'dist'
ORIGIN='https://artwork.test'
OUT=Path('optimized-artwork-preview')
OUT.mkdir(exist_ok=True)
report=json.loads((DIST/'media-optimized/report.json').read_text())
records={e['source']:e for e in report['images']}
for source,entry in records.items():
    assert entry['primary']['bytes']<=entry['originalBytes']*.85,source
    for v in entry['webp']+entry['avif']:
        assert v['alphaExact'] and v['psnr']>=40,source
        assert (DIST/v['url'].lstrip('/')).stat().st_size==v['bytes']
    if source.startswith('/assets/'):
        import hashlib
        assert hashlib.sha256((DIST/source.lstrip('/')).read_bytes()).hexdigest()==entry['originalSha256']
def serve(route):
    u=urlsplit(route.request.url)
    if u.netloc!='artwork.test':return route.abort()
    f=(DIST/u.path.lstrip('/')).resolve()
    if f.is_dir():f=f/'index.html'
    if DIST not in f.parents or not f.is_file():return route.fulfill(status=404,body='Missing fixture')
    return route.fulfill(path=f,content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream')
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome',args=['--no-sandbox'])
    for width,height,dpr in [(390,844,2),(1440,900,1)]:
        for theme in ['light','dark']:
            ctx=browser.new_context(viewport={'width':width,'height':height},device_scale_factor=dpr,color_scheme=theme,reduced_motion='reduce')
            ctx.route('**/*',serve)
            page=ctx.new_page()
            failures=[]
            page.on('response',lambda r: failures.append(r.url) if '/media-optimized/' in r.url and r.status>=400 else None)
            page.goto(ORIGIN+'/',wait_until='domcontentloaded')
            page.locator('.theme-floater [data-theme-choice='+theme+']').click()
            for selector in ['.studio-hero-landscape','.studio-biology-artwork','.studio-general-artwork']:
                image=page.locator(selector)
                image.scroll_into_view_if_needed()
                assert image.evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
                assert image.evaluate('i=>i.getBoundingClientRect().width>0')
            for selector in ['.studio-hero-landscape','.studio-biology-artwork']:
                assert '/media-optimized/' in page.locator(selector).evaluate('i=>i.currentSrc')
            # CSS blur layer and image must use exactly the same DNA delivery asset.
            assert page.locator('.studio-biology-artwork').evaluate("""i=>getComputedStyle(i.parentElement,'::after').backgroundImage.includes(i.currentSrc)""")
            assert page.locator('.studio-hero-landscape').get_attribute('fetchpriority')=='high'
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            page.evaluate('window.scrollTo(0,0)')
            page.screenshot(path=str(OUT/f'home-{width}-{theme}.png'),full_page=False)
            for route in ['/biology/','/exams/','/exams/general/']:
                page.goto(ORIGIN+route,wait_until='domcontentloaded')
                for img in page.locator('img[src^="/media-optimized/"]').all():
                    img.scroll_into_view_if_needed()
                    assert img.evaluate('i=>i.decode().then(()=>i.naturalWidth>0)')
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            assert not failures,failures
            ctx.close()
    browser.close()
print('Optimized artwork passed quality, original integrity and fresh-context responsive browser checks.')
