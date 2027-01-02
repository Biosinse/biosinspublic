import { dateKey, scheduleCard, recordActivity, computeStreak, sanitiseDeck, sanitiseActivity, starterCards } from './review-model.mjs';

const KEY_DECK = 'biosins.srs.deck.v1';
const KEY_ACTIVITY = 'biosins.srs.activity.v1';

const loadJson = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? fallback; } catch { return fallback; } };
let storageWarned = false;
const saveJson = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); }
  catch {
    const el = document.querySelector('[data-rev-status]');
    if (!storageWarned && el) {
      storageWarned = true;
      el.textContent = 'Browser storage is unavailable or full — reviews will only last for this session.';
    }
  }
};

let deck = sanitiseDeck(loadJson(KEY_DECK, null));
if (!deck.length) {
  deck = sanitiseDeck(starterCards.map(c => ({ ...c, reps: 0, intervalDays: 0, ease: 2.5, dueAt: 0, lastReviewedAt: 0 })));
  saveJson(KEY_DECK, deck);
}
let activity = sanitiseActivity(loadJson(KEY_ACTIVITY, {}));

const dueEl = document.querySelector('[data-rev-due]');
const todayEl = document.querySelector('[data-rev-today]');
const streakEl = document.querySelector('[data-rev-streak]');
const totalEl = document.querySelector('[data-rev-total]');
const heatEl = document.querySelector('[data-rev-heatmap]');
const cardEl = document.querySelector('[data-rev-card]');
const sideEl = document.querySelector('[data-rev-side]');
const textEl = document.querySelector('[data-rev-text]');
const hintEl = document.querySelector('[data-rev-hint]');
const controlsEl = document.querySelector('[data-rev-controls]');
const sourceEl = document.querySelector('[data-rev-source]');
const statusEl = document.querySelector('[data-rev-status]');

if (cardEl) {
  let current = null;
  let showingAnswer = false;

  const dueQueue = () => {
    const now = Date.now();
    return deck.filter(c => c.dueAt <= now).sort((a, b) => a.dueAt - b.dueAt);
  };

  const renderHeatmap = () => {
    if (!heatEl) return;
    heatEl.replaceChildren();
    const today = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = dateKey(d);
      const count = Number(activity[key] || 0);
      const cell = document.createElement('span');
      cell.className = 'rev-day ' + (count === 0 ? 'lvl-0' : count < 4 ? 'lvl-1' : count < 10 ? 'lvl-2' : 'lvl-3');
      cell.title = `${key}: ${count} review${count === 1 ? '' : 's'}`;
      cell.setAttribute('aria-label', cell.title);
      heatEl.append(cell);
    }
  };

  const renderStats = () => {
    if (dueEl) dueEl.textContent = String(dueQueue().length);
    if (todayEl) todayEl.textContent = String(Number(activity[dateKey()] || 0));
    if (streakEl) streakEl.textContent = String(computeStreak(activity));
    if (totalEl) totalEl.textContent = String(deck.length);
    renderHeatmap();
  };

  const showCurrent = () => {
    const q = dueQueue();
    current = q[0] || null;
    showingAnswer = false;
    controlsEl.hidden = true;
    sourceEl.replaceChildren();
    if (!current) {
      sideEl.textContent = 'All caught up';
      textEl.textContent = 'You finished every card due right now. Add a custom card below or revisit a lesson.';
      hintEl.textContent = 'New reviews return automatically based on your spacing schedule.';
      cardEl.classList.remove('is-flipped');
      return;
    }
    sideEl.textContent = 'Question';
    textEl.textContent = current.front;
    hintEl.textContent = 'Press Space or click to reveal answer';
    cardEl.classList.remove('is-flipped');
    if (current.source && /^\/[a-z0-9/_#.-]*$/i.test(current.source)) {
      const a = document.createElement('a');
      a.href = current.source;
      a.textContent = 'Open related BioSins note →';
      sourceEl.append(a);
    }
  };

  const flip = () => {
    if (!current) return;
    showingAnswer = !showingAnswer;
    sideEl.textContent = showingAnswer ? 'Answer' : 'Question';
    textEl.textContent = showingAnswer ? current.back : current.front;
    hintEl.textContent = showingAnswer ? 'Rate recall: 1 Again · 2 Good · 3 Easy' : 'Press Space or click to reveal answer';
    controlsEl.hidden = !showingAnswer;
    cardEl.classList.toggle('is-flipped', showingAnswer);
  };

  const grade = kind => {
    if (!current || !showingAnswer) return;
    const updated = scheduleCard(current, kind);
    deck = deck.map(c => c.id === updated.id ? updated : c);
    activity = recordActivity(activity);
    saveJson(KEY_DECK, deck);
    saveJson(KEY_ACTIVITY, activity);
    renderStats();
    showCurrent();
  };

  cardEl.addEventListener('click', flip);
  cardEl.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
  });
  document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(document.activeElement?.tagName)) return;
    if (e.key === ' ' && current && !showingAnswer) { e.preventDefault(); flip(); }
    if (showingAnswer && e.key === '1') grade('again');
    if (showingAnswer && e.key === '2') grade('good');
    if (showingAnswer && e.key === '3') grade('easy');
  });
  window.addEventListener('storage', e => {
    if (e.key === KEY_DECK || e.key === null) {
      const next = sanitiseDeck(loadJson(KEY_DECK, null));
      if (next.length) deck = next;
    }
    if (e.key === KEY_ACTIVITY || e.key === null) {
      activity = sanitiseActivity(loadJson(KEY_ACTIVITY, {}));
    }
    if (e.key === KEY_DECK || e.key === KEY_ACTIVITY || e.key === null) {
      renderStats();
      showCurrent();
    }
  });
  document.querySelectorAll('[data-rev-grade]').forEach(btn => btn.addEventListener('click', () => grade(btn.dataset.revGrade)));

  document.querySelector('[data-rev-form]')?.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const front = form.elements.front.value.trim();
    const back = form.elements.back.value.trim();
    if (!front || !back) return;
    const id = 'custom-' + Date.now();
    deck.unshift({ id, front: front.slice(0, 300), back: back.slice(0, 600), source: '', reps: 0, intervalDays: 0, ease: 2.5, dueAt: 0, lastReviewedAt: 0 });
    saveJson(KEY_DECK, deck);
    form.reset();
    if (statusEl) statusEl.textContent = 'Card added to your local review deck.';
    renderStats();
    showCurrent();
  });

  document.querySelector('[data-rev-reset]')?.addEventListener('click', () => {
    if (!confirm('Reset the review deck to the starter BioSins cards on this device?')) return;
    deck = sanitiseDeck(starterCards.map(c => ({ ...c, reps: 0, intervalDays: 0, ease: 2.5, dueAt: 0, lastReviewedAt: 0 })));
    saveJson(KEY_DECK, deck);
    if (statusEl) statusEl.textContent = 'Starter deck restored.';
    renderStats();
    showCurrent();
  });

  renderStats();
  showCurrent();
}
