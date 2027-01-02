// Reading progress bar (when not already provided) + copy-section anchor links on long study notes.
const article = document.querySelector('main#main :is(.note-content, .content-prose, .up-note-article, .ge-lesson, .dw-prose, .u09a1-reader, .u13-lesson, .bio-story-prose)');
if (article) {
  if (!document.querySelector('.reading-fixed-progress, .reading-progress-bar')) {
    const bar = document.createElement('div');
    bar.className = 'reading-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.append(bar);

    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
    }, { passive: true });
    updateProgress();
  }

  // Subtle one-click copy-link button for anchored headings (or parent <section id="...">).
  article.querySelectorAll('h2, h3').forEach(h => {
    const section = h.closest('section[id]');
    const anchorId = h.id || (section && section.querySelector('h2, h3') === h ? section.id : '');
    if (!anchorId || h.querySelector('.section-copy-link')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'section-copy-link';
    btn.textContent = '#';
    btn.title = 'Copy link to this section';
    btn.setAttribute('aria-label', 'Copy link to ' + (h.textContent || 'section').trim());
    btn.addEventListener('click', async () => {
      const url = `${location.origin}${location.pathname}#${anchorId}`;
      try { await navigator.clipboard.writeText(url); } catch {}
      const toast = document.querySelector('.toast');
      if (toast) {
        toast.textContent = 'Section link copied.';
        toast.hidden = false;
        setTimeout(() => { toast.hidden = true; }, 2200);
      }
    });
    h.append(btn);
  });
}
