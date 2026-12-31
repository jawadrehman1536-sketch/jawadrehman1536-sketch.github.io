// Reuse the existing tabs and full-screen viewer, including links to individual sheets.
(() => {
  const book = document.querySelector('main .xl');
  if (!book) return;
  const tabs = Array.from(book.querySelectorAll('[data-tab]'));
  const panels = Array.from(book.querySelectorAll('[data-panel]'));
  if (tabs.length > 1) {
  const label = document.createElement('label');
  label.className = 'sheet-choice';
  label.textContent = 'Choose a sample sheet';
  const select = document.createElement('select');
  label.append(select);
  tabs.forEach((tab, i) => {
    select.add(new Option((i + 1) + '. ' + tab.textContent, String(i)));
    tab.addEventListener('click', () => {
      select.value = String(i);
      if (panels[i].id) history.replaceState(history.state, '', '#' + panels[i].id);
    });
  });
  const sync = () => {
    select.selectedIndex = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
  };
  select.addEventListener('change', () => tabs[select.selectedIndex].click());
  book.querySelector('.xl-tabs').before(label);
  window.addEventListener('hashchange', sync);
  window.addEventListener('pageshow', sync);
  sync();
  }
  const observer = new ResizeObserver(entries => {
    for (const {target} of entries) {
      const tip = target.closest('.xl-body').querySelector('.swipe');
      tip.hidden = target.scrollWidth <= target.clientWidth + 1;
    }
  });
  for (const grid of book.querySelectorAll('.xl-body .xl-grid')) {
    const body = grid.parentElement;
    const tools = document.createElement('div');
    tools.className = 'sheet-tools';
    const tip = body.querySelector('.swipe') || document.createElement('p');
    tip.className = 'swipe';
    tip.textContent = 'Scroll sideways to see all columns.';
    const button = body.querySelector('.sheet-open');
    if (button) tools.append(button);
    tools.append(tip);
    grid.before(tools);
    observer.observe(grid);
  }
})();
