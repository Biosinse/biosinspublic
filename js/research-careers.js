const directory = document.querySelector('[data-research-careers]');

if (directory) {
  const form = directory.querySelector('form');
  const search = form.querySelector('#rc-query');
  const group = form.querySelector('#rc-group');
  const karnataka = form.querySelector('#rc-karnataka');
  const roleButtons = [...form.querySelectorAll('[data-career-role]')];
  const count = directory.querySelector('#rc-count');
  const empty = directory.querySelector('#rc-empty');
  const more = directory.querySelector('.rc-more');
  const pageSize = 24;
  let limit = pageSize;
  let role = '';

  const searchKey = text => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  const cards = [...directory.querySelectorAll('[data-career-card]')].map(element => {
    const links = [...element.querySelectorAll('[data-role]')];
    const roles = new Set(links.map(link => link.dataset.role));
    const keywords = [element.textContent];
    if (roles.has('jobs')) keywords.push('JRF SRF junior research fellow research associate project associate project assistant scientist jobs recruitment');
    if (roles.has('phd')) keywords.push('PhD Ph D doctoral doctorate admissions');
    return {element, links, roles, search: searchKey(keywords.join(' '))};
  });

  function render(moveFocus = false) {
    const query = searchKey(search.value);
    const terms = query ? query.split(' ') : [];
    let matches = 0;
    let firstNewLink;

    for (const card of cards) {
      const matchesFilters =
        (!role || card.roles.has(role)) &&
        (!group.value || group.value === card.element.dataset.group) &&
        (!karnataka.checked || card.element.dataset.karnataka === 'true') &&
        terms.every(term => card.search.includes(term));

      if (matchesFilters) matches++;
      const show = matchesFilters && matches <= limit;
      const newlyVisible = card.element.hidden && show;
      card.element.hidden = !show;

      if (show) {
        for (const link of card.links) link.hidden = Boolean(role && link.dataset.role !== role);
        if (moveFocus && newlyVisible && !firstNewLink) firstNewLink = card.links.find(link => !link.hidden);
      }
    }

    const visible = Math.min(matches, limit);
    count.textContent = matches > visible
      ? `Showing ${visible} of ${matches} results`
      : `${matches} ${matches === 1 ? 'result' : 'results'}`;
    empty.hidden = matches > 0;
    more.hidden = matches <= limit;
    if (firstNewLink) firstNewLink.focus();
  }

  function updateFilters() {
    limit = pageSize;
    render();
  }

  function selectRole(value) {
    role = value;
    for (const button of roleButtons) button.setAttribute('aria-pressed', String(button.dataset.careerRole === role));
  }

  form.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', updateFilters);
  group.addEventListener('change', updateFilters);
  karnataka.addEventListener('change', updateFilters);
  for (const button of roleButtons) {
    button.addEventListener('click', () => {
      selectRole(button.dataset.careerRole);
      updateFilters();
    });
  }
  form.addEventListener('reset', event => {
    event.preventDefault();
    search.value = '';
    group.value = '';
    karnataka.checked = false;
    selectRole('');
    updateFilters();
    search.focus();
  });
  more.addEventListener('click', () => {
    limit += pageSize;
    render(true);
  });

  form.hidden = false;
  count.hidden = false;
  render();
}
