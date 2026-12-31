// Progressive enhancement only: every page works without JavaScript.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // The web font loads from here, so a slow font server cannot hold back the page or this script.
  const font = document.createElement('link');
  font.rel = 'stylesheet'; font.href = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112,500..700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap';
  document.head.append(font);

  // header glass on scroll
  const head = $('.site-head');
  const onScroll = () => head && head.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // count-up numbers: element text is the final value (works without JS)
  const runCount = (el) => {
    const to = Number(el.dataset.count), dec = Number(el.dataset.dec || 0), t0 = performance.now(), dur = 1600;
    const fmt = (v) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = fmt(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  // reveal on scroll (elements already on screen stay visible)
  const items = $$('.reveal');
  if (!still && 'IntersectionObserver' in window && items.length) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      $$('[data-count]', e.target).forEach(runCount);
    }), { threshold: 0.05 });
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) { el.classList.add('in'); $$('[data-count]', el).forEach(runCount); }
      else io.observe(el);
    });
    document.documentElement.classList.add('js');
  }

  // drawing -> BOQ trace: link pins and items both ways
  $$('[data-trace]').forEach((tr) => {
    const set = (n, scroll) => {
      $$('.pin', tr).forEach((p) => p.classList.toggle('on', p.dataset.n === n));
      $$('.ti[data-n]', tr).forEach((t) => t.classList.toggle('on', t.dataset.n === n));
      const it = $(`.ti[data-n="${n}"]`, tr);
      if (scroll && it && matchMedia('(min-width: 961px)').matches) it.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    };
    $$('.pin', tr).forEach((p) => {
      p.addEventListener('click', () => set(p.dataset.n, true));
      p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(p.dataset.n, true); } });
    });
    $$('.ti[data-n]', tr).forEach((t) => t.addEventListener('click', () => set(t.dataset.n, false)));
  });

  // hero: the site list switches the footage; each clip plays once, then the next one starts
  $$('[data-hero]').forEach((hero) => {
    if (navigator.connection && navigator.connection.saveData) { const q = $('.hero-video', hero); q.autoplay = false; q.pause(); }
    const v = $('.hero-video', hero), list = $$('button[data-src]', hero), pause = $('.hero-pause', hero);
    let cur = 0, user = still || Boolean(navigator.connection && navigator.connection.saveData), seen = true; // data saver: the visitor starts the film
    const label = () => { pause.textContent = v.paused ? 'Play' : 'Pause'; pause.setAttribute('aria-pressed', String(v.paused)); };
    const play = () => v.play().catch(() => {});
    const go = (i, start) => {
      cur = i;
      list.forEach((b, k) => { b.setAttribute('aria-pressed', String(k === i)); $('rect', b).setAttribute('width', '0'); });
      v.classList.add('swap');
      setTimeout(() => {
        const b = list[i];
        v.poster = b.dataset.poster; v.src = matchMedia('(max-width: 800px)').matches ? b.dataset.srcM : b.dataset.src; v.setAttribute('aria-label', 'Drone video: ' + $('b', b).textContent);
        v.load(); if (start) play(); v.classList.toggle('swap', false);
      }, still ? 0 : 300);
    };
    if (still) { v.autoplay = false; v.pause(); }
    v.addEventListener('timeupdate', () => { if (v.duration) $('rect', list[cur]).setAttribute('width', (v.currentTime / v.duration * 100).toFixed(1)); });
    v.addEventListener('ended', () => go((cur + 1) % list.length, true));
    v.addEventListener('play', label); v.addEventListener('pause', label); label();
    list.forEach((b, i) => b.addEventListener('click', () => { user = false; go(i, true); }));
    pause.addEventListener('click', () => { user = !v.paused; if (v.paused) play(); else v.pause(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => {
      seen = e.isIntersecting; if (user) return; if (seen) play(); else v.pause();
    }, { threshold: 0.15 }).observe(hero);
  });

  // project film: plays only while on screen, with its own pause button
  $$('[data-film]').forEach((box) => {
    const v = $('video', box), b = $('button', box); let user = still;
    const label = () => { b.textContent = v.paused ? 'Play' : 'Pause'; };
    b.hidden = false; v.addEventListener('play', label); v.addEventListener('pause', label);
    b.addEventListener('click', () => { user = !v.paused; if (v.paused) v.play().catch(() => {}); else v.pause(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (user) return; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 }).observe(box);
  });

  // workbook tabs (all sheets stay visible without JavaScript); #id opens its sheet
  document.documentElement.classList.add('js');
  $$('[data-tabs]').forEach((x) => {
    const tabs = $$('[data-tab]', x), panels = $$('[data-panel]', x);
    const show = (i) => { tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); panels.forEach((p, k) => { p.hidden = k !== i; }); };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { const n = (i + d + tabs.length) % tabs.length; show(n); tabs[n].focus(); }
      });
    });
    const byHash = () => { const i = panels.findIndex((p) => '#' + p.id === location.hash); if (i >= 0) { show(i); x.scrollIntoView(); } return i >= 0; };
    if (!byHash()) show(0);
    addEventListener('hashchange', byHash);
  });

  // mobile menu
  const mb = $('.menu-btn'), nav = $('.main-nav');
  if (mb && nav) mb.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    mb.setAttribute('aria-expanded', String(open));
  });

  // filters: buttons with data-filter-group / data-value; items with data-tags; optional search box
  $$('[data-filter]').forEach(root => {
    const items = $$(root.dataset.filter);
    const search = $('input[type=search]', root);
    const empty = $(root.dataset.empty || '#none'), count = $('.count', root), buttons = $$('button[data-value]', root);
    const cards = items.filter(el => !el.closest('.index')), noun = root.dataset.noun || 'items';
    const tags = el => (el.dataset.tags || '').split(' ');
    // the work type a project is mainly about comes first, so each button visibly changes the page
    cards.forEach((el, i) => { el._i = i; });
    buttons.forEach(b => { const n = b.dataset.value === 'all' ? cards.length : cards.filter(el => tags(el).includes(b.dataset.value)).length; b.append(' '); const s = document.createElement('span'); s.textContent = n; b.append(s); });
    let active = 'all';
    const apply = () => {
      const q = (search?.value || '').trim().toLowerCase();
      let shown = 0;
      items.forEach(el => {
        const okTag = active === 'all' || tags(el).includes(active);
        const okQ = !q || el.textContent.toLowerCase().includes(q);
        el.hidden = !(okTag && okQ);
        if (!el.hidden && cards.includes(el)) shown++;
      });
      const pos = el => (active === 'all' ? 0 : tags(el).indexOf(active));
      if (cards[0]) cards[0].parentNode.append(...[...cards].sort((a, b) => pos(a) - pos(b) || a._i - b._i));
      if (count) count.textContent = shown === cards.length ? `Showing all ${shown} ${noun}` : `Showing ${shown} of ${cards.length} ${noun}`;
      if (empty) empty.hidden = shown !== 0;
    };
    const pick = b => {
      active = b.dataset.value;
      buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      apply();
    };
    buttons.forEach(b => b.addEventListener('click', () => pick(b)));
    search?.addEventListener('input', apply);
    const want = buttons.find(b => b.dataset.value === new URLSearchParams(location.search).get('type')); // links such as /projects/?type=building
    if (want) pick(want); else apply();
  });

  // lightbox with zoom and drag
  const lb = $('.lightbox');
  if (lb) {
    const img = $('img', lb), cap = $('.cap', lb), stage = $('.stage', lb);
    let z = 1, last = null;
    const setZ = v => { z = Math.min(4, Math.max(.5, v)); img.style.width = (stage.clientWidth * z) + 'px'; };
    const open = (src, alt, text) => { img.src = src; img.alt = alt; cap.textContent = text; lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); last = document.activeElement; setZ(1); $('[data-z=close]', lb).focus(); };
    const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); img.removeAttribute('src'); last?.focus(); };
    $$('[data-zoom]').forEach(b => b.addEventListener('click', () => open(b.dataset.zoom, b.querySelector('img')?.alt || '', b.dataset.caption || '')));
    lb.addEventListener('click', e => {
      const a = e.target.closest('[data-z]')?.dataset.z;
      if (a === 'in') setZ(z * 1.4); else if (a === 'out') setZ(z / 1.4); else if (a === 'fit') setZ(1); else if (a === 'close') close();
    });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); if (e.key === '+' || e.key === '=') setZ(z * 1.4); if (e.key === '-') setZ(z / 1.4);
    });
    let drag = null;
    stage.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', e => { if (drag) { stage.scrollLeft = drag.l - (e.clientX - drag.x); stage.scrollTop = drag.t - (e.clientY - drag.y); } });
    stage.addEventListener('pointerup', () => { drag = null; });
    stage.addEventListener('wheel', e => { if (e.ctrlKey) { e.preventDefault(); setZ(z * (e.deltaY < 0 ? 1.15 : 1 / 1.15)); } }, { passive: false });
  }

  // Wait for the selected service to accept the request
  const deliver = async (url, data) => {
    if (url !== 'https://api.web3forms.com/submit' || !data.get('access_key')) throw new Error('Invalid form destination');
    data.delete('_honey');
    const c = new AbortController(), timer = setTimeout(() => c.abort(), 45000);
    try {
      const response = await fetch(url, { method: 'POST', body: data, keepalive: true, headers: { Accept: 'application/json' }, signal: c.signal, credentials: 'omit' });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true' || /activat|confirm your email/i.test(result.message || '')) throw new Error('Delivery unconfirmed');
    } finally { clearTimeout(timer); }
  };
  // Digits with country code for wa.me. 03xx is a Pakistani mobile; any other number needs its country code.
  const waNumber = (v) => {
    let d = v.replace(/[^\d+]/g, '');
    if (/^03\d{9}$/.test(d)) d = '92' + d.slice(1);
    else if (d.startsWith('00')) d = d.slice(2);
    d = d.replace(/^\+/, '');
    return /^[1-9]\d{9,14}$/.test(d) ? d : '';
  };

  // chat window: the round button opens it; the visitor picks the form or WhatsApp
  const chat = $('#chat'), open = $('.wa');
  if (chat && open) {
    const log = $('.chat-log', chat), pick = $('.chat-pick', chat), ask = $('.chat-ask', chat), wa = $('.chat-wa', chat), box = $('.chat-in', wa), text = $('textarea', box), mail = $('.chat-mail', chat), alt = $('.chat-alt', chat);
    const who = [$('input[name=name]', box), $('input[name=name]', mail)];
    const hello = $('.msg', log), greeting = hello.textContent;
    let sent = false;
    open.setAttribute('role', 'button'); open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'chat');
    const view = (v) => {
      pick.hidden = v !== 'pick'; wa.hidden = v !== 'wa'; mail.hidden = v !== 'form'; log.hidden = v === 'form'; alt.hidden = v === 'pick';
      ask.hidden = v !== 'wa' || sent;
      if (!sent) hello.textContent = v === 'wa' ? 'Write your name, your WhatsApp number and your message. WhatsApp then opens with it, ready to send.' : greeting;
      who.forEach((n, i) => { if (!n.value) n.value = who[1 - i].value; });
      const first = v === 'pick' ? $('button', pick) : v === 'form' ? who[1] : who[0].value ? text : who[0];
      first.focus({ preventScroll: true });
    };
    const show = (on) => {
      if (on && mb && nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        mb.setAttribute('aria-expanded', 'false');
      }
      chat.hidden = !on; open.hidden = on; open.setAttribute('aria-expanded', String(on));
      if (on) view('pick'); else open.focus();
    };
    const add = (t, mine) => { const p = document.createElement('p'); p.className = mine ? 'msg mine' : 'msg'; p.textContent = t; log.append(p); return p; };
    const grow = () => { text.style.height = 'auto'; text.style.height = Math.min(text.scrollHeight + 2, 120) + 'px'; };
    open.addEventListener('click', (e) => { e.preventDefault(); show(true); });
    open.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); show(true); } });
    $('.chat-x', chat).addEventListener('click', () => show(false));
    chat.addEventListener('keydown', (e) => { if (e.key === 'Escape') show(false); });
    $$('button', pick).forEach((b) => b.addEventListener('click', () => view(b.dataset.view)));
    $('.chat-back', chat).addEventListener('click', () => view('pick'));
    $$('button', ask).forEach((b) => b.addEventListener('click', () => { text.value = b.textContent + '. '; grow(); (who[0].value ? text : who[0]).focus(); }));
    text.addEventListener('input', grow);
    // Enter sends with a keyboard; on a phone it stays a new line
    text.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(pointer: fine)').matches) { e.preventDefault(); box.requestSubmit(); } });
    const phone = $('input[name=phone]', box), send = $('button', box);
    phone.addEventListener('input', () => phone.setCustomValidity(''));
    box.addEventListener('submit', async (e) => {
      e.preventDefault();
      const t = text.value.trim(), name = who[0].value.trim(), to = waNumber(phone.value);
      if (!t || !name || send.disabled) return;
      if (!to) { phone.setCustomValidity('Please write the number with its country code, for example +971 50 1234567.'); phone.reportValidity(); return; }
      if ($('input[name=_honey]', box).value) return;
      send.disabled = true; sent = true; ask.hidden = true;
      $$('.next', log).forEach((n) => n.remove());
      const url = box.dataset.wa + '?text=' + encodeURIComponent(t + '\n\nName: ' + name);
      window.open(url, '_blank', 'noopener'); // before any wait, or the browser blocks it
      add(t, true);
      const note = add('Press send in WhatsApp and your message reaches me there. '), a = document.createElement('a');
      note.classList.add('next');
      a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open WhatsApp';
      note.append(a);
      text.value = ''; grow(); log.scrollTop = log.scrollHeight;
      try {
        // Send only the WhatsApp fields, never a draft from the email panel.
        const recipient = $('form', mail);
        const copy = new FormData();
        copy.set('access_key', recipient.elements.access_key.value);
        copy.set('subject', 'Portfolio | WhatsApp chat');
        copy.set('name', name);
        copy.set('whatsapp', '+' + to);
        copy.set('message', t);
        copy.set('reply_on_whatsapp', 'https://wa.me/' + to + '?text=' + encodeURIComponent('Hello ' + name + ', this is Jawad Rehman. Thank you for your message on my website.'));
        copy.set('page', location.origin + location.pathname);
        await deliver(recipient.dataset.endpoint, copy);
        const done = add('An email copy was submitted. I can reply to +' + to + '.');
        done.classList.add('next');
      } catch { /* the copy failed; the WhatsApp message above still works */ } finally {
        send.disabled = false; log.scrollTop = log.scrollHeight;
      }
    });
  }

  // "Send on WhatsApp": carries over what is already typed; the visitor presses send in WhatsApp
  $$('a[data-wa]').forEach((a) => a.addEventListener('click', () => {
    const d = new FormData(a.closest('form')), v = (k) => String(d.get(k) || '').trim();
    const text = [a.dataset.wa, v('message'), v('message') && v('service') && 'Subject: ' + v('service'), v('drawings_link') && 'Drawings: ' + v('drawings_link'), v('name') && 'Name: ' + v('name')].filter(Boolean).join('\n');
    a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(text);
  }));

  // GitHub version: The form provider passes the message to the mailbox. Shown only once this handler is ready.
  $$('form.inquiry[data-endpoint]').forEach(f => {
    const msg = $('.form-msg', f);
    const btn = $('button[type=submit]', f);
    const label = btn.textContent;
    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (btn.disabled) return;
      const data = new FormData(f);
      if (f.closest('.chat-mail')) data.set('page', location.origin + location.pathname);
      const reply = (data.get('reply_to') || '').trim();
      if (reply) {
        data.set(reply.includes('@') ? 'email' : 'phone', reply);
        data.delete('reply_to');
      }
      msg.className = 'form-msg err';
      if (data.get('_honey') || !data.get('name').trim() || data.get('message').trim().length < 10) {
        msg.textContent = 'Please enter your name and at least 10 characters in your message.';
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Sending…';
      msg.className = 'form-msg';
      msg.textContent = '';
      const slow = setTimeout(() => {
        btn.textContent = 'Still sending…';
        msg.className = 'form-note';
        msg.textContent = 'Please keep this page open while we confirm your submission.';
      }, 6500);
      try {
        await deliver(f.dataset.endpoint, data);
        msg.className = 'form-msg ok';
        msg.textContent = f.dataset.done || 'Thank you. Your message was submitted. I’ll reply by email.';
        f.reset();
      } catch {
        msg.className = 'form-msg err';
        msg.textContent = 'We couldn’t confirm delivery. Your message is still here. Please try again or use the email link below.';
      } finally {
        clearTimeout(slow);
        btn.disabled = false;
        btn.textContent = label;
      }
    });
    f.hidden = false;
  });

  // inquiry form: submit with fetch, fall back to normal POST
  $$('form.inquiry:not([data-endpoint])').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = $('.form-msg', f), btn = $('button[type=submit]', f);
    msg.className = 'form-msg'; btn.disabled = true;
    try {
      const r = await fetch(f.action, { method: 'POST', body: new URLSearchParams(new FormData(f)), headers: { Accept: 'application/json' } });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { msg.textContent = 'Message sent. You will get a reply by email.'; msg.classList.add('ok'); f.reset(); }
      else { msg.textContent = j.error || 'The message was not sent. Check the fields and try again.'; msg.classList.add('err'); }
    } catch { msg.textContent = 'The message was not sent because the server could not be reached. Try again in a minute.'; msg.classList.add('err'); }
    btn.disabled = false;
  }));
  // Organisations strip: the visitor can stop it.
  const op = $('.orgs-pause');
  if (op) op.addEventListener('click', () => { const off = op.closest('.orgs').classList.toggle('off'); op.textContent = off ? 'Play' : 'Pause'; op.setAttribute('aria-pressed', off); });
})();

