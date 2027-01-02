import { pageIntro } from './ui.mjs';

export const reviewPath = '/saved/review/';

export function reviewStudioPage() {
  return `<div class="container review-studio">
    ${pageIntro({
      eyebrow: 'My Preparation · Active Recall',
      title: 'Daily review &amp; <em>study streak.</em>',
      description: 'Light spaced-repetition flashcards stored strictly in your browser. Zero accounts, zero tracking, zero ads.',
      crumbs: [['My Preparation', '/saved/'], ['Daily review']]
    })}
    <section class="review-stats" aria-label="Review progress">
      <div><strong data-rev-due>0</strong><span>Due now</span></div>
      <div><strong data-rev-today>0</strong><span>Reviewed today</span></div>
      <div><strong data-rev-streak>0</strong><span>Day streak</span></div>
      <div><strong data-rev-total>0</strong><span>Total cards</span></div>
    </section>

    <section class="review-heatmap-wrap" aria-label="Recent 14 days activity">
      <h2>Last 14 days</h2>
      <div class="review-heatmap" data-rev-heatmap></div>
    </section>

    <section class="review-card-area" data-rev-stage>
      <div class="review-card" data-rev-card tabindex="0" role="button" aria-label="Flip flashcard">
        <p class="eyebrow" data-rev-side>Question</p>
        <p class="review-card-text" data-rev-text>Loading your review queue…</p>
        <p class="review-card-hint" data-rev-hint>Press Space or click to reveal answer</p>
      </div>
      <div class="review-controls" data-rev-controls hidden>
        <button type="button" class="rev-btn rev-again" data-rev-grade="again">Again <span>1</span></button>
        <button type="button" class="rev-btn rev-good" data-rev-grade="good">Good <span>2</span></button>
        <button type="button" class="rev-btn rev-easy" data-rev-grade="easy">Easy <span>3</span></button>
      </div>
      <p class="review-source" data-rev-source></p>
    </section>

    <section class="review-add">
      <h2>Add a custom flashcard</h2>
      <form data-rev-form>
        <label>Question / prompt <textarea name="front" rows="2" maxlength="300" required placeholder="e.g. What is the function of cardiolipin in mitochondria?"></textarea></label>
        <label>Answer / key takeaway <textarea name="back" rows="3" maxlength="600" required placeholder="e.g. Stabilizes inner mitochondrial membrane complexes and maintains proton impermeability."></textarea></label>
        <div class="review-form-actions">
          <button type="submit" class="button button-primary">Add card</button>
          <button type="button" class="button button-outline" data-rev-reset>Reset starter deck</button>
        </div>
      </form>
      <p role="status" aria-live="polite" data-rev-status></p>
    </section>
  </div>`;
}
