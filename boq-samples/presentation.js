// Only watermarked excerpts are public. The original workbooks stay offline.
(() => {
  const group = document.currentScript.dataset.book || 'samples';
  const article = group.startsWith('article-');
  const embedded = document.currentScript.hasAttribute('data-embedded');
  const other = group === 'project-extra';
  const panels = embedded ? [...document.querySelectorAll(other ? '#other-samples .usa-entry' : '#usa-samples .usa-entry')] : article ? [document.querySelector('main .tbl')] : [...document.querySelectorAll('main .xl-panel')];
  const ids = ['slope-boq','rate','slope-working','tunnels','revision','options','c-factor','reaches','pc1'];
  const catalog = [
    ['Mashkhel–Panjgur · Section IV', 'Priced BOQ · Bill 4-E · 29 Oct 2024'],
    ['Muzaffarabad–Chakothi · S-3', 'Shotcrete rate analysis · NSI-1 · 2 Oct 2024'],
    ['Mashkhel–Panjgur · Section IV', 'Common soil measurement · Bill 4-E-1 · 29 Oct 2024'],
    ['Khwazakhela–Besham Expressway', 'Tunnel cost per metre · 7 Mar 2024'],
    ['Kashmir Highway · River Jhelum', 'Estimate comparison · Bills 1 to 7',
      'This preview shows the earlier estimate. The comparison table includes the revised estimate and the change in PKR.'],
    ['Nijaat Square · Kabul', 'Rough estimate · Five options · Jul 2024',
      'The original sheet labels the Afghan afghani “AFR”. The table uses its standard currency code, AFN. The amounts are unchanged.'],
    ['Pinjra Bridge · N-65', 'Material weightings · C-factor · 25 Oct 2023'],
    ['Danasar · N-50', 'Site-wise estimate · Jun 2024'],
    ['Kohala–Muzaffarabad · S-2', 'Revised PC-I summary · 13 Mar 2025']
  ];
  const isProject = group.startsWith('project-');
  const worked = group === 'worked';
  const source = group.replace(/^project-/,'');
  const keys = panels.map(panel => ids.indexOf(article ? group.slice(8) : panel.id));
  if (!isProject && !worked && keys.includes(-1)) return;
  const sheets = panels.map((panel,i) => {
    if (worked) return ['Illustrative workbook',panel.getAttribute('aria-label'),'Worked example with invented quantities and prices.'];
    if (!isProject) return catalog[keys[i]];
    const tab = panel.getAttribute('aria-label');
    if (source === 'danasar-n50' && i === 1)
      return ['Ground anchor walls',tab,'The workbook tab names RD 377+840. Its original heading refers to Pinjra Bridge (N-65), so the project attribution is unconfirmed.'];
    const title = embedded ? 'USA takeoff samples' : document.querySelector('main h1').textContent.trim();
    if (source === 'us-samples' || other) {
      const trade = panel.querySelector('.us-label').textContent.split('/').pop().trim();
      const type = source==='us-samples' && i>=32 ? trade+' markup' : /drawing|schedule/i.test(trade) ? trade : 'Takeoff sheet';
      return [other ? 'Civil, landscape and steel' : title, tab+' · '+type, ''];
    }
    return [title,tab+' · Worksheet excerpt',source==='nijaat-square-kabul' && i===0 ? catalog[5][2] : ''];
  });
  const modal = document.createElement('dialog');
  modal.className = 'original-view';
  modal.setAttribute('aria-labelledby','original-title');
  modal.innerHTML = `<div class="original-bar">
    <div class="identity" aria-live="polite"><strong id="original-title"></strong><span></span></div>
    <div class="steps"><button type="button">Previous</button><span></span><button type="button">Next</button></div>
    <div class="lens"><button type="button" aria-label="Zoom out">−</button><output></output><button type="button" aria-label="Zoom in">+</button>
    <button type="button">Fit page</button><button type="button">Fit width</button></div>
    <button type="button" class="dismiss" autofocus>Close</button></div>
    <p class="source-note" hidden></p>
    <div class="paper" tabindex="0" role="region" aria-label="Original worksheet preview"><img draggable="false" alt=""><span role="status"></span></div>
    <div class="view-foot">For portfolio review only. Thank you for respecting project confidentiality.</div>`;
  if (embedded) {
    modal.querySelector('strong').id = other ? 'extra-preview-title' : 'usa-preview-title';
    modal.setAttribute('aria-labelledby', modal.querySelector('strong').id);
  }
  if (!embedded && group !== 'samples') modal.querySelector('.steps').className='preview-steps';
  document.body.append(modal);
  const get = s => modal.querySelector(s);
  const paper = get('.paper'), image = get('img'), status = get('[role=status]');
  const [prev,next,minus,plus,page,width,close] = modal.querySelectorAll('button');
  if (sheets.length===1) get('.preview-steps, .steps').hidden = true;
  const points = new Map();
  const previews = [];
  let current = 0, mode = 'width', lastTap, start, movement;
  // Keep the bordered summary and equal side margins in both Kashmir Highway layouts.
  function summaryWidth(i) {
    if (source === 'nijaat-square-kabul' && i === 0) return 1566;
    if (source === 'kashmir-highway' && i === 1) return 1271;
    if (!isProject && !worked && keys[i] === 4) return 1250;
    return 0;
  }
  function summaryHeight(i) {
    if (source === 'nha-office-murree' && i === 0) return 1519;
    if (source === 'lower-topa-rest-area' && i === 2) return 1517;
    return 0;
  }
  // The office BQ has a wider bordered section at the bottom. Cover only
  // the isolated notes in the right margin, relative to the sheet size.
  const officeSheet = i => source === 'nha-residential-complex' && i === 2;
  if (source === 'nha-residential-complex') {
    const sheet = document.createElement('div');
    Object.assign(sheet.style, {position:'relative', margin:'auto', flex:'none'});
    image.before(sheet);
    sheet.append(image);
    image.style.display='block';
    const mask = document.createElement('span');
    mask.setAttribute('aria-hidden','true');
    Object.assign(mask.style, {position:'absolute', top:'31%', bottom:'53%', left:'79%', right:'0', background:'white', pointerEvents:'none'});
    sheet.append(mask);
    mask.hidden=true;
    const updateMask = () => { mask.hidden = !officeSheet(current); };
    image.addEventListener('load',updateMask);
  }
  function fitWidth() { return paper.clientWidth; }
  function fitPage() { return Math.min(fitWidth(), (paper.offsetHeight-1) * (summaryWidth(current) || image.naturalWidth) / (summaryHeight(current) || image.naturalHeight)); }
  function zoom(value, from, to = from) {
    if (!image.naturalWidth || !modal.open) return;
    const old = image.getBoundingClientRect();
    const x = from && (from.x-old.left)/old.width, y = from && (from.y-old.top)/old.height;
    const w = Math.max(fitPage(), Math.min(value,fitWidth()*4));
    image.style.width = Math.floor(w)+'px';
    const rect = image.getBoundingClientRect();
    if (from) {
      paper.scrollLeft += rect.left + x*rect.width - to.x;
      paper.scrollTop += rect.top + y*rect.height - to.y;
    } else paper.scrollTo(0,0);
    get('output').value = Math.round(w/fitWidth()*100)+'%';
    minus.disabled = w <= fitPage()+1;
    plus.disabled = w >= fitWidth()*4-1;
    width.setAttribute('aria-pressed',String(mode==='width'));
    page.setAttribute('aria-pressed',String(mode==='page'));
  }
  function fit(kind) {
    mode = kind;
    if (image.naturalWidth) zoom(kind === 'page' ? fitPage() : fitWidth());
  }
  function changeZoom(w, origin = {x:innerWidth/2,y:innerHeight/2}, target = origin) {
    mode='manual';
    zoom(w,origin,target);
  }
  const sampleTools = document.querySelector('script[src*="/boq-samples/catalog.js"],script[src*="/boq-samples/gallery.js"]');
  function nearby(i, step) {
    do { i+=step; } while (panels[i]?.closest('.catalog-skip'));
    return i;
  }
  if (sampleTools) {
    const tools = document.createElement('div');
    tools.className = 'read-tools';
    tools.innerHTML = '<button type="button">Zoom 200%</button><span>Double-tap to zoom. Drag to move.</span>';
    tools.firstChild.onclick = () => {
      mode='manual';
      zoom(fitWidth()*2);
    };
    paper.before(tools);
  }
  function show(i) {
    if (i<0 || i>=sheets.length) return;
    current=i;
    points.clear();
    lastTap=null;
    const [title,details,note] = sheets[i];
    get('strong').textContent=title;
    get('.identity span').textContent=details;
    get('.preview-steps span, .steps span').textContent=(i+1)+' / '+sheets.length;
    get('.source-note').textContent=note || '';
    get('.source-note').hidden=!note;
    prev.disabled=nearby(i,-1)<0;
    next.disabled=nearby(i,1)>=sheets.length;
    image.alt=title+' — '+details;
    status.textContent='Loading preview…';
    image.style.visibility='hidden';
    get('output').value='';
    image.onload=()=>{
      status.textContent='';
      const crop = summaryWidth(current) || summaryHeight(current);
      image.style.aspectRatio = crop ? (summaryWidth(current) || image.naturalWidth)+' / '+(summaryHeight(current) || image.naturalHeight) : '';
      image.style.objectFit = crop ? 'cover' : '';
      image.style.objectPosition = crop ? 'left top' : '';
      if (sampleTools) modal.classList.toggle('short-sheet',image.naturalHeight/image.naturalWidth < 0.46);
      image.style.visibility='visible';
      fit('width');
    };
    image.onerror=()=>{ status.textContent='Preview unavailable. Please use the table below.'; };
    if (!modal.open) modal.showModal();
    image.src=previews[i];
  }
  prev.onclick=()=>show(nearby(current,-1));
  next.onclick=()=>show(nearby(current,1));
  minus.onclick=()=>changeZoom(image.clientWidth/1.4);
  plus.onclick=()=>changeZoom(image.clientWidth*1.4);
  page.onclick=()=>fit('page');
  width.onclick=()=>fit('width');
  close.onclick=()=>modal.close();
  paper.oncontextmenu=e=>e.preventDefault();
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const middle=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  function toggle(p) {
    if(image.clientWidth>fitWidth()+1) fit('width');
    else changeZoom(fitWidth()*2,p);
  }
  paper.onpointerdown=e=>{
    if(e.pointerType==='mouse'||points.size>=2) return;
    paper.setPointerCapture(e.pointerId);
    points.set(e.pointerId,{x:e.clientX,y:e.clientY});
    start={x:e.clientX,y:e.clientY,time:e.timeStamp};
    movement=points.size>1;
    if(movement) lastTap=null;
  };
  paper.onpointermove=e=>{
    if(!points.has(e.pointerId))return;
    const old=points.get(e.pointerId), p={x:e.clientX,y:e.clientY};
    points.set(e.pointerId,p);
    if(points.size===2){
      const other=[...points.values()].find(a=>a!==p);
      changeZoom(image.clientWidth*distance(p,other)/Math.max(1,distance(old,other)),middle(old,other),middle(p,other));
    } else {
      if(distance(start,p)>7)movement=true;
      paper.scrollLeft+=old.x-p.x;
      paper.scrollTop+=old.y-p.y;
    }
  };
  paper.onpointercancel=paper.onlostpointercapture=e=>points.delete(e.pointerId);
  paper.onpointerup=e=>{
    if(!points.delete(e.pointerId)||movement||e.timeStamp-start.time>320)return;
    if(lastTap && start.time-lastTap.time<350 && distance(start,lastTap)<32){
      toggle(start);lastTap=null;
    } else lastTap=start;
  };
  paper.ondblclick=e=>{if(e.sourceCapabilities && !e.sourceCapabilities.firesTouchEvents)toggle({x:e.clientX,y:e.clientY});};
  new ResizeObserver(()=>{if(modal.open && mode!=='manual')fit(mode);}).observe(paper);
  panels.forEach((panel,i) => {
    if (group === 'samples') {
      const grid = panel.querySelector('.xl-grid');
      const headings = [...grid.querySelectorAll('thead th')].map(th => th.textContent);
      for (const cell of grid.querySelectorAll('td')) cell.dataset.column = headings[cell.cellIndex];
      grid.classList.add('labelled');
    }
    if (!modal.showModal) return;
    if (embedded) {
      const link = panel.querySelector('a');
      previews[i] = link.querySelector('img').src;
      link.setAttribute('aria-haspopup','dialog');
      link.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        show(i);
      });
      return;
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'preview-btn';
    button.setAttribute('aria-haspopup','dialog');
    const thumb = new Image();
    thumb.draggable = false;
    thumb.loading = 'lazy';
    thumb.alt = '';
    if (summaryWidth(i)) thumb.style.objectPosition = 'left top';
    if (source === 'nijaat-square-kabul' && i === 0) thumb.style.clipPath='inset(0 5% 0 0)';
    if (source === 'lower-topa-rest-area' && i === 2) thumb.style.clipPath='inset(0 0 12.5% 0)';
    if (officeSheet(i)) thumb.style.clipPath='inset(0 22% 0 0)';
    thumb.src = isProject || worked
      ? '/boq-samples/excerpts/'+source+'-'+(i+1)+'.webp'
      : keys[i]===4 ? '/boq-samples/comparison.webp' : '/boq-samples/preview-'+(keys[i]+1)+'.webp';
    previews[i] = thumb.src;
    button.append(thumb,worked ? 'Example preview' : 'Original preview');
    button.oncontextmenu = e => e.preventDefault();
    button.onclick = () => show(i);
    const tools = panel.querySelector('.sheet-tools');
    if (tools) tools.prepend(button);
    else {
      const row = document.createElement('div');
      row.className = 'sheet-tools excerpt-tools';
      row.append(button);
      (article ? panel : panel.querySelector('.xw-grid')).before(row);
    }
  });
})();
