(() => {
  const all = s => Array.from(document.querySelectorAll(s));
  const one = s => document.querySelector(s);
  const usa = !!one('.us-grid');
  const book = one('main .xl[data-tabs]');
  const tabs = all('main .xl [data-tab]');
  const options = all('.sheet-choice option');
  const groups = [];
  const normalize = s => s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function group(name, nodes, section, intro) {
    const items = nodes.map((node,i) => {
      const title = node.querySelector('.xl-title') || node;
      const label = node.querySelector('.us-label');
      const trade = label ? label.textContent.split('/').pop().trim() : '';
      const text = [name, node.getAttribute('aria-label'),title.textContent,trade,i+1].join(' ');
      return {node,trade,text:normalize(text)};
    });
    groups.push({name, items, section});
    if (intro) {
      const p = document.createElement('p');
      p.className = 'sample-intro';
      p.textContent = intro;
      section.querySelector('.trade-title, .xl').before(p);
      const heading = section.querySelector('.trade-title');
      if (heading) heading.after(p);
    }
    const foot = document.createElement('div');
    foot.className = 'sample-nav';
    foot.innerHTML = '<a class="btn yel" href="/work-with-me/?service=materials#quote">Request a Quote</a><a class="textlink" href="#categories">Back to Categories</a><a class="textlink" href="#main">Back to Top</a>';
    const service = {BOQ:'boq',USA:'materials',Civil:'civil',Landscape:'landscape',Steel:'steel'}[name];
    foot.querySelector('a').href = '/work-with-me/?service='+service+'#quote';
    (section.querySelector('.wrap') || section).append(foot);
    const limit = {USA:6,Civil:3,Landscape:3}[name];
    if (!usa && limit) {
      const more = document.createElement('button');
      more.className='btn dark';
      more.type='button';
      more.textContent='Show more '+name+' samples';
      more.onclick=()=>{
        expanded.add(name);
        update();
        items[limit].node.querySelector('a').focus({preventScroll:true});
      };
      const view = document.createElement('button');
      view.type='button';
      view.className='textlink';
      view.textContent='View all '+items.length+' '+name+' samples';
      view.onclick=()=>{ active=name; update(); nav.scrollIntoView(); input.focus({preventScroll:true}); };
      const row = document.createElement('div');
      row.className='sample-more';
      row.append(more,view);
      foot.before(row);
      Object.assign(groups[groups.length-1],{limit,row});
    }
  }
  if (usa) {
    group('USA',all('.us-grid .xl-panel'),one('.us-grid').closest('.sec'));
  } else {
    group('BOQ',all('main .xl [data-panel]'),book.closest('.sec'),
      'Review measured quantities, rate build-ups and cost comparisons across nine original sheets.');
    group('USA',all('#usa-samples .usa-entry'),one('#usa-samples'));
    const intros = [
      'Trace paving and drainage quantities from plan markups to measured areas and pipe lengths.',
      'Compare planting layouts with quantities for turf, garden beds and other landscape work.',
      'Review reinforcement quantities and bar bending schedules for structural work.'
    ];
    all('#other-samples .trade-title').forEach((heading,i) => {
      const grid = heading.nextElementSibling;
      const block = document.createElement('section');
      heading.before(block);
      block.append(heading,grid);
      group(['Civil','Landscape','Steel'][i],Array.from(grid.children),block,intros[i]);
    });
  }
  all('#usa-samples .links a, #other-samples .links a').forEach(link=>{
    if (link.textContent.trim()==='Request a takeoff') link.hidden=true;
  });
  const items = groups.flatMap(g => g.items);
  function relate(list,a,b) {
    const first = list[a-1].node, second = list[b-1].node;
    function link(from,to,label) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sample-related';
      btn.textContent = label + to.querySelector('h3').textContent;
      btn.onclick = () => to.querySelector('a, .preview-btn').click();
      from.append(btn);
    }
    link(first,second,'Related takeoff: ');
    link(second,first,'Related drawing: ');
  }
  const us = groups.find(g => g.name==='USA').items;
  relate(us,6,2);
  relate(us,18,14);
  if (!usa) {
    relate(groups[2].items,5,12);
    relate(groups[2].items,4,15);
    relate(groups[3].items,1,7);
  }
  const nav = document.createElement('section');
  nav.id = 'categories';
  nav.className = 'wrap';
  nav.setAttribute('aria-label','Sample categories');
  nav.innerHTML = '<div class="sample-controls"><label for="find-sample">Browse samples</label><input type="search" id="find-sample" placeholder="Search samples"><button type="button">Reset</button></div><div class="sample-filters"></div><p role="status"></p>';
  one('.page-head').after(nav);
  const input = nav.querySelector('input');
  const filters = nav.querySelector('.sample-filters');
  const choices = usa ? ['New samples',...new Set(items.map(x=>x.trade))] : groups.map(g=>g.name);
  const expanded = new Set();
  let active = 'All';
  const buttons = ['All',...choices].map(name => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const count = name==='All' ? items.length : usa ? name==='New samples'?items.length-32:items.filter(x=>x.trade===name).length : groups.find(g=>g.name===name).items.length;
    btn.textContent = name+' '+count;
    btn.onclick = () => { active = name; if (name==='All') groups.forEach(g=>expanded.add(g.name)); update(); };
    filters.append(btn);
    return {btn,name};
  });
  function hide(node,value) { node.classList.toggle('catalog-skip',value); }
  function update() {
    const words = normalize(input.value).split(' ');
    buttons.forEach(({btn,name})=>btn.setAttribute('aria-pressed',String(name===active && (usa || active!=='All' || expanded.size>=3 || !!input.value.trim()))));
    let total = 0, visible = 0;
    groups.forEach(({name,section,items,limit,row}) => {
      const compact = limit && active==='All' && !input.value.trim() && !expanded.has(name);
      if (row) hide(row,!compact);
      let first = -1, selected = false;
      items.forEach(({node,trade,text},i) => {
        const match = (active==='All' || active===(usa ? trade : name) || (usa && active==='New samples' && i>=32)) && words.every(w=>text.includes(w));
        hide(node,!match);
        node.classList.toggle('sample-later',!!compact && i>=limit);
        if (match && (!compact || i<limit)) visible++;
        if (match) { total++; if (first<0) first=i; }
        if (name==='BOQ') {
          hide(tabs[i],!match);
          if (options[i]) options[i].disabled = options[i].hidden = !match;
          if (match && tabs[i].getAttribute('aria-selected')==='true') selected=true;
        }
      });
      if (name==='BOQ' && first>=0 && !selected) {
        const url = location.href;
        tabs[first].click();
        history.replaceState(history.state,'',url);
      }
      hide(section,first<0);
    });
    if (!usa) {
      hide(one('#other-samples'),groups.slice(2).every(g=>g.section.classList.contains('catalog-skip')));
      all('#other-samples .sec-head .links a').forEach((a,i)=>hide(a,groups[i+2].section.classList.contains('catalog-skip')));
    }
    nav.querySelector('[role=status]').textContent = total ? 'Showing '+visible+' of '+items.length+' samples' : 'No matching samples. Try another term or reset the filters.';
  }
  function reset() { expanded.clear(); input.value=''; active='All'; update(); }
  nav.querySelector('button').onclick = reset;
  input.oninput = update;
  all('.page-head a[href^="#"]').forEach(a=>a.addEventListener('click',reset));
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest('.catalog-skip,.sample-later')) {
      reset();
      groups.filter(g=>g.section.contains(target)).forEach(g=>expanded.add(g.name));
      update();
      target.scrollIntoView();
    }
  }
  window.addEventListener('hashchange',reveal);
  if (usa && location.hash==='#new-usa') {
    active='New samples';
    nav.scrollIntoView();
  }
  update();
  reveal();
})();
