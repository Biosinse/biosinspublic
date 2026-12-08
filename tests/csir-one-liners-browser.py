"""Check responsive, hash-addressable one-liner topic reader, theme and print controls."""
import mimetypes
import hashlib
import json
from functools import lru_cache
from urllib.request import Request, urlopen
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

DIST=Path(__file__).resolve().parents[1]/"dist"
ORIGIN="https://one-liners.test"
ROOT="/exams/csir-net/life-sciences/quick-revision/one-liners/"
UNIT=ROOT+"unit-01/"
PHOTO_MANIFEST=Path(__file__).resolve().parents[1]/"data/csir-one-liners-unit09-photos.mjs"
PHOTOS={p["src"]:p for p in json.loads(PHOTO_MANIFEST.read_text().split("export const a1Photos=",1)[1].strip().removesuffix(";")).values()}
A2_MANIFEST=PHOTO_MANIFEST.with_name("csir-one-liners-unit09-a2-photos.mjs")
PHOTOS.update({p["src"]:p for p in json.loads(A2_MANIFEST.read_text().split("export const a2Photos=",1)[1].strip().removesuffix(";")).values()})
assert len(PHOTOS)==12
@lru_cache(maxsize=6)
def verified_photo(url):
    entry=PHOTOS[url]
    with urlopen(Request(url,headers={"User-Agent":"BioSins-Media-Verification/1.0","Accept":entry["mime"]}),timeout=60) as response:
        assert response.status==200 and response.headers.get_content_type()==entry["mime"],url
        raw=response.read()
    assert len(raw)==entry["bytes"] and hashlib.sha256(raw).hexdigest()==entry["sha256"],url
    return raw
def serve_photo(route):
    url=route.request.url
    route.fulfill(status=200,body=verified_photo(url),content_type=PHOTOS[url]["mime"])

