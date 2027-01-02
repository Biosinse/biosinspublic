// Pure, unit-tested scientific calculation helpers for /tools/.

export function calcMolarity({ massGrams, mw, volumeMl }) {
  const m = Number(massGrams), w = Number(mw), v = Number(volumeMl);
  if (!(m >= 0 && w > 0 && v > 0) || !Number.isFinite(m + w + v)) return null;
  const liters = v / 1000;
  const moles = m / w;
  return { moles, molarityM: moles / liters, molarityMm: (moles / liters) * 1000, molarityUm: (moles / liters) * 1e6 };
}

export function calcMassForMolarity({ molarityM, mw, volumeMl }) {
  const c = Number(molarityM), w = Number(mw), v = Number(volumeMl);
  if (!(c >= 0 && w > 0 && v > 0) || !Number.isFinite(c + w + v)) return null;
  const grams = c * w * (v / 1000);
  return { grams, milligrams: grams * 1000 };
}

export function calcDilution({ c1, c2, v2 }) {
  const a = Number(c1), b = Number(c2), v = Number(v2);
  if (!(a > 0 && b >= 0 && b <= a && v > 0) || !Number.isFinite(a + b + v)) return null;
  const v1 = (b * v) / a;
  return { v1, diluent: v - v1, factor: b > 0 ? a / b : Infinity };
}

export function calcHardyWeinberg({ aa, ab, bb }) {
  const nAA = Number(aa), nAB = Number(ab), nBB = Number(bb);
  if (![nAA, nAB, nBB].every(n => Number.isFinite(n) && n >= 0)) return null;
  const total = nAA + nAB + nBB;
  if (total <= 0) return null;
  const p = (2 * nAA + nAB) / (2 * total);
  const q = 1 - p;
  const expAA = p * p * total;
  const expAB = 2 * p * q * total;
  const expBB = q * q * total;
  let chiSquare = null;
  if (expAA > 0 && expAB > 0 && expBB > 0) {
    chiSquare =
      ((nAA - expAA) ** 2) / expAA +
      ((nAB - expAB) ** 2) / expAB +
      ((nBB - expBB) ** 2) / expBB;
  }
  return {
    total, p, q,
    expAA, expAB, expBB,
    chiSquare,
    // 1 df (df = 3 genotypes - 1 allele - 1 total), alpha = 0.05 => 3.841
    inEquilibrium: chiSquare !== null ? chiSquare < 3.841 : null
  };
}

export function analyzeSequence(raw, isRna = false) {
  const cleaned = String(raw || '').toUpperCase().replace(/[^ACGTU]/g, '');
  if (!cleaned.length) return null;
  const seq = isRna ? cleaned.replaceAll('T', 'U') : cleaned.replaceAll('U', 'T');
  const compMap = isRna
    ? { A: 'U', U: 'A', G: 'C', C: 'G' }
    : { A: 'T', T: 'A', G: 'C', C: 'G' };
  const complement = [...seq].map(b => compMap[b] || 'N').join('');
  const reverseComplement = [...complement].reverse().join('');
  const counts = { A: 0, C: 0, G: 0, T: 0, U: 0 };
  for (const b of seq) counts[b]++;
  const gc = ((counts.G + counts.C) / seq.length) * 100;
  // Wallace rule for short oligos (<=14 nt); standard salt-adjusted approximation for longer primers.
  const at = counts.A + (isRna ? counts.U : counts.T);
  const gcCount = counts.G + counts.C;
  const tmC = seq.length <= 14
    ? 2 * at + 4 * gcCount
    : 64.9 + (41 * (gcCount - 16.4)) / seq.length;
  const ssMw = isRna ? seq.length * 320.5 + 159 : seq.length * 303.7 + 79;
  const dsMw = isRna ? seq.length * 641 : seq.length * 607.4 + 157.9;
  return { seq, length: seq.length, counts, gc, reverseComplement, tmC, ssMw, dsMw, isRna };
}

export function calcBeerLambert({ absorbance, epsilon, pathCm, concentrationM }) {
  const filled = [absorbance, epsilon, pathCm, concentrationM].map(v => v === '' || v == null ? null : Number(v));
  const missing = filled.filter(v => v === null).length;
  if (missing !== 1) return { error: 'Enter any three values to calculate the fourth.' };
  const [A, e, l, c] = filled;
  if (filled.some(v => v !== null && (!Number.isFinite(v) || v < 0))) return { error: 'Values must be non-negative numbers.' };
  if (A === null) return { solved: 'absorbance', value: e * l * c, unit: 'AU' };
  if (e === null) return l * c === 0 ? { error: 'Path length and concentration must be > 0.' } : { solved: 'epsilon', value: A / (l * c), unit: 'M⁻¹ cm⁻¹' };
  if (l === null) return e * c === 0 ? { error: 'Extinction coefficient and concentration must be > 0.' } : { solved: 'pathCm', value: A / (e * c), unit: 'cm' };
  return e * l === 0 ? { error: 'Extinction coefficient and path length must be > 0.' } : { solved: 'concentrationM', value: A / (e * l), unit: 'M' };
}