// Keep live tables intact. The dialog contains only a copy of the selected sheet.
(() => {
  const grids = Array.from(document.querySelectorAll('main .xl-grid'));
  if (!grids.length) return;
  if ('IntersectionObserver' in window) {
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      document.body.classList.toggle('reading-sheet', visible.size > 0);
    }, {rootMargin:'60px 0px'});
    document.querySelectorAll('main .xl').forEach(book => observer.observe(book));
  }
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const view = document.createElement('dialog');
  view.className = 'xl sheet-view';
  view.setAttribute('aria-labelledby','sheet-heading');
  view.innerHTML = `<div class="sheet-bar">
    <strong id="sheet-heading" aria-live="polite"></strong>
    <div class="sheet-switch"><button type="button">Previous</button><span></span><button type="button">Next</button></div>
    <button type="button" aria-label="Zoom out">−</button><output aria-live="polite"></output><button type="button" aria-label="Zoom in">+</button>
    <button type="button" class="fit-mode" aria-pressed="false">Fit to screen</button>
    <button type="button" class="sheet-close">Close</button></div>
    <div class="xl-grid" role="region" aria-label="Expanded table" tabindex="0"></div>
    <progress aria-label="Horizontal scroll position"></progress><p class="sheet-tip">Scroll sideways for more columns.</p>`;
  document.body.append(view);
  const box = view.querySelector('.xl-grid'), bar = view.querySelector('progress');
  const [prev,next,minus,plus,fit,close] = view.querySelectorAll('button');
  const levels = [25,35,50,65,75,90,100,115,130,150,175,200];
  let index = 0, percent = 100, fitting = false;
  function track() {
    const max = box.scrollWidth - box.clientWidth;
    bar.hidden = view.querySelector('.sheet-tip').hidden = max <= 1;
    bar.max = Math.max(1,max);
    bar.value = box.scrollLeft;
  }
  function zoom(value, auto = false) {
    const table = box.firstElementChild;
    fitting = auto;
    if (auto) {
      table.style.zoom = 1;
      value = Math.min(100,Math.floor(100 * (box.clientWidth - 2) / table.offsetWidth));
    }
    percent = Math.max(1,value);
    table.style.zoom = percent / 100;
    if (auto) {
      while (box.scrollWidth > box.clientWidth + 1 && percent > 1) {
        percent--;
        table.style.zoom = percent / 100;
      }
      box.scrollLeft = 0;
    }
    minus.disabled = percent <= levels[0];
    plus.disabled = percent >= 200;
    fit.setAttribute('aria-pressed',String(auto));
    view.querySelector('output').value = percent + '%';
    track();
  }
  function show(i) {
    index = i;
    const grid = grids[i];
    const title = grid.getAttribute('aria-label') || 'Estimate';
    view.querySelector('strong').textContent = title.replace(/, table$/, '');
    prev.disabled = i === 0;
    next.disabled = i === grids.length - 1;
    view.querySelector('.sheet-switch').hidden = grids.length < 2;
    view.querySelector('.sheet-switch span').textContent = (i + 1) + ' / ' + grids.length;
    const table = grid.querySelector('table').cloneNode(true);
    table.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    box.replaceChildren(table);
    if (!view.open) view.showModal();
    box.scrollTo(0,0);
    zoom(percent,fitting);
  }
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  minus.onclick = () => zoom(levels.filter(n => n < percent).pop());
  plus.onclick = () => zoom(levels.find(n => n > percent));
  fit.onclick = () => fitting ? zoom(100) : zoom(100,true);
  close.onclick = () => view.close();
  box.addEventListener('scroll',track,{passive:true});
  window.addEventListener('resize', () => { if (view.open) zoom(percent,fitting); });
  view.onclose = () => box.replaceChildren();
  grids.forEach((grid,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn yel sheet-open';
    button.textContent = 'Expand table';
    button.setAttribute('aria-haspopup','dialog');
    grid.before(button);
    button.onclick = () => {
      fitting = false;
      percent = 100;
      show(i);
      box.focus();
    };
  });
})();
