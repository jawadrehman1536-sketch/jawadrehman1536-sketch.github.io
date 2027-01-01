(() => {
  const root = document.querySelector('[data-home-trace]');
  if (!root) return;
  const pins = root.querySelectorAll('.pin');
  const buttons = root.querySelectorAll('[data-item]');
  const items = root.querySelectorAll('article[data-n]');
  function show(id) {
    for (const item of items) item.hidden = item.dataset.n !== id;
    for (const pin of pins) {
      const active = pin.dataset.n === id;
      pin.classList.toggle('on', active);
      pin.setAttribute('aria-pressed', String(active));
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.item === id));
  }
  for (const button of buttons) button.addEventListener('click', () => show(button.dataset.item));
  for (const pin of pins) {
    pin.setAttribute('aria-controls', 'price-' + pin.dataset.n);
    pin.addEventListener('click', () => show(pin.dataset.n));
    pin.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        show(pin.dataset.n);
      }
    });
  }
  show('1');
  root.querySelector('.trace-options').hidden = false;
  root.querySelector('[data-zoom]').hidden = false;
})();
