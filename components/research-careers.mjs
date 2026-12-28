import {readFileSync} from 'node:fs';
import {escape, icon} from './ui.mjs';

export const researchCareersPath = '/research-careers/';

const records = JSON.parse(readFileSync(new URL('../data/research-careers.json', import.meta.url), 'utf8'));
const groups = {
  HUB: 'National portals',
  BRIC: 'DBT and BRIC institutes',
  CSIR: 'CSIR laboratories',
  ICMR: 'ICMR institutes',
  ICAR: 'ICAR institutes',
  IISER: 'IISERs',
  DISC: 'Specialist institutes',
  MED: 'Medical institutes',
  IIT: 'IITs, NITs and engineering institutes',
  KA: 'Karnataka universities',
  UNI: 'Other universities',
  IND: 'Industry employers',
};
const roles = {
  jobs: 'JRF and project jobs',
  phd: 'PhD admissions',
  fellowships: 'Fellowships and tests',
  industry: 'Industry careers',
  network: 'Institute directories',
};
const featured = [
  'IMTECH', 'IISc', 'NCCS', 'NCBS', 'CCMB', 'CFTRI',
  'inStem', 'THSTI', 'IGIB', 'NIPGR', 'IISER Pune', 'ICMR',
];
const byKey = new Map(records.map(record => [record.key, record]));
const ordered = [
  ...featured.map(key => byKey.get(key)),
  ...records.filter(record => !featured.includes(record.key)),
];
const institutes = records.filter(record => !['HUB', 'IND'].includes(record.category)).length;
const destinations = new Set(records.flatMap(record => record.links.map(link => link.url))).size;
const heading = 'Biology research careers in India';
const description = 'Find JRF and project positions, PhD admissions, fellowships and life sciences careers from institutes across India.';

function careerCard(record) {
  const {key, name, location, focus, category, links} = record;
  const html = links.map(link => {
    const url = new URL(link.url);
    if (url.protocol !== 'https:') throw new Error('Expected an HTTPS research careers link');
    return `<a class="rc-link" data-role="${escape(link.role)}" href="${escape(url.href)}" target="_blank" rel="noopener noreferrer">${escape(link.label)} <span aria-hidden="true">↗</span><span class="sr-only"> at ${escape(key)} (opens in a new tab)</span></a>`;
  }).join('');
  return `<article class="rc-card" data-career-card data-group="${category}" data-karnataka="${location.includes('Karnataka')}">
    <p class="rc-network">${escape(groups[category])}</p>
    <h3>${escape(key)}</h3>
    ${name !== key ? `<p class="rc-institute">${escape(name)}</p>` : ''}
    <p class="rc-location">${escape(location)}</p>
    <p class="rc-field">${escape(focus)}</p>
    <div class="rc-card-links">${html}</div>
  </article>`;
}

export function researchCareersPage() {
  const groupOptions = Object.entries(groups).map(([key, label]) => `<option value="${key}">${escape(label)}</option>`).join('');
  const roleButtons = Object.entries(roles).map(([key, label]) => `<button type="button" data-career-role="${key}" aria-pressed="false">${escape(label)}</button>`).join('');
  return {
    path: researchCareersPath,
    title: heading,
    description,
    bodyClass: 'research-careers-page',
    styles: ['/css/research-careers.css'],
    scripts: ['/js/research-careers.js'],
    content: `<div class="container rc-page" data-research-careers>
      <section class="rc-hero" aria-labelledby="rc-title">
        <div class="rc-hero-art" aria-hidden="true">
          <img src="/assets/research-careers-lab.webp" alt="" width="1200" height="800" decoding="async" fetchpriority="high">
        </div>
        <div class="rc-hero-copy">
          <h1 id="rc-title">Biology research<br class="rc-title-break"> <em>careers in India</em></h1>
          <p>Go straight to institute pages for JRF and project jobs, PhD admissions, fellowships and research careers.</p>
          <dl class="rc-stats">
            <div><dt>Institutes &amp; universities</dt><dd>${institutes}</dd></div>
            <div><dt>Direct links</dt><dd>${destinations}</dd></div>
          </dl>
        </div>
      </section>
      <section class="rc-directory" aria-labelledby="rc-directory">
        <div class="rc-directory-heading">
          <h2 id="rc-directory">Find a research opportunity</h2>
          <p>Open the institute’s page to check eligibility and deadlines.</p>
        </div>
        <form class="rc-filter" role="search" aria-label="Filter research opportunities" hidden>
          <label class="rc-label" for="rc-query">Institute, subject or city</label>
          <div class="rc-search-box">${icon('search')}<input id="rc-query" name="q" type="search" placeholder="Try IMTECH, microbiology or Bengaluru" autocomplete="off"></div>
          <div class="rc-role-list" role="group" aria-label="Opportunity type">
            <button type="button" data-career-role="" aria-pressed="true">All opportunities</button>${roleButtons}
          </div>
          <div class="rc-filter-row">
            <label class="rc-group-label" for="rc-group"><span>Institute group</span><select id="rc-group" name="group"><option value="">All institutes</option>${groupOptions}</select></label>
            <label class="rc-checkbox"><input id="rc-karnataka" type="checkbox"> Karnataka only</label>
            <button class="rc-clear" type="reset">Clear filters</button>
          </div>
        </form>
        <div class="rc-results-line">
          <output id="rc-count" aria-live="polite" hidden></output>
        </div>
        <p id="rc-empty" class="rc-empty" hidden>No matching institutes. Try a shorter search or clear a filter.</p>
        <div class="rc-grid">${ordered.map(careerCard).join('')}</div>
        <div class="rc-more-row"><button type="button" class="rc-more" hidden>Show more results <span aria-hidden="true">↓</span></button></div>
      </section>
    </div>`,
  };
}
