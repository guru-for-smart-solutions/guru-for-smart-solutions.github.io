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
