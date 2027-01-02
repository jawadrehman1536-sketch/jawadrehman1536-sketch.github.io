(() => {
  const root = document.querySelector('[data-filter=".sheets figure"]');
  if (!root) return;
  const list = root.querySelector('.sheets');
  const count = root.querySelector('.count');
  const search = root.querySelector('input[type=search]');
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'btn dark draw-more';
  list.after(more);
  let limit = 12;
  function display() {
    const cards = Array.from(list.children);
    const matches = cards.filter(el => !el.hidden);
    matches.forEach((el,i) => el.classList.toggle('draw-later',i>=limit));
    const shown = Math.min(limit,matches.length);
    count.textContent = 'Showing '+shown+' of '+matches.length+' drawings';
    more.hidden = shown===matches.length;
    more.textContent = 'Load more drawings ('+(matches.length-shown)+' left)';
  }
  function reset() { limit=12; display(); }
  more.onclick = () => {
    const next = list.querySelector('figure.draw-later:not([hidden]) button');
    limit+=12;
    display();
    next?.focus({preventScroll:true});
  };
  search.addEventListener('input',reset);
  root.querySelectorAll('[data-value]').forEach(btn=>btn.addEventListener('click',reset));
  display();
})();
