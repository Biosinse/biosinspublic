import { calcMassForMolarity, calcDilution, calcHardyWeinberg, analyzeSequence, calcBeerLambert, calcAgeAndCountdown, comparisonTopics } from './bio-tools-model.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d = 3) => Number.isFinite(n) ? Number(n.toFixed(d)).toString() : '—';

const tabs = [...document.querySelectorAll('[data-tool-tab]')];
if (tabs.length) {
  const selectTab = key => {
    for (const tab of tabs) {
      const active = tab.dataset.toolTab === key;
      tab.setAttribute('aria-selected', String(active));
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    }
    history.replaceState(null, '', '#' + key);
  };
  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab.dataset.toolTab));
    tab.addEventListener('keydown', e => {
      const i = tabs.indexOf(tab);
      if (e.key === 'ArrowRight') { e.preventDefault(); const n = tabs[(i + 1) % tabs.length]; n.focus(); selectTab(n.dataset.toolTab); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); const n = tabs[(i - 1 + tabs.length) % tabs.length]; n.focus(); selectTab(n.dataset.toolTab); }
      if (e.key === 'Home') { e.preventDefault(); tabs[0].focus(); selectTab(tabs[0].dataset.toolTab); }
      if (e.key === 'End') { e.preventDefault(); tabs[tabs.length - 1].focus(); selectTab(tabs[tabs.length - 1].dataset.toolTab); }
    });
  }
  const initial = location.hash.slice(1);
  if (tabs.some(t => t.dataset.toolTab === initial)) selectTab(initial);
}

const formVal = (form, name) => form.elements[name]?.value ?? '';

function bindCalc(name, render) {
  const form = document.querySelector(`[data-calc="${name}"]`);
  const out = document.querySelector(`[data-out="${name}"]`);
  if (!form || !out) return;
  const update = () => render(form, out);
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', e => { e.preventDefault(); update(); });
  update();
}

bindCalc('mass', (f, out) => {
  const r = calcMassForMolarity({ molarityM: formVal(f, 'molarityM'), mw: formVal(f, 'mw'), volumeMl: formVal(f, 'volumeMl') });
  out.innerHTML = r ? `<strong>${esc(fmt(r.grams, 4))} g</strong> (${esc(fmt(r.milligrams, 2))} mg) solute required.` : 'Enter positive values for MW and volume.';
});

bindCalc('dilution', (f, out) => {
  const r = calcDilution({ c1: formVal(f, 'c1'), c2: formVal(f, 'c2'), v2: formVal(f, 'v2') });
  out.innerHTML = r ? `Take <strong>${esc(fmt(r.v1, 3))} mL</strong> stock + <strong>${esc(fmt(r.diluent, 3))} mL</strong> solvent${Number.isFinite(r.factor) ? ` (${esc(fmt(r.factor, 2))}× dilution)` : ''}.` : 'Ensure C₁ > 0, 0 ≤ C₂ ≤ C₁, and V₂ > 0.';
});

bindCalc('beer', (f, out) => {
  const r = calcBeerLambert({
    absorbance: formVal(f, 'absorbance'),
    epsilon: formVal(f, 'epsilon'),
    pathCm: formVal(f, 'pathCm'),
    concentrationM: formVal(f, 'concentrationM')
  });
  out.innerHTML = r.error ? esc(r.error) : `Calculated <strong>${esc(r.solved)}</strong>: <strong>${esc(r.value < 0.001 && r.value > 0 ? r.value.toExponential(3) : fmt(r.value, 4))} ${esc(r.unit)}</strong>`;
});

bindCalc('seq', (f, out) => {
  const r = analyzeSequence(formVal(f, 'sequence'), f.elements.isRna.checked);
  if (!r) { out.textContent = 'Enter A, C, G, T (or U) bases.'; return; }
  const tmNote = r.isRna ? ' (DNA-oligo approx.; RNA duplexes differ)' : r.length <= 14 ? ' (Wallace rule)' : ' (salt-adjusted approx.)';
  out.innerHTML = `<strong>Length:</strong> ${r.length} nt · <strong>GC:</strong> ${esc(fmt(r.gc, 1))}% · <strong>Approx. T<sub>m</sub>:</strong> ${esc(fmt(r.tmC, 1))} °C${tmNote}<br><strong>Approx. MW (5′-phosphate basis):</strong> ${esc(fmt(r.ssMw / 1000, 2))} kDa (ss) / ${esc(fmt(r.dsMw / 1000, 2))} kDa (ds)<br><strong>Rev. complement (5′→3′):</strong> <code class="tool-code">${esc(r.reverseComplement)}</code>`;
});

bindCalc('hw', (f, out) => {
  const r = calcHardyWeinberg({ aa: formVal(f, 'aa'), ab: formVal(f, 'ab'), bb: formVal(f, 'bb') });
  if (!r) { out.textContent = 'Enter non-negative counts with total > 0.'; return; }
  const eq = r.inEquilibrium === null ? 'χ² undefined (monomorphic or zero expected class)' : `${r.inEquilibrium ? 'Consistent with HWE' : 'Significant deviation from HWE'} (χ² = ${fmt(r.chiSquare, 3)}, df = 1, α = 0.05)`;
  const smallExpected = Math.min(r.expAA, r.expAB, r.expBB) < 5;
  const caution = smallExpected && r.chiSquare !== null ? '<br><em>Note: an expected class is &lt; 5; Pearson χ² is approximate — prefer an exact HWE test.</em>' : '';
  out.innerHTML = `<strong>N = ${r.total}</strong> · p = <strong>${esc(fmt(r.p, 4))}</strong> · q = <strong>${esc(fmt(r.q, 4))}</strong><br>Expected: AA ${esc(fmt(r.expAA, 2))} · Aa ${esc(fmt(r.expAB, 2))} · aa ${esc(fmt(r.expBB, 2))}<br><strong>${esc(eq)}</strong>${caution}`;
});

