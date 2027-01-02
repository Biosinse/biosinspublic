// Lightweight Ctrl+K / Cmd+K / '/' quick search palette reusing /data/library-index.json.
import { searchRows } from './library-search.mjs';

const quickItems = [
  { title: 'Bio-Calculators & Study Tools', detail: 'Molarity, Hardy–Weinberg, DNA Tm, Timer, Comparisons', url: '/tools/', kind: 'Tool' },
  { title: 'Daily Review & Study Streak', detail: 'Spaced-repetition flashcards stored on this device', url: '/saved/review/', kind: 'Tool' },
  { title: 'CSIR NET Previous-Year Papers', detail: 'Official-key archive and timed practice', url: '/exams/csir-net/life-sciences/previous-year-papers/', kind: 'Archive' },
  { title: 'Cell Membrane (Interactive Note)', detail: 'Structure, fluidity, FRAP lab & active recall', url: '/academics/undergraduate/cell-biology/cell-membrane/', kind: 'Note' },
  { title: 'Biology Research Careers in India', detail: '237 institutes & universities directory', url: '/research-careers/', kind: 'Directory' }
];

let dialog = null;
let indexPromise = null;
let results = [];
let activeIdx = 0;

function ensureDialog() {
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.className = 'quick-search-dialog';
  dialog.setAttribute('aria-label', 'Quick search');
  dialog.innerHTML = `<form method="dialog" class="qs-shell">
    <div class="qs-bar">
      <input type="search" class="qs-input" placeholder="Jump to a note, exam, or tool… (Esc to close)" aria-label="Quick search query" autocomplete="off">
      <button type="submit" class="qs-close" aria-label="Close quick search">Esc</button>
    </div>
    <ul class="qs-list" role="listbox" aria-label="Quick search results"></ul>
    <p class="qs-hint"><span>↑↓ navigate</span><span>Enter open</span><span>Ctrl+K toggle</span></p>
  </form>`;
  document.body.append(dialog);

  const input = dialog.querySelector('.qs-input');
  const list = dialog.querySelector('.qs-list');

  const draw = (notice = '') => {
    list.replaceChildren();
    let activeId = '';
    if (notice) {
      const info = document.createElement('li');
      info.className = 'qs-empty';
      info.textContent = notice;
      list.append(info);
    }
    results.slice(0, 12).forEach((item, i) => {
      if (!/^\/[a-z0-9/_#?=-]*$/i.test(item.url) || item.url.includes('//')) return;
      const li = document.createElement('li');
      li.id = `qs-opt-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(i === activeIdx));
      if (i === activeIdx) activeId = li.id;
      const a = document.createElement('a');
      a.href = item.url;
      const title = document.createElement('strong');
      title.textContent = item.title;
      const meta = document.createElement('span');
      meta.textContent = `${item.kind || 'Page'}${item.detail ? ' · ' + item.detail : ''}`;
      a.append(title, meta);
      a.addEventListener('click', () => dialog.close());
      li.append(a);
      list.append(li);
    });
    if (activeId) input.setAttribute('aria-activedescendant', activeId);
    else input.removeAttribute('aria-activedescendant');
    if (!results.length && !notice) {
      const empty = document.createElement('li');
      empty.className = 'qs-empty';
      empty.textContent = 'No matching pages found.';
      list.append(empty);
    }
  };

  let timer;
  let searchSeq = 0;
  const runSearch = async () => {
    const seq = ++searchSeq;
    const q = input.value.trim();
    if (!q) {
      results = quickItems;
      activeIdx = 0;
      draw();
      return;
    }
    let failed = false;
    try {
      const rows = await (indexPromise ??= fetch('/data/library-index.json').then(r => {
        if (!r.ok) throw Error('Unavailable');
        return r.json();
      }).catch(() => {
        indexPromise = null;
        failed = true;
        return [];
      }));
      if (seq !== searchSeq) return;
      results = [...searchRows(quickItems, q), ...searchRows(rows, q)];
      const seen = new Set();
      results = results.filter(r => { if (seen.has(r.url)) return false; seen.add(r.url); return true; });
      activeIdx = 0;
      draw(failed ? 'Full library index unavailable — showing quick links.' : '');
    } catch {
      if (seq !== searchSeq) return;
      results = searchRows(quickItems, q);
      activeIdx = 0;
      draw('Full library index unavailable — showing quick links.');
    }
  };

  input.addEventListener('input', () => { searchSeq++; clearTimeout(timer); timer = setTimeout(runSearch, 100); });
  input.addEventListener('keydown', e => {
    const max = Math.min(results.length, 12);
    if (e.key === 'ArrowDown' && max > 0) { e.preventDefault(); activeIdx = (activeIdx + 1) % max; draw(); }
    else if (e.key === 'ArrowUp' && max > 0) { e.preventDefault(); activeIdx = (activeIdx - 1 + max) % max; draw(); }
    else if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      const target = results[activeIdx].url;
      if (/^\/[a-z0-9/_#?=-]*$/i.test(target) && !target.includes('//')) location.href = target;
    }
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  return dialog;
}

export function openQuickSearch() {
  const d = ensureDialog();
  if (d.open) { d.close(); return; }
  d.showModal();
  const input = d.querySelector('.qs-input');
  input.value = '';
  input.dispatchEvent(new Event('input'));
  requestAnimationFrame(() => {
    if (input.value === '/') input.value = '';
    input.focus();
  });
}

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openQuickSearch();
    return;
  }
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const tag = document.activeElement?.tagName;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || document.activeElement?.isContentEditable) return;
    if (document.querySelector('dialog[open]')) return;
    e.preventDefault();
    openQuickSearch();
  }
});
