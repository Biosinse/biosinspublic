const main = document.querySelector('main#main');
const book = main?.querySelector('.u09-textbook,.u13-lesson,.note-content,.up-note-article,.ge-lesson,.gate-xl[data-gate-xl="section"]');
if (book && !main.querySelector('.preparation-banner')) {
  const outlineSelector = 'nav:is([aria-label="Chapter contents"],[aria-label="In this lesson"],[aria-label="On this page"])';
  let nav = [...book.children].find(el => el.matches(outlineSelector));
  if (!nav && !main.querySelector(outlineSelector)) {
    const headings = [...book.querySelectorAll('h2')].filter(el => !el.closest('nav,aside,figcaption'));
    if (headings.length >= 3) {
      nav = document.createElement('nav');
      nav.setAttribute('aria-label','On this page');
      const label = document.createElement('h2');
      label.textContent = 'On this page';
      const list = document.createElement('ol');
      for (const [index, heading] of headings.entries()) {
        const value = heading.textContent.trim();
        if (!value) continue;
        if (!heading.id) {
          let id = 'reading-topic-' + (index+1);
          while (document.getElementById(id)) id += '-section';
          heading.id = id;
        }
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.setAttribute('href','#'+encodeURIComponent(heading.id));
        link.textContent = value;
        item.append(link);
        list.append(item);
      }
      nav.append(label,list);
      book.prepend(nav);
    }
  }
  if (nav && nav.querySelectorAll('a[href^="#"]').length >= 3) {
    book.classList.add('reading-outline-layout');
    nav.classList.add('reading-outline');
    nav.style.setProperty('--outline-rows',String(book.children.length-1));
  }
}