def serve(route):
    file=(DIST/urlsplit(route.request.url).path.lstrip("/")).resolve()
    if file.is_dir(): file=file/"index.html"
    if DIST not in file.parents or not file.is_file():
        return route.fulfill(status=404,body="Missing fixture")
    route.fulfill(path=file,content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")

with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width,height in [(390,844),(1440,900)]:
        context=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        context.route(ORIGIN+"/**",serve)
        for photo_url in PHOTOS: context.route(photo_url,serve_photo)
        page=context.new_page()
        errors=[]
        page.on("pageerror",lambda error:errors.append(str(error)))
        page.goto(ORIGIN+UNIT)
        expect(page.locator(".one-liner-sidebar")).to_have_count(1)
        expect(page.locator("#atoms-fundamentals")).to_be_visible()
        expect(page.locator("#atoms-isotopes")).to_be_hidden()
        expect(page.locator(".reading-preferences,.workspace-reader,.workspace-prefs")).to_have_count(0)
        expect(page.locator(".one-liner-definition")).to_have_count(853)
        expect(page.locator("#atoms-functional-groups .one-liner-definition")).to_have_count(7)
        expect(page.locator(".one-liner-figure")).to_have_count(141)
        expect(page.locator("#atoms-fundamentals .one-liner-figure")).to_have_count(2)
        expect(page.locator("#atoms-fundamentals .one-liner-svg").first).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        menu=page.locator(".one-liner-menu")
        if width<=820: menu.locator(":scope > summary").click()
        page.locator('.one-liner-sidebar a[href="#atoms-quantum-numbers"]').click()
        expect(page.locator("#atoms-quantum-numbers")).to_be_visible()
        expect(page.locator("#atoms-fundamentals")).to_be_hidden()
        expect(page.locator('.one-liner-link[href="#atoms-quantum-numbers"]')).to_have_attribute("aria-current","location")
        expect(page).to_have_url(ORIGIN+UNIT+"#atoms-quantum-numbers")
        if width<=820: expect(menu).not_to_have_attribute("open","")
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-configuration")).to_be_visible()
        page.go_back()
        expect(page.locator("#atoms-quantum-numbers")).to_be_visible()
        page.goto(ORIGIN+UNIT+"#atoms-functional-groups")
        expect(page.locator("#atoms-functional-groups")).to_be_visible()
        expect(page.locator("#atoms-fundamentals")).to_be_hidden()
        expect(page.locator('.one-liner-link[href="#atoms-functional-groups"]')).to_have_attribute("aria-current","location")
        expect(page.locator("#atoms-functional-groups h3")).to_have_text("Fundamental Concepts of Functional Groups")
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-fg-hydrocarbons")).to_be_visible()
        page.goto(ORIGIN+UNIT+"#atoms-fg-carboxyl")
        expect(page.locator("#atoms-fg-carboxyl .one-liner-svg").first).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        page.goto(ORIGIN+UNIT+"#atoms-fg-reactivity")
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-stereochemistry")).to_be_visible()
        expect(page.locator("#atoms-stereochemistry .one-liner-definition")).to_have_count(9)
        expect(page.locator("#atoms-functional-groups")).to_be_hidden()
        expect(page.locator('.one-liner-link[href="#atoms-stereochemistry"]')).to_have_attribute("aria-current","location")
        expect(page.locator("#atoms-stereochemistry h3")).to_have_text("Structural Isomerism")
        page.goto(ORIGIN+UNIT+"#atoms-stereochemistry")
        expect(page.locator("#atoms-stereochemistry")).to_be_visible()
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-stereo-fundamentals")).to_be_visible()
        page.goto(ORIGIN+UNIT+"#atoms-stereo-biological")
        expect(page.locator("#atoms-stereo-biological .one-liner-svg")).to_be_visible()
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-other-chemistry")).to_be_visible()
        expect(page.locator("#atoms-other-chemistry .one-liner-definition")).to_have_count(40)
        expect(page.locator("#atoms-other-chemistry h3")).to_have_text("Chemical Bonds")
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#atoms-molecular-fundamentals")).to_be_visible()
        expect(page.locator("#atoms-molecular-fundamentals .one-liner-definition")).to_have_count(11)
        page.goto(ORIGIN+UNIT+"#atoms-bond-types")
        expect(page.locator("#atoms-bond-types .one-liner-definition")).to_have_count(4)
        page.goto(ORIGIN+UNIT+"#interactions")
        expect(page.locator("#interactions")).to_be_visible()
        expect(page.locator("#interactions .one-liner-definition")).to_have_count(38)
        expect(page.locator("#atoms")).to_be_hidden()
        page.goto(ORIGIN+UNIT+"#enzymes")
        expect(page.locator("#enzymes")).to_be_visible()
        expect(page.locator("#atoms")).to_be_hidden()
        page.locator(".theme-floater [data-theme-choice=dark]").click()
        expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        page.goto(ORIGIN+UNIT+"#atoms-fg-phosphorus")
        expect(page.locator("#atoms-fg-phosphorus .one-liner-svg").first).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        # Exhaustive layout and theme checks for all 141 actual inline illustrations.
        panels=page.locator("[data-one-liner-panel]:has(.one-liner-svg)").evaluate_all("(panels) => panels.map(p => p.id)")
        for theme in ("light","dark"):
            page.locator(f".theme-floater [data-theme-choice={theme}]").click()
            if theme=="dark":
                expect(page.locator("html")).to_have_attribute("data-reading-dark","true")
            else:
                expect(page.locator("html")).not_to_have_attribute("data-reading-dark","true")
            count=0
            a3_count=0
            for panel_id in panels:
                page.goto(ORIGIN+UNIT+"#"+panel_id)
                expect(page.locator("#"+panel_id)).to_be_visible()
                issues=page.locator("#"+panel_id+" .one-liner-svg").evaluate_all("""svgs => {
                  const issues=[];
                  const rgba=s=>(s.match(/[\\d.]+/g)||[]).map(Number);
                  const rgb=s=>rgba(s).slice(0,3);
                  const background=el=>{
                    const layers=[];
                    for(let a=el;a;a=a.parentElement){
                      const color=rgba(getComputedStyle(a).backgroundColor);
                      if(color.length>=3){layers.push(color);if((color[3]??1)>=1)break;}
                    }
                    return layers.reverse().reduce((base,c)=>base.map((v,i)=>v*(1-(c[3]??1))+c[i]*(c[3]??1)),[255,255,255]);
                  };
                  const lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
                  for (const svg of svgs) {
                    const term=svg.closest('.one-liner-definition').querySelector('dt').textContent;
                    const b=svg.getBoundingClientRect(),v=svg.viewBox.baseVal;
                    const bg=background(svg);
                    const a3=svg.closest('figure').dataset.figure?.startsWith('a3-');
                    if(a3 && rgba(getComputedStyle(svg).backgroundColor)[3]!==0)issues.push(term+': A3 SVG background is not transparent');
                    if(a3 && b.width>340.5)issues.push(term+': A3 SVG is too wide');
                    const boxes=[];
                    if(!b.width||!b.height||b.right>innerWidth+1||b.left<0)issues.push(term+': out of viewport');
                    if(!svg.getAttribute('aria-label')||!svg.querySelector('title'))issues.push(term+': missing description');
                    for(const t of svg.querySelectorAll('text')) {
                      if(!t.textContent.trim())continue;
                      const g=t.getBBox(), style=getComputedStyle(t);
                      if(g.x<-1||g.y<-1||g.x+g.width>v.width+1||g.y+g.height>v.height+1)issues.push(term+': clipped '+t.textContent);
                      if(parseFloat(style.fontSize)*b.width/v.width<10.5)issues.push(term+': tiny label '+t.textContent);
                      if(a3)boxes.push({label:t.textContent,x:g.x,y:g.y,w:g.width,h:g.height});
                      if(!t.matches('.ol-on-fill')&&bg.length===3) {
                        const fg=rgb(style.fill); if(fg.length===3) {
                          const a=lum(fg),z=lum(bg),ratio=(Math.max(a,z)+.05)/(Math.min(a,z)+.05);
                          if(ratio<4.5)issues.push(term+': low contrast '+t.textContent+' '+ratio.toFixed(2));
                        }
                      }
                    }
                    if(a3){
                      for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
                        const a=boxes[i],c=boxes[j];
                        const w=Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x),h=Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y);
                        if(w>2 && h>2)issues.push(term+': overlapping labels '+a.label+' / '+c.label);
                      }
                      const body=svg.getBBox();
                      if(body.x<-1||body.y<-1||body.x+body.width>v.width+1||body.y+body.height>v.height+1)issues.push(term+': clipped diagram geometry');
                    }
                  }
                  return issues;
                }""")
                assert not issues,(theme,width,panel_id,issues)
                count+=page.locator("#"+panel_id+" .one-liner-svg").count()
                a3_count+=page.locator("#"+panel_id+' [data-figure^="a3-"] svg').count()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            assert count==141,(theme,width,count)
            assert a3_count==43,(theme,width,a3_count)
            print(f"All {a3_count} A3 figures passed label-overlap, geometry, actual-background contrast and sizing checks in {theme} at {width} × {height}")
            print(f"All {count} A1/A2/A3 diagrams passed {theme} layout checks at {width} × {height}")
        page.goto(ORIGIN+UNIT+"#enzymes")
        page.emulate_media(media="print")
        expect(page.locator(".one-liner-layout")).to_be_hidden()
        expect(page.locator(".one-liner-print-message")).to_be_visible()
        page.emulate_media(media="screen")
        expect(page.locator("#enzymes")).to_be_visible()
        # Unit 09 uses the identical reader and serves approved A1 and A2.
        page.goto(ORIGIN+ROOT+"unit-09/")
        expect(page.locator(".one-liner-sidebar")).to_have_count(1)
        expect(page.locator(".one-liner-definition")).to_have_count(130)
        expect(page.locator(".one-liner-photo")).to_have_count(12)
        expect(page.locator(".one-liner-photo-credit")).to_have_count(12)
        # Public R2 bytes are fetched and checksum-verified before browser decoding.
        for photo in page.locator(".one-liner-photo img").all():
            expect(photo).to_have_attribute("referrerpolicy","no-referrer")
            expect(photo).to_have_attribute("loading","lazy")
        expect(page.locator(".one-liner-figure")).to_have_count(15)
        expect(page.locator("#evolution-a1-early-earth")).to_be_visible()
        expect(page.locator("#evolution-a1-luca")).to_be_hidden()
        expect(page.locator('[data-figure="timeline"] svg')).to_be_visible()
        assert page.locator('[data-figure="timeline"] svg text').all_text_contents().count("BioSins.com")==15
        if width<=820: page.locator(".one-liner-menu > summary").click()
        page.locator('.one-liner-link[href="#evolution-a1-miller-urey"]').click()
        expect(page.locator("#evolution-a1-miller-urey")).to_be_visible()
        expect(page.locator('[data-figure="miller"] svg')).to_be_visible()
        expect(page.locator("#evolution-a1-early-earth")).to_be_hidden()
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#evolution-a1-organic-synthesis")).to_be_visible()
        page.go_back()
        expect(page.locator("#evolution-a1-miller-urey")).to_be_visible()
        page.goto(ORIGIN+ROOT+"unit-09/#evolution-a1-luca")
        expect(page.locator("#evolution-a1-luca")).to_be_visible()
        expect(page.locator("[data-one-liner-next]")).to_be_visible()
        page.locator("[data-one-liner-next]").click()
        expect(page.locator("#evolution-a2-cellular-divergence")).to_be_visible()
        page.locator("[data-one-liner-prev]").click()
        expect(page.locator("#evolution-a1-luca")).to_be_visible()
        expect(page.locator('[data-figure="luca"] svg')).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        page.locator(".theme-floater [data-theme-choice=light]").click()
        expect(page.locator('[data-figure="luca"] svg')).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        # Decode all real images in both themes and viewport sizes.
        panels=page.locator(".one-liner-photo").evaluate_all("(photos) => [...new Set(photos.map(p=>p.closest('[data-one-liner-panel]').id))]")
        for theme in ("light","dark"):
            page.locator(f".theme-floater [data-theme-choice={theme}]").click()
            count=0
            for panel_id in panels:
                page.goto(ORIGIN+ROOT+"unit-09/#"+panel_id)
                for image in page.locator("#"+panel_id+" .one-liner-photo img").all():
                    image.scroll_into_view_if_needed()
                    expect(image).to_be_visible()
                    image.evaluate("(img) => img.decode()",timeout=60000)
                    src=image.get_attribute("src")
                    entry=PHOTOS[src]
                    assert image.evaluate("(img) => [img.naturalWidth,img.naturalHeight]")==[entry["width"],entry["height"]],src
                    box=image.bounding_box()
                    assert box and box["width"]>0 and box["height"]>0 and box["x"]>=0 and box["x"]+box["width"]<=width+1,src
                    credit=image.locator("xpath=../figcaption//span")
                    expect(credit).to_be_visible()
                    expect(credit).to_contain_text(entry["credit"])
                    expect(credit.locator("a").first).to_have_attribute("href",entry["source"])
                    expect(credit.locator("a").last).to_have_attribute("href",entry["licenseUrl"])
                    count+=1
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            assert count==12,(theme,width,count)
            print(f"All {count} original R2 photos decoded with credits at {width} × {height} ({theme})")
        # A2 original diagrams: check navigation, dimensions, labels, watermark and viewport in both themes.
        panels=page.locator('[data-figure^="a2-"]').evaluate_all("(figs)=>[...new Set(figs.map(f=>f.closest('[data-one-liner-panel]').id))]")
        for theme in ("light","dark"):
            page.locator(f".theme-floater [data-theme-choice={theme}]").click()
            count=0
            for panel_id in panels:
                page.goto(ORIGIN+ROOT+"unit-09/#"+panel_id)
                for svg in page.locator("#"+panel_id+' [data-figure^="a2-"] svg').all():
                    svg.scroll_into_view_if_needed()
                    expect(svg).to_be_visible()
                    assert svg.locator("g[opacity='.10'] text").count()==15
                    assert svg.locator("title").count()==1
                    assert svg.evaluate("(s)=>{const b=s.getBoundingClientRect();return b.width>0&&b.height>0&&b.left>=0&&b.right<=innerWidth+1}")
                    issues=svg.evaluate("""s=>{
                        const v=s.viewBox.baseVal, scale=s.getBoundingClientRect().width/v.width;
                        const issues=[], boxes=[];
                        const bounds=(b)=>b.x>=-1&&b.y>=-1&&b.x+b.width<=v.width+1&&b.y+b.height<=v.height+1;
                        for(const t of s.querySelectorAll('text')){
                            const b=t.getBBox();
                            if(!bounds(b))issues.push('clipped text: '+t.textContent);
                            if(t.closest('g[opacity]'))continue;
                            if(parseFloat(getComputedStyle(t).fontSize)*scale<10.5)issues.push('small label: '+t.textContent);
                            boxes.push({x:b.x,y:b.y,w:b.width,h:b.height,label:t.textContent});
                        }
                        for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
                            const a=boxes[i],b=boxes[j];
                            const w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
                            if(w>1&&h>1)issues.push('overlap: '+a.label+' / '+b.label);
                        }
                        for(const el of s.querySelectorAll('path,line,rect,circle,ellipse')){
                            if(!bounds(el.getBBox()))issues.push('clipped geometry: '+el.tagName);
                        }
                        // Fixed pale background and dark label ink are identical in both themes.
                        const rgb=s=>s.match(/[0-9.]+/g).slice(0,3).map(Number);
                        const lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
                        const bg=lum(rgb(getComputedStyle(s.querySelector('rect')).fill));
                        for(const t of s.querySelectorAll('text:not(g[opacity] text)')){
                            const fg=lum(rgb(getComputedStyle(t).fill));
                            if((Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)<4.5)issues.push('low contrast: '+t.textContent);
                        }
                        return issues;
                    }""")
                    assert not issues,(theme,width,panel_id,svg.locator("title").text_content(),issues)
                    count+=1
            assert count==5,(theme,width,count)
            print(f"All {count} A2 SVGs passed label-overlap, minimum-size, geometry and canvas-contrast checks in {theme} at {width} × {height}")
        page.goto(ORIGIN+ROOT+"unit-09/#evolution-a2-oxygenation")
        expect(page.locator("[data-one-liner-next]")).to_be_hidden()
        assert not errors,errors
        context.close()
        print(f"One-liner sidebar passed at {width} × {height}")
    browser.close()
