"""Check content-only contrast against actual generated pages, not a mock UI."""
import json
import mimetypes
import subprocess
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/'dist'
ORIGIN='https://reading-contrast-fixture.test'
SCRIPT=r"""
import {makePages} from './components/pages.mjs';
const pages=makePages();
const samples=[
 ['Origin of Life','/exams/csir-net/life-sciences/unit-09/study/a1/','.u09a1-reader section p'],
 ['Cellular Evolution','/exams/csir-net/life-sciences/unit-09/study/a2/','.u09a1-reader section p'],
 ['Unit 13', 'class="u13-lesson"', '.u13-lesson p'],
 ['Kannada', 'class="ge-study ka-editorial', '.ge-lesson p'],
 ['Pointers', 'class="one-liner-definitions"', '.one-liner-definition dd'],
 ['Revision table','class="hy-table"', '.hy-table td'],
 ['Mechanisms/formulae','class="revision-reading-content"', '.revision-reading-content p'],
 ['Explore article','class="bio-story-prose', '.bio-story-prose p'],
 ['Daily Why','class="dw-prose"', '.dw-prose p'],
 ['Past paper','class="paper-app paper-reader"', '.paper-stem'],
 ['Academic note','class="note-content"', '.note-content p']
];
const routes=samples.map(([name,match,selector])=>{
 const page=pages.find(p=>match.startsWith('/')?p.path===match:p.content.includes(match));
 if(!page)throw Error('Missing educational sample: '+name);
 return {name,path:page.path,selector};
});
console.log(JSON.stringify(routes));
"""
routes=json.loads(subprocess.check_output(['node','--input-type=module','-e',SCRIPT],cwd=ROOT,text=True).splitlines()[-1])

def serve(route):
    u=urlsplit(route.request.url)
    if u.netloc!=urlsplit(ORIGIN).netloc:
        return route.abort()
    p=(DIST/u.path.lstrip('/')).resolve()
    if p.is_dir():
        p=p/'index.html'
    if DIST not in p.parents or not p.is_file():
        return route.fulfill(status=404,body='Missing fixture')
    return route.fulfill(path=p,content_type=mimetypes.guess_type(p)[0] or 'application/octet-stream')

MEASURE=r"""e=>{
 const rgba=c=>{const a=c.match(/[\d.]+/g).map(Number);return [a[0],a[1],a[2],a.length===4?a[3]:1];};
 const blend=(front,back)=>front.slice(0,3).map((v,i)=>v*front[3]+back[i]*(1-front[3]));
 const ancestors=[];let x=e;let opacity=1;
 while(x){const s=getComputedStyle(x);ancestors.push(rgba(s.backgroundColor));opacity*=Number(s.opacity);x=x.parentElement;}
 let bg=[255,255,255];for(const c of ancestors.reverse())bg=blend(c,bg);
 const fg=blend(rgba(getComputedStyle(e).color),bg);
 const lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
 const a=lum(fg),b=lum(bg);
 return {ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05),opacity,foreground:getComputedStyle(e).color,background:bg};
}"""
def sample(page,selector):
    el=page.locator(selector).filter(visible=True).first
    el.wait_for(state='visible')
    return el