bindCalc('age', (f, out) => {
  const r = calcAgeAndCountdown({ birthDate: formVal(f, 'birthDate'), targetDate: formVal(f, 'targetDate') });
  const parts = [];
  if (r.age) parts.push(`Age on date: <strong>${r.age.years} yrs, ${r.age.months} mo, ${r.age.days} days</strong>`);
  if (r.daysUntil !== null) parts.push(r.daysUntil >= 0 ? `<strong>${r.daysUntil}</strong> day${r.daysUntil === 1 ? '' : 's'} remaining from today.` : `Target date was <strong>${Math.abs(r.daysUntil)}</strong> day${r.daysUntil === -1 ? '' : 's'} ago.`);
  out.innerHTML = parts.join('<br>') || 'Select valid dates.';
});

// Side-by-side comparison matrix
const compareSel = document.querySelector('[data-compare-select]');
const compareWrap = document.querySelector('[data-compare-table]');
if (compareSel && compareWrap) {
  const renderMatrix = () => {
    const topic = comparisonTopics.find(t => t.id === compareSel.value) || comparisonTopics[0];
    compareWrap.innerHTML = `<table class="tool-matrix"><caption>${esc(topic.title)}</caption><thead><tr>${topic.columns.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${topic.rows.map(row => `<tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  };
  compareSel.addEventListener('change', renderMatrix);
  renderMatrix();
}
document.querySelector('[data-print-page]')?.addEventListener('click', () => window.print());

// Quiet Focus Timer
const display = document.querySelector('[data-timer-display]');
const status = document.querySelector('[data-timer-status]');
const toggleBtn = document.querySelector('[data-timer-toggle]');
const resetBtn = document.querySelector('[data-timer-reset]');
if (display && toggleBtn && resetBtn) {
  let defaultSec = 25 * 60, remaining = defaultSec, timerId = null;
  const draw = () => {
    const m = Math.floor(remaining / 60), s = remaining % 60;
    display.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };
  const stop = () => { clearInterval(timerId); timerId = null; toggleBtn.textContent = 'Start'; };
  toggleBtn.addEventListener('click', () => {
    if (timerId) { stop(); status.textContent = 'Paused.'; return; }
    if (remaining <= 0) remaining = defaultSec;
    toggleBtn.textContent = 'Pause';
    status.textContent = 'Focus sprint running…';
    timerId = setInterval(() => {
      remaining--;
      draw();
      if (remaining <= 0) { stop(); status.textContent = 'Session complete — take a short break.'; }
    }, 1000);
  });
  resetBtn.addEventListener('click', () => { stop(); remaining = defaultSec; draw(); status.textContent = 'Ready when you are.'; });
  document.querySelectorAll('[data-timer-set]').forEach(btn => btn.addEventListener('click', () => {
    stop(); defaultSec = Number(btn.dataset.timerSet) * 60; remaining = defaultSec; draw(); status.textContent = `Set to ${btn.dataset.timerSet} minutes.`;
  }));
  draw();
}

// Dynamic SVG Share Card generator
const shareForm = document.querySelector('[data-share-form]');
const sharePreview = document.querySelector('[data-share-preview]');
if (shareForm && sharePreview) {
  const wrap = (text, maxChars) => {
    const words = String(text || '').trim().split(/\s+/);
    const lines = []; let cur = '';
    for (const w of words) {
      if ((cur + ' ' + w).trim().length > maxChars && cur) { lines.push(cur); cur = w; }
      else cur = (cur + ' ' + w).trim();
    }
    if (cur) lines.push(cur);
    return lines.slice(0, 5);
  };
  const makeSvg = () => {
    const title = formVal(shareForm, 'title').trim() || 'BioSins Study Card';
    const summary = formVal(shareForm, 'summary').trim();
    const kicker = formVal(shareForm, 'kicker').trim() || 'BIOSINS';
    const titleLines = wrap(title, 26).slice(0, 2);
    const bodyLines = wrap(summary, 44).slice(0, 4);
    const yBody = 170 + titleLines.length * 46;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420" role="img" aria-label="${esc(title)} share card">
  <rect width="800" height="420" rx="28" fill="#163d32"/>
  <rect x="24" y="24" width="752" height="372" rx="18" fill="none" stroke="#8fb398" stroke-opacity="0.35"/>
  <text x="58" y="84" fill="#bcd9ac" font-family="system-ui,sans-serif" font-size="14" font-weight="700" letter-spacing="2.2">${esc(kicker.toUpperCase())}</text>
  ${titleLines.map((ln, i) => `<text x="58" y="${138 + i * 46}" fill="#f7f5eb" font-family="Georgia,serif" font-size="40">${esc(ln)}</text>`).join('')}
  ${bodyLines.map((ln, i) => `<text x="58" y="${yBody + i * 28}" fill="#dce6d5" font-family="system-ui,sans-serif" font-size="19">${esc(ln)}</text>`).join('')}
  <text x="58" y="362" fill="#bcd9ac" font-family="system-ui,sans-serif" font-size="15" font-weight="600">www.biosins.com · Free education for everyone</text>
</svg>`;
  };
  const refresh = () => { sharePreview.innerHTML = makeSvg(); };
  shareForm.addEventListener('input', refresh);
  document.querySelector('[data-share-download]')?.addEventListener('click', () => {
    const blob = new Blob([makeSvg()], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'biosins-concept-card.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
  refresh();
}
