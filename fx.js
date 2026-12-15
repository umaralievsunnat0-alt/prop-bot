/* fx.js: effekt dvigateli (zarrachalar, 3D burilish, ripple, spotlight, ticker, haptic).
   G'oyalar Aceternity UI (Stars Background, Shooting Stars, Comet/Glare Card) va Magic UI (Particles, Magic Card,
   Number Ticker, Confetti, Ripple) komponentlaridan olingan (MIT), toza JS ga moslab qayta yozilgan. */
(function () {
  'use strict';
  var D = document, TAU = Math.PI * 2;
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var rm = function () { return !!(D.body && D.body.classList.contains('rm')); };
  var insts = new Set(), raf = 0, last = 0, MAXI = 3;

  /* ---------- doimiy zarrachali fonlar ---------- */
  var K = {
    galaxy: {
      init: function (i) {
        i.p = []; var cols = ['#ffffff', '#bcd0ff', '#e2b8ff'];
        for (var k = 0; k < 26; k++) i.p.push({ x: rnd(0, i.w), y: rnd(0, i.h), r: rnd(.5, 1.5) * i.d, t: rnd(0, TAU), s: rnd(.8, 2.4), c: cols[k % 3] });
        i.sh = null; i.nx = rnd(.6, 2);
      },
      step: function (i, dt, c) {
        i.p.forEach(function (s) {
          s.t += s.s * dt; c.globalAlpha = .3 + .7 * Math.abs(Math.sin(s.t)); c.fillStyle = s.c;
          c.beginPath(); c.arc(s.x, s.y, s.r, 0, TAU); c.fill();
        });
        i.nx -= dt;
        if (!i.sh && i.nx <= 0) i.sh = { x: rnd(i.w * .3, i.w), y: rnd(0, i.h * .4), vx: -rnd(260, 380) * i.d, vy: rnd(130, 200) * i.d, l: 0 };
        if (i.sh) {
          var s = i.sh; s.x += s.vx * dt; s.y += s.vy * dt; s.l += dt;
          var g = c.createLinearGradient(s.x, s.y, s.x - s.vx * .12, s.y - s.vy * .12);
          g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          c.globalAlpha = 1; c.strokeStyle = g; c.lineWidth = 1.6 * i.d;
          c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * .12, s.y - s.vy * .12); c.stroke();
          if (s.x < -20 || s.y > i.h + 20 || s.l > 1.6) { i.sh = null; i.nx = rnd(2.5, 5); }
        }
      }
    },
    fire: {
      init: function (i) { i.p = []; i.acc = 0; },
      step: function (i, dt, c) {
        i.acc = Math.min(i.acc + dt * 16, 2);
        while (i.acc > 1 && i.p.length < 28) {
          i.acc--; i.p.push({ x: rnd(0, i.w), y: i.h + 4, vx: rnd(-8, 8) * i.d, vy: -rnd(28, 70) * i.d, l: 0, m: rnd(1.1, 2.2), r: rnd(1, 2.6) * i.d, w: rnd(0, TAU) });
        }
        for (var k = i.p.length - 1; k >= 0; k--) {
          var p = i.p[k]; p.l += dt; p.w += dt * 4; p.x += (p.vx + Math.sin(p.w) * 10 * i.d) * dt; p.y += p.vy * dt;
          var u = p.l / p.m; if (u >= 1) { i.p.splice(k, 1); continue; }
          c.globalAlpha = (1 - u) * .9; c.fillStyle = u < .35 ? '#ffe08a' : u < .7 ? '#ff9a3c' : '#ff4d00';
          c.beginPath(); c.arc(p.x, p.y, p.r * (1 - u * .5), 0, TAU); c.fill();
        }
      }
    },
    ice: {
      init: function (i) {
        i.p = [];
        for (var k = 0; k < 20; k++) i.p.push({ x: rnd(0, i.w), y: rnd(0, i.h), r: rnd(.8, 2.2) * i.d, vy: rnd(8, 22) * i.d, w: rnd(0, TAU), t: rnd(0, TAU) });
      },
      step: function (i, dt, c) {
        i.p.forEach(function (p) {
          p.w += dt * 1.5; p.t += dt * 2; p.y += p.vy * dt; p.x += Math.sin(p.w) * 10 * i.d * dt;
          if (p.y > i.h + 4) { p.y = -4; p.x = rnd(0, i.w); }
          c.globalAlpha = .55 + .4 * Math.sin(p.t); c.fillStyle = '#e8fbff';
          c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill();
        });
      }
    }
  };

  function loop(t) {
    raf = 0;
    var dt = Math.min(.05, (t - last) / 1000 || 0); last = t; var any = false;
    insts.forEach(function (i) {
      if (!i.cv.isConnected) { insts['delete'](i); return; }
      if (!i.vis) return;
      any = true; i.c.clearRect(0, 0, i.w, i.h); K[i.kind].step(i, dt, i.c); i.c.globalAlpha = 1;
    });
    if (any && !D.hidden && !rm()) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && !rm() && !D.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  D.addEventListener('visibilitychange', kick);

  function live() { var n = 0; insts.forEach(function (i) { if (i.cv.isConnected) n++; else insts['delete'](i); }); return n; }

  function mount(cv) {
    if (cv._fx) return;
    var kind = cv.getAttribute('data-fx'); if (!K[kind]) return;
    if (live() >= MAXI) return;
    var r = cv.parentElement.getBoundingClientRect(); if (!r.width || !r.height) return;
    var d = Math.min(window.devicePixelRatio || 1, 1.5);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    var i = { cv: cv, c: cv.getContext('2d'), kind: kind, w: cv.width, h: cv.height, d: d, vis: true };
    cv._fx = i; K[kind].init(i); insts.add(i);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { i.vis = es[0].isIntersecting; if (i.vis) kick(); }).observe(cv);
    }
    if (rm()) K[kind].step(i, 0, i.c); else kick();
  }
  function scan(root) { (root || D).querySelectorAll('canvas[data-fx]').forEach(mount); }

  /* ---------- bir martalik effektlar (konfetti, uchqun, qor, yulduz) ---------- */
  function burst(host, kind) {
    if (rm() || !host) return;
    var cv = D.createElement('canvas'); cv.className = 'fxb'; host.appendChild(cv);
    var r = host.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 1.5);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    var c = cv.getContext('2d'), W = cv.width, H = cv.height, P = [], N = kind === 'snow' ? 60 : kind === 'stars' ? 34 : 70;
    var cols = ['#3ddc97', '#ffd166', '#ef476f', '#4fa3ff', '#a45bff', '#ffffff'];
    for (var k = 0; k < N; k++) {
      var p = { l: 0, m: rnd(1.2, 2.1), r: rnd(2, 5) * d, rot: rnd(0, TAU), vr: rnd(-6, 6), c: cols[k % cols.length] };
      if (kind === 'confetti') { p.x = W / 2; p.y = H * .45; var a = rnd(-Math.PI * .95, -Math.PI * .05), v = rnd(140, 380) * d; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v; p.g = 520 * d; }
      else if (kind === 'sparks') { p.x = W / 2; p.y = H / 2; var b = rnd(0, TAU), w = rnd(60, 260) * d; p.vx = Math.cos(b) * w; p.vy = Math.sin(b) * w; p.g = 120 * d; p.c = ['#ffe08a', '#ff9a3c', '#ffffff'][k % 3]; }
      else if (kind === 'snow') { p.x = rnd(0, W); p.y = -rnd(0, H * .5); p.vx = rnd(-20, 20) * d; p.vy = rnd(60, 150) * d; p.g = 0; p.c = '#e8fbff'; p.r = rnd(1.5, 3.5) * d; }
      else { p.x = rnd(0, W); p.y = -rnd(0, H * .5); p.vx = rnd(-15, 15) * d; p.vy = rnd(70, 160) * d; p.g = 0; p.c = ['#ffe08a', '#fff', '#ffd166'][k % 3]; p.r = rnd(4, 8) * d; }
      P.push(p);
    }
    var t0 = performance.now(), el = 0;
    (function f(t) {
      var dt = Math.min(.05, (t - t0) / 1000); t0 = t; el += dt; c.clearRect(0, 0, W, H); var alive = 0;
      P.forEach(function (p) {
        p.l += dt; if (p.l > p.m) return; alive++;
        p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        c.globalAlpha = Math.max(0, 1 - p.l / p.m); c.fillStyle = p.c; c.strokeStyle = p.c;
        if (kind === 'confetti') { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); c.restore(); }
        else if (kind === 'sparks') { c.lineWidth = 1.5 * d; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * .04, p.y - p.vy * .04); c.stroke(); }
        else if (kind === 'snow') { c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill(); }
        else { c.save(); c.translate(p.x, p.y); c.rotate(p.rot * .3); c.beginPath(); for (var j = 0; j < 8; j++) { var rr = j % 2 ? p.r * .4 : p.r; c.lineTo(Math.cos(j * Math.PI / 4) * rr, Math.sin(j * Math.PI / 4) * rr); } c.closePath(); c.fill(); c.restore(); }
      });
      if (alive && el < 2.4) requestAnimationFrame(f); else cv.remove();
    })(t0);
  }

  /* ---------- 3D burilish va yaltirash (Comet / Glare Card g'oyasi) ---------- */
  var tcur = null;
  function tiltReset(el) { if (!el) return; el.style.transition = 'transform .45s cubic-bezier(.2,.8,.2,1)'; el.style.transform = ''; }
  function tiltMove(e) {
    var t = e.target.closest ? e.target.closest('[data-tilt]') : null;
    if (tcur && tcur !== t) { tiltReset(tcur); tcur = null; }
    if (!t || rm()) return;
    var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    var mx = parseFloat(t.getAttribute('data-tilt')) || 10;
    t.style.transition = 'transform .08s linear';
    t.style.transform = 'perspective(700px) rotateX(' + ((.5 - y) * mx).toFixed(2) + 'deg) rotateY(' + ((x - .5) * mx * 1.2).toFixed(2) + 'deg) scale(1.03)';
    t.style.setProperty('--gx', (x * 100).toFixed(0) + '%'); t.style.setProperty('--gy', (y * 100).toFixed(0) + '%');
    tcur = t;
  }
  function tiltEnd() { if (tcur) { tiltReset(tcur); tcur = null; } }

  /* ---------- Magic Card yorug'ligi, ripple, haptic ---------- */
  var lastH = 0;
  function H(k) {
    var n = Date.now(); if (n - lastH < 70) return; lastH = n;
    try {
      var h = Telegram.WebApp.HapticFeedback;
      if (k === 'ok') h.notificationOccurred('success'); else if (k === 'warn') h.notificationOccurred('warning');
      else if (k === 'sel') h.selectionChanged(); else h.impactOccurred('light');
    } catch (e) { }
  }
  function ripple(t, e) {
    if (rm()) return;
    var r = t.getBoundingClientRect(), s = D.createElement('span'), z = Math.max(r.width, r.height) * 1.6;
    s.className = 'rip'; s.style.width = s.style.height = z + 'px';
    s.style.left = (e.clientX - r.left - z / 2) + 'px'; s.style.top = (e.clientY - r.top - z / 2) + 'px';
    t.appendChild(s); setTimeout(function () { s.remove(); }, 650);
  }
  D.addEventListener('pointerdown', function (e) {
    var t = e.target.closest ? e.target.closest('button,.chip,.tile,.tabs a,.symc') : null;
    if (t) ripple(t, e);
    if (e.target.closest && e.target.closest('[data-a],[data-t]')) H('sel');
    tiltMove(e);
  }, { passive: true });
  D.addEventListener('pointermove', function (e) {
    tiltMove(e);
    var c = e.target.closest ? e.target.closest('.card') : null;
    if (c) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
  }, { passive: true });
  D.addEventListener('pointerup', tiltEnd, { passive: true });
  D.addEventListener('pointercancel', tiltEnd, { passive: true });

  /* ---------- Number Ticker ---------- */
  function tick(root) {
    (root || D).querySelectorAll('[data-tick]').forEach(function (el) {
      if (el._tk) return; el._tk = 1;
      var to = parseFloat(el.getAttribute('data-tick')), dec = parseInt(el.getAttribute('data-dec') || '1', 10), tpl = el.getAttribute('data-fmt') || '{v}';
      var set = function (v) { el.textContent = tpl.replace('{v}', v.toFixed(dec)); };
      if (rm() || isNaN(to)) { set(isNaN(to) ? 0 : to); return; }
      var t0 = performance.now();
      (function f(t) { var u = Math.min(1, (t - t0) / 800), e = 1 - Math.pow(1 - u, 3); set(to * e); if (u < 1) requestAnimationFrame(f); })(t0);
    });
  }

  function setRM(v) { D.body.classList.toggle('rm', !!v); if (!v) { insts.forEach(function (i) { i.vis = true; }); kick(); } }

  window.FX = { scan: scan, burst: burst, tick: tick, H: H, setRM: setRM };
})();
