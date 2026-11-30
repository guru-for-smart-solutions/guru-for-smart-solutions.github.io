/* Guru 3D side buttons: the two fixed contact buttons tilt toward the mouse / finger like a real glass orb,
   get pulled slightly toward the cursor when it is near (magnetic), the logo floats above the tile (parallax),
   a light reflection follows the pointer, and a press pushes the button in. Springs back smoothly.
   Pure CSS variables on .fab (see styles.css, "premium 3D side buttons"). Off for prefers-reduced-motion. */
(function (w, d) {
  'use strict';
  if (w.matchMedia && w.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var NEAR = 130, MAXTILT = 22, items = [], raf = 0, mouse = null;

  function bind(el) {
    var s = { el: el, rx: 0, ry: 0, tx: 0, ty: 0, mx: 34, my: 24, px: 0, py: 0, trx: 0, try_: 0, ttx: 0, tty: 0, tmx: 34, tmy: 24, tpx: 0, tpy: 0, held: false };
    items.push(s);
    el.addEventListener('pointerdown', function (e) {
      s.held = true; el.classList.add('is-down');
      if (e.pointerType !== 'mouse') aim(s, e.clientX, e.clientY, 1.15);
      kick();
    });
    function up() { s.held = false; el.classList.remove('is-down'); if (!mouse) rest(s); kick(); }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') up(); });
    el.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' && s.held) { aim(s, e.clientX, e.clientY, 1.15); kick(); } });
    el.addEventListener('focus', function () { s.trx = -8; s.try_ = 0; kick(); });
    el.addEventListener('blur', function () { rest(s); kick(); });
  }

  function aim(s, x, y, k) {
    var r = s.el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var nx = clamp((x - cx) / (r.width / 2 + NEAR * .35), -1, 1), ny = clamp((y - cy) / (r.height / 2 + NEAR * .35), -1, 1);
    s.try_ = nx * MAXTILT * k; s.trx = -ny * MAXTILT * k;
    s.ttx = nx * 7; s.tty = ny * 7;
    s.tmx = 50 + nx * 38; s.tmy = 50 + ny * 38;
    s.tpx = -nx * 4.5; s.tpy = -ny * 4.5;
  }
  function rest(s) { s.trx = s.try_ = s.ttx = s.tty = s.tpx = s.tpy = 0; s.tmx = 34; s.tmy = 24; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function onMouse(e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    mouse = { x: e.clientX, y: e.clientY };
    items.forEach(function (s) {
      var r = s.el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < r.width / 2 + NEAR) aim(s, e.clientX, e.clientY, dist < r.width / 2 ? 1 : .7); else if (!s.held) rest(s);
    });
    kick();
  }
  function onLeave() { mouse = null; items.forEach(function (s) { if (!s.held) rest(s); }); kick(); }

  function tick() {
    var busy = false;
    items.forEach(function (s) {
      var f = .16;
      s.rx += (s.trx - s.rx) * f; s.ry += (s.try_ - s.ry) * f; s.tx += (s.ttx - s.tx) * f; s.ty += (s.tty - s.ty) * f;
      s.mx += (s.tmx - s.mx) * .22; s.my += (s.tmy - s.my) * .22; s.px += (s.tpx - s.px) * f; s.py += (s.tpy - s.py) * f;
      var st = s.el.style;
      st.setProperty('--rx', s.rx.toFixed(2) + 'deg'); st.setProperty('--ry', s.ry.toFixed(2) + 'deg');
      st.setProperty('--tx', s.tx.toFixed(2) + 'px'); st.setProperty('--ty', s.ty.toFixed(2) + 'px');
      st.setProperty('--mx', s.mx.toFixed(1) + '%'); st.setProperty('--my', s.my.toFixed(1) + '%');
      st.setProperty('--px', s.px.toFixed(2) + 'px'); st.setProperty('--py', s.py.toFixed(2) + 'px');
      if (Math.abs(s.trx - s.rx) + Math.abs(s.try_ - s.ry) + Math.abs(s.ttx - s.tx) + Math.abs(s.tty - s.ty) + Math.abs(s.tmx - s.mx) > .05) busy = true;
    });
    raf = busy ? w.requestAnimationFrame(tick) : 0;
  }
  function kick() { if (!raf) raf = w.requestAnimationFrame(tick); }

  function init() {
    var list = d.querySelectorAll('.fab'); if (!list.length) return false;
    Array.prototype.forEach.call(list, bind);
    d.addEventListener('pointermove', onMouse, { passive: true });
    d.documentElement.addEventListener('mouseleave', onLeave);
    w.addEventListener('blur', onLeave);
    return true;
  }
  /* the buttons are created by guru-contact.js; wait for them */
  if (!init()) { var n = 0, t = w.setInterval(function () { if (init() || ++n > 40) w.clearInterval(t); }, 150); }
})(window, document);
