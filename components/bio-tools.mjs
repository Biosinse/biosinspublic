import { pageIntro, escape } from './ui.mjs';
import { comparisonTopics } from '../js/bio-tools-model.mjs';

export const toolsPath = '/tools/';

export function bioToolsPage() {
  return `<div class="container bio-tools-page">
    ${pageIntro({
      eyebrow: 'BioSins Lab & Study Tools',
      title: 'Calculators, timers &amp; <em>comparisons.</em>',
      description: 'Fast, offline-ready tools for BSc, MSc, CSIR NET, GATE, NEET and general competitive exam preparation. Everything runs privately in your browser.',
      crumbs: [['Tools']]
    })}
    <div class="bio-tools-tabs" role="tablist" aria-label="Study tools">
      <button type="button" role="tab" aria-selected="true" aria-controls="panel-lab" id="tab-lab" data-tool-tab="lab">Lab calculators</button>
      <button type="button" role="tab" aria-selected="false" aria-controls="panel-seq" id="tab-seq" data-tool-tab="seq">DNA/RNA &amp; HW</button>
      <button type="button" role="tab" aria-selected="false" aria-controls="panel-compare" id="tab-compare" data-tool-tab="compare">Compare concepts</button>
      <button type="button" role="tab" aria-selected="false" aria-controls="panel-timer" id="tab-timer" data-tool-tab="timer">Timer &amp; countdown</button>
      <button type="button" role="tab" aria-selected="false" aria-controls="panel-share" id="tab-share" data-tool-tab="share">Share card</button>
    </div>

    <section id="panel-lab" role="tabpanel" aria-labelledby="tab-lab" class="tool-grid">
      <article class="tool-panel">
        <h2>Molarity &amp; Dilution</h2>
        <p class="tool-note">Compute solution mass (g) for a target molarity, or dilute a stock using C₁V₁ = C₂V₂.</p>
        <form data-calc="mass" class="tool-form">
          <h3>Mass needed for solution</h3>
          <label>Target molarity (M) <input type="number" step="any" min="0" name="molarityM" value="0.1" required></label>
          <label>Molecular weight (g/mol) <input type="number" step="any" min="0.0001" name="mw" value="58.44" required></label>
          <label>Final volume (mL) <input type="number" step="any" min="0.0001" name="volumeMl" value="500" required></label>
          <output data-out="mass" aria-live="polite"></output>
        </form>
        <form data-calc="dilution" class="tool-form">
          <h3>Stock dilution (C₁V₁ = C₂V₂)</h3>
          <label>Stock concentration (C₁) <input type="number" step="any" min="0.0001" name="c1" value="10" required></label>
          <label>Target concentration (C₂) <input type="number" step="any" min="0" name="c2" value="1" required></label>
          <label>Final volume (V₂, mL) <input type="number" step="any" min="0.0001" name="v2" value="100" required></label>
          <output data-out="dilution" aria-live="polite"></output>
        </form>
      </article>

      <article class="tool-panel">
        <h2>Beer–Lambert Law (A = ε c l)</h2>
        <p class="tool-note">Leave exactly <strong>one</strong> field blank to solve for it.</p>
        <form data-calc="beer" class="tool-form">
          <label>Absorbance (A) <input type="number" step="any" min="0" name="absorbance" placeholder="Leave blank to solve"></label>
          <label>Extinction coeff. ε (M⁻¹ cm⁻¹) <input type="number" step="any" min="0" name="epsilon" value="6600"></label>
          <label>Path length l (cm) <input type="number" step="any" min="0" name="pathCm" value="1"></label>
          <label>Concentration c (M) <input type="number" step="any" min="0" name="concentrationM" value="0.0001"></label>
          <output data-out="beer" aria-live="polite"></output>
        </form>
      </article>
    </section>

    <section id="panel-seq" role="tabpanel" aria-labelledby="tab-seq" class="tool-grid" hidden>
      <article class="tool-panel">
        <h2>DNA / RNA Sequence Toolkit</h2>
        <form data-calc="seq" class="tool-form">
          <label>Sequence (5′→3′) <textarea name="sequence" rows="3" placeholder="ATGCGATCGTAACGTTAGCA">ATGCGATCGTAACGTTAGCA</textarea></label>
          <label class="tool-check"><input type="checkbox" name="isRna"> Treat as RNA (U instead of T)</label>
          <output data-out="seq" aria-live="polite"></output>
        </form>
      </article>

      <article class="tool-panel">
        <h2>Hardy–Weinberg Equilibrium</h2>
        <p class="tool-note">Enter observed genotype counts to compute allele frequencies (p, q), expected counts, and χ² (1 df, α = 0.05 threshold 3.841).</p>
        <form data-calc="hw" class="tool-form">
          <label>Observed AA <input type="number" step="1" min="0" name="aa" value="49" required></label>
          <label>Observed Aa <input type="number" step="1" min="0" name="ab" value="42" required></label>
          <label>Observed aa <input type="number" step="1" min="0" name="bb" value="9" required></label>
          <output data-out="hw" aria-live="polite"></output>
        </form>
      </article>
    </section>

    <section id="panel-compare" role="tabpanel" aria-labelledby="tab-compare" class="tool-panel" hidden>
      <h2>Side-by-Side Comparison Matrix</h2>
      <p class="tool-note">Choose a high-yield biology comparison to review or print cleanly.</p>
      <div class="tool-compare-controls">
        <label>Comparison topic
          <select data-compare-select>
            ${comparisonTopics.map(t => `<option value="${escape(t.id)}">${escape(t.title)}</option>`).join('')}
          </select>
        </label>
        <button type="button" class="button button-outline no-print" data-print-page>Print / Save PDF</button>
      </div>
      <div class="comparison-matrix-wrap" data-compare-table></div>
    </section>

    <section id="panel-timer" role="tabpanel" aria-labelledby="tab-timer" class="tool-grid" hidden>
      <article class="tool-panel">
        <h2>Focus Study Timer</h2>
        <p class="tool-note">Quiet sprint timer (no autoplay audio). Great for timed revision blocks.</p>
        <div class="tool-timer-presets">
          <button type="button" class="button button-outline" data-timer-set="25">25 / 5 Sprint</button>
          <button type="button" class="button button-outline" data-timer-set="50">50 / 10 Deep Focus</button>
          <button type="button" class="button button-outline" data-timer-set="10">10 min Warmup</button>
        </div>
        <p class="tool-timer-display" data-timer-display aria-live="off">25:00</p>
        <p class="tool-timer-status" data-timer-status role="status" aria-live="polite">Ready when you are.</p>
        <div class="tool-timer-actions">
          <button type="button" class="button button-primary" data-timer-toggle>Start</button>
          <button type="button" class="button button-outline" data-timer-reset>Reset</button>
        </div>
      </article>

      <article class="tool-panel">
        <h2>Age &amp; Exam Countdown</h2>
        <p class="tool-note">Check exact age on an eligibility cutoff date and days remaining to your exam.</p>
        <form data-calc="age" class="tool-form">
          <label>Date of birth <input type="date" name="birthDate" value="2000-01-01"></label>
          <label>Exam / cutoff date <input type="date" name="targetDate" value="2027-06-15"></label>
          <output data-out="age" aria-live="polite"></output>
        </form>
      </article>
    </section>

    <section id="panel-share" role="tabpanel" aria-labelledby="tab-share" class="tool-panel" hidden>
      <h2>Study Concept Share Card</h2>
      <p class="tool-note">Generate a crisp, zero-tracking BioSins SVG card to share in WhatsApp, Telegram, or class study groups.</p>
      <div class="tool-share-grid">
        <form data-share-form class="tool-form">
          <label>Concept title <input type="text" name="title" maxlength="70" value="Fluid Mosaic Model"></label>
          <label>Key takeaway <textarea name="summary" rows="3" maxlength="200">Phospholipids form a fluid bilayer while proteins, cholesterol and carbohydrates create selective transport, buffering and recognition.</textarea></label>
          <label>Subject label <input type="text" name="kicker" maxlength="40" value="CELL BIOLOGY · BIOSINS"></label>
          <button type="button" class="button button-primary" data-share-download>Download SVG card</button>
        </form>
        <div class="tool-share-preview" data-share-preview aria-label="Share card preview"></div>
      </div>
    </section>
  </div>`;
}
