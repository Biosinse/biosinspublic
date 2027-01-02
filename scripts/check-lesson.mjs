// Validates a generated HTML lesson page for accessibility, SEO, CSP, and link quality.
// Usage: node scripts/check-lesson.mjs dist/path/to/index.html
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const targetArg = process.argv[2];

if (!targetArg) {
  console.error('Usage: node scripts/check-lesson.mjs <path-to-html-in-dist>');
  process.exit(1);
}

const fullPath = path.resolve(root, targetArg);
const html = await readFile(fullPath, 'utf8');
const issues = [];

const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
if (h1Count !== 1) issues.push(`Expected exactly 1 <h1>, found ${h1Count}`);
if (!/<html[^>]*lang="/i.test(html)) issues.push('Missing lang attribute on <html>');
if (!/<meta name="viewport"/i.test(html)) issues.push('Missing viewport meta tag');
if (!/<meta name="description" content="[^"]+"/i.test(html)) issues.push('Missing or empty meta description');
if (!/<main\b[^>]*id="main"/i.test(html)) issues.push('Missing <main id="main"> landmark');

const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*\btype="application\/ld\+json")(?![^>]*\btype="application\/json")[^>]*>/gi)];
if (inlineScripts.length) issues.push(`Found ${inlineScripts.length} inline executable <script> tag(s) (violates strict CSP)`);

let imgCount = 0;
for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
  imgCount++;
  if (!/\balt="/i.test(m[1])) issues.push(`Image missing alt attribute: <img ${m[1].slice(0, 80)}>`);
}

let brokenLinks = 0;
for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)"/gi)) {
  const rel = decodeURIComponent(m[1]);
  let candidate = path.join(distDir, rel);
  if (rel.endsWith('/')) candidate = path.join(candidate, 'index.html');
  try { await stat(candidate); } catch { brokenLinks++; issues.push(`Broken local reference: ${rel}`); }
}

console.log(JSON.stringify({ file: targetArg, h1Count, imgCount, brokenLinks, passed: issues.length === 0, issues }, null, 2));
if (issues.length) process.exitCode = 1;
