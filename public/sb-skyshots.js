/*!
 * SB Sky-Shots  |  Real aerial-shell fireworks engine (vanilla JS, no dependencies)
 * ---------------------------------------------------------------------------
 *  Usage:
 *    SBSkyShots.init({ container: document.querySelector('#hero') });
 *    SBSkyShots.finale();            // call on LIVE DEMO click
 *    SBSkyShots.setEnabled(false);   // Crackers OFF toggle
 *    SBSkyShots.setSound(true);      // call inside a click handler
 *    SBSkyShots.setTheme('day');     // 'night' (default) or 'day'
 *    SBSkyShots.destroy();
 *
 *  IMPORTANT: the hero CONTENT (navbar, text, buttons, cards) must be
 *  position:relative with z-index >= 2 so it stays above the canvas layer.
 */
(function (root) {
  'use strict';

  /* ============================ CONFIG ============================ */
  var CFG = {
    container: null,            // element to cover. null = whole viewport (fixed)
    zIndex: 1,
    storageKey: 'sb-skyshots-on',  // localStorage key for ON/OFF
    maxParticles: 2600,
    maxParticlesMobile: 1000,
    bloom: true,                // soft glow layer
    smoke: true,
    sound: false,               // muted by default
    burstSize: [0.15, 0.30],    // shell radius as fraction of container width
    burstZone: { top: 0.08, bottom: 0.52, left: 0.05, right: 0.95 }, // where shells open
    launchFromY: [0.86, 0.98],  // launch height (fraction of container height)
    showGap: [6, 10],           // seconds of quiet between shows
    avoid: [],                  // selectors bursts try to stay away from, e.g. ['h1', '.dashboard-card']
    ignoreClick: 'a,button,input,textarea,select,label,[data-no-fw]',
    clickToLaunch: true,
    respectReducedMotion: true,
    autoStart: true,
    introFinale: true,          // short finale when the page loads
    shellWeights: {             // higher = more common
      peony: 16, chrysanthemum: 20, willow: 16, palm: 8, ring: 8, crossette: 8,
      pistil: 8, strobe: 4, horsetail: 5, heart: 2, star: 2, double: 7
    }
  };

  /* ============================ HELPERS =========================== */
  var TAU = Math.PI * 2;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[(Math.random() * a.length) | 0]; }
  function mixOpts(base, o) { var r = {}, k; for (k in base) r[k] = base[k]; for (k in (o || {})) r[k] = o[k]; return r; }
  function weighted(w) {
    var t = 0, k; for (k in w) t += w[k];
    var r = Math.random() * t; for (k in w) { r -= w[k]; if (r <= 0) return k; }
    return 'peony';
  }

  var COL = {
    gold: [255, 190, 40], saffron: [255, 140, 40], white: [255, 255, 255], green: [70, 235, 70],
    red: [255, 50, 60], blue: [70, 140, 255], magenta: [255, 70, 210], silver: [215, 228, 255],
    lime: [175, 255, 70], cyan: [50, 235, 255], orange: [255, 110, 30]
  };
  var SETS = [
    ['gold'], ['gold'], ['saffron'], ['red'], ['blue'], ['magenta'], ['silver'], ['lime'], ['cyan'], ['green'],
    ['saffron', 'white', 'green'], ['saffron', 'white', 'green'], ['gold', 'red'], ['blue', 'white'],
    ['magenta', 'cyan'], ['gold', 'saffron']
  ];
  function palette() { return pick(SETS).map(function (n) { return COL[n]; }); }

  /* ============================ ENGINE ============================ */
  var S = null; // single instance state

  function init(opts) {
    if (S) destroy();
    var o = mixOpts(CFG, opts);
    var host = o.container || null;
    var fixed = !host;
    if (!host) host = document.body;
    if (!fixed && getComputedStyle(host).position === 'static') host.style.position = 'relative';

    var reduce = o.respectReducedMotion !== false && root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var stored = null;
    try { stored = localStorage.getItem(o.storageKey); } catch (e) {}
    var enabled = !(stored === '0' || stored === 'off' || stored === 'false');

    var wrap = document.createElement('div');
    wrap.className = 'sb-skyshots';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.cssText = 'position:' + (fixed ? 'fixed' : 'absolute') + ';inset:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:' + o.zIndex + ';';
    function mk(blend) {
      var c = document.createElement('canvas');
      c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:' + blend + ';';
      wrap.appendChild(c); return c;
    }
    var cFlash = mk('screen');   // sky / skyline illumination + smoke
    var cBloom = mk('screen');   // blurred glow copy
    var cMain = mk('screen');    // trails + stars
    cBloom.style.filter = 'blur(7px) brightness(1.35)';
    cBloom.style.display = o.bloom ? 'block' : 'none';
    host.insertBefore(wrap, host.firstChild);

    var ctx = cMain.getContext('2d');
    var fctx = cFlash.getContext('2d');
    var bctx = cBloom.getContext('2d');

    var st = S = {
      o: o, host: host, wrap: wrap, fixed: fixed,
      W: 0, H: 0, dpr: 1, sc: 1, bw: 0, bh: 0,
      P: [], pool: [], rockets: [], flashes: [], smokes: [], events: [],
      clock: 0, last: 0, raf: 0, running: false, visible: true,
      enabled: enabled && !reduce, reduce: reduce, q: 1, ema: 0.0167, frame: 0,
      theme: 'night', soundOn: !!o.sound, audio: null, noise: null,
      mobile: Math.min(root.innerWidth, root.innerHeight) < 700 || /Mobi|Android/i.test(navigator.userAgent),
      avoidRects: [], avoidT: 0, showRunning: false
    };

    /* ---------- sizing ---------- */
    function resize() {
      var r = fixed ? { width: root.innerWidth, height: root.innerHeight } : host.getBoundingClientRect();
      st.W = Math.max(320, r.width); st.H = Math.max(240, r.height);
      st.dpr = Math.min(2, root.devicePixelRatio || 1);
      st.sc = st.W / 1400;
      cMain.width = cFlash.width = (st.W * st.dpr) | 0;
      cMain.height = cFlash.height = (st.H * st.dpr) | 0;
      st.bw = (st.W / 2) | 0; st.bh = (st.H / 2) | 0;
      cBloom.width = st.bw; cBloom.height = st.bh;
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
      fctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
    }
    resize();
    st.ro = root.ResizeObserver ? new ResizeObserver(resize) : null;
    if (st.ro) st.ro.observe(fixed ? document.documentElement : host); else root.addEventListener('resize', resize);

    /* ---------- particles ---------- */
    function cap() { return (st.mobile ? o.maxParticlesMobile : o.maxParticles) * st.q; }

    function spawn(x, y, vx, vy, p) {
      if (st.P.length >= cap()) return null;
      var q = st.pool.pop() || {};
      q.x = q.tx = x; q.y = q.ty = y; q.vx = vx; q.vy = vy;
      q.r = p.c[0]; q.g = p.c[1]; q.b = p.c[2];
      q.drag = p.drag; q.gr = p.gr; q.k = p.k; q.w = p.w; q.life = p.life; q.age = 0;
      q.br = p.br == null ? 1 : p.br; q.tw = !!p.tw; q.glit = !!p.glit; q.split = !!p.split;
      q.strobe = !!p.strobe; q.cool = p.cool !== false; q.ph = Math.random() * TAU; q.did = false; q.d = p.d || 1;
      st.P.push(q); return q;
    }

    function spark(x, y, vx, vy, life, c, w, br) {
      spawn(x, y, vx, vy, { c: c, drag: 0.93, gr: 0.03 * st.sc, k: 0.45, w: w, life: life, br: br == null ? 0.8 : br, tw: true, cool: false });
    }

    /* ---------- lighting ---------- */
    function flash(x, y, r, c, a, life) { st.flashes.push({ x: x, y: y, r: r, c: c, a: a, life: life, age: 0 }); }

    function smoke(x, y, r, d) {
      if (!o.smoke || st.q < 0.6) return;
      for (var i = 0; i < 3; i++) {
        st.smokes.push({ x: x + rnd(-r, r) * 0.5, y: y + rnd(-r, r) * 0.4, r: r * rnd(0.5, 0.9), vx: rnd(-6, 10) * st.sc, vy: rnd(-2, 3) * st.sc,
          a: 0.05 * d, age: 0, life: rnd(6, 9) });
      }
    }

    /* ---------- generic burst ---------- */
    // dirFn(i,n) -> [dx,dy] (fraction of radius, magnitude <= 1)
    function burst(x, y, R, p) {
      var n = Math.max(12, (p.n * st.q) | 0), drag = p.drag, v0 = R * (1 - drag);
      for (var i = 0; i < n; i++) {
        var dv = p.dir(i, n), jit = 1 + rnd(-0.05, 0.05);
        var c = p.cols[p.colorFn ? p.colorFn(i, n) : (Math.random() * p.cols.length) | 0];
        spawn(x, y, dv[0] * v0 * jit, dv[1] * v0 * jit, {
          c: c, drag: drag, gr: (p.gr || 1) * 0.035 * st.sc, k: p.k, w: p.w * Math.max(0.8, p.d),
          life: rnd(p.life[0], p.life[1]), br: 0.55 + 0.45 * p.d, tw: p.tw !== false, glit: p.glit, split: p.split, strobe: p.strobe, d: p.d
        });
      }
    }
    function sphere() { var u = Math.random() * 2 - 1, th = Math.random() * TAU, s = Math.sqrt(1 - u * u); var m = 0.9 + Math.random() * 0.1; return [s * Math.cos(th) * m, s * Math.sin(th) * m]; }
    function ringDir(tilt, rot) {
      return function (i, n) { var a = i / n * TAU, x = Math.cos(a), y = Math.sin(a) * tilt, cr = Math.cos(rot), sr = Math.sin(rot); return [x * cr - y * sr, x * sr + y * cr]; };
    }

    /* ---------- shell types ---------- */
    var TYPES = {
      peony: function (x, y, R, d, cols) { burst(x, y, R, { n: 210, drag: 0.955, life: [1.5, 2.3], k: 0.38, w: 2.4, cols: cols, dir: sphere, d: d }); },
      chrysanthemum: function (x, y, R, d, cols) { burst(x, y, R, { n: 240, drag: 0.957, life: [2.2, 3.2], k: 0.1, w: 2, cols: cols, dir: sphere, glit: true, d: d }); },
      willow: function (x, y, R, d) { burst(x, y, R * 0.85, { n: 180, drag: 0.968, gr: 1.7, life: [3.4, 4.8], k: 0.045, w: 2, cols: [COL.gold, COL.saffron], dir: sphere, glit: true, d: d }); },
      horsetail: function (x, y, R, d) { burst(x, y, R * 0.6, { n: 120, drag: 0.972, gr: 2.4, life: [3.2, 4.2], k: 0.05, w: 2.2, cols: [COL.gold, COL.orange], dir: sphere, glit: true, d: d }); },
      palm: function (x, y, R, d, cols) {
        var arms = pick([6, 7, 8]), base = rnd(0, TAU), ang = [], i;
        for (i = 0; i < arms; i++) ang.push(base + i / arms * TAU + rnd(-0.08, 0.08));
        burst(x, y, R, { n: arms * 28, drag: 0.964, gr: 1.3, life: [2.4, 3.2], k: 0.07, w: 2.6, cols: cols.length > 1 ? [cols[0]] : cols,
          dir: function (j) { var a = ang[j % arms] + rnd(-0.035, 0.035), m = rnd(0.35, 1); return [Math.cos(a) * m, Math.sin(a) * m]; }, glit: true, d: d });
      },
      ring: function (x, y, R, d, cols) {
        var tilt = rnd(0.2, 0.95), rot = rnd(0, Math.PI);
        burst(x, y, R, { n: 120, drag: 0.958, life: [1.6, 2.3], k: 0.22, w: 2.6, cols: [cols[0]], dir: ringDir(tilt, rot), d: d });
        burst(x, y, R * 0.45, { n: 50, drag: 0.955, life: [1.2, 1.8], k: 0.3, w: 2, cols: [cols[cols.length - 1] === cols[0] ? COL.white : cols[cols.length - 1]], dir: sphere, d: d });
      },
      crossette: function (x, y, R, d, cols) { burst(x, y, R * 0.9, { n: 38, drag: 0.955, life: [1.5, 1.9], k: 0.18, w: 3, cols: cols, dir: sphere, split: true, d: d }); },
      pistil: function (x, y, R, d, cols) {
        burst(x, y, R, { n: 170, drag: 0.957, life: [2, 2.9], k: 0.14, w: 2.1, cols: [cols[0]], dir: sphere, glit: true, d: d });
        burst(x, y, R * 0.45, { n: 80, drag: 0.955, life: [1.6, 2.2], k: 0.3, w: 2.2, cols: [cols.length > 1 ? cols[1] : COL.white], dir: sphere, d: d });
      },
      strobe: function (x, y, R, d) { burst(x, y, R, { n: 150, drag: 0.96, life: [2.4, 3.3], k: 0.3, w: 2.4, cols: [COL.white, COL.silver], dir: sphere, strobe: true, d: d }); },
      heart: function (x, y, R, d, cols) {
        var rot = rnd(-0.25, 0.25), cr = Math.cos(rot), sr = Math.sin(rot);
        burst(x, y, R * 0.85, { n: 130, drag: 0.96, life: [2, 2.8], k: 0.22, w: 2.6, cols: [COL.red, COL.magenta].slice(0, 1 + (Math.random() < 0.3)), dir: function (i, n) {
          var t = i / n * TAU, hx = 16 * Math.pow(Math.sin(t), 3) / 17, hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17;
          return [hx * cr - hy * sr, hx * sr + hy * cr]; }, d: d });
      },
      star: function (x, y, R, d, cols) {
        var rot = rnd(0, TAU), pts = [], i;
        for (i = 0; i < 10; i++) { var a = rot + i / 10 * TAU - Math.PI / 2, r = i % 2 ? 0.42 : 1; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
        burst(x, y, R * 0.9, { n: 120, drag: 0.96, life: [2, 2.7], k: 0.22, w: 2.6, cols: [cols[0]], dir: function (i, n) {
          var f = i / n * 10, e = f | 0, t = f - e, p0 = pts[e % 10], p1 = pts[(e + 1) % 10]; return [p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t]; }, d: d });
      },
      double: function (x, y, R, d, cols) {
        TYPES.chrysanthemum(x, y, R, d, cols);
        var c2 = palette();
        schedule(0.45, function () { flash(x, y, R * 1.2, c2[0], 0.18 * d, 0.35); TYPES.peony(x, y, R * 0.5, d, c2); boom(R * 0.6 / st.W, 0.05); });
      }
    };

    /* ---------- explosion ---------- */
    function explode(r) {
      var R = r.R, x = r.tx, y = r.ty, d = r.d, cols = r.cols;
      var type = r.type;
      var c = cols[0];
      flash(x, y, R * 0.55, [255, 250, 235], Math.min(0.9, 0.55 * d + 0.2), 0.14);          // white-hot core
      flash(x, y, R * 2.6, c, Math.min(0.32, 0.2 * d + 0.06), 0.55);                       // colour wash on skyline
      flash(x, y, st.W * 0.8, c, Math.min(0.1, 0.06 * d + 0.02), 0.8);                     // whole-sky glow
      for (var i = 0; i < 16; i++) { var a = rnd(0, TAU), s = rnd(2, 9) * st.sc; spark(x, y, Math.cos(a) * s, Math.sin(a) * s, rnd(0.25, 0.6), [255, 235, 200], 1.5, 1); }
      TYPES[type](x, y, R, d, cols);
      if (R > st.W * 0.19 && Math.random() < 0.7) smoke(x, y, R, d);
      boom(R / st.W, (1 - d) * 0.45 + 0.12);
    }

    /* ---------- rockets (the rising shell) ---------- */
    function pickPoint() {
      var z = o.burstZone, now = st.clock;
      if (now - st.avoidT > 1 && o.avoid.length) {
        st.avoidT = now; st.avoidRects = [];
        var hr = host.getBoundingClientRect();
        o.avoid.forEach(function (sel) { [].forEach.call(document.querySelectorAll(sel), function (el) {
          var b = el.getBoundingClientRect(); st.avoidRects.push([b.left - hr.left - 30, b.top - hr.top - 30, b.right - hr.left + 30, b.bottom - hr.top + 30]); }); });
      }
      var x, y, tries = 0, ok;
      do {
        x = rnd(z.left, z.right) * st.W; y = rnd(z.top, z.bottom) * st.H; ok = true;
        for (var i = 0; i < st.avoidRects.length; i++) { var b = st.avoidRects[i]; if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) { ok = false; break; } }
      } while (!ok && ++tries < 12);
      return [x, y];
    }

    function launch(tx, ty, opt) {
      opt = opt || {};
      var d = opt.d || pick([0.55, 0.8, 0.8, 1, 1]);
      var R = st.W * rnd(o.burstSize[0], o.burstSize[1]) * (0.55 + 0.45 * d) * (opt.big ? 1.25 : 1);
      R = Math.min(R, st.W * 0.42);
      var sx = tx + rnd(-0.07, 0.07) * st.W, sy = st.H * rnd(o.launchFromY[0], o.launchFromY[1]);
      var r = { x0: sx, y0: sy, tx: tx, ty: ty, x: sx, y: sy, ax: sx, ay: sy, u: 0, T: rnd(0.85, 1.35) * (0.8 + 0.4 * (sy - ty) / st.H),
        ph: rnd(0, TAU), type: opt.type || weighted(o.shellWeights), cols: opt.cols || palette(), d: d, R: R };
      st.rockets.push(r);
      flash(sx, sy, 140 * st.sc * d, [255, 170, 70], 0.22 * d, 0.2);                     // muzzle flash
      for (var i = 0; i < 12; i++) spark(sx, sy, rnd(-2, 2) * st.sc, -rnd(2, 7) * st.sc, rnd(0.3, 0.7), [255, 175, 70], 1.3);
      thump(d);
    }

    function updateRockets(dt, f) {
      var arr = st.rockets, j = 0;
      for (var i = 0; i < arr.length; i++) {
        var r = arr[i]; r.u += dt / r.T;
        if (r.u >= 1) { explode(r); continue; }
        var e = 1 - Math.pow(1 - r.u, 2.3);
        r.x = r.x0 + (r.tx - r.x0) * e + Math.sin(r.u * 16 + r.ph) * 3 * st.sc * (1 - r.u);
        r.y = r.y0 + (r.ty - r.y0) * e;
        r.ax += (r.x - r.ax) * (1 - Math.pow(0.9, f)); r.ay += (r.y - r.ay) * (1 - Math.pow(0.9, f)); // long comet tail
        var sp = Math.max(1, (3 * f) | 0);
        for (var s = 0; s < sp; s++) spark(r.x + rnd(-1, 1), r.y, rnd(-0.8, 0.8) * st.sc, rnd(0.3, 1.8) * st.sc, rnd(0.5, 1.1), [255, 170, 60], 1.2 * r.d + 0.3);
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(255,170,60,' + (0.55 * r.d + 0.25) + ')'; ctx.lineWidth = (2.6 * r.d + 0.6) * Math.max(0.7, st.sc * 1.3);
        ctx.beginPath(); ctx.moveTo(r.ax, r.ay); ctx.lineTo(r.x, r.y); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,245,220,0.95)'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(r.x - (r.x - r.ax) * 0.3, r.y - (r.y - r.ay) * 0.3); ctx.lineTo(r.x, r.y); ctx.stroke();
        arr[j++] = r;
      }
      arr.length = j;
    }

    /* ---------- particle update + draw ---------- */
    function updateParticles(dt, f) {
      var P = st.P, pool = st.pool, j = 0;
      ctx.lineCap = 'round';
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.age += dt;
        var t = p.age / p.life;
        if (t >= 1) { pool.push(p); continue; }
        var dg = Math.pow(p.drag, f);
        p.vx *= dg; p.vy = p.vy * dg + p.gr * f;
        p.x += p.vx * f; p.y += p.vy * f;
        var kk = 1 - Math.pow(1 - p.k, f);
        p.tx += (p.x - p.tx) * kk; p.ty += (p.y - p.ty) * kk;

        if (p.split && !p.did && t > 0.38) {           // crossette: split into 4
          p.did = true;
          var base = Math.atan2(p.vy, p.vx) + Math.PI / 4, sp = 3.4 * st.sc * 3;
          for (var s = 0; s < 4; s++) { var a = base + s * Math.PI / 2;
            spawn(p.x, p.y, Math.cos(a) * sp, Math.sin(a) * sp, { c: [p.r, p.g, p.b], drag: 0.95, gr: 0.035 * st.sc, k: 0.3, w: p.w * 0.8, life: rnd(1, 1.5), br: p.br, tw: true }); }
          pool.push(p); continue;
        }
        if (p.glit && t > 0.5 && Math.random() < 0.22 * f) spark(p.x, p.y, rnd(-1, 1) * st.sc, rnd(-1, 1) * st.sc, rnd(0.2, 0.45), [255, 235, 190], 1, 1);

        var r = p.r, g = p.g, b = p.b;
        if (p.cool) {
          if (t < 0.1) { var k1 = t / 0.1; r = 255 + (r - 255) * k1; g = 255 + (g - 255) * k1; b = 255 + (b - 255) * k1; }
          else if (t > 0.6) { var k2 = (t - 0.6) / 0.4; r += (255 - r) * k2; g += (105 - g) * k2; b += (25 - b) * k2; }
        }
        var a2 = (t < 0.72 ? 1 : 1 - (t - 0.72) / 0.28) * p.br;
        a2 *= a2 * 0.4 + 0.6;
        if (p.tw) a2 *= 0.65 + Math.random() * 0.35;
        if (p.strobe) a2 *= Math.sin(p.age * 38 + p.ph) > 0.35 ? 1 : 0.04;
        if (a2 > 0.01) {
          ctx.strokeStyle = 'rgba(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ',' + a2.toFixed(3) + ')';
          ctx.lineWidth = p.w * Math.max(0.65, st.sc * 1.25);
          ctx.beginPath(); ctx.moveTo(p.tx, p.ty); ctx.lineTo(p.x, p.y); ctx.stroke();
          if (p.w > 1.3) {
            ctx.strokeStyle = 'rgba(255,250,235,' + (a2 * 0.75).toFixed(3) + ')';
            ctx.lineWidth = Math.max(0.8, p.w * 0.38);
            ctx.beginPath(); ctx.moveTo(p.x - (p.x - p.tx) * 0.35, p.y - (p.y - p.ty) * 0.35); ctx.lineTo(p.x, p.y); ctx.stroke();
          }
        }
        P[j++] = p;
      }
      P.length = j;
    }

    /* ---------- flash + smoke layer ---------- */
    function drawLight(dt) {
      fctx.clearRect(0, 0, st.W, st.H);
      var light = 0, i, fl, g, t, a;
      fctx.globalCompositeOperation = 'lighter';
      for (i = st.flashes.length - 1; i >= 0; i--) {
        fl = st.flashes[i]; fl.age += dt; t = fl.age / fl.life;
        if (t >= 1) { st.flashes.splice(i, 1); continue; }
        a = fl.a * (1 - t) * (1 - t); light += a * (fl.r / st.W);
        g = fctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.r);
        var cs = (fl.c[0] | 0) + ',' + (fl.c[1] | 0) + ',' + (fl.c[2] | 0);
        g.addColorStop(0, 'rgba(' + cs + ',' + a.toFixed(3) + ')');
        g.addColorStop(0.45, 'rgba(' + cs + ',' + (a * 0.35).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + cs + ',0)');
        fctx.fillStyle = g; fctx.fillRect(fl.x - fl.r, fl.y - fl.r, fl.r * 2, fl.r * 2);
      }
      fctx.globalCompositeOperation = 'source-over';
      for (i = st.smokes.length - 1; i >= 0; i--) {
        var sm = st.smokes[i]; sm.age += dt; t = sm.age / sm.life;
        if (t >= 1) { st.smokes.splice(i, 1); continue; }
        sm.x += sm.vx * dt; sm.y += sm.vy * dt;
        var rr = sm.r * (1 + t * 0.5);
        a = sm.a * Math.min(1, t * 6) * (1 - t) * (0.7 + Math.min(1.5, light * 4));
        g = fctx.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, rr);
        g.addColorStop(0, 'rgba(150,140,135,' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(150,140,135,0)');
        fctx.fillStyle = g; fctx.fillRect(sm.x - rr, sm.y - rr, rr * 2, rr * 2);
      }
    }

    /* ---------- sound (Web Audio, no files) ---------- */
    function ac() {
      if (!st.soundOn) return null;
      if (!st.audio) {
        var A = root.AudioContext || root.webkitAudioContext; if (!A) return null;
        st.audio = new A();
        var len = st.audio.sampleRate * 1.6, buf = st.audio.createBuffer(1, len, st.audio.sampleRate), d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        st.noise = buf;
      }
      if (st.audio.state === 'suspended') st.audio.resume();
      return st.audio;
    }
    function thump(d) {
      var a = ac(); if (!a) return;
      var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime;
      s.buffer = st.noise; f.type = 'bandpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(200, t + 0.5);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05 * d, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      s.connect(f); f.connect(g); g.connect(a.destination); s.start(t, 0, 0.7);
    }
    function boom(size, delay) {
      var a = ac(); if (!a) return;
      var t = a.currentTime + delay, vol = Math.min(0.5, 0.35 + size);
      var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      s.buffer = st.noise; f.type = 'lowpass'; f.frequency.value = 220 + size * 400;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
      s.connect(f); f.connect(g); g.connect(a.destination); s.start(t, 0, 1.4);
      var o2 = a.createOscillator(), g2 = a.createGain();
      o2.frequency.setValueAtTime(110, t); o2.frequency.exponentialRampToValueAtTime(38, t + 0.5);
      g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime(vol * 0.8, t + 0.02); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      o2.connect(g2); g2.connect(a.destination); o2.start(t); o2.stop(t + 0.8);
      for (var i = 0; i < 14; i++) {                                     // crackle tail
        var c = a.createBufferSource(), cg = a.createGain(), ct = t + 0.25 + Math.random() * 1.2;
        c.buffer = st.noise; cg.gain.setValueAtTime(0.06, ct); cg.gain.exponentialRampToValueAtTime(0.0001, ct + 0.04);
        c.connect(cg); cg.connect(a.destination); c.start(ct, Math.random(), 0.05);
      }
    }

    /* ---------- show choreography ---------- */
    function schedule(sec, fn) { st.events.push({ t: st.clock + sec, fn: fn }); }
    function shell(x, y, opt) {
      if (x == null) { var p = pickPoint(); x = p[0]; y = p[1]; }
      launch(x, y, opt);
    }
    function runEvents() {
      for (var i = st.events.length - 1; i >= 0; i--) {
        if (st.events[i].t <= st.clock) { var e = st.events.splice(i, 1)[0]; e.fn(); }
      }
    }

    function finaleSeq(count, span, startAt) {
      var t = startAt || 0.2, i;
      for (i = 0; i < count; i++) {
        (function (tt, k) { schedule(tt, function () {
          var z = o.burstZone, x = (z.left + (z.right - z.left) * (0.5 + 0.5 * Math.sin(k * 2.399))) * st.W, y = rnd(z.top, z.bottom + 0.05) * st.H;
          launch(x, y, { big: k % 3 === 0 }); }); })(t + i * (span / count) + rnd(0, 0.15), i);
      }
      // closing golden-willow curtain
      var endT = t + span + 0.5, nW = 7;
      for (i = 0; i < nW; i++) (function (k) { schedule(endT + k * 0.12, function () {
        var z = o.burstZone; launch((z.left + (z.right - z.left) * k / (nW - 1)) * st.W, rnd(z.top, z.top + 0.18) * st.H, { type: 'willow', d: 1, big: true }); }); })(i);
      return endT + 1.5;
    }

    function runShow() {
      if (!st.enabled || st.showRunning === 'stop') return;
      st.showRunning = true;
      var t = 0.3, i, z = o.burstZone;
      for (i = 0; i < 3; i++) { schedule(t, function () { shell(null, null, { big: true }); }); t += rnd(1.3, 1.9); }            // slow opening
      t += 0.6;
      for (i = 0; i < 6; i++) (function (k) { schedule(t + k * 0.17, function () {                                              // fan salvo
        launch((z.left + (z.right - z.left) * k / 5) * st.W, rnd(z.top + 0.02, z.bottom - 0.08) * st.H, {}); }); })(i);
      t += 2.4;
      for (i = 0; i < 2; i++) { schedule(t, function () { shell(); }); schedule(t + 0.05, function () { shell(); }); t += 1.4; }   // pairs
      t += 0.8;
      var end = finaleSeq(st.mobile ? 12 : 22, 4.5, t);                                                                          // finale
      schedule(end + rnd(o.showGap[0], o.showGap[1]), runShow);
    }

    function finale() {
      if (!st.enabled) return;
      st.events.length = 0;
      var end = finaleSeq(st.mobile ? 14 : 28, 5, 0.1);
      schedule(end + rnd(5, 8), runShow);
    }

    /* ---------- main loop ---------- */
    function loop(ts) {
      if (!st.running) return;
      st.raf = requestAnimationFrame(loop);
      if (!st.last) st.last = ts;
      var dt = Math.min(0.05, (ts - st.last) / 1000); st.last = ts;
      if (dt <= 0) return;
      var f = dt * 60;
      st.clock += dt;
      st.ema += (dt - st.ema) * 0.05;
      if (++st.frame % 90 === 0) {                                       // adaptive quality
        if (st.ema > 0.024 && st.q > 0.45) st.q -= 0.1; else if (st.ema < 0.0185 && st.q < 1) st.q = Math.min(1, st.q + 0.05);
      }
      runEvents();
      // trail fade (transparent canvas -> destination-out keeps photo visible)
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,' + (1 - Math.pow(0.84, f)).toFixed(3) + ')';
      ctx.fillRect(0, 0, st.W, st.H);
      ctx.globalCompositeOperation = 'lighter';
      updateRockets(dt, f);
      updateParticles(dt, f);
      ctx.globalCompositeOperation = 'source-over';
      drawLight(dt);
      if (o.bloom && st.q > 0.5) { bctx.clearRect(0, 0, st.bw, st.bh); bctx.drawImage(cMain, 0, 0, st.bw, st.bh); }
    }

    function start() {
      if (st.running || !st.enabled || !st.visible || document.hidden || st.reduce) return;
      st.running = true; st.last = 0; st.raf = requestAnimationFrame(loop);
    }
    function stop() { st.running = false; cancelAnimationFrame(st.raf); }
    function clearAll() {
      st.P.length = st.rockets.length = st.flashes.length = st.smokes.length = st.events.length = 0;
      ctx.clearRect(0, 0, st.W, st.H); fctx.clearRect(0, 0, st.W, st.H); bctx.clearRect(0, 0, st.bw, st.bh);
    }

    /* ---------- listeners ---------- */
    st.onVis = function () { if (document.hidden) stop(); else start(); };
    document.addEventListener('visibilitychange', st.onVis);
    if (root.IntersectionObserver) {
      st.io = new IntersectionObserver(function (en) { st.visible = en[0].isIntersecting; if (st.visible) start(); else stop(); }, { threshold: 0.01 });
      st.io.observe(fixed ? document.documentElement : host);
    }
    st.onClick = function (e) {
      if (!o.clickToLaunch || !st.enabled || e.target.closest(o.ignoreClick)) return;
      var r = fixed ? { left: 0, top: 0 } : host.getBoundingClientRect();
      launch(e.clientX - r.left, Math.min(e.clientY - r.top, st.H * 0.7), { big: true });
    };
    host.addEventListener('pointerdown', st.onClick);

    st.fn = { start: start, stop: stop, clearAll: clearAll, finale: finale, runShow: runShow, launch: launch, shell: shell, resize: resize };
    wrap.style.display = st.enabled ? 'block' : 'none';

    if (st.enabled && o.autoStart) {
      start();
      if (o.introFinale) { var end = finaleSeq(st.mobile ? 8 : 14, 3.2, 0.6); schedule(end + 4, runShow); }
      else runShow();
    }
    return api;
  }

  /* ============================ PUBLIC API ============================ */
  function destroy() {
    if (!S) return;
    S.fn.stop();
    document.removeEventListener('visibilitychange', S.onVis);
    S.host.removeEventListener('pointerdown', S.onClick);
    if (S.io) S.io.disconnect();
    if (S.ro) S.ro.disconnect();
    if (S.audio) try { S.audio.close(); } catch (e) {}
    if (S.wrap.parentNode) S.wrap.parentNode.removeChild(S.wrap);
    S = null;
  }
  function setEnabled(on) {
    if (!S) return;
    S.enabled = !!on && !S.reduce;
    try { localStorage.setItem(S.o.storageKey, on ? '1' : '0'); } catch (e) {}
    if (S.enabled) { S.wrap.style.display = 'block'; S.fn.start(); S.fn.finale(); }
    else { S.fn.stop(); S.fn.clearAll(); S.wrap.style.display = 'none'; }
  }
  function setSound(on) { if (S) S.soundOn = !!on; }
  function setTheme(t) {
    if (!S) return;
    S.theme = t;
    S.wrap.style.opacity = t === 'day' ? '0.55' : '1';
    [].forEach.call(S.wrap.children, function (c) { c.style.mixBlendMode = t === 'day' ? 'normal' : 'screen'; });
  }
  function isEnabled() { return !!(S && S.enabled); }

  var api = {
    init: init, destroy: destroy, setEnabled: setEnabled, isEnabled: isEnabled, setSound: setSound, setTheme: setTheme,
    finale: function () { if (S) S.fn.finale(); },
    launch: function (x, y, o) { if (S && S.enabled) S.fn.launch(x, y, o); }
  };
  root.SBSkyShots = api;
})(typeof window !== 'undefined' ? window : this);
