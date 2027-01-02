import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { shell } from '../components/ui.mjs';
import { makePages } from '../components/pages.mjs';

const root = new URL('../', import.meta.url);

test('.gitattributes enforces LF line endings for integrity-checked text assets', async () => {
  const ga = await readFile(new URL('.gitattributes', root), 'utf8');
  assert.match(ga, /\* text=auto eol=lf/);
  assert.match(ga, /\*\.json text eol=lf/);
  assert.match(ga, /\*\.png binary/);
});

test('build script defaults to www.biosins.com and sets HSTS and immutable media cache headers', async () => {
  const buildSrc = await readFile(new URL('scripts/build.mjs', root), 'utf8');
  assert.match(buildSrc, /https:\/\/www\.biosins\.com/);
  assert.doesNotMatch(buildSrc, /chatgpt\.site/);
  assert.match(buildSrc, /Strict-Transport-Security/);
  assert.match(buildSrc, /\/media-optimized\/\*/);
});

test('vercel.json includes matching security headers and cache policies', async () => {
  const vercel = JSON.parse(await readFile(new URL('vercel.json', root), 'utf8'));
  const allHeaders = vercel.headers.flatMap(r => r.headers.map(h => h.key));
  for (const key of ['X-Content-Type-Options', 'Referrer-Policy', 'X-Frame-Options', 'Strict-Transport-Security', 'Permissions-Policy', 'Content-Security-Policy', 'Cache-Control']) {
    assert.ok(allHeaders.includes(key), 'Missing header in vercel.json: ' + key);
  }
});

test('shell emits clean Open Graph, Twitter card and JSON-LD metadata without duplicate BioSins title', () => {
  const homeHtml = shell({
    title: 'BioSins',
    description: 'Free learning platform.',
    content: '<h1>Home</h1>',
    path: '/',
    origin: 'https://www.biosins.com',
    indexable: true
  });
  assert.doesNotMatch(homeHtml, /BioSins · BioSins/);
  assert.match(homeHtml, /<meta property="og:title" content="BioSins — Free education for everyone">/);
  assert.match(homeHtml, /<meta property="og:site_name" content="BioSins">/);
  assert.match(homeHtml, /<meta property="og:image" content="https:\/\/www\.biosins\.com\/assets\/og-biosins\.png">/);
  assert.match(homeHtml, /<meta property="og:image:width" content="1200">/);
  assert.match(homeHtml, /<meta property="og:image:height" content="630">/);
  assert.match(homeHtml, /<meta name="twitter:card" content="summary_large_image">/);
  assert.match(homeHtml, /<link rel="preload" as="image" href="\/assets\/home-artwork-01-option-3\.webp" fetchpriority="high">/);
  const ldMatch = homeHtml.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD on homepage');
  const ld = JSON.parse(ldMatch[1]);
  assert.ok(Array.isArray(ld) && ld.some(x => x['@type'] === 'WebSite') && ld.some(x => x['@type'] === 'EducationalOrganization'));

  const subHtml = shell({
    title: 'Cell membrane',
    description: 'Interactive note.',
    content: '<h1>Cell membrane</h1>',
    path: '/academics/undergraduate/cell-biology/cell-membrane/',
    origin: 'https://www.biosins.com',
    indexable: true
  });
  assert.match(subHtml, /<meta property="og:title" content="Cell membrane · BioSins">/);
  assert.doesNotMatch(subHtml, /rel="preload" as="image"/);
  const subLd = JSON.parse(subHtml.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.ok(Array.isArray(subLd) && subLd.some(x => x['@type'] === 'LearningResource') && subLd.some(x => x['@type'] === 'BreadcrumbList'));
});

test('homepage avoids CLS on biology artwork and lazy-loads hidden Daily Why images', () => {
  const home = makePages().find(p => p.path === '/').content;
  assert.match(home, /class="studio-biology-artwork"[^>]*width="1672"[^>]*height="941"/);
  const hiddenBlocks = [...home.matchAll(/<div class="dw-feature"[^>]*hidden>([\s\S]*?)<\/div><div class="dw-feature"|<div class="dw-feature"[^>]*hidden>([\s\S]*?)<\/figure><\/div>/g)];
  for (const m of hiddenBlocks) {
    const block = m[1] || m[2] || '';
    if (block.includes('<img ')) assert.match(block, /loading="lazy"/);
  }
});

test('Kaala Kitab DOCX importer and backup loader enforce safety limits and escape result IDs', async () => {
  const js = await readFile(new URL('apps/kaala-kitab/practice.js', root), 'utf8');
  assert.match(js, /MAX_DOCX_BYTES/);
  assert.match(js, /MAX_ZIP_ENTRIES/);
  assert.match(js, /MAX_UNCOMPRESSED_BYTES/);
  assert.match(js, /readStreamBounded/);
  assert.match(js, /Unsafe XML declarations/);
  assert.match(js, /Backup file exceeds the 50 MB safety limit/);
  assert.match(js, /href="#\/results\/'\+esc\(att\.id\)\+'"/);
});

test('optimize-artwork handles cross-platform CSS paths and self-closing img tags', async () => {
  const src = await readFile(new URL('scripts/optimize-artwork.mjs', root), 'utf8');
  assert.match(src, /replaceAll\('\\\\','\/'\)\.endsWith\('\/home-studio\.css'\)/);
  assert.match(src, /imagesrcset=/);
});

test('generated dist reflects production origin, headers and valid sitemap', async () => {
  if (!existsSync(new URL('dist/robots.txt', root))) return;
  const robots = await readFile(new URL('dist/robots.txt', root), 'utf8');
  assert.match(robots, /Sitemap: https:\/\/www\.biosins\.com\/sitemap\.xml/);
  const headers = await readFile(new URL('dist/_headers', root), 'utf8');
  assert.match(headers, /Strict-Transport-Security:/);
  assert.match(headers, /\/media-optimized\/\*/);
  assert.match(headers, /\/assets\/bundles\/\*/);
  const sitemap = await readFile(new URL('dist/sitemap.xml', root), 'utf8');
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  assert.ok(existsSync(new URL('assets/og-biosins.png', root)));
  assert.ok(existsSync(new URL('dist/data/english-bank.json', root)));
  assert.ok(existsSync(new URL('dist/data/library-questions-csir.json', root)));
  assert.ok(existsSync(new URL('dist/data/library-questions-english.json', root)));
  assert.ok(existsSync(new URL('lighthouserc.json', root)));
  assert.ok(existsSync(new URL('scripts/check-external-media.mjs', root)));
  assert.ok(existsSync(new URL('docs/security-headers.md', root)));
});

test('Daily Why space photo uses 1280px thumbnail instead of full 4928px original', async () => {
  const dw = await readFile(new URL('data/daily-why.mjs', root), 'utf8');
  assert.match(dw, /1280px-ISS-51_Moon/);
  assert.doesNotMatch(dw, /width":4928/);
});
