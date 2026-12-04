"""Revision reader browser regression, using generated local site files."""
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

DIST = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = "https://revision.test"
ROOT = "/exams/csir-net/life-sciences/quick-revision/high-yield-tables/"
SECTION = ROOT + "unit-02/section-a/"
SUB = SECTION + "subsection-a1/"
FIRST = SUB + "table-01/"
SECOND = SUB + "table-02/"
STARTER = ROOT + "unit-01/section-01/subsection-01/"

def serve(route):
    file = (DIST / urlsplit(route.request.url).path.lstrip("/")).resolve()
    if file.is_dir():
        file = file / "index.html"
    if DIST not in file.parents or not file.is_file():
        route.fulfill(status=404, body="Missing fixture")
    else:
        route.fulfill(path=file, content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")

def no_overflow(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), page.url

def run(browser, width, height):
    context = browser.new_context(viewport={"width":width,"height":height}, reduced_motion="reduce")
    context.route("**/*", lambda route: serve(route) if route.request.url.startswith(ORIGIN + "/") else route.abort())
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(ORIGIN + FIRST)
    expect(page.locator(".hy-view-controls")).to_be_visible()
    plate = page.locator(".hy-original-figure img")
    expect(plate).to_have_attribute("src", "/assets/csir/unit02/original/cell-organization-biosins.webp")
    plate.scroll_into_view_if_needed()
    expect(plate).to_be_visible()
    assert plate.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1672 && e.naturalHeight===941)")
    panel = page.locator(".hy-table-panel")
    cards = page.locator('[data-hy-view="cards"]')
    table = page.locator('[data-hy-view="table"]')
    expect(cards if width <= 700 else table).to_have_attribute("aria-pressed","true")
    no_overflow(page)
    assert page.locator(".hy-table tbody td").first.evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)") >= 15
    assert page.locator(".hy-nav-top .hy-btn").first.evaluate("(e)=>e.getBoundingClientRect().height") >= 44
    assert page.locator(".hy-nav-top .hy-btn-primary").evaluate("(e)=>getComputedStyle(e).backgroundImage") != "none"
    expect(page.locator(".hy-nav-top progress")).to_have_attribute("max","9")
    cards.click()
    expect(panel).to_have_class("hy-table-panel hy-cards")
    expect(page.locator(".hy-cell-label").first).to_be_visible()
    no_overflow(page)
    table.click()
    expect(table).to_have_attribute("aria-pressed","true")
    expect(page.locator(".hy-cell-label").first).not_to_be_visible()
    no_overflow(page)
    if width <= 700:
        assert page.locator(".hy-table-wrap").evaluate("(e)=>e.scrollWidth>e.clientWidth")
    page.locator(".hy-nav-top").get_by_role("link",name="Next table").click()
    expect(page).to_have_url(ORIGIN+SECOND)
    page.locator(".hy-nav-bottom").get_by_role("link",name="Previous table").click()
    expect(page).to_have_url(ORIGIN+FIRST)
    page.locator(".hy-reference summary").click()
    expect(page.get_by_role("link",name="Prokaryotic cells: structure and nucleoid",exact=True)).to_be_visible()
    for route, asset, w, h in [(SUB+"table-02/","gram-envelopes",1774,887),(SUB+"table-03/","cell-coverings",861,928),(SUB+"table-04/","peptidoglycan-crosslinks",1536,1024),(SUB+"table-05/","peptidoglycan-assembly",1753,897),(SUB+"table-06/","bacterial-surface-components",1752,897),(SUB+"table-07/","surface-coats-and-matrix",1448,1086),(SUB+"table-08/","plant-wall-layers",1672,941),(SUB+"table-09/","wall-loss-and-plasmolysis",1774,887),(SECTION+"subsection-a2/table-01/","fluid-mosaic-bilayer",1448,1086),(SECTION+"subsection-a3/table-01/","membrane-protein-topology",1752,897),(SECTION+"subsection-a4/table-01/","passive-transport-tonicity",1774,887),(SECTION+"subsection-a5/table-01/","active-transport-pumps",1752,897),(SECTION+"subsection-a6/table-01/","channel-gating-and-current",1774,887),(SECTION+"subsection-a7/table-01/","intracellular-protein-sorting",1753,897),(SECTION+"subsection-a8/table-01/","vesicle-coats-and-fusion",1536,1024),(SECTION+"subsection-a8/table-02/","endosomal-recycling-and-degradation",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b1/table-01/","compartment-boundaries",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b2/table-01/","nuclear-envelope-and-pores",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b3/table-01/","rough-and-smooth-er",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b4/table-01/","golgi-polarity-and-sorting",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b5/table-01/","endosome-maturation-and-lysosomal-routes",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b6/table-01/","mitochondrial-compartments-and-energetics",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b7/table-01/","peroxisomal-metabolism-and-import",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b8/table-01/","chloroplast-topology-and-plastids",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b9/table-01/","vacuoles-and-specialized-compartments",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b10/table-01/","actin-assembly-and-mechanics",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b11/table-01/","microtubules-and-axonemes",1536,1024),(SECTION.replace("section-a/","section-b/")+"subsection-b12/table-01/","three-cytoskeletal-systems",1536,1024),(SECTION.replace("section-a/","section-c/")+"subsection-c1/table-01/","gene-map-and-rna-landmarks",1536,1024),(SECTION.replace("section-a/","section-c/")+"subsection-c2/table-01/","unique-tandem-and-interspersed-dna",1536,1024),(SECTION.replace("section-a/","section-c/")+"subsection-c3/table-01/","nucleosomes-and-chromatin-states",1536,1024),(SECTION.replace("section-a/","section-c/")+"subsection-c4/table-01/","chromosome-structure-and-landmarks",1536,1024),(SECTION.replace("section-a/","section-c/")+"subsection-c5/table-01/","transposable-element-patterns",1536,1024),(SECTION.replace("section-a/","section-d/")+"subsection-d1/table-01/","cell-cycle-ploidy-and-dna",1536,1024),(SECTION.replace("section-a/","section-d/")+"subsection-d2/table-01/","cyclin-cdk-and-checkpoints",1536,1024),(SECTION.replace("section-a/","section-d/")+"subsection-d3/table-01/","mitotic-landmarks-and-anaphase",1536,1024),(SECTION.replace("section-a/","section-d/")+"subsection-d4/table-01/","meiotic-divisions-and-dna",1536,1024),(SECTION.replace("section-a/","section-d/")+"subsection-d5/table-01/","cell-cycle-readouts",1536,1024),(SECTION.replace("section-a/","section-d/")+"subsection-d6/table-01/","apoptosis-routes",1536,1024),(SECTION.replace("section-a/","section-d/")+"subsection-d7/table-01/","cell-death-morphology",1536,1024),(SECTION.replace("section-a/","section-d/")+"subsection-d8/table-01/","macroautophagy-and-flux",1536,1024),(SECTION.replace("section-a/","section-e/")+"subsection-e1/table-01/","microbial-nutrition-classification",1536,1024),(SECTION.replace("section-a/","section-e/")+"subsection-e2/table-01/","population-curve-reading",1536,1024),(SECTION.replace("section-a/","section-e/")+"subsection-e3/table-01/","microbial-cell-division-morphology",1536,1024),(SECTION.replace("section-a/","section-e/")+"subsection-e4/table-01/","microbial-stress-evidence",1536,1024),(SECTION.replace("section-a/","section-e/")+"subsection-e5/table-01/","antimicrobial-resistance-prevention",1536,1024)]:
        page.goto(ORIGIN+route)
        raster = page.locator(".hy-original-figure img")
        expect(raster).to_have_attribute("src",f"/assets/csir/unit02/original/{asset}-biosins.webp")
        expect(raster.locator("..")).to_have_attribute("href",f"/assets/csir/unit02/original/{asset}-biosins.webp")
        expect(raster.locator("..")).to_have_attribute("target","_blank")
        raster.scroll_into_view_if_needed()
        expect(raster).to_be_visible()
        assert raster.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===%d && e.naturalHeight===%d)" % (w,h))
        no_overflow(page)
    page.goto(ORIGIN+SECTION)
    first_subsection = page.locator(f' .hy-ready .hy-btn[href="{SUB}"]'.strip())
    expect(first_subsection).to_be_visible()
    no_overflow(page)
    first_subsection.click()
    expect(page).to_have_url(ORIGIN+SUB)
    no_overflow(page)
    unit03 = ROOT + "unit-03/"
    page.goto(ORIGIN + unit03)
    page.locator('a[href="'+unit03+'section-a/"]').first.click()
    page.get_by_role("link", name="Open tables").first.click()
    table03 = unit03+"section-a/subsection-a1/table-01/"
    page.locator('a[href="'+table03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+table03)
    plate03 = page.locator(".hy-original-figure img")
    expect(plate03.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/replicon-and-origin-biosins.webp")
    expect(plate03.locator("..")).to_have_attribute("target","_blank")
    plate03.scroll_into_view_if_needed()
    assert plate03.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    fork03=unit03+"section-a/subsection-a2/table-01/"
    page.locator('a[href="'+fork03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+fork03)
    plateA2=page.locator(".hy-original-figure img")
    expect(plateA2.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/leading-and-lagging-strands-biosins.webp")
    plateA2.scroll_into_view_if_needed()
    assert plateA2.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    fidelity03=unit03+"section-a/subsection-a3/table-01/"
    page.locator('a[href="'+fidelity03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+fidelity03)
    plateA3=page.locator(".hy-original-figure img")
    expect(plateA3.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/replication-fidelity-biosins.webp")
    plateA3.scroll_into_view_if_needed()
    assert plateA3.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next table").click()
    ends03=unit03+"section-a/subsection-a3/table-02/"
    expect(page).to_have_url(ORIGIN+ends03)
    ends=page.locator(".hy-original-figure img")
    expect(ends.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/telomere-structure-biosins.webp")
    ends.scroll_into_view_if_needed()
    assert ends.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    where03=unit03+"section-a/subsection-a4/table-01/"
    page.locator('a[href="'+where03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+where03)
    where=page.locator(".hy-original-figure img")
    expect(where.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/where-cellular-dna-resides-biosins.webp")
    where.scroll_into_view_if_needed()
    assert where.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    lesion03=unit03+"section-a/subsection-a5/table-01/"
    page.locator('a[href="'+lesion03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+lesion03)
    lesion=page.locator(".hy-original-figure img")
    expect(lesion.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/dna-lesion-comparison-biosins.webp")
    lesion.scroll_into_view_if_needed()
    assert lesion.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    exchange03=unit03+"section-a/subsection-a6/table-01/"
    page.locator('a[href="'+exchange03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+exchange03)
    exchange=page.locator(".hy-original-figure img")
    expect(exchange.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/meiotic-crossing-over-biosins.webp")
    exchange.scroll_into_view_if_needed()
    assert exchange.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    txn03=unit03+"section-b/subsection-b1/table-01/"
    page.locator('a[href="'+txn03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+txn03)
    txn=page.locator(".hy-original-figure img")
    expect(txn.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/transcription-bubble-biosins.webp")
    txn.scroll_into_view_if_needed()
    assert txn.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    initiation03=unit03+"section-b/subsection-b2/table-01/"
    page.locator('a[href="'+initiation03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+initiation03)
    initiation=page.locator(".hy-original-figure img")
    expect(initiation.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/transcription-regulatory-landmarks-biosins.webp")
    initiation.scroll_into_view_if_needed()
    assert initiation.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    inhibition03=unit03+"section-b/subsection-b3/table-01/"
    page.locator('a[href="'+inhibition03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+inhibition03)
    inhibition=page.locator(".hy-original-figure img")
    expect(inhibition.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/transcription-stage-interpretation-biosins.webp")
    inhibition.scroll_into_view_if_needed()
    assert inhibition.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    mrnaend03=unit03+"section-b/subsection-b4/table-01/"
    page.locator('a[href="'+mrnaend03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+mrnaend03)
    mrnaend=page.locator(".hy-original-figure img")
    expect(mrnaend.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/mrna-cap-and-tail-biosins.webp")
    mrnaend.scroll_into_view_if_needed()
    assert mrnaend.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    spliced03=unit03+"section-b/subsection-b5/table-01/"
    page.locator('a[href="'+spliced03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+spliced03)
    spliced=page.locator(".hy-original-figure img")
    expect(spliced.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/rna-splicing-and-editing-biosins.webp")
    spliced.scroll_into_view_if_needed()
    assert spliced.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    rnaClass03=unit03+"section-b/subsection-b6/table-01/"
    page.locator('a[href="'+rnaClass03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+rnaClass03)
    rnaClass=page.locator(".hy-original-figure img")
    expect(rnaClass.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/rna-classes-biosins.webp")
    rnaClass.scroll_into_view_if_needed()
    assert rnaClass.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    regulatoryRna03=unit03+"section-b/subsection-b7/table-01/"
    page.locator('a[href="'+regulatoryRna03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+regulatoryRna03)
    regulatoryRna=page.locator(".hy-original-figure img")
    expect(regulatoryRna.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/regulatory-rna-biosins.webp")
    regulatoryRna.scroll_into_view_if_needed()
    assert regulatoryRna.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    ribosomeSites03=unit03+"section-c/subsection-c1/table-01/"
    page.locator('a[href="'+ribosomeSites03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+ribosomeSites03)
    ribosomeSites=page.locator(".hy-original-figure img")
    expect(ribosomeSites.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/ribosome-genetic-code-biosins.webp")
    ribosomeSites.scroll_into_view_if_needed()
    assert ribosomeSites.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    translationMechanics03=unit03+"section-c/subsection-c2/table-01/"
    page.locator('a[href="'+translationMechanics03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+translationMechanics03)
    translationMechanics=page.locator(".hy-original-figure img")
    expect(translationMechanics.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/translation-mechanics-biosins.webp")
    translationMechanics.scroll_into_view_if_needed()
    assert translationMechanics.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    translationControl03=unit03+"section-c/subsection-c3/table-01/"
    page.locator('a[href="'+translationControl03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+translationControl03)
    translationControl=page.locator(".hy-original-figure img")
    expect(translationControl.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/translation-control-biosins.webp")
    translationControl.scroll_into_view_if_needed()
    assert translationControl.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    translationInhibitors03=unit03+"section-c/subsection-c4/table-01/"
    page.locator('a[href="'+translationInhibitors03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+translationInhibitors03)
    translationInhibitors=page.locator(".hy-original-figure img")
    expect(translationInhibitors.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/translation-inhibitors-biosins.webp")
    translationInhibitors.scroll_into_view_if_needed()
    assert translationInhibitors.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    proteinModifications03=unit03+"section-c/subsection-c5/table-01/"
    page.locator('a[href="'+proteinModifications03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+proteinModifications03)
    proteinModifications=page.locator(".hy-original-figure img")
    expect(proteinModifications.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/protein-modifications-biosins.webp")
    proteinModifications.scroll_into_view_if_needed()
    assert proteinModifications.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    proteinTrafficking03=unit03+"section-c/subsection-c6/table-01/"
    page.locator('a[href="'+proteinTrafficking03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+proteinTrafficking03)
    proteinTrafficking=page.locator(".hy-original-figure img")
    expect(proteinTrafficking.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/protein-trafficking-biosins.webp")
    proteinTrafficking.scroll_into_view_if_needed()
    assert proteinTrafficking.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.locator(".hy-nav-top").get_by_role("link",name="Next subsection").click()
    proteinDegradation03=unit03+"section-c/subsection-c7/table-01/"
    page.locator('a[href="'+proteinDegradation03+'"]').first.click()
    expect(page).to_have_url(ORIGIN+proteinDegradation03)
    proteinDegradation=page.locator(".hy-original-figure img")
    expect(proteinDegradation.locator("..")).to_have_attribute("href","/assets/csir/unit03/original/protein-degradation-biosins.webp")
    proteinDegradation.scroll_into_view_if_needed()
    assert proteinDegradation.evaluate("(e)=>e.decode().then(()=>e.naturalWidth===1536 && e.naturalHeight===1024)")
    no_overflow(page)
    page.goto(ORIGIN+STARTER)
    expect(page.locator(".hy-view-controls")).to_be_visible()
    no_overflow(page)
    assert not errors, errors
    context.close()

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for width,height in [(360,800),(390,844),(844,390),(1280,900)]:
        run(browser,width,height)
        print(f"Revision reader passed at {width} × {height}")
    browser.close()