with sync_playwright() as p:
    browser=p.chromium.launch(args=['--no-sandbox'])
    for width in (390,1440):
        for mode in ('light','dark'):
            context=browser.new_context(viewport={'width':width,'height':844},color_scheme=mode)
            context.route('**/*',serve)
            page=context.new_page()
            page.goto(ORIGIN+'/',wait_until='domcontentloaded')
            page.locator(f'.theme-floater [data-theme-choice="{mode}"]').click()
            for item in routes:
                page.goto(ORIGIN+item['path'],wait_until='domcontentloaded')
                assert page.locator('link[href="/css/content-reading-contrast.css?v=2"]').count()==1
                el=sample(page,item['selector'])
                result=el.evaluate(MEASURE)
                assert result['ratio']>=4.5 and result['opacity']>=.99,(item,mode,width,result)
                print(item['name'],mode,width,result)
                if item['name'] in ('Origin of Life','Cellular Evolution'):
                    # Check actual running text, not only one representative paragraph.
                    expected = 'rgb(0, 0, 0)' if mode == 'light' else 'rgb(255, 255, 255)'
                    prose=page.locator('.u09a1-reader section :is(p,li):not(figure *,nav *,button *)').filter(visible=True)
                    styles=prose.evaluate_all("""els=>els.map(e=>{const s=getComputedStyle(e);return [e.textContent.trim().slice(0,75),s.color,Number(s.fontWeight)]})""")
                    assert len(styles)>40,(item,'Missing prose')
                    assert all(x[1]==expected for x in styles),(item,mode,width,[x for x in styles if x[1]!=expected][:10])
                    emphasis=page.locator('.u09a1-reader section :is(p,li,td,th) strong:not(figure *,nav *)').filter(visible=True)
                    weights=emphasis.evaluate_all("""els=>els.map(e=>[e.textContent.trim(),Number(getComputedStyle(e).fontWeight),Number(getComputedStyle(e.parentElement).fontWeight)])""")
                    assert len(weights)>15,(item,'Missing semantic emphasis')
                    assert all(x[1]>=700 for x in weights),(item,mode,width,[x for x in weights if x[1]<700])
                    terms=[x[0] for x in weights]
                    wanted=(
                        ['spontaneous generation','liquid–liquid phase separation','activated nucleotide','mutually dependent RNA enzymes']
                        if item['name']=='Origin of Life' else
                        ['last eukaryotic common ancestor (LECA)','manganese-calcium oxygen-evolving complex','endosymbiotic gene transfer','single-cell bottleneck']
                    )
                    assert all(any(t.casefold() in actual.casefold() for actual in terms) for t in wanted),(item,wanted,terms)
                    if item['name']=='Origin of Life':
                        assert 'activated pyrimidine ribonucleotides' in page.locator('#main .u09a1-reader').inner_text().casefold()
                    avoid=(['amino acid','peptide bond','Heredity'] if item['name']=='Origin of Life' else ['Nucleus:','Cytoskeleton:','Mitochondria:','ATP synthase','Photosynthesis','Plastids','Multicellularity'])
                    assert not any(t in terms for t in avoid),(item,'Unnecessary emphasis',set(avoid).intersection(terms))
                    assert any(x[2]<x[1] for x in weights),(item,'No visible weight distinction')
                    print('Editorial typography',item['name'],mode,width,len(styles),'prose elements;',len(weights),'semantic emphasis elements')
            # Compare settled styles, not unrelated hover/entry animations.
            # Educational samples above intentionally run with normal motion.
            page.emulate_media(reduced_motion='reduce')
            # Do not leave the pointer over whatever appears beneath the former theme button.
            page.mouse.move(1,1)
            for route in ('/','/exams/','/academics/','/explore/','/privacy/'):
                page.goto(ORIGIN+route,wait_until='domcontentloaded')
                snapshot="""()=>Array.from(document.querySelectorAll('body,#main h1,#main h2,#main h3,#main p,#main a,.site-header a,.site-footer p')).slice(0,120).map(e=>{const c=getComputedStyle(e);return [e.tagName,e.className,e.textContent.trim().slice(0,60),c.color,c.opacity,c.backgroundColor,c.fontWeight]})"""
                page.evaluate('()=>document.fonts.ready')
                before=page.evaluate(snapshot)
                page.locator('link[href="/css/content-reading-contrast.css?v=2"]').evaluate('e=>e.disabled=true')
                after=page.evaluate(snapshot)
                assert before==after,(route,mode,width,'Non-content style changed',[(a,b) for a,b in zip(before,after) if a!=b][:10])
            context.close()
    browser.close()
