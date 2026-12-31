// Only rasterized excerpts are served. Keep the responsive table as the accessible source.
(() => {
  const panels = [...document.querySelectorAll('main .xl-panel')];
  const labels = ['Bill 4-E · Slope protection','NSI-1 · Shotcrete','Bill 4-E-1 · Common soil',
    'Tunnel cost summary','Earlier estimate · Bills 1 to 7','Options 1 to 5',
    'C-factor · Material weightings','Grand summary · N-50','Revised PC-I summary'];
  const modal = document.createElement('dialog');
  modal.className = 'original-view';
  modal.setAttribute('aria-labelledby','original-title');
  modal.innerHTML = `<div class="original-bar"><strong id="original-title"></strong>
    <button type="button" aria-label="Zoom out">−</button><button type="button">Fit width</button>
    <button type="button" aria-label="Zoom in">+</button><button type="button" autofocus>Close</button></div>
    <div class="paper" tabindex="0" role="region" aria-label="Original sheet preview"><img draggable="false" alt=""></div>`;
  document.body.append(modal);
  const paper = modal.querySelector('.paper'), image = paper.querySelector('img');
  const [minus, fit, plus, close] = modal.querySelectorAll('button');
  let scale = 1;
  function zoom(value) {
    const ratio = value / scale;
    scale = value;
    const left = (paper.scrollLeft + paper.clientWidth/2) * ratio - paper.clientWidth/2;
    const top = (paper.scrollTop + paper.clientHeight/2) * ratio - paper.clientHeight/2;
    image.style.width = (scale * 100) + '%';
    minus.disabled = scale <= 1;
    plus.disabled = scale >= 4;
    paper.scrollTo(left,top);
  }
  minus.onclick = () => zoom(scale - .5);
  plus.onclick = () => zoom(scale + .5);
  fit.onclick = () => zoom(1);
  close.onclick = () => modal.close();
  paper.oncontextmenu = e => e.preventDefault();
  panels.forEach((panel,i) => {
    const grid = panel.querySelector('.xl-grid');
    const headings = [...grid.querySelectorAll('thead th')].map(th => th.textContent);
    for (const cell of grid.querySelectorAll('td')) cell.dataset.column = headings[cell.cellIndex];
    grid.classList.add('labelled');
    if (!modal.showModal) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'preview-btn';
    button.setAttribute('aria-haspopup','dialog');
    const thumb = new Image();
    thumb.draggable = false;
    thumb.loading = 'lazy';
    thumb.alt = '';
    thumb.src = '/boq-samples/preview-' + (i+1) + '.webp';
    button.append(thumb,'Original preview');
    button.oncontextmenu = e => e.preventDefault();
    button.onclick = () => {
      modal.querySelector('strong').textContent = labels[i];
      image.alt = labels[i] + ' — original worksheet excerpt';
      image.src = thumb.src;
      modal.showModal();
      zoom(1);
      paper.scrollTo(0,0);
    };
    panel.querySelector('.sheet-tools').prepend(button);
  });
})();