export function calcAgeAndCountdown({ birthDate, targetDate }, now = new Date()) {
  const parse = s => {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    const [y, m, d] = s.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
  };
  const birth = parse(birthDate);
  const target = parse(targetDate) || new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  let age = null;
  if (birth && target >= birth) {
    let years = target.getUTCFullYear() - birth.getUTCFullYear();
    let months = target.getUTCMonth() - birth.getUTCMonth();
    let days = target.getUTCDate() - birth.getUTCDate();
    if (days < 0) {
      months--;
      const prevMonthDays = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), 0)).getUTCDate();
      days += prevMonthDays;
    }
    if (months < 0) { years--; months += 12; }
    age = { years, months, days };
  }
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const daysUntil = parse(targetDate) ? Math.round((target.getTime() - todayUtc) / 86400000) : null;
  return { age, daysUntil };
}

export const comparisonTopics = [
  {
    id: 'mitosis-vs-meiosis',
    title: 'Mitosis vs. Meiosis',
    columns: ['Feature', 'Mitosis', 'Meiosis'],
    rows: [
      ['Divisions', '1 nuclear division', '2 sequential divisions (I & II)'],
      ['Daughter cells', '2 genetically identical diploid cells', '4 genetically distinct haploid cells'],
      ['Crossing over', 'Absent (except rare mitotic recombination)', 'Present in Prophase I (pachytene)'],
      ['Homologous pairing', 'No synapsis', 'Synapsis forms bivalents/tetrads'],
      ['Primary role', 'Growth, repair, asexual reproduction', 'Gamete/spore formation & variation']
    ]
  },
  {
    id: 'c3-c4-cam',
    title: 'C3 vs. C4 vs. CAM Photosynthesis',
    columns: ['Feature', 'C3 Plants', 'C4 Plants', 'CAM Plants'],
    rows: [
      ['Primary CO₂ acceptor', 'RuBP (5C)', 'PEP (3C)', 'PEP (3C)'],
      ['Primary enzyme', 'RuBisCO', 'PEP carboxylase (mesophyll)', 'PEP carboxylase (night)'],
      ['First stable product', '3-PGA (3C)', 'OAA (4C)', 'OAA / Malate (4C)'],
      ['Separation of steps', 'None (single cell)', 'Spatial (Kranz anatomy)', 'Temporal (night vs. day)'],
      ['Photorespiration', 'High in heat/drought', 'Very low / negligible', 'Very low'],
      ['Examples', 'Rice, wheat, soybean', 'Maize, sugarcane, sorghum', 'Pineapple, Agave, Opuntia']
    ]
  },
  {
    id: 'dna-polymerases',
    title: 'E. coli DNA Polymerases I, II & III',
    columns: ['Property', 'DNA Pol I', 'DNA Pol II', 'DNA Pol III'],
    rows: [
      ['5′→3′ polymerase', 'Yes', 'Yes', 'Yes (primary replicase)'],
      ['3′→5′ exonuclease (proofreading)', 'Yes', 'Yes', 'Yes'],
      ['5′→3′ exonuclease', 'Yes (primer removal)', 'No', 'No'],
      ['Processivity', 'Low (~15–20 nt)', 'Moderate', 'Very high (>500,000 nt)'],
      ['Primary function', 'RNA primer removal & nick translation', 'DNA repair (SOS bypass)', 'Leading & lagging strand synthesis']
    ]
  },
  {
    id: 'microscopy-contrast',
    title: 'Bright-field vs. Dark-field vs. Phase-contrast vs. DIC',
    columns: ['Feature', 'Bright-field', 'Dark-field', 'Phase-contrast', 'DIC (Nomarski)'],
    rows: [
      ['Background', 'Bright', 'Dark', 'Gray', 'Neutral gray / shadowed'],
      ['Best for', 'Stained fixed specimens', 'Thin motile microbes, spirochetes', 'Live unstained thin cells', 'Live thick unstained cells'],
      ['Image appearance', 'Absorption contrast', 'Scattered light bright edges', 'Halos around phase boundaries', 'Pseudo-3D relief, no halos'],
      ['Special optics', 'Standard condenser', 'Opaque central disk stop', 'Phase ring + annular diaphragm', 'Polarizers + Wollaston prisms']
    ]
  }
];
