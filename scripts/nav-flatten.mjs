// Build-time navigation ergonomics pass.
// Preserves EVERY existing route URL while:
//  1. Skipping single-child pass-through folder clicks on High-Yield Table subsections and PYP single-cycle years.
//  2. Injecting compact 1-click Quick-Jump strips on deep hub pages.
//  3. Tagging links to placeholder ("Something's cooking!") pages with data-status="soon".

const QUICK_JUMPS = new Map([
  ['/exams/csir-net/life-sciences/', [
    ['Previous-year papers', '/exams/csir-net/life-sciences/previous-year-papers/'],
    ['Practice', '/exams/csir-net/life-sciences/practice/'],
    ['Comparison tables', '/exams/csir-net/life-sciences/quick-revision/high-yield-tables/'],
    ['One-liners', '/exams/csir-net/life-sciences/quick-revision/one-liners/'],
    ['Ecology A1', '/exams/csir-net/life-sciences/ecology/a-ecology-foundations-and-environment/a1-levels-of-organisation/'],
    ['Unit 09', '/exams/csir-net/life-sciences/unit-09/study/'],
    ['Unit 13', '/exams/csir-net/life-sciences/unit-13/'],
    ['Bio-Tools', '/tools/']
  ]],
  ['/exams/kset/', [
    ['Life Sciences', '/exams/kset/life-sciences/'],
    ['Environmental Sciences', '/exams/kset/environmental-sciences/'],
    ['Home Science', '/exams/kset/home-science/'],
    ['Paper II', '/exams/kset/paper-ii/'],
    ['Bio-Tools', '/tools/']
  ]],
  ['/exams/general/', [
    ['SSC', '/exams/general/central/ssc/'],
    ['UPSC', '/exams/general/central/upsc/'],
    ['Banking (IBPS)', '/exams/general/central/banking/'],
    ['Railways', '/exams/general/central/railways/'],
    ['FDA / SDA (Karnataka)', '/exams/general/state/karnataka/fda-sda/'],
    ['English Practice', '/exams/english-practice/'],
    ['Kannada', '/exams/general/state/karnataka/fda-sda/paper-2/kannada/'],
    ['Current Affairs', '/exams/general/study/current-affairs/']
  ]]
]);

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function flattenNavigation(pages) {
  const byPath = new Map(pages.map(p => [p.path, p]));
  const isPrep = new Set(pages.filter(p => p.content?.includes('class="preparation-banner"')).map(p => p.path));

  // Build map of single-child pass-through redirects for card links only (all original routes remain intact).
  const shortcut = new Map();
  for (const page of pages) {
    const p = page.path;
    const isHySub = /^\/exams\/csir-net\/life-sciences\/quick-revision\/high-yield-tables\/unit-\d+\/section-[a-z0-9-]+\/subsection-[a-z0-9-]+\/$/.test(p);
    const isPypYear = /^\/exams\/csir-net\/life-sciences\/previous-year-papers\/\d{4}\/$/.test(p);
    if (!isHySub && !isPypYear) continue;
    const segs = p.split('/').filter(Boolean);
    const children = new Set();
    for (const m of (page.content || '').matchAll(/href="(\/[^"#?]*\/)"/g)) {
      const target = m[1];
      if (!target.startsWith(p) || target === p || !byPath.has(target)) continue;
      if (target.split('/').filter(Boolean).length === segs.length + 1) children.add(target);
    }
    if (children.size === 1) {
      const [onlyChild] = children;
      if (!isPrep.has(onlyChild)) shortcut.set(p, onlyChild);
    }
  }

  let rewrittenLinks = 0;
  let soonTagged = 0;

  const updated = pages.map(page => {
    let content = page.content || '';
    if (!content) return page;

    // 1. Short-circuit single-child pass-through folder links (keep breadcrumb/parent nav intact by skipping nav.breadcrumbs).
    if (shortcut.size && content.includes('href="/exams/csir-net/life-sciences/')) {
      content = content.replace(/href="(\/exams\/csir-net\/life-sciences\/[^"#?]*\/)"/g, (full, href) => {
        const dest = shortcut.get(href);
        if (!dest || page.path === dest || page.path.startsWith(href)) return full;
        rewrittenLinks++;
        return `href="${dest}"`;
      });
    }

    // 2. Inject Quick-Jump strip right after </header> on deep hubs (only linking to routes that exist).
    const jumps = QUICK_JUMPS.get(page.path);
    if (jumps && !content.includes('class="quick-jump"')) {
      const valid = jumps.filter(([, url]) => byPath.has(url));
      if (valid.length) {
        const strip = `<nav class="quick-jump" aria-label="Quick jump"><span class="quick-jump-label">Jump to</span>${valid.map(([label, url]) => `<a href="${esc(url)}">${esc(label)}</a>`).join('')}</nav>`;
        const at = content.indexOf('</header>');
        if (at >= 0) content = content.slice(0, at + 9) + strip + content.slice(at + 9);
      }
    }

    // 3. Mark directory/hub links that lead straight to a "Something's cooking!" placeholder page.
    if (content.includes('href="/') && !isPrep.has(page.path)) {
      content = content.replace(/<a\b([^>]*\bclass="(?:hub-item|level-card|directory-card)[^"]*"[^>]*\bhref="(\/[^"#?]*\/)"[^>]*)>/g, (tag, attrs, href) => {
        if (!isPrep.has(href) || /\bdata-status=/.test(attrs)) return tag;
        soonTagged++;
        return `<a${attrs} data-status="soon">`;
      });
    }

    return content === page.content ? page : { ...page, content };
  });

  return { pages: updated, stats: { passThroughFolders: shortcut.size, rewrittenLinks, soonTagged } };
}
