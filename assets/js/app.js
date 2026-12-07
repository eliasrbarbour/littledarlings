/* Little Darlings preview: shared header, footer, language, bag and product cards. */
(function () {
  const LD = window.LD;
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  LD.lang = store.get('ld-lang', 'en');
  const qp = new URLSearchParams(location.search).get('lang'); if (qp === 'ar' || qp === 'en') { LD.lang = qp; store.set('ld-lang', qp); }
  LD.isAr = () => LD.lang === 'ar';
  LD.t = (key, vars) => {
    let s = (LD.STR[LD.lang] && LD.STR[LD.lang][key]) ?? LD.STR.en[key] ?? key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  };
  LD.L = (o) => (o ? (o[LD.lang] ?? o.en) : '');
  LD.money = (n) => '$' + n;
  LD.lbp = (n) => (n * LD.RATE).toLocaleString('en-US') + (LD.isAr() ? ' ل.ل.' : ' LBP');
  LD.cat = (id) => LD.CATS.find((c) => c.id === id);
  LD.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  LD.waLink = (text) => 'https://wa.me/' + LD.WHATSAPP + '?text=' + encodeURIComponent(text);

  /* bag */
  LD.bag = () => store.get('ld-bag', null) ?? [ { id: 'garden', colour: 'poppy', size: '3Y', qty: 1 }, { id: 'bodysuit', colour: 'dots', size: '6M', qty: 1 } ];
  LD.saveBag = (b) => { store.set('ld-bag', b); LD.updateCount(); };
  LD.bagCount = () => LD.bag().reduce((n, l) => n + l.qty, 0);
  LD.addToBag = (id, colour, size, qty) => {
    const b = LD.bag(); const hit = b.find((l) => l.id === id && l.colour === colour && l.size === size);
    if (hit) hit.qty += qty; else b.push({ id, colour, size, qty });
    LD.saveBag(b);
    const p = LD.byId(id), c = p.colours.find((x) => x.id === colour);
    LD.toast(c.imgs[0], LD.L(p.name), LD.L(c) + ' · ' + size, LD.cat(p.cat).tint);
  };
  LD.updateCount = () => document.querySelectorAll('.bag-count').forEach((el) => { const n = LD.bagCount(); el.textContent = n; el.dataset.n = n; });

  /* icons */
  const ic = {
    search: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    bag: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg>',
    menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    wa: (c, s) => '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="' + (c || 'currentColor') + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 2 1-.4 1.4c-3.5.4-7.8-3.9-7.4-7.4L10.1 7l1 2z"/></svg>',
    cash: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4E9A22" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/></svg>',
    phone: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3A83CB" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg>',
    truck: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F68125" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 6h13v10H1z"/><path d="M14 9h5l3 3v4h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    swap: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9B56B1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
    arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="flip"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  ic.chev = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  LD.ic = ic;

  /* chrome */
  function header() {
    const here = location.pathname.split('/').pop() || 'index.html', cat = new URLSearchParams(location.search).get('cat');
    const subs = (id) => LD.TYPES.filter((t) => LD.PRODUCTS.some((p) => LD.inCat(p, id) && p.type === t.id));
    const cats = [['girls', 'nav.girls'], ['boys', 'nav.boys'], ['baby', 'nav.baby'], ['outerwear', 'nav.outerwear'], ['shoes', 'nav.shoes']];
    const nav = cats.map(([id, k]) => '<div class="nav-item"><a href="shop.html?cat=' + id + '"' + (here === 'shop.html' && cat === id ? ' aria-current="page"' : '') + '>' + LD.t(k) + '</a>' +
        '<div class="drop">' + subs(id).map((t) => '<a href="shop.html?cat=' + id + '&type=' + t.id + '">' + LD.L(t) + '</a>').join('') + '<a class="drop-all" href="shop.html?cat=' + id + '">' + LD.t('mg.all', { c: LD.t(k) }) + '</a></div></div>').join('') +
      '<div class="nav-item"><a href="shop.html?cat=orderin"' + (cat === 'orderin' ? ' aria-current="page"' : '') + '>' + LD.t('nav.orderin') + '</a></div>' +
      '<div class="nav-item"><a href="index.html#brands">' + LD.t('nav.brands') + '</a><div class="drop">' + LD.BRANDS.map((b) => '<a href="shop.html?brand=' + b.id + '"><bdi>' + b.name + '</bdi></a>').join('') + '</div></div>';
    return '<header class="site-head"><div class="wrap head-row">' +
      '<div class="tools-l"><button class="icon-btn menu-btn" aria-label="' + LD.t('a.menu') + '" aria-expanded="false" id="menuBtn">' + ic.menu + '</button>' +
      '<button class="icon-btn" type="button" id="searchBtn" aria-expanded="false" aria-controls="searchPanel" aria-label="' + LD.t('a.search') + '">' + ic.search + '</button></div>' +
      '<a class="brand" href="index.html" aria-label="Little Darlings"><img src="assets/img/brand/wordmark-600.png" alt="Little Darlings" width="600" height="130"></a>' +
      '<div class="tools"><button class="lang" id="langBtn" type="button" aria-label="' + LD.t('lang.label') + '" dir="ltr" data-on="' + (LD.isAr() ? 'ar' : 'en') + '"><i></i><span lang="en">EN</span><span lang="ar">AR</span></button>' +
      '<a class="icon-btn hide-s" href="#" aria-label="' + LD.t('a.account') + '">' + ic.user + '</a>' +
      '<a class="icon-btn" href="bag.html" aria-label="' + LD.t('a.bag') + '">' + ic.bag + '<span class="bag-count"></span></a></div></div>' +
      '<nav class="nav" id="nav" aria-label="' + LD.t('a.main') + '"><div class="wrap nav-row">' + nav + '</div></nav>' +
      '<div class="search-panel" id="searchPanel" hidden><form class="wrap search-form" action="shop.html" role="search"><span class="s-ic">' + ic.search + '</span><input type="search" name="q" id="searchIn" autocomplete="off" placeholder="' + LD.t('se.ph') + '" aria-label="' + LD.t('a.search') + '"><button type="button" class="s-close" id="searchClose" aria-label="' + LD.t('se.close') + '">✕</button></form><div class="wrap search-res" id="searchRes"></div></div></header>';
  }
  function footer() {
    var open = window.matchMedia && window.matchMedia('(min-width:821px)').matches ? ' open' : '';
    function grp(t, links) { return '<details class="fgrp"' + open + '><summary>' + t + '</summary><div class="flinks">' + links + '</div></details>'; }
    return '<footer class="foot"><div class="wrap">' +
      '<div class="foot-grid"><div class="foot-brand"><img src="assets/img/brand/wordmark-600.png" alt="Little Darlings"><p>' + LD.t('f.about') + '</p></div>' +
      grp(LD.t('f.shop'), LD.CATS.map((c) => '<a href="shop.html?cat=' + c.id + '">' + LD.L(c) + '</a>').join('')) +
      grp(LD.t('f.help'), '<a href="project.html#delivery">' + LD.t('f.delivery') + '</a><a href="project.html#payment">' + LD.t('f.pay') + '</a><a href="product.html?id=garden#guide">' + LD.t('f.size') + '</a><a href="project.html#exchanges">' + LD.t('f.exch') + '</a>') +
      grp(LD.t('f.talk'), '<a href="' + LD.waLink(LD.t('wa.hello')) + '" target="_blank" rel="noopener">WhatsApp +961 71 543 368</a><a href="https://www.instagram.com/littledarlings.lb/" target="_blank" rel="noopener">Instagram @littledarlings.lb</a><a href="project.html">' + LD.t('f.project') + '</a>') +
      '</div><div class="legal"><span>© 2026 Little Darlings · Lebanon</span><span>' + LD.t('f.preview') + '</span></div></div></footer>' +
      '<a class="wa-float" href="' + LD.waLink(LD.t('wa.hello')) + '" target="_blank" rel="noopener" aria-label="' + LD.t('a.wa') + '">' + ic.wa('#fff', 28) + '</a>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
  }
  LD.toast = (img, title, sub, tint) => {
    const el = document.getElementById('toast'); if (!el) return;
    el.innerHTML = '<img src="' + img + '" alt="" style="background:' + tint + '"><div><b style="display:block">' + LD.t('toast.added') + '</b><span style="font-size:14px">' + LD.esc(title) + '<br><span style="color:var(--ink-2)">' + LD.esc(sub) + '</span></span><br><a href="bag.html" style="font-weight:800;color:var(--btn)">' + LD.t('toast.view') + '</a></div>';
    el.classList.add('show'); clearTimeout(LD._tt); LD._tt = setTimeout(() => el.classList.remove('show'), 3600);
  };

  /* product card */
  LD.cardHTML = (p) => {
    const c = p.colours[0], cat = LD.cat(p.cat);
    const badge = p.orderIn ? '<span class="badge b-orderin">' + LD.t('b.orderin') + '</span>' : p.was ? '<span class="badge sale">−' + Math.round((1 - p.price / p.was) * 100) + '%</span>' : p.isNew ? '<span class="badge">' + LD.t('b.new') + '</span>' : '';
    const alt = c.imgs[1] || (p.colours[1] && p.colours[1].imgs[0]);
    const sizes = Object.keys(c.stock), left = sizes.reduce((n, k) => n + (c.stock[k] || 0), 0);
    const price = p.orderIn ? '<span class="ask">' + ic.wa('#14612F', 16) + LD.t('c.ask') + '</span>'
      : '<div class="price">' + (p.was ? '<b class="now-sale">' + LD.money(p.price) + '</b><s>' + LD.money(p.was) + '</s>' : '<b>' + LD.money(p.price) + '</b>') + '</div><small class="lbp">≈ ' + LD.lbp(p.price) + '</small>';
    const sw = p.colours.length > 1 ? '<div class="swatches" role="group" aria-label="' + LD.t('a.colours') + '">' + p.colours.slice(0, 4).map((s, i) => '<button class="sw" type="button" style="--hex:' + s.hex + '" aria-label="' + LD.esc(LD.L(s)) + '" title="' + LD.esc(LD.L(s)) + '" aria-pressed="' + (i === 0) + '" data-i="' + i + '"></button>').join('') + (p.colours.length > 4 ? '<small>+' + (p.colours.length - 4) + '</small>' : '') + '</div>' : '';
    const meta = '<div class="card-meta"><span>' + (sizes.length > 1 ? sizes[0] + ' – ' + sizes[sizes.length - 1] : sizes[0]) + '</span>' + sw + '</div>';
    const quick = p.orderIn ? '<a class="quick-ask" href="product.html?id=' + p.id + '">' + ic.wa('#fff', 16) + LD.t('c.ask') + '</a>'
      : '<div class="quick"><p>' + LD.t('c.pick') + '</p><div class="quick-sizes">' + sizes.map((z) => '<button type="button" data-size="' + z + '"' + (c.stock[z] ? '' : ' disabled') + '>' + z + '</button>').join('') + '</div></div>';
    const fav = (LD.favs || []).indexOf(p.id) > -1;
    return '<article class="card" data-id="' + p.id + '"><div class="pic-wrap"><a class="pic" href="product.html?id=' + p.id + '" aria-label="' + LD.esc(LD.L(p.name)) + '">' + badge +
      '<img class="img-a" src="' + c.imgs[0] + '" alt="' + LD.esc(LD.L(p.name) + ', ' + LD.L(c)) + '" loading="lazy">' + (alt ? '<img class="img-b" src="' + alt + '" alt="" loading="lazy">' : '') + '</a>' +
      '<button class="fav" type="button" aria-pressed="' + fav + '" aria-label="' + LD.t('c.fav') + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>' +
      (!p.orderIn && left > 0 && left <= 4 ? '<span class="low-tag">' + LD.t('c.low', { n: left }) + '</span>' : '') + (p.orderIn ? '' : '<button class="add-btn" type="button" aria-label="' + LD.t('c.quick') + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>') + quick + '</div>' +
      '<div class="card-body">' + '<p class="card-brand"><bdi>' + (p.brand ? LD.brand(p.brand).name : '&nbsp;') + '</bdi></p>' + '<h3><a href="product.html?id=' + p.id + '">' + LD.esc(LD.L(p.name)) + '</a></h3>' +
      '<div class="price-row">' + price + '</div>' + meta + '</div></article>';
  };
  LD.ticker = () => { const items = ['mq.3', 'mq.1', 'mq.2', 'mq.4', 'mq.5'].map((k) => '<span>' + LD.t(k) + '</span><i aria-hidden="true">✦</i>').join('');
    return '<div class="ticker" aria-label="' + LD.t('mq.label') + '"><div class="ticker-track">' + items + items + items + items + '</div></div>'; };
  LD.productRow = (sec, title, list, href) => {
    sec.innerHTML = '<div class="wrap"><div class="sec-head"><h2>' + title + '</h2><div class="row-ctl"><a class="link-arrow" href="' + href + '">' + LD.t('row.all', { n: list.length }) + '</a>' +
      '<button class="row-btn prev" type="button" aria-label="' + LD.t('row.prev') + '">' + ic.chev + '</button><button class="row-btn next" type="button" aria-label="' + LD.t('row.next') + '">' + ic.chev + '</button></div></div>' +
      '<div class="row-track">' + list.map(LD.cardHTML).join('') + '</div></div>';
    const tr = sec.querySelector('.row-track'), prev = sec.querySelector('.prev'), next = sec.querySelector('.next');
    const upd = () => { const max = tr.scrollWidth - tr.clientWidth, x = Math.abs(tr.scrollLeft); prev.disabled = x < 4; next.disabled = x > max - 4; };
    const step = (d) => tr.scrollBy({ left: d * (LD.isAr() ? -1 : 1) * tr.clientWidth * 0.8, behavior: 'smooth' });
    prev.onclick = () => step(-1); next.onclick = () => step(1);
    tr.addEventListener('scroll', upd, { passive: true }); setTimeout(upd, 50);
    LD.bindCards(tr);
  };
  LD.favs = (() => { try { return JSON.parse(localStorage.getItem('ld-fav')) || []; } catch (e) { return []; } })();
  LD.bindCards = (root) => {
    root.querySelectorAll('.card').forEach((card) => {
      const p = LD.byId(card.dataset.id); let ci = 0;
      const pic = card.querySelector('.img-a'), b2 = card.querySelector('.img-b'), quick = card.querySelector('.quick');
      card.querySelectorAll('.sw').forEach((b) => b.addEventListener('click', () => {
        ci = +b.dataset.i; const c = p.colours[ci];
        card.querySelectorAll('.sw').forEach((x) => x.setAttribute('aria-pressed', x === b));
        pic.src = c.imgs[0]; pic.alt = LD.L(p.name) + ', ' + LD.L(c);
        if (b2) b2.src = c.imgs[1] || p.colours[(ci + 1) % p.colours.length].imgs[0];
        if (quick) quick.querySelectorAll('button').forEach((q) => { q.disabled = !c.stock[q.dataset.size]; });
      }));
      if (quick) quick.querySelectorAll('button').forEach((q) => q.addEventListener('click', (e) => { e.preventDefault(); LD.addToBag(p.id, p.colours[ci].id, q.dataset.size, 1); card.classList.remove('open'); }));
      const add = card.querySelector('.add-btn'); if (add) add.addEventListener('click', () => card.classList.toggle('open'));
      const fv = card.querySelector('.fav');
      fv.addEventListener('click', () => { const i = LD.favs.indexOf(p.id); if (i > -1) LD.favs.splice(i, 1); else LD.favs.push(p.id); try { localStorage.setItem('ld-fav', JSON.stringify(LD.favs)); } catch (e) {} fv.setAttribute('aria-pressed', i < 0); });
    });
  };


  /* language */
  function applyStatic() {
    document.documentElement.lang = LD.lang; document.documentElement.dir = LD.isAr() ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      const v = LD.STR.ar[el.dataset.t];
      el.innerHTML = LD.isAr() && v !== undefined ? v : el.dataset.en;
    });
    document.querySelectorAll('[data-t-ph]').forEach((el) => { if (el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder; el.placeholder = LD.isAr() ? (LD.STR.ar[el.dataset.tPh] ?? el.dataset.enPh) : el.dataset.enPh; });
  }
  function chrome() {
    const h = document.getElementById('head'), f = document.getElementById('foot');
    if (h) h.innerHTML = header(); if (f) f.innerHTML = footer();
    LD.updateCount();
    const lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', () => { lb.dataset.on = LD.isAr() ? 'en' : 'ar'; setTimeout(() => { LD.lang = LD.isAr() ? 'en' : 'ar'; store.set('ld-lang', LD.lang); render(); }, 220); });
    const sb = document.getElementById('searchBtn'), sp = document.getElementById('searchPanel'), si = document.getElementById('searchIn'), sr = document.getElementById('searchRes');
    const openS = (o) => { sp.hidden = !o; sb.setAttribute('aria-expanded', o); if (o) si.focus(); };
    if (sb) {
      sb.addEventListener('click', () => openS(sp.hidden));
      document.getElementById('searchClose').addEventListener('click', () => openS(false));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sp.hidden) openS(false); });
      si.addEventListener('input', () => {
        const q = si.value.trim(), res = q ? LD.search(q) : [];
        sr.innerHTML = !q ? '' : res.length ? res.slice(0, 6).map((p) => '<a class="s-item" href="product.html?id=' + p.id + '"><img src="' + p.colours[0].imgs[0] + '" alt=""><span><b>' + LD.esc(LD.L(p.name)) + '</b><small>' + (p.orderIn ? LD.t('b.orderin') : LD.money(p.price)) + '</small></span></a>').join('') +
          '<a class="s-all" href="shop.html?q=' + encodeURIComponent(q) + '">' + LD.t('se.all', { n: res.length }) + ' →</a>' : '<p class="s-none">' + LD.t('se.none') + '</p>';
      });
    }
    const mb = document.getElementById('menuBtn');
    if (mb) mb.addEventListener('click', () => { const n = document.getElementById('nav'); const o = n.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  }
  function render() { applyStatic(); chrome(); if (window.renderPage) window.renderPage(); document.querySelectorAll('.flip').forEach((s) => { s.style.transform = LD.isAr() ? 'scaleX(-1)' : ''; }); }
  LD.render = render;
  window.addEventListener('scroll', () => { const h = document.querySelector('.site-head'); if (h) h.classList.toggle('scrolled', scrollY > 10); }, { passive: true });
  document.addEventListener('DOMContentLoaded', render);
})();
