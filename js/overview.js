// Keep links to the former homepage tabs working in the full sample book.
(() => {
  function route() {
    if (['#rate','#tunnels','#revision','#options'].includes(location.hash))
      location.replace('/boq-samples/'+location.hash);
  }
  window.addEventListener('hashchange',route);
  route();
})();
