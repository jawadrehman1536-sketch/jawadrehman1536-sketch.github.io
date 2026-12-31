// Only select an existing quotation option. Chat and delivery use their own handlers.
(() => {
  const key = new URLSearchParams(location.search).get('service');
  if (!key) return;
  const select = document.querySelector('#quote select[name="service"]');
  if (!select) return;
  const option = Array.from(select.options).find(item => item.dataset.service === key);
  if (option) {
    option.defaultSelected = true;
    option.selected = true;
  }
})();

// Keep the native select and submitted value, while allowing its label to wrap.
(() => {
  const select = document.querySelector('#quote select[name="service"]');
  if (!select) return;
  const wrap = document.createElement('span'), text = document.createElement('span');
  wrap.className = 'quote-choice';
  text.setAttribute('aria-hidden','true');
  select.before(wrap);
  wrap.append(text,select);
  const update = () => { text.textContent = select.selectedOptions[0].textContent; };
  select.addEventListener('change', update);
  select.form.addEventListener('reset', () => requestAnimationFrame(update));
  window.addEventListener('pageshow',update);
  update();
})();
