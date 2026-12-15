/* Animations légères : globe 3D des auditeurs (canvas) et inclinaison 3D des cartes.
   (La mer de motifs et la mer du lecteur plein écran sont en CSS, calculées par la carte graphique.)
   Règles de sobriété, pour que le site reste fluide une fois en ligne :
   - une seule boucle requestAnimationFrame pour tout le site, 24 images par seconde au plus ;
   - rien ne tourne hors de l'écran (IntersectionObserver) ni dans un onglet caché ;
   - le globe tourne quand on le regarde, puis se pose après 15 s sans geste (il repart au survol ou au toucher) ;
   - résolution des canvas plafonnée (2× pour les petits, 1,5× au-delà) ;
   - appareil lent (plus de 2,5 ms par image) : mode économe, 12 images par seconde en résolution simple ;
   - « réduire les animations » (réglage du système ou panneau de démo) : une image fixe ;
   - aucune bibliothèque externe : environ 7 Ko compressés, données du globe comprises. */
(function (G) {
  'use strict';
  const { S, D, isAr } = G;
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => !!(S.noMotion || (mq && mq.matches));
  const TAU = Math.PI * 2, RAD = Math.PI / 180;

  /* ---------- Moteur : une boucle, des « scènes » ---------- */
  const scenes = new Set();
  let raf = 0;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const sc = e.target.__fx;
      if (!sc) return;
      sc.visible = e.isIntersecting;
      if (sc.visible) { sc.dirty = true; if (sc.onShow) sc.onShow(); wake(); }
    });
  }, { rootMargin: '120px' }) : null;

  function wake() { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    const still = reduced();
    let again = false;
    scenes.forEach((sc) => {
      if (!sc.canvas.isConnected) { drop(sc); return; }
      if (!sc.visible) return;
      const moving = !still && sc.moving();
      if (moving) again = true;
      if (!moving && !sc.dirty) return;
      if (!sc.dirty && now - sc.last < sc.interval - 1) return;
      const t0 = performance.now();
      sc.draw(now, sc.last ? Math.min(90, now - sc.last) : 16);
      sc.cost = sc.frames ? sc.cost * 0.92 + (performance.now() - t0) * 0.08 : performance.now() - t0;
      sc.frames++; sc.last = now; sc.dirty = false;
      /* Appareil lent : mode économe (12 images par seconde, résolution simple) */
      if (sc.frames === 40 && sc.cost > 2.5 && !sc.eco) { sc.eco = true; sc.interval = 1000 / 12; sc.dprCap = 1; fit(sc); sc.dirty = true; }
    });
    if (again) wake();
  }
  function drop(sc) {
    scenes.delete(sc);
    if (io) io.unobserve(sc.canvas);
    if (sc.ro) sc.ro.disconnect();
  }
  function fit(sc) {
    const r = sc.canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, sc.dprCap || (r.width * r.height > 120000 ? 1.5 : 2));
    const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    if (sc.canvas.width !== w || sc.canvas.height !== h) { sc.canvas.width = w; sc.canvas.height = h; }
    sc.w = r.width; sc.h = r.height; sc.dpr = dpr;
  }
  function scene(canvas, opts) {
    const sc = Object.assign({ canvas, ctx: canvas.getContext('2d'), interval: 1000 / 30, last: 0, frames: 0, cost: 0,
      visible: !io, dirty: true, w: 0, h: 0, dpr: 1, moving: () => true, draw: () => {} }, opts);
    canvas.__fx = sc;
    scenes.add(sc);
    fit(sc);
    if ('ResizeObserver' in window) { sc.ro = new ResizeObserver(() => { fit(sc); sc.dirty = true; wake(); }); sc.ro.observe(canvas); }
    if (io) io.observe(canvas);
    wake();
    return sc;
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { scenes.forEach((sc) => { sc.dirty = true; }); wake(); } });
  if (mq && mq.addEventListener) mq.addEventListener('change', () => { scenes.forEach((sc) => { sc.dirty = true; }); wake(); });

  /* Couleurs lues une fois par thème (pas de getComputedStyle à chaque image) */
  let palKey = '', pal = null;
  function palette() {
    const h = document.documentElement, key = h.dataset.theme + '|' + h.dataset.season;
    if (key !== palKey) {
      const cs = getComputedStyle(h), v = (n) => cs.getPropertyValue(n).trim();
      const dark = h.dataset.theme === 'dark';
      pal = { dark, brand: dark ? '#6CB8E6' : '#0B5A86', sun: '#F2B441', ink: v('--text') || '#0E1B26', bg: v('--bg') || '#fff',
        land: dark ? '108, 184, 230' : '11, 90, 134', sea0: dark ? '#1B2E3C' : '#FFFFFF', sea1: dark ? '#122230' : '#EAF2F8', sea2: dark ? '#0C1822' : '#D3E4EF' };
      palKey = key;
    }
    return pal;
  }

  /* ---------- Globe des auditeurs ----------
     Masque terre/mer : 11 596 cellules à aire quasi égale (pas de 1,8°), 1 bit chacune, d'après
     Natural Earth (domaine public) via le paquet world-atlas (licence ISC). */
  const LAND = { step: 1.8, latMax: 80, latMin: -56, b64: 'APYRIAAg8gMAAQDI+ACIRwAgjx8A4QMAoDl+ABD/GeDJdfwAA/7/w/////8/OAAAAPz/////hwIAAAD6/3/HYeD/////H/7/J8AAcP//////8P9/MBgA3P////9nwOD/wQIAwPn///+/AgDg/8EDAIjx////PxgAAf7//AAAIv7///8fGAAA/P/3BwAo/v////8PBgAA+P/3BwBo//////9/EAAAwP//fwAA8P//////PwAAAAD+/38GAOD///////8DAAAAwP//HwAA4P/3/f///wMAAAAA////AAAA/1/v////fwAAAACA//8PAADgYw/O////fwwAAAAA/v9/AAAAPuzN8f///wcAAAAAAP//HwAAAB5A//P///8IAgAAAAD4//8AAADgwex//v//H0MAAAAAAPz/fwAAAAA+AP7///9/xAAAAAAAwP//AQAAAPwD4P////8PCgAAAAAAwP9/AAAAAP9P4P////8fAAAAAAAAAP7/AAAAAPz/////////AQAAAAAAAMA/EAAAAID//+/v/////wAAAAAAAACgHxAAAADA//+/v/7///8AAAAAAAAAAH0AAAAAAP7///uT/P//LwAAAAAAAAAAHgAAAACA////+R/8//8XAAAAAAAAAAA8gAAAAID////3f/Af/wIAAAAAAAIAAPARIAAAAPz//z//Af7wEwAAAAAAAAAAAPyBAAAAgP///88/gA/8AAAAAAAAAAAAAOgAAAAAwP///88HwAP6gQAAAAAAAAAAAMAHAAAAgP///78DAAfgBwIAAAAAAAAAAAAYAAAAAP7///8DADgAPQAAAAAAAAAAAAAA4REAAMD///+/AwADkAMCAAAAAAAAAAAAQPwHAADg/////wBAAQQAAAAAAAAAAAAAAID/AwAA+P///x8AQAAAwAAAAAAAAAAAAADA/wcAAPj4//8HAAAgAQMAAAAAAAAAAAAA4P8PAAAA4P//AwAAQIEBAAAAAAAAAAAAAPD/DwAAAOD//wEAAIDjAwAAAAAAAAAAAAD4/w8AAADg//8AAACA4wEAAAAAAAAAAAAA+P9/AAAA4P9/AAAAAOMNFgAAAAAAAAAAAPj//wcAAMD/PwAAAAAGTfwAAAAAAAAAAAD4//8PAADA/x8AAAAAAgDwBAAAAAAAAAAA/P//BwAA4P8PAAAAAA4AfBAAAAAAAAAAAP///wAAAPj/AQAAAAAAABIAAAAAAAAAAMD//w8AAID/PwAAAAAAACAAAAAAAAAAAAD8/38AAAD4/wEAAAAAADwBAAAAAAAAAADg//8BAADg/w8BAAAAAHQMAAAAAAAAAAAA//8DAADg/48DAAAAAP4cAAAAAAAAAAAA/v8BAADw/+EAAAAAgP8HAAAAAAAAAADA/z8AAAD8HwwAAAAA/P8AAAAAAAAAAAD8/wEAAOD/cAAAAAD+/wcAAAAAAAAAAPj/AAAAwP9gAAAAAP//BwAAAAAAAAAA/g8AAADwHwgAAADA//8BAAAAAAAAAOD/AAAAAP8AAAAAAP//DwAAAAAAAADA/wEAAAD+AAAAAAD//wcAAAAAAAAA8D8AAADAHwAAAADg/38AAAAAAAAAgP8AAAAAPgAAAACAh/8AAAAAAAAAwH8AAAAAAQAAAAAwoB8AAAAAAAAA/AEAAAAAAAAAAAAAfAACAAAAAAD4AwAAAAAAAAAAAAAOAAEAAAAAAA8AAAAAAAAAAAAAAAAEAAAAAAAPAAAAAAAAAAAAABiAAAAAAADgAQAAAAAAAAAAAEAAAQAAAADgAAAAAAAAAAAAAAAwAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==' };
  let landPts = null;
  function landPoints() {
    if (landPts) return landPts;
    const bin = atob(LAND.b64), pts = [];
    let k = 0;
    for (let lat = LAND.latMax - LAND.step / 2; lat > LAND.latMin; lat -= LAND.step) {
      const n = Math.max(1, Math.round(360 * Math.cos(lat * Math.PI / 180) / LAND.step));
      const cl = Math.cos(lat * RAD), sl = Math.sin(lat * RAD);
      for (let i = 0; i < n; i++, k++) {
        if ((bin.charCodeAt(k >> 3) >> (k & 7)) & 1) {
          const lon = (-180 + (i + 0.5) * 360 / n) * RAD;
          pts.push(cl * Math.sin(lon), sl, cl * Math.cos(lon));
        }
      }
    }
    landPts = new Float32Array(pts);
    return landPts;
  }
  const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

  function initGlobe(box) {
    const canvas = box.querySelector('canvas');
    if (!canvas || canvas.__fx) return;
    const cities = D.LISTENER_CITIES.concat(D.LISTENER_FAR).map((c, i) => Object.assign({ v: vec(c.lon, c.lat), i }, c));
    const home = cities[0];
    const arcs = cities.slice(1).map((c) => {
      const a = home.v, b = c.v, dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], w = Math.acos(Math.min(1, dot)), sw = Math.sin(w) || 1;
      const lift = 0.04 + 0.32 * w / Math.PI, pts = [];
      for (let j = 0; j <= 36; j++) {
        const u = j / 36, ka = Math.sin((1 - u) * w) / sw, kb = Math.sin(u * w) / sw, h = 1 + lift * Math.sin(Math.PI * u);
        pts.push([(ka * a[0] + kb * b[0]) * h, (ka * a[1] + kb * b[1]) * h, (ka * a[2] + kb * b[2]) * h]);
      }
      return { c, pts };
    });
    const LBL = ['Marseille', 'Alger', 'Paris', 'Tunis', 'Casablanca', 'Oran', 'Montréal', 'Londres', 'Dubaï'];
    const IDLE = 15000;
    const st = { lon: 8, lat: 33, base: 8, drag: null, tau: 0, since: performance.now() };
    const awake = () => !!st.drag || performance.now() - st.since < IDLE;
    const sc = scene(canvas, { moving: awake, interval: 1000 / 24, onShow: () => { st.since = performance.now(); } });
    const nudge = () => { st.since = performance.now(); wake(); };

    function rot(p, k) {
      const x1 = p[0] * k.cl - p[2] * k.sl, z1 = p[0] * k.sl + p[2] * k.cl;
      return [x1, p[1] * k.cp - z1 * k.sp, p[1] * k.sp + z1 * k.cp];
    }
    sc.draw = (now, dt) => {
      const P = palette(), ctx = sc.ctx, W = sc.w, H = sc.h;
      if (!W) return;
      const turning = !reduced() && !st.drag && awake();
      if (turning) st.tau += dt / 1000;
      const t = st.tau;
      if (!st.drag) {
        if (reduced()) { st.lon = st.base; }
        else if (turning) {
          st.base += (8 - st.base) * 0.004;
          st.lon = st.base + 40 * Math.sin(TAU * t / 46);
        }
      }
      ctx.setTransform(sc.dpr, 0, 0, sc.dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(W, H) * 0.44, cx = W / 2, cy = H / 2;
      const k = { cl: Math.cos(st.lon * RAD), sl: Math.sin(st.lon * RAD), cp: Math.cos(st.lat * RAD), sp: Math.sin(st.lat * RAD) };
      /* Halo et sphère */
      const halo = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.13);
      halo.addColorStop(0, 'rgba(' + P.land + ', .16)'); halo.addColorStop(1, 'rgba(' + P.land + ', 0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.13, 0, TAU); ctx.fill();
      const sea = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      sea.addColorStop(0, P.sea0); sea.addColorStop(0.7, P.sea1); sea.addColorStop(1, P.sea2);
      ctx.fillStyle = sea; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(' + P.land + ', .28)'; ctx.lineWidth = 1; ctx.stroke();
      /* Terres : points, plus pâles vers le bord (effet de relief), regroupés en 5 teintes */
      const pts = landPoints(), s = Math.max(1.4, R / 115), half = s / 2;
      const buckets = [[], [], [], [], []];
      for (let i = 0; i < pts.length; i += 3) {
        const x1 = pts[i] * k.cl - pts[i + 2] * k.sl, z1 = pts[i] * k.sl + pts[i + 2] * k.cl;
        const z2 = pts[i + 1] * k.sp + z1 * k.cp;
        if (z2 <= 0.02) continue;
        const y2 = pts[i + 1] * k.cp - z1 * k.sp;
        buckets[Math.min(4, (z2 * 5) | 0)].push(cx + R * x1 - half, cy - R * y2 - half);
      }
      buckets.forEach((b, j) => {
        if (!b.length) return;
        ctx.fillStyle = 'rgba(' + P.land + ', ' + (0.22 + j * 0.17).toFixed(2) + ')';
        ctx.beginPath();
        for (let i = 0; i < b.length; i += 2) ctx.rect(b[i], b[i + 1], s, s);
        ctx.fill();
      });
      /* Arcs : la radio part de Marseille vers chaque ville */
      const front = (q) => q[2] > 0 || q[0] * q[0] + q[1] * q[1] > 1;
      ctx.lineWidth = 1.2; ctx.lineCap = 'round';
      arcs.forEach((a, n) => {
        ctx.strokeStyle = 'rgba(242, 180, 65, ' + (P.dark ? '.55' : '.8') + ')';
        ctx.beginPath();
        let on = false;
        const proj = a.pts.map((p) => rot(p, k));
        proj.forEach((q) => {
          const X = cx + R * q[0], Y = cy - R * q[1];
          if (front(q)) { if (on) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); on = true; } else on = false;
        });
        ctx.stroke();
        if (!reduced()) {
          const u = ((t * 0.32 + n * 0.173) % 1), q = proj[Math.round(u * 36)];
          if (front(q)) {
            ctx.fillStyle = 'rgba(242, 180, 65, ' + (0.95 * Math.sin(Math.PI * u)).toFixed(2) + ')';
            ctx.beginPath(); ctx.arc(cx + R * q[0], cy - R * q[1], 2.6, 0, TAU); ctx.fill();
          }
        }
      });
      /* Villes d'abord, étiquettes ensuite (par-dessus), placées là où elles ne gênent rien */
      const ar = isAr(), marks = [];
      cities.forEach((c) => {
        const q = rot(c.v, k);
        if (q[2] <= 0.05) return;
        const X = cx + R * q[0], Y = cy - R * q[1], r = c === home ? 5.5 : 1.8 + Math.min(4, Math.sqrt(c.n) / 6);
        if (c === home) {
          const pulse = reduced() ? 0.4 : (t * 0.6) % 1;
          ctx.strokeStyle = 'rgba(' + P.land + ', ' + (0.6 * (1 - pulse)).toFixed(2) + ')'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(X, Y, r + 3 + pulse * 12, 0, TAU); ctx.stroke();
        }
        ctx.fillStyle = c === home ? P.brand : P.sun;
        ctx.strokeStyle = P.dark ? '#0D1013' : '#FFFFFF'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(X, Y, r, 0, TAU); ctx.fill(); ctx.stroke();
        marks.push({ c, q, X, Y, r });
      });
      const boxes = marks.map((m) => [m.X - m.r, m.Y - m.r, m.r * 2, m.r * 2, m]);
      const hit = (b, own) => b[0] < 2 || b[1] < 2 || b[0] + b[2] > W - 2 || b[1] + b[3] > H - 2 ||
        boxes.some((o) => o[4] !== own && b[0] < o[0] + o[2] && o[0] < b[0] + b[2] && b[1] < o[1] + o[3] && o[1] < b[1] + b[3]);
      ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.direction = 'ltr'; ctx.lineJoin = 'round';
      LBL.forEach((name) => {
        const m = marks.find((x) => x.c.c === name);
        if (!m || m.q[2] < 0.3) return;
        const main = m.c === home;
        ctx.font = (main ? '700 13px ' : '600 11.5px ') + (ar ? '"IBM Plex Sans Arabic", ' : '') + 'Inter, system-ui, sans-serif';
        const label = ar ? m.c.ar : m.c.c, tw = ctx.measureText(label).width, g = m.r + 5;
        /* À droite, à gauche, au-dessus, en dessous ; sinon un peu plus loin, relié par un trait */
        const spots = [[m.X + g, m.Y], [m.X - g - tw, m.Y], [m.X - tw / 2, m.Y - g - 4], [m.X - tw / 2, m.Y + g + 4],
          [m.X - tw / 2, m.Y + g + 20, 1], [m.X - tw / 2, m.Y - g - 20, -1]];
        if (m.c.la === 'end') spots.unshift(spots.splice(1, 1)[0]);
        const spot = spots.find(([x, y]) => !hit([x - 3, y - 8, tw + 6, 16], m));
        if (!spot) return;
        boxes.push([spot[0] - 3, spot[1] - 8, tw + 6, 16, m]);
        ctx.globalAlpha = Math.min(1, (m.q[2] - 0.3) * 4);
        if (spot[2]) {
          ctx.strokeStyle = 'rgba(' + P.land + ', .55)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(m.X, m.Y + spot[2] * (m.r + 1)); ctx.lineTo(m.X, spot[1] - spot[2] * 8); ctx.stroke();
        }
        ctx.lineWidth = 3.5; ctx.strokeStyle = P.dark ? '#0D1013' : '#FFFFFF';
        ctx.strokeText(label, spot[0], spot[1]); ctx.fillStyle = main ? P.brand : P.ink; ctx.fillText(label, spot[0], spot[1]);
        ctx.globalAlpha = 1;
      });
    };
    /* On fait tourner le globe à la souris ou au doigt */
    canvas.addEventListener('pointerenter', nudge);
    canvas.addEventListener('pointerdown', (e) => {
      st.drag = { x: e.clientX, y: e.clientY, lon: st.lon, lat: st.lat };
      canvas.setPointerCapture(e.pointerId);
      nudge();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!st.drag) return;
      st.lon = st.drag.lon - (e.clientX - st.drag.x) * 0.4;
      st.lat = Math.max(-10, Math.min(65, st.drag.lat + (e.clientY - st.drag.y) * 0.3));
      sc.dirty = true; wake();
    });
    const end = () => {
      if (!st.drag) return;
      st.drag = null;
      st.base = st.lon - 40 * Math.sin(TAU * st.tau / 46);
      if (reduced()) st.base = st.lon;
      nudge();
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
  }

  /* ---------- Inclinaison 3D des cartes (souris uniquement, une carte à la fois) ---------- */
  const fine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  let tiltEl = null, tiltRaf = 0, tiltEv = null;
  function untilt() {
    if (!tiltEl) return;
    tiltEl.classList.remove('is-tilting');
    tiltEl.style.removeProperty('--rx'); tiltEl.style.removeProperty('--ry');
    tiltEl = null;
  }
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !fine || !fine.matches || reduced()) { untilt(); return; }
    tiltEv = e;
    if (tiltRaf) return;
    tiltRaf = requestAnimationFrame(() => {
      tiltRaf = 0;
      const el = tiltEv.target.closest && tiltEv.target.closest('[data-tilt]');
      if (el !== tiltEl) untilt();
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (tiltEv.clientX - r.left) / r.width - 0.5, py = (tiltEv.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', (-py * 5).toFixed(2) + 'deg');
      el.style.setProperty('--ry', (px * 6).toFixed(2) + 'deg');
      el.classList.add('is-tilting');
      tiltEl = el;
    });
  }, { passive: true });
  document.addEventListener('pointerleave', untilt);

  /* ---------- Branchement après chaque rendu ---------- */
  function scan(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-fx="globe"]').forEach(initGlobe);
  }
  function stats() {
    return Array.from(scenes).map((sc) => ({ kind: sc.canvas.dataset.fx || sc.canvas.parentElement.dataset.fx, frames: sc.frames, ms: +sc.cost.toFixed(3), visible: sc.visible, eco: !!sc.eco }));
  }
  G.FX = { scan, wake, stats, reduced };
})(window.GZ);
