// Pure spaced-repetition (simplified SM-2) and study streak helpers.

export const DAY_MS = 86400000;

export function dateKey(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function scheduleCard(card, grade, nowMs = Date.now()) {
  // grade: 'again' | 'good' | 'easy'
  if (!['again', 'good', 'easy'].includes(grade)) return { ...card };
  const prevReps = Number.isInteger(card?.reps) && card.reps >= 0 ? card.reps : 0;
  const prevInterval = Number.isFinite(card?.intervalDays) && card.intervalDays >= 0 ? card.intervalDays : 0;
  const prevEase = Number.isFinite(card?.ease) && card.ease >= 1.3 ? card.ease : 2.5;

  let reps = prevReps;
  let intervalDays = prevInterval;
  let ease = prevEase;

  if (grade === 'again') {
    reps = 0;
    intervalDays = 0;
    ease = Math.max(1.3, prevEase - 0.2);
  } else if (grade === 'good') {
    reps = prevReps + 1;
    intervalDays = reps === 1 ? 1 : reps === 2 ? 3 : Math.max(1, Math.round(prevInterval * prevEase));
  } else if (grade === 'easy') {
    reps = prevReps + 1;
    ease = Math.min(3.2, prevEase + 0.15);
    intervalDays = reps === 1 ? 4 : Math.max(4, Math.round(prevInterval * ease * 1.25));
  }

  return {
    ...card,
    reps,
    intervalDays,
    ease: Number(ease.toFixed(2)),
    dueAt: grade === 'again' ? nowMs + 60 * 1000 : nowMs + intervalDays * DAY_MS,
    lastReviewedAt: nowMs
  };
}

export function recordActivity(activityMap, now = new Date(), delta = 1) {
  const next = { ...(activityMap && typeof activityMap === 'object' ? activityMap : {}) };
  const key = dateKey(now);
  next[key] = Math.max(0, Number(next[key] || 0) + delta);
  return next;
}

export function computeStreak(activityMap, now = new Date()) {
  if (!activityMap || typeof activityMap !== 'object') return 0;
  let streak = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!activityMap[dateKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
  while (activityMap[dateKey(cursor)] > 0) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function sanitiseActivity(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [k, v] of Object.entries(raw)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) continue;
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) out[k] = Math.floor(n);
  }
  return out;
}

export function sanitiseDeck(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(c => c && typeof c.id === 'string' && typeof c.front === 'string' && typeof c.back === 'string')
    .slice(0, 500)
    .map(c => ({
      id: c.id.slice(0, 80),
      front: c.front.trim().slice(0, 300),
      back: c.back.trim().slice(0, 600),
      source: typeof c.source === 'string' ? c.source.slice(0, 180) : '',
      reps: Number.isInteger(c.reps) && c.reps >= 0 ? c.reps : 0,
      intervalDays: Number.isFinite(c.intervalDays) && c.intervalDays >= 0 ? c.intervalDays : 0,
      ease: Number.isFinite(c.ease) && c.ease >= 1.3 ? c.ease : 2.5,
      dueAt: Number.isFinite(c.dueAt) ? c.dueAt : 0,
      lastReviewedAt: Number.isFinite(c.lastReviewedAt) ? c.lastReviewedAt : 0
    }))
    .filter(c => c.front && c.back);
}

export const starterCards = [
  {
    id: 'starter-membrane-cholesterol',
    front: 'How does cholesterol affect plasma membrane fluidity at warm vs. cool temperatures?',
    back: 'It acts as a fluidity buffer: it restrains phospholipid movement at warmer temperatures and resists tight packing at cooler temperatures.',
    source: '/academics/undergraduate/cell-biology/cell-membrane/'
  },
  {
    id: 'starter-membrane-frap',
    front: 'In a FRAP experiment, what formula estimates the mobile fraction?',
    back: 'Mobile fraction = (Plateau fluorescence − Post-bleach fluorescence) / (Pre-bleach fluorescence − Post-bleach fluorescence).',
    source: '/academics/undergraduate/cell-biology/cell-membrane/'
  },
  {
    id: 'starter-dna-pol-i',
    front: 'Which E. coli DNA polymerase uniquely possesses 5′→3′ exonuclease activity?',
    back: 'DNA Polymerase I — used to remove RNA primers and perform nick translation on the lagging strand.',
    source: '/tools/#compare'
  },
  {
    id: 'starter-c4-enzyme',
    front: 'What is the primary CO₂-fixing enzyme in the mesophyll cells of C4 plants?',
    back: 'PEP carboxylase (fixes CO₂ to PEP forming oxaloacetate, avoiding RuBisCO oxygenase activity).',
    source: '/tools/#compare'
  },
  {
    id: 'starter-dic-microscopy',
    front: 'Why is DIC (Nomarski) microscopy often preferred over phase-contrast for thick unstained live cells?',
    back: 'DIC uses polarized light and Wollaston prisms to produce crisp pseudo-3D optical relief without phase-contrast halos.',
    source: '/tools/#compare'
  },
  {
    id: 'starter-ecology-autecology',
    front: 'How does autecology differ from synecology?',
    back: 'Autecology focuses on a single species and its environment; synecology studies communities and multi-species interactions.',
    source: '/exams/csir-net/life-sciences/ecology/'
  }
];
