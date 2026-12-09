/* Guru smart header: slides away while reading downwards, returns the moment you scroll up (or reach the top,
   focus the menu, or move the pointer to the top edge). Adds a soft glass state and a thin reading-progress line. */
(function (w, d) {
  'use strict';
  var header = d.querySelector('.site-header'); if (!header) return;
  var root = d.documentElement, hidden = false, lastY = w.pageYOffset || 0, acc = 0, ticking = false;

  var bar = d.createElement('div'); bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true'); d.body.appendChild(bar);

  function menuOpen() { var b = d.getElementById('lang-btn'), c = d.getElementById('contact-btn'); var m = d.getElementById('menu-btn'); return (!!m && m.getAttribute('aria-expanded') === 'true') || (!!b && b.getAttribute('aria-expanded') === 'true') || (!!c && c.getAttribute('aria-expanded') === 'true'); }
  function focusInside() { return header.contains(d.activeElement) && d.activeElement !== d.body; }

  function setHidden(v) {
    if (v === hidden) return;
    hidden = v;
    header.classList.toggle('is-hidden', v);
    root.classList.toggle('hdr-hidden', v);
  }

  function update() {
    ticking = false;
    var y = Math.max(0, w.pageYOffset || root.scrollTop || 0), dy = y - lastY, max = root.scrollHeight - w.innerHeight;
    lastY = y;
    header.classList.toggle('is-scrolled', y > 8);
    bar.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);

    if (y < 90 || menuOpen() || focusInside()) { acc = 0; setHidden(false); return; }
    if (dy === 0) return;
    if ((dy > 0) !== (acc > 0)) acc = 0;     /* direction changed: start counting again */
    acc += dy;
    if (acc > 10) setHidden(true);           /* a deliberate scroll down */
    else if (acc < -10) setHidden(false);    /* any deliberate scroll up */
  }
  function onScroll() { if (!ticking) { ticking = true; w.requestAnimationFrame(update); } }

  w.addEventListener('scroll', onScroll, { passive: true });
  w.addEventListener('resize', onScroll, { passive: true });
  header.addEventListener('focusin', function () { acc = 0; setHidden(false); });
  d.addEventListener('mousemove', function (e) { if (hidden && e.clientY <= 10) { acc = 0; setHidden(false); } }, { passive: true });
  d.addEventListener('keydown', function (e) { if (e.key === 'Home' || e.key === 'PageUp') { acc = 0; } });
  w.addEventListener('pageshow', function () { lastY = w.pageYOffset || 0; update(); });
  update();
})(window, document);

/* Mobile menu: a button next to the theme toggle; the panel copies the (already translated) header links when opened. */
(function (w, d) {
  'use strict';
  var header = d.querySelector('.site-header'), actions = header && header.querySelector('.actions'), nav = header && header.querySelector('.nav');
  if (!actions || !nav) return;
  var T = { ar: ['القائمة', 'تواصل معنا على واتساب', 'راسلنا على البريد'], en: ['Menu', 'Contact us on WhatsApp', 'Email us'], es: ['Menú', 'Escríbenos por WhatsApp', 'Envíanos un correo'], de: ['Menü', 'Kontakt über WhatsApp', 'E-Mail schreiben'] };
  var btn = d.createElement('button'), pop = d.createElement('nav');
  btn.type = 'button'; btn.id = 'menu-btn'; btn.className = 'icon-btn menu-btn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'menu-pop');
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  pop.id = 'menu-pop'; pop.className = 'menu-pop'; pop.hidden = true;
  actions.appendChild(btn); header.appendChild(pop);
  function t() { return T[d.documentElement.lang] || T.ar; }
  function label() { btn.setAttribute('aria-label', t()[0]); }
  function set(open) {
    if (open) {
      pop.innerHTML = '';
      [].forEach.call(nav.querySelectorAll('a'), function (a) { if (!/#reviews$/.test(a.getAttribute('href')) || d.documentElement.classList.contains('has-reviews')) pop.appendChild(a.cloneNode(true)); });
      [['btn btn-gold', 'https://wa.me/201023290481', t()[1]], ['btn btn-ghost', 'mailto:customer.care.withme@gmail.com', t()[2]]].forEach(function (x) {
        var a = d.createElement('a'); a.className = x[0]; a.href = x[1]; a.textContent = x[2]; if (/^https/.test(x[1])) { a.target = '_blank'; a.rel = 'noopener'; } pop.appendChild(a);
      });
    }
    pop.hidden = !open; btn.setAttribute('aria-expanded', String(open));
  }
  btn.addEventListener('click', function () { set(pop.hidden); });
  d.addEventListener('click', function (e) { if (!pop.hidden && !btn.contains(e.target) && (!pop.contains(e.target) || e.target.closest('a'))) set(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { set(false); btn.focus(); } });
  w.addEventListener('resize', function () { if (w.innerWidth > 900) set(false); });
  label();
  if (w.MutationObserver) new MutationObserver(function () { set(false); label(); }).observe(d.documentElement, { attributes: true, attributeFilter: ['lang'] });
})(window, document);
