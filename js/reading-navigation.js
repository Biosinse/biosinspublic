const root = document.documentElement;
const main = document.querySelector('main#main');
if (main) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'reading-back-top';
  button.setAttribute('aria-label', 'Back to top');
  button.title = 'Back to top';
  button.textContent = '↑';
  button.hidden = true;
  document.body.append(button);

  // The editorial reader keeps its own article-relative measurement.
  main.querySelector('[data-story-progress]')?.classList.add('reading-fixed-progress');
  // The study workspace owns progress on lesson and revision readers.
  let progress = main.querySelector('.workspace-reader progress');
  if (!progress && main.querySelector('.u09-textbook,.u13-lesson,.ka-editorial,.explore-article,.bio-article')) {
    progress = document.createElement('progress');
    progress.max = 100;
    progress.setAttribute('aria-label', 'Reading progress');
    main.prepend(progress);
  }
  if (progress) {
    progress.classList.add('reading-fixed-progress');
    document.body.append(progress);
  }

  const moving = matchMedia('(prefers-reduced-motion: reduce)');
  button.addEventListener('click', () => {
    const heading = main.querySelector('h1') || main;
    if (!heading.hasAttribute('tabindex')) {
      heading.setAttribute('tabindex', '-1');
      heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), {once:true});
    }
    heading.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:moving.matches || root.dataset.readingMotion === 'true' ? 'instant' : 'smooth'});
  });

  let frame = null;
  function measure() {
    frame = null;
    const y = Math.max(0, window.scrollY);
    const distance = Math.max(0, root.scrollHeight - window.innerHeight);
    button.hidden = distance <= window.innerHeight * .25 || y < Math.min(560, window.innerHeight * .75);
    if (progress) {
      progress.hidden = distance === 0;
      progress.value = distance ? Math.min(100, Math.round(y / distance * 100)) : 0;
    }
  }
  function requestMeasure() {
    if (frame === null) frame = requestAnimationFrame(measure);
  }
  addEventListener('scroll',requestMeasure,{passive:true});
  addEventListener('resize',requestMeasure);
  addEventListener('pageshow',requestMeasure);
  if ('ResizeObserver' in window) new ResizeObserver(requestMeasure).observe(document.body);
  measure();
}
