/* Mr. Josef page: sticky "start" bar on phones (shown after the hero, hidden near the final call to action)
   and a light reveal on scroll. No dependencies. */
(function (w, d) {
  'use strict';
  var bar = d.getElementById('mj-bar'), hero = d.querySelector('.mj-hero'), end = d.getElementById('start');
  var root = d.documentElement, pastHero = false, atEnd = false;
  function apply() {
    var on = pastHero && !atEnd;
    if (!bar) return;
    bar.hidden = false;
    bar.classList.toggle('on', on);
    root.classList.toggle('mj-bar-on', on);
  }
  if (bar && 'IntersectionObserver' in w) {
    if (hero) new IntersectionObserver(function (e) { pastHero = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; apply(); }, { threshold: 0 }).observe(hero);
    if (end) new IntersectionObserver(function (e) { atEnd = e[0].isIntersecting; apply(); }, { threshold: 0.15 }).observe(end);
  }
  var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = d.querySelectorAll('.mj-ba-row,.mj-step,.mj-feat,.mj-who,.mj-trc,.mj-chip,.mj-q,.mj-price');
  if (!reduce && 'IntersectionObserver' in w) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    Array.prototype.forEach.call(items, function (el) { el.classList.add('mj-rv'); io.observe(el); });
  }
})(window, document);

/* Phones only: the explanatory sections keep their title and intro; the details open with a button. */
(function (w, d) {
  'use strict';
  var IDS = ['why', 'how', 'features', 'platforms', 'for', 'trust'];
  var L = { ar: ['عرض التفاصيل', 'إخفاء التفاصيل'], en: ['Show details', 'Hide details'], es: ['Ver detalles', 'Ocultar detalles'], de: ['Details anzeigen', 'Details ausblenden'] };
  var mq = w.matchMedia ? w.matchMedia('(max-width:700px)') : null;
  var items = [];
  function t(i) { return (L[d.documentElement.lang] || L.ar)[i]; }
  IDS.forEach(function (id) {
    var sec = d.getElementById(id), wrap = sec && sec.querySelector('.wrap'), head = wrap && wrap.querySelector('header');
    if (!head) return;
    var fold = d.createElement('div'), btn = d.createElement('button');
    fold.className = 'mj-fold'; btn.type = 'button'; btn.className = 'mj-more'; btn.setAttribute('aria-expanded', 'false');
    while (head.nextSibling) fold.appendChild(head.nextSibling);
    fold.id = 'fold-' + id; btn.setAttribute('aria-controls', fold.id);
    wrap.appendChild(btn); wrap.appendChild(fold);
    btn.addEventListener('click', function () { set(it, btn.getAttribute('aria-expanded') !== 'true'); });
    var it = { sec: sec, fold: fold, btn: btn }; items.push(it);
  });
  function set(it, open) { it.sec.classList.toggle('mj-open', open); it.btn.setAttribute('aria-expanded', String(open)); it.btn.textContent = t(open ? 1 : 0); }
  function refresh() { items.forEach(function (it) { it.btn.textContent = t(it.btn.getAttribute('aria-expanded') === 'true' ? 1 : 0); }); }
  function openFor(hash) { var el = hash && d.querySelector(hash.replace(/[^#\w-]/g, '')); items.forEach(function (it) { if (el && it.sec.contains(el)) set(it, true); }); }
  refresh();
  if (w.MutationObserver) new MutationObserver(refresh).observe(d.documentElement, { attributes: true, attributeFilter: ['lang'] });
  w.addEventListener('hashchange', function () { openFor(location.hash); });
  openFor(location.hash);
  d.documentElement.classList.add('mj-folds');
})(window, document);
