// Checks external image URLs referenced by the built site for broken links.
// Usage: node scripts/check-external-media.mjs [--limit=N]
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const limitArg = process.argv.find(a => a.startsWith('--limit='));
const limit = limitArg ? Number(limitArg.split('=')[1]) : 0;

async function collectFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['data', 'assets', 'media-optimized'].includes(entry.name)) continue;
      out.push(...await collectFiles(full));
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

const files = await collectFiles(distDir);
const urls = new Set();
const pattern = /https:\/\/(?:media\.biosins\.com|upload\.wikimedia\.org|thumb\.wikimedia\.org)\/[^"'\s)<>]+/g;

for (const file of files) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(pattern)) {
    urls.add(match[0].replaceAll('&amp;', '&'));
  }
}

let list = [...urls].sort();
if (limit > 0) list = list.slice(0, limit);

const broken = [];
const concurrency = 6;
let index = 0;

async function probe(url) {
  const headers = { 'User-Agent': 'BioSins-Media-Health-Check/1.0' };
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, { method, headers, signal: AbortSignal.timeout(10000), redirect: 'follow' });
      if (res.ok) return { url, status: res.status };
      if (method === 'HEAD' && (res.status === 405 || res.status === 403)) continue;
      return { url, status: res.status };
    } catch (err) {
      if (method === 'GET') return { url, error: err.message };
    }
  }
  return { url, error: 'unreachable' };
}

await Promise.all(Array.from({ length: concurrency }, async () => {
  while (index < list.length) {
    const current = list[index++];
    const result = await probe(current);
    if (!result.status || result.status >= 400) broken.push(result);
  }
}));

console.log(JSON.stringify({ checked: list.length, totalUnique: urls.size, brokenCount: broken.length, broken }, null, 2));
if (broken.length > 0) process.exitCode = 1;
