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
