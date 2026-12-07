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
  LD.ic = ic;

  /* chrome */
  function header() {
    const here = location.pathname.split('/').pop() || 'index.html', cat = new URLSearchParams(location.search).get('cat');
    const mega = (id) => {
      const list = LD.PRODUCTS.filter((p) => LD.inCat(p, id)), c = LD.cat(id);
      const types = LD.TYPES.map((t) => [t, list.filter((p) => p.type === t.id).length]).filter((x) => x[1]);
      const brands = LD.BRANDS.filter((b) => list.some((p) => p.brand === b.id));
      return '<div class="mega"><div class="wrap mega-in">' +
        '<div><h5>' + LD.t('mg.types') + '</h5>' + types.map(([t, n]) => '<a href="shop.html?cat=' + id + '&type=' + t.id + '">' + LD.L(t) + ' <small>' + n + '</small></a>').join('') + '</div>' +
        '<div><h5>' + LD.t('mg.brands') + '</h5>' + brands.map((b) => '<a href="shop.html?cat=' + id + '&brand=' + b.id + '"><bdi>' + b.name + '</bdi></a>').join('') + '</div>' +
        '<a class="mega-card" href="shop.html?cat=' + id + '" style="--tint:' + c.tint + ';--c:' + c.color + '"><img src="assets/img/brand/kid-' + c.kid + '.png" alt=""><span>' + LD.t('mg.all', { c: LD.L(c) }) + ' →</span></a>' +
        '</div></div>';
    };
    const brandMega = '<div class="mega"><div class="wrap mega-brands">' + LD.BRANDS.map((b) => '<a href="shop.html?brand=' + b.id + '" style="background:' + b.bg + '">' + LD.wordmark(b) + '<small>' + LD.L(b.tag) + '</small></a>').join('') + '</div></div>';
    const nav = [['girls', 'nav.girls'], ['boys', 'nav.boys'], ['baby', 'nav.baby'], ['outerwear', 'nav.outerwear'], ['shoes', 'nav.shoes']]
      .map(([id, k]) => '<div class="nav-item"><a href="shop.html?cat=' + id + '"' + (here === 'shop.html' && cat === id ? ' aria-current="page"' : '') + '>' + LD.t(k) + '</a>' + mega(id) + '</div>').join('') +
      '<div class="nav-item"><a href="index.html#brands">' + LD.t('nav.brands') + '</a>' + brandMega + '</div>';
    return '<div class="marquee" aria-label="' + LD.t('mq.label') + '"><div class="track">' + [0, 1].map(() => ['mq.1', 'mq.2', 'mq.3', 'mq.4', 'mq.5'].map((k) => '<span>' + LD.t(k) + '</span>').join('')).join('') + '</div></div>' +
      '<header class="site-head"><div class="wrap head-row">' +
      '<button class="icon-btn menu-btn" aria-label="' + LD.t('a.menu') + '" aria-expanded="false" id="menuBtn">' + ic.menu + '</button>' +
      '<nav class="nav" id="nav" aria-label="' + LD.t('a.main') + '">' + nav + '<a href="shop.html?cat=orderin" style="color:#B4122A">' + LD.t('nav.orderin') + '</a></nav>' +
      '<a class="brand" href="index.html" aria-label="Little Darlings"><img src="assets/img/brand/logo-800.png" alt="Little Darlings" width="800" height="327"></a>' +
      '<div class="tools"><button class="lang" id="langBtn" type="button" aria-label="' + LD.t('lang.label') + '" dir="ltr" data-on="' + (LD.isAr() ? 'ar' : 'en') + '"><i></i><span lang="en">EN</span><span lang="ar">AR</span></button>' +
      '<a class="icon-btn hide-s" href="shop.html" aria-label="' + LD.t('a.search') + '">' + ic.search + '</a>' +
      '<a class="icon-btn hide-s" href="#" aria-label="' + LD.t('a.account') + '">' + ic.user + '</a>' +
      '<a class="icon-btn" href="bag.html" aria-label="' + LD.t('a.bag') + '">' + ic.bag + '<span class="bag-count"></span></a></div>' +
      '</div><div class="rainbow"></div></header>';
  }
  function footer() {
    const kids = ['green', 'blue', 'purple', 'magenta', 'orange', 'red'].map((k) => '<img src="assets/img/brand/kid-' + k + '.png" alt="">').join('');
    return '<footer class="foot"><div class="kidsline" aria-hidden="true">' + kids + '</div><div class="wrap">' +
      '<div class="foot-grid"><div><h4 style="font-family:var(--display);font-size:28px;font-weight:600;color:#fff">' + LD.t('f.tag') + '</h4><p style="color:#BDB2AE;max-width:34ch;margin:0">' + LD.t('f.about') + '</p></div>' +
      '<div><h4>' + LD.t('f.shop') + '</h4>' + LD.CATS.map((c) => '<a href="shop.html?cat=' + c.id + '">' + LD.L(c) + '</a>').join('') + '</div>' +
      '<div><h4>' + LD.t('f.help') + '</h4><a href="project.html#delivery">' + LD.t('f.delivery') + '</a><a href="project.html#payment">' + LD.t('f.pay') + '</a><a href="product.html?id=garden#guide">' + LD.t('f.size') + '</a><a href="project.html#exchanges">' + LD.t('f.exch') + '</a></div>' +
      '<div><h4>' + LD.t('f.talk') + '</h4><a href="' + LD.waLink(LD.t('wa.hello')) + '" target="_blank" rel="noopener">WhatsApp +961 71 543 368</a><a href="https://www.instagram.com/littledarlings.lb/" target="_blank" rel="noopener">Instagram @littledarlings.lb</a><a href="project.html">' + LD.t('f.project') + '</a></div></div>' +
      '<div class="legal"><span>© 2026 Little Darlings · Lebanon</span><span>' + LD.t('f.preview') + '</span></div></div></footer>' +
      '<a class="wa-float" href="' + LD.waLink(LD.t('wa.hello')) + '" target="_blank" rel="noopener" aria-label="' + LD.t('a.wa') + '">' + ic.wa('#fff', 30) + '</a>' +
      '<a class="preview-pill" href="project.html"><i></i>' + LD.t('pill') + '</a>' +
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
    const price = p.orderIn ? '<a class="ask" href="product.html?id=' + p.id + '">' + ic.wa('#14612F', 18) + LD.t('c.ask') + '</a>'
      : '<div class="price"><b>' + LD.money(p.price) + '</b>' + (p.was ? '<s>' + LD.money(p.was) + '</s>' : '') + '<small>≈ ' + LD.lbp(p.price) + '</small></div>';
    const sw = p.colours.length > 1 ? '<div class="swatches" role="group" aria-label="' + LD.t('a.colours') + '">' + p.colours.map((s, i) => '<button class="sw" type="button" style="--hex:' + s.hex + '" aria-label="' + LD.esc(LD.L(s)) + '" title="' + LD.esc(LD.L(s)) + '" aria-pressed="' + (i === 0) + '" data-i="' + i + '"></button>').join('') + '</div>' : '';
    const quick = p.orderIn ? '' : '<div class="quick" aria-label="' + LD.t('a.quick') + '">' + Object.keys(c.stock).map((s) => '<button type="button" data-size="' + s + '"' + (c.stock[s] ? '' : ' disabled') + '>' + s + '</button>').join('') + '</div>';
    return '<article class="card" data-id="' + p.id + '" style="--tint:' + cat.tint + '"><a class="pic" href="product.html?id=' + p.id + '" aria-label="' + LD.esc(LD.L(p.name)) + '">' + badge + '<img src="' + c.imgs[0] + '" alt="' + LD.esc(LD.L(p.name) + ', ' + LD.L(c)) + '" loading="lazy"></a>' + quick +
      (p.brand ? '<p class="card-brand"><bdi>' + LD.brand(p.brand).name + '</bdi></p>' : '') + '<h3><a href="product.html?id=' + p.id + '">' + LD.esc(LD.L(p.name)) + '</a></h3>' + price + sw + '</article>';
  };
  LD.bindCards = (root) => {
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
      root.querySelectorAll('.card').forEach((card, i) => { card.classList.add('rv'); card.style.setProperty('--rd', (i % 4) * 70 + 'ms'); io.observe(card); });
    }
    root.querySelectorAll('.card').forEach((card) => {
      const p = LD.byId(card.dataset.id); let ci = 0;
      const pic = card.querySelector('.pic img'), quick = card.querySelector('.quick');
      card.querySelectorAll('.sw').forEach((b) => b.addEventListener('click', () => {
        ci = +b.dataset.i; const c = p.colours[ci];
        card.querySelectorAll('.sw').forEach((x) => x.setAttribute('aria-pressed', x === b));
        pic.style.opacity = 0; setTimeout(() => { pic.src = c.imgs[0]; pic.alt = LD.L(p.name) + ', ' + LD.L(c); pic.style.opacity = 1; }, 150);
        if (quick) quick.querySelectorAll('button').forEach((q) => { q.disabled = !c.stock[q.dataset.size]; });
      }));
      if (quick) quick.querySelectorAll('button').forEach((q) => q.addEventListener('click', () => LD.addToBag(p.id, p.colours[ci].id, q.dataset.size, 1)));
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
    const mb = document.getElementById('menuBtn');
    if (mb) mb.addEventListener('click', () => { const n = document.getElementById('nav'); const o = n.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  }
  function render() { applyStatic(); chrome(); if (window.renderPage) window.renderPage(); document.querySelectorAll('.flip').forEach((s) => { s.style.transform = LD.isAr() ? 'scaleX(-1)' : ''; }); }
  LD.render = render;
  window.addEventListener('scroll', () => { const h = document.querySelector('.site-head'); if (h) h.classList.toggle('scrolled', scrollY > 10); }, { passive: true });
  document.addEventListener('DOMContentLoaded', render);
})();
